'use strict';

// Set this to the final video URL when the greetings are ready.
const greetingVideo = '';

const songs = {
  lullaby: ['Антиколыбельная', 'Лжедмитрий IV, DEEP-EX-SENSE, Сны Саламандры'],
  ghosts: ['Призраки настоящего', 'Лжедмитрий IV, ТЕППО, DEEP-EX-SENSE'],
  gills: ['Жабры', 'Lodoss, DEEP-EX-SENSE'],
  summer: ['Песнь о лете', 'DEEP-EX-SENSE'],
  sight: ['Когда лучше не видеть', 'Sagath, Лжедмитрий IV']
};

const chapters = [
  { label: 'Итоги 2026', theme: 'ink', music: 'lullaby', file: 'cut-01.mp3' },
  {
    label: 'Релизы', theme: 'rose', music: 'ghosts', file: 'cut-02.mp3',
    intro: 'В 2026 году вы выпустили',
    headline: '<em>5</em> треков',
    note: 'Среди них — фиты с',
    list: ['Sagath', 'ТЕППО', 'Lodoss', 'Сны Саламандры']
  },
  {
    label: 'Города', theme: 'flare', music: 'gills', file: 'cut-03.mp3',
    intro: 'Вы звучали по всей России.',
    headline: 'Особенно<br><em>громко</em>',
    list: ['Санкт-Петербург', 'Москва', 'Нижний Новгород', 'Казань', 'Екатеринбург', 'Новосибирск', 'Красноярск']
  },
  {
    label: 'Впервые', theme: 'berry', music: 'summer', file: 'cut-04.mp3',
    intro: 'Впервые вы звучали в',
    headline: 'Нижнем<br>Новгороде<br><em>и Казани</em>',
    art: 'route'
  },
  {
    label: 'Ожидание', theme: 'ink', music: 'sight', file: 'cut-05.mp3',
    headline: 'Вас <em>очень</em><br>ждали в…',
    list: ['Краснодаре', 'Ростове', 'Воронеже', 'Калининграде', 'Иркутске'],
    punchline: 'ДА ВЕЗДЕ!'
  },
  {
    label: 'Что скрывает лес', theme: 'rose', music: 'lullaby', file: 'cut-06.mp3',
    intro: 'Самый необычный перформанс на треке',
    headline: 'Что<br>скрывает<br><em>лес</em>',
    note: 'в Новосибирске',
    art: 'forest'
  },
  {
    label: 'Стена смерти', theme: 'flare', music: 'gills', file: 'cut-07.mp3',
    intro: 'А ещё благодаря вам стены «Виновницы» узнали, что такое',
    headline: 'Стена<br><em>смерти</em>',
    art: 'wall'
  },
  {
    label: 'На ручки', theme: 'berry', music: 'ghosts', file: 'cut-08.mp3',
    intro: 'А ещё…',
    headline: 'Дима не<br>прыгнул<br><em>на ручки :(</em>',
    art: 'hands'
  },
  {
    label: 'Кроссовок', theme: 'ink', music: 'summer', file: 'cut-09.mp3',
    intro: 'А у Толи не украли',
    headline: '<em>кроссовок</em>',
    art: 'shoes'
  }
];

const illustrations = {
  route: `<svg viewBox="0 0 500 440">
    <path class="line" d="M118 189C118 247 302 122 360 73S238 33 236 103C234 206 467 219 432 339C404 448 204 305 139 359" />
    <g class="pin" transform="translate(29 9) rotate(-11 90 190)"><path d="M90 207Q11 124 11 83A79 79 0 1 1 169 83Q169 124 90 207Z"/><circle cx="90" cy="83" r="36"/></g>
    <g class="pin" transform="translate(232 164) rotate(15 90 190)"><path d="M90 207Q11 124 11 83A79 79 0 1 1 169 83Q169 124 90 207Z"/><circle cx="90" cy="83" r="36"/></g>
    <use href="#spark" x="64" y="311" width="87" height="87"/>
  </svg>`,
  forest: `<div class="record"></div>
    <img class="photo" src="recap/novosibirsk.webp" width="1080" height="931"
      alt="Перформанс в Новосибирске. Артист в маске и красном венке под розовым светом сцены.">
    <svg class="star" aria-hidden="true"><use href="#spark"/></svg>`,
  wall: `<svg viewBox="0 0 500 500">
    <path class="burst" d="M240 105 325 4 315 138 480 53 391 231 495 244 402 299 490 394 335 365 348 486 252 397 201 480 169 363 17 443 98 283 7 257 102 210 40 100 183 135 162 15Z"/>
    <use href="#bolt" x="115" y="67" width="260" height="367"/>
  </svg>`,
  hands: '<div class="record"></div><svg class="puppets" viewBox="0 0 600 600"><use href="#duo"/></svg><svg class="star"><use href="#spark"/></svg>',
  shoes: `<svg viewBox="154 664 613 490">
    <defs>
      <path id="pair" d="M201 988L248 862 271 792 279 738 298 730 314 715 334 716Q357 740 385 730L409 707 427 770 445 743 474 733 486 706 513 755 523 776 516 802 547 799 592 841Q651 862 635 915L663 964 690 1006 747 1026 700 1019Q733 1110 630 1108C545 1111 475 1041 434 1001Q407 1046 481 1090L424 1061 376 1018C302 1082 210 1081 201 988Z"/>
      <clipPath id="shoe-cut"><use href="#pair"/></clipPath>
    </defs>
    <use href="#pair" stroke-width="19" stroke="currentColor" stroke-linejoin="round"/>
    <image href="recap/finale.webp" width="904" height="1280" clip-path="url(#shoe-cut)"/>
  </svg>`
};

