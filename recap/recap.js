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

function mountRecap(streamMusic) {
  document.body.insertAdjacentHTML('afterbegin', `
  <svg class="symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <symbol id="arrow" viewBox="0 0 32 24">
        <path d="M2 12h27M19 2l10 10-10 10"/>
      </symbol>
      <symbol id="spark" viewBox="0 0 100 100">
        <path d="M43 1h14l-3 33L78 9l10 10-25 24 35-3v16l-34-3 26 24-11 11-24-25 3 35H42l3-35-24 27L10 79l26-25-35 4V41l35 3L9 21l11-11 25 25z"/>
      </symbol>
      <symbol id="flame" viewBox="0 0 44 48">
        <path d="M16 46C0 41 0 26 10 15c-1 6 1 9 4 11C13 16 29 11 22 0c11 4 16 14 12 25 3-2 5-6 5-8 8 15-2 27-13 29 6-6 4-13-2-17 1 6-10 9-8 17Z"/>
      </symbol>
      <!-- Both cutouts use the stream's 1254 × 1254 camera image. -->
      <image id="holiday-hosts" href="holiday-hosts.webp" width="1254" height="1254"/>
      <path id="boar" d="M187 593Q213 517 273 421
        C178 425 156 306 246 285C223 191 272 83 350 45
        Q387 3 420 5Q461 4 507 18Q594 7 638 62Q700 76 737 124
        Q773 90 810 83Q824 174 777 219L830 286
        Q878 239 913 290Q958 353 905 411Q874 511 893 605
        Q891 623 864 623H216Q182 619 187 593Z"/>
      <path id="hydrant" clip-rule="evenodd" fill-rule="evenodd"
        d="M444 832Q398 721 504 670Q531 633 559 630L705 630
        Q790 661 825 793C893 796 899 903 823 911Q775 914 756 867
        V908H717V938H745V954H788L807 982H824V1012H803
        Q797 1156 755 1156Q735 1155 718 1135V1238H742V1250H441V1238H461V1138
        Q441 1160 417 1154Q380 1142 377 1012H358V983H378L391 954H441V939H461V909
        H423V889Q400 878 425 859V840Z
        M386 1020Q391 1144 424 1145Q448 1148 460 1105V1058H437V1043H404Z
        M720 1055V1104Q736 1153 761 1145Q790 1136 793 1020L783 1043H741V1055Z"/>
      <clipPath id="cut-boar"><use href="#boar"/></clipPath>
      <clipPath id="cut-hydrant"><use href="#hydrant"/></clipPath>
      <symbol id="duo" viewBox="0 0 600 600">
        <g transform="translate(428 336) rotate(9) scale(.52) translate(-616 -943)">
          <use href="#hydrant" fill="#fff9eb" stroke="#fff9eb" stroke-width="30" stroke-linejoin="round"/>
          <use href="#holiday-hosts" clip-path="url(#cut-hydrant)"/>
        </g>
        <g transform="translate(193 260) rotate(-9) scale(.45) translate(-558 -313)">
          <use href="#boar" fill="#fff9eb" stroke="#fff9eb" stroke-width="34" stroke-linejoin="round"/>
          <use href="#holiday-hosts" clip-path="url(#cut-boar)"/>
        </g>
      </symbol>
      <symbol id="bolt" viewBox="0 0 100 140">
        <path d="M97 1 11 66 46 70 0 139 91 54 58 54Z"/>
      </symbol>
    </defs>
  </svg>
  <div class="backdrop" aria-hidden="true"></div>
  <main>
    <nav id="progress" aria-label="Страницы распаковки"></nav>
    <header>
      <a class="brand" href="./index.html" aria-label="Вернуться к началу стрима">
        <svg aria-hidden="true"><use href="#flame"/></svg>ЛЖЕОГОНЁК
      </a>
      <div class="tools" role="group" aria-label="Управление звуком">
        <span id="volumeText" aria-hidden="true">80%</span>
        <input type="range" id="volume" aria-label="Громкость музыки" min="0" max="100" step="1" value="80">
        <button class="round preview" id="sound" aria-label="Включить звук" title="Включить звук">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 9h4l5-4v14l-5-4H3Z" fill="currentColor" stroke="none"/>
            <path class="waves" d="M15.5 8.5a5 5 0 0 1 0 7M18 5a9 9 0 0 1 0 14"/>
            <path class="cross" d="m16 10 5 5m0-5-5 5"/>
          </svg>
        </button>
      </div>
    </header>
    <div id="slides" aria-live="polite" aria-atomic="true">
      <section class="cover">
        <div class="cover-copy">
          <p class="artists">DEEP-EX-SENSE <span>×</span> Лжедмитрий IV</p>
          <h1>Итоги <strong>2026</strong></h1>
        </div>
        <div class="art" aria-hidden="true">
          <div class="record"></div>
          <svg class="puppets" viewBox="0 0 600 600"><use href="#duo"/></svg>
          <svg class="star" viewBox="0 0 100 100"><use href="#spark"/></svg>
          <svg class="bolt" viewBox="0 0 100 140"><use href="#bolt"/></svg>
          <svg class="scribble" viewBox="0 0 500 110">
            <path d="M22 84Q150 3 469 13 215 20 101 86 264 37 396 44 274 57 239 81"/>
          </svg>
        </div>
        <button id="open" class="primary">Распаковать <svg aria-hidden="true"><use href="#arrow"/></svg></button>
      </section>
    </div>
    <footer hidden>
      <div class="now">
        <button id="play" class="round" aria-label="Пауза">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path class="play" d="M6 3 21 12 6 21Z"/>
            <path class="pause" d="M5 4h5v16H5zm9 0h5v16h-5z"/>
          </svg>
        </button>
        <div class="metadata"><strong id="track"></strong><span id="artist"></span></div>
      </div>
      <nav class="steps" aria-label="Листать страницы">
        <button id="prev" class="round" aria-label="Назад"><svg aria-hidden="true"><use href="#arrow"/></svg></button>
        <span id="counter"></span>
        <button id="next" class="round" aria-label="Дальше"><svg aria-hidden="true"><use href="#arrow"/></svg></button>
      </nav>
    </footer>
  </main>
  <dialog id="greetingPlayer" aria-label="Новогодние поздравления">
    <form method="dialog"><button aria-label="Закрыть видео">Закрыть ×</button></form>
    <video id="greetingClip" controls playsinline preload="none"></video>
  </dialog>
  `);

  const $ = id => document.getElementById(id);
  const slides = $('slides');
  const cover = slides.querySelector('.cover');
  const footer = document.querySelector('footer');
  const music = streamMusic || new MusicCrossfade($('music'), refreshPlayer);
  if (streamMusic) {
    music.id = 'music';
    music.onChange = refreshPlayer;
  }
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

  function setVolume(percent, remember = true) {
    if (percent > 0) lastVolume = percent;
    music.setVolume(percent / 100);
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

  function changeTrack({ file, music: key }) {
    [$('track').textContent, $('artist').textContent] = songs[key];
    music.play('recap/' + file);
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
    if (!paused && !document.hidden) music.play();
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

  volume.addEventListener('input', () => {
    setVolume(volume.valueAsNumber);
  });
  play.addEventListener('click', () => {
    paused = !music.paused;
    if (paused) music.pause();
    else {
      if (music.muted) setVolume(lastVolume);
      music.play();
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
      music.play();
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
    else if (started && !paused) music.play();
  });
  window.addEventListener('pagehide', () => { music.pause(); greetingClip.pause(); });
  // An explicit transition from the stream takes precedence over a previous visit.
  if (streamMusic) {
    setVolume(Math.round(music.level * 100));
    go(0);
    $('open').focus({ preventScroll: true });
    return;
  }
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
}
