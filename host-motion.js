'use strict';

// Read the clocks of the actual media elements, including both sides of a fade.
// No second player, audio graph or independent animation clock is needed.
function animateHosts(music, alertPlayer, reducedMotion) {
  const cams = document.querySelector('.cams');
  const boar = cams.querySelector('#boarNod'), hydrant = cams.querySelector('#hydrantRock');
  const hatL = cams.querySelector('#boarPom'), hatR = cams.querySelector('#hydrantPom');

  // BPM and first beat (seconds) in each 16-second stream clip.
  const tracks = {
    'recap/cut-02.mp3': { bpm: 135, first: .030, intro: 6.68 },
    'recap/cut-10.mp3': { bpm: 110, first: .205 },
    'recap/cut-03.mp3': { bpm: 130, first: 0, intro: .92 },
    'recap/cut-06.mp3': { bpm: 120, first: .485 },
    'recap/cut-04.mp3': { bpm: 143, first: .115 }
  };
  // The short alerts include pauses and spoken lines. Only mark audible accents.
  const alerts = {
    'alerts/kitchen.mp4': [.07, .40, .77, 1.18, 1.57, 1.93, 2.25, 2.61, 3.03, 3.37],
    'alerts/loft.mp4': [.30, 1.41, 1.82, 2.23],
    'alerts/mushroom.mp4': [.52, .88, 1.25, 1.62, 1.99, 2.36, 2.73, 3.10],
    'alerts/ok.mp4': [.53, 1.13],
    'alerts/cat.mp4': [.18, .58, .98, 1.38, 1.78, 2.18, 2.58, 2.98],
    'alerts/summer.mp4': [.14, 1.15, 2.15, 3.15],
    'alerts/studio.mp4': [.45, .82, 1.22, 2.80],
    'alerts/rock.mp4': [.02, .58, 1.19, 1.80, 2.39, 2.99],
    'alerts/lights.mp4': [.54, 1.10, 1.67, 2.23, 2.80]
  };

  let frame = 0, last = 0, nod = 0, rock = 0, pomL = 0, pomR = 0;
  function pose() {
    boar.setAttribute('transform', `translate(0 ${6 + 15 * nod}) rotate(${6 * nod} 470 554)`);
    hydrant.setAttribute('transform', `translate(0 ${5 * nod}) rotate(${7 * rock} 590 1240)`);
    hatL.setAttribute('transform', `rotate(${pomL} 280 271)`);
    hatR.setAttribute('transform', `rotate(${pomR} 801 783)`);
  }
  function rest() {
    cancelAnimationFrame(frame);
    frame = last = nod = rock = pomL = pomR = 0;
    pose();
  }

  const playing = media => !media.paused && !media.muted && media.readyState >= 3;
  function dance(now) {
    const dt = Math.min(64, now - last);
    last = now;
    let dip = 0, sway = 0, weight = 0, active = false;
    for (const channel of music.channels) {
      const {audio} = channel;
      if (!playing(audio)) continue;
      const track = tracks[audio.getAttribute('src')];
      if (!track) continue; // Purring and chimes have no dance cues.
      active = true;
      const t = audio.currentTime;
      const beat = (t - track.first) * track.bpm / 60;
      const mix = channel.weight ** 2 * music.musicGain;
      const strength = mix * (t < track.intro ? .55 : 1);
      const side = Math.cos(Math.PI * beat);
      // Settle into each downbeat, with a lighter nod on alternate beats.
      dip += strength * (side * side * (.96 + .26 * side) - .28);
      sway += strength * side;
      weight += mix;
    }
    if (playing(alertPlayer)) {
      const hits = alerts[alertPlayer.getAttribute('src')?.split('?')[0]];
      const t = alertPlayer.currentTime;
      if (hits) {
        active = true;
        weight += 1;
        hits.forEach((hit, i) => {
          const distance = Math.abs(t - hit);
          if (distance < .20) dip += .9 * Math.cos(distance * Math.PI / .4) ** 2;
          if (distance < .36) sway += (i % 2 ? -.88 : .88) * Math.cos(distance * Math.PI / .72) ** 2;
        });
      }
    }
    // Ease abrupt cuts. The two soft pompoms trail the heavier subjects.
    const follow = 1 - Math.exp(-dt / 33);
    const trail = 1 - Math.exp(-dt / 100);
    nod += (dip / Math.max(1, weight) - nod) * follow;
    rock += (sway / Math.max(1, weight) - rock) * follow;
    pomL += (13 * nod - 5 * rock - pomL) * trail;
    pomR += (-13 * rock + 5 * nod - pomR) * trail;
    if (!active && Math.abs(pomL) + Math.abs(pomR) + Math.abs(nod) + Math.abs(rock) < .04) {
      rest();
      return;
    }
    pose();
    frame = requestAnimationFrame(dance);
  }

  // Keep the original photograph until the empty studio is available.
  const studio = new Image();
  function wake() {
    if (reducedMotion.matches || document.hidden) return rest();
    if (!studio.src) studio.src = 'studio.webp';
    if (!studio.naturalWidth) return;
    cams.classList.add('layered');
    if (!frame) frame = requestAnimationFrame(dance);
  }
  studio.onload = wake;
  document.addEventListener('playing', wake, true);
  document.addEventListener('visibilitychange', wake);
  reducedMotion.addEventListener('change', wake);
  wake();
  return () => {
    rest();
    studio.onload = null;
    document.removeEventListener('playing', wake, true);
    document.removeEventListener('visibilitychange', wake);
    reducedMotion.removeEventListener('change', wake);
  };
}