const $ = id => document.getElementById(id);
const slides = $('slides');
const cover = slides.querySelector('.cover');
const footer = document.querySelector('footer');
const music = $('music');
const sound = $('sound');
const volume = $('volume');
const greetingPlayer = $('greetingPlayer');
const greetingClip = $('greetingClip');
const play = $('play');
const last = chapters.length - 1;
let page = 0;
let started = false;
let paused = false;
const volumeKey = 'lzheogonyok.recap.volume';
let lastVolume = 80;
let volumeGain;

function setVolume(percent, remember = true) {
  if (percent > 0) lastVolume = percent;
  music.muted = percent === 0;
  if (volumeGain) volumeGain.gain.value = percent / 100;
  else {
    try { music.volume = percent / 100; } catch { /* Try Web Audio on playback. */ }
  }
  volume.value = percent;
  volume.style.setProperty('--fill', percent + '%');
  volume.setAttribute('aria-valuetext', percent + '%');
  $('volumeText').textContent = percent + '%';
  if (remember) {
    try {
      localStorage.setItem(volumeKey, JSON.stringify({ level: lastVolume, muted: music.muted }));
    } catch { /* Private storage may be disabled. */ }
  }
  refreshPlayer();
}

// Some mobile browsers keep HTMLMediaElement.volume fixed at 1.
function prepareVolume() {
  const level = volume.valueAsNumber / 100;
  if (!volumeGain && Math.abs(music.volume - level) > .001 && window.AudioContext && location.protocol !== 'file:') {
    try {
      const context = new AudioContext();
      const gain = context.createGain();
      gain.gain.value = level;
      context.createMediaElementSource(music).connect(gain).connect(context.destination);
      volumeGain = gain;
    } catch { /* Keep native playback available. */ }
  }
  if (volumeGain?.context.state === 'suspended') volumeGain.context.resume().catch(() => {});
}

const progress = chapters.map(({ label }, index) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label', (index + 1) + '. ' + label);
  button.title = label;
  button.addEventListener('click', () => go(index));
  $('progress').append(button);
  return button;
});

function refreshPlayer() {
  const playing = !music.paused;
  play.classList.toggle('on', playing);
  play.setAttribute('aria-label', playing ? 'Пауза' : 'Воспроизвести');
  if (!started) return;
  sound.classList.remove('preview');
  sound.setAttribute('aria-label', 'Звук');
  sound.setAttribute('aria-pressed', String(!music.muted));
  sound.title = music.muted ? 'Включить звук' : 'Выключить звук';
  document.querySelector('.brand').href = music.muted ? 'index.html#silent' : 'index.html';
}

function startAudio() {
  prepareVolume();
  music.play().catch(error => {
    // Rapid navigation cancels play() on the previous source.
    if (error.name !== 'AbortError') refreshPlayer();
  });
}

function changeTrack({ file, music: key }) {
  music.pause();
  music.src = 'recap/' + file;
  [$('track').textContent, $('artist').textContent] = songs[key];
  if (!paused) startAudio();
  refreshPlayer();
}

