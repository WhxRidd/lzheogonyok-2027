'use strict';

// Keep the current mix audible until the next file can actually play.
class MusicCrossfade {
  constructor(element, onChange) {
    this.id = element.id;
    this.onChange = onChange;
    this.level = 1;
    this.musicGain = 1;
    this.ducked = false;
    this.channels = [];
    this.revision = 0;
    this.state = 'paused';
    this.current = this.addChannel(element);
    this.addChannel();
  }

  addChannel(audio) {
    if (!audio) {
      audio = document.createElement('audio');
      audio.loop = true;
      this.current.audio.after(audio);
    }
    const channel = { audio, weight: 0 };
    this.channels.push(channel);
    audio.addEventListener('pause', () => {
      if (channel === this.current && audio.paused && this.state === 'playing') this.pause();
    });
    audio.addEventListener('error', () => {
      if (channel === this.current && audio.error && this.state === 'playing') this.failed();
    });
    this.apply(channel);
    return channel;
  }

  get paused() { return this.state === 'paused' || this.state === 'error'; }
  get muted() { return this.level === 0; }

  notify(state) {
    this.state = state;
    this.onChange(state);
  }

  setVolume(level) {
    this.level = level;
    for (const channel of this.channels) this.apply(channel);
  }

  // Keep the alert fade independent from the track crossfade and the volume slider.
  setDucked(active) {
    if (this.ducked === active) return;
    this.ducked = active;
    clearTimeout(this.duckTimer);
    const from = this.musicGain, to = active ? .25 : 1;
    const start = performance.now(), duration = active ? 160 : 360;
    const step = () => {
      const progress = Math.min(1, (performance.now() - start) / duration);
      this.musicGain = from + (to - from) * progress;
      for (const channel of this.channels) this.apply(channel);
      if (progress < 1) this.duckTimer = setTimeout(step, 16);
    };
    step();
  }

  volumeFor(channel) {
    // Bells and video use the same master level, but are outside the music mix.
    const factor = this.channels.includes(channel) ? this.musicGain : 1;
    return Math.min(1, this.level * channel.weight * factor);
  }

  apply(channel) {
    const { audio, gain } = channel;
    const value = this.volumeFor(channel);
    if (audio.muted !== this.muted) audio.muted = this.muted;
    if (gain) gain.gain.value = value;
    else {
      try { audio.volume = value; } catch { /* Fixed media volume on some phones. */ }
    }
  }

  prepare(channel) {
    // On browsers with fixed media volume, mix through one shared Web Audio context.
    const { audio } = channel;
    if (!channel.gain && window.AudioContext && location.protocol !== 'file:' &&
        Math.abs(audio.volume - this.volumeFor(channel)) > .001) {
      try {
        this.context ||= new AudioContext();
        const gain = this.context.createGain();
        this.context.createMediaElementSource(audio).connect(gain).connect(this.context.destination);
        channel.gain = gain;
        this.apply(channel);
      } catch { /* Native playback is still available. */ }
    }
    if (this.context?.state === 'suspended') this.context.resume().catch(() => {});
  }

  async play(src) {
    const revision = ++this.revision;
    if (src) {
      // Rapid clicks may arrive while both channels are audible. Reuse an idle
      // channel or temporarily add one so no audible clip is cut off.
      const next = this.channels.find(c => c.audio.getAttribute('src') === src && !c.audio.paused)
        || this.channels.find(c => !c.weight) || this.addChannel();
      this.current.audio.removeAttribute('id');
      this.current = next;
      next.audio.id = this.id;
      if (next.audio.paused || next.audio.getAttribute('src') !== src) next.audio.src = src;
    }
    const target = this.current;
    const audio = target.audio;
    for (const c of this.channels) if (c !== target && !c.weight) c.audio.pause();
    this.prepare(target);
    this.notify('loading');
    if (audio.error) audio.load();
    try {
      await audio.play();
    } catch {
      if (revision === this.revision) this.failed();
      return;
    }
    if (revision !== this.revision) return;
    this.notify('playing');
    this.fadeTo(target);
  }

  fadeTo(target) {
    clearTimeout(this.timer);
    const start = performance.now();
    const initial = this.channels.map(c => [c, c.weight]);
    const step = () => {
      const progress = Math.min(1, (performance.now() - start) / 1500);
      const angle = progress * Math.PI / 2;
      for (const [c, weight] of initial) {
        // Equal-power curves also work when reversing a transition mid-fade.
        const remaining = weight * Math.cos(angle);
        c.weight = progress === 1 ? Number(c === target)
          : c === target ? Math.hypot(remaining, Math.sin(angle)) : remaining;
        this.apply(c);
        // A subsequent selection may be loading in the other channel.
        if (progress === 1 && c !== target && c !== this.current) c.audio.pause();
      }
      // Animation frames stop in background tabs, but the stream keeps playing.
      if (progress < 1) this.timer = setTimeout(step, 16);
    };
    step();
  }

  failed() {
    const previous = this.channels.filter(c => c !== this.current && !c.audio.paused && c.weight)
      .sort((a, b) => b.weight - a.weight)[0];
    this.fadeTo(previous);
    this.notify('error');
  }

  pause(reset = false) {
    ++this.revision;
    clearTimeout(this.timer);
    for (const c of this.channels) {
      c.audio.pause();
      c.weight = 0;
      this.apply(c);
      if (reset && c.audio.hasAttribute('src')) {
        c.audio.removeAttribute('src');
        c.audio.load();
      }
    }
    this.notify('paused');
  }
}