function chapterView({ intro, headline, note, list, art, punchline }) {
  const section = document.createElement('section');
  section.className = 'chapter';
  const copy = document.createElement('div');
  copy.className = 'copy';
  copy.innerHTML = (intro ? '<p>' + intro + '</p>' : '') +
    '<h2>' + headline + '</h2>' + (note ? '<p>' + note + '</p>' : '');
  section.append(copy);

  if (list) {
    const names = document.createElement('ul');
    names.className = 'names';
    list.forEach((name, index) => {
      const item = document.createElement('li');
      item.textContent = name;
      item.style.animationDelay = (120 + index * 74) + 'ms';
      names.append(item);
    });
    section.append(names);
  } else {
    const sticker = document.createElement('div');
    sticker.className = 'sticker ' + art;
    if (art !== 'forest') sticker.setAttribute('aria-hidden', 'true');
    sticker.innerHTML = illustrations[art];
    section.append(sticker);
  }
  if (punchline) {
    const line = document.createElement('strong');
    line.className = 'punchline';
    line.textContent = punchline;
    section.append(line);
  }
  if (page === last) {
    const links = document.createElement('div');
    links.className = 'end-links';
    if (greetingVideo) {
      links.innerHTML = '<button class="primary" id="greetings">Поздравления <svg aria-hidden="true"><use href="#arrow"/></svg></button>';
      links.querySelector('#greetings').addEventListener('click', openGreetings);
    } else {
      links.classList.add('coming');
      links.innerHTML = '<span>Скоро здесь будут видеопоздравления</span>';
    }
    const restart = document.createElement('button');
    restart.id = 'restart';
    restart.textContent = 'Сначала';
    restart.addEventListener('click', () => go(0));
    links.append(restart);
    section.append(links);
  }
  return section;
}

function openGreetings() {
  music.pause();
  greetingPlayer.showModal();
  greetingClip.src = greetingVideo;
  greetingClip.volume = volume.valueAsNumber / 100 || lastVolume / 100;
  greetingClip.muted = music.muted;
  greetingClip.play().catch(() => { /* Native play controls remain available. */ });
}
greetingPlayer.addEventListener('close', () => {
  greetingClip.pause();
  if (!paused && !document.hidden) startAudio();
});

function go(index) {
  if (index < 0 || index > last || (started && page === index)) return;
  page = index;
  const chapter = chapters[page];
  document.body.dataset.page = page;
  document.body.dataset.theme = chapter.theme;
  progress.forEach((button, i) => {
    button.classList.toggle('passed', i < page);
    if (i === page) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  $('counter').textContent = String(page + 1).padStart(2, '0') + ' / ' + String(chapters.length).padStart(2, '0');
  $('next').hidden = page === last;
  footer.hidden = !page;
  slides.replaceChildren(page ? chapterView(chapter) : cover);
  started = true;
  paused = false;
  changeTrack(chapter);
}

for (const event of ['play', 'pause', 'volumechange', 'error']) music.addEventListener(event, refreshPlayer);
volume.addEventListener('input', () => {
  setVolume(volume.valueAsNumber);
  if (started) prepareVolume();
});
play.addEventListener('click', () => {
  paused = !music.paused;
  if (paused) music.pause();
  else {
    if (music.muted) setVolume(lastVolume);
    startAudio();
  }
});
sound.addEventListener('click', () => {
  if (!started) {
    if (music.muted) setVolume(lastVolume);
    go(0);
    return;
  }
  setVolume(music.muted ? lastVolume : 0);
  if (!music.muted && music.paused) {
    paused = false;
    startAudio();
  }
  refreshPlayer();
});

$('open').addEventListener('click', () => go(1));
$('next').addEventListener('click', () => go(page + 1));
$('prev').addEventListener('click', () => go(page - 1));
document.addEventListener('keydown', event => {
  if (event.target === volume || greetingPlayer.open) return;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight') go(page + 1);
  else if (event.key === 'ArrowLeft') go(page - 1);
  else if (event.key === 'Home') go(0);
  else if (event.key === 'End') go(last);
  else if (event.key === ' ' && event.target === document.body) go(page + 1);
  else return;
  event.preventDefault();
});

let down;
slides.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || event.target.closest('a,button')) return;
  down = { x: event.clientX, y: event.clientY, id: event.pointerId };
  slides.setPointerCapture(event.pointerId);
});
slides.addEventListener('pointercancel', () => { down = null; });
slides.addEventListener('pointerup', event => {
  if (!down || down.id !== event.pointerId) return;
  const dx = event.clientX - down.x;
  const dy = event.clientY - down.y;
  down = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > 1.25 * Math.abs(dy)) {
    go(page + (dx < 0 ? 1 : -1));
  } else if (Math.hypot(dx, dy) < 10) {
    go(page + (page && event.clientX < innerWidth * .32 ? -1 : 1));
  }
});

document.addEventListener('visibilitychange', () => {
  if (greetingPlayer.open) {
    if (document.hidden) greetingClip.pause();
    return;
  }
  if (document.hidden) music.pause();
  else if (started && !paused) startAudio();
});
window.addEventListener('pagehide', () => { music.pause(); greetingClip.pause(); });
progress[0].setAttribute('aria-current', 'step');
try {
  const saved = JSON.parse(localStorage.getItem(volumeKey));
  if (Number.isInteger(saved?.level) && saved.level > 0 && saved.level <= 100) {
    lastVolume = saved.level;
    volume.value = saved.muted ? 0 : lastVolume;
  }
} catch { /* Use the default when storage is unavailable. */ }
if (location.hash === '#silent') volume.value = 0;
setVolume(volume.valueAsNumber, false);
