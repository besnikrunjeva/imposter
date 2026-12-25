import { PACKS } from './words.js';
import {
  COLORS, MIN, MAX, NAME_MAX, freshState, available, imposterCount, maxImposters,
  newRound, score, cleanName, freeColor, wordInfo, TIMES, startClock, secondsLeft, toggleClock,
} from './game.js';

/* ---------- saved state ---------- */
const KEY = 'mashtruesi';
let S = freshState();
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (saved && Array.isArray(saved.players)) S = { ...S, ...saved, settings: { ...S.settings, ...saved.settings } };
  S.packs = S.packs.filter(id => PACKS.some(p => p.id === id)); // packs that no longer exist
} catch { /* unreadable save: start fresh */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private mode: play without saving */ } };

/* ---------- small helpers ---------- */
const app = document.getElementById('app'), sayBox = document.getElementById('say');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const say = t => { sayBox.textContent = t; };

function h(tag, props = {}, ...kids) {
  const [name, ...cls] = tag.split('.');
  const el = document.createElement(name);
  if (cls.length) el.className = cls.join(' ');
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'press') press(el, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'c') el.style.setProperty('--c', v);
    else if (k in el && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(Infinity).filter(k => k != null && k !== false));
  return el;
}
// Buttons act the moment the finger lifts. iPhones can swallow the click that follows a long hold.
function press(el, fn) {
  let at = null;
  const spot = e => [e.changedTouches[0].clientX, e.changedTouches[0].clientY];
  el.addEventListener('touchstart', e => { at = e.touches.length === 1 ? spot(e) : null; }, { passive: true });
  el.addEventListener('touchmove', e => { if (at && Math.hypot(spot(e)[0] - at[0], spot(e)[1] - at[1]) > 14) at = null; }, { passive: true });
  el.addEventListener('touchcancel', () => { at = null; });
  el.addEventListener('touchend', e => {
    if (!at) return;
    at = null; e.preventDefault(); // no second, delayed click on whatever comes next
    if (!el.disabled) fn(e);
  });
  el.addEventListener('click', fn); // mouse, keyboard, screen readers
}
const svg = (markup, size, box = 24) => {
  const t = document.createElement('template');
  t.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 ${box} ${box}" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true">${markup}</svg>`;
  return t.content.firstChild;
};
const cross = () => svg('<path d="M5 5L19 19M19 5L5 19"/>', 22);
const check = () => svg('<path d="M3 13L9 19L21 5" stroke-width="4"/>', 30);
const color = i => COLORS[S.players[i].color];
const main = (label, onclick, c) => h('button.main.wide', { type: 'button', press: onclick, c }, label);
const quiet = (label, onclick) => h('button.quiet', { type: 'button', press: onclick }, label);

// Text as wide as the screen, up to a limit.
const fitText = (text, max = 150, tag = 'div') => h(`${tag}.wide.fit`, { 'data-max': String(max) }, text);
function fit(root) {
  for (const el of root.querySelectorAll('.fit')) {
    const box = getComputedStyle(el.parentElement);
    const room = el.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
    el.style.fontSize = '100px';
    el.style.fontSize = Math.min(+el.dataset.max, Math.floor(1000 * room / (el.offsetWidth + 5)) / 10) + 'px';
  }
}
addEventListener('resize', () => fit(app));

// iPhones colour the strips above and below the game from these two.
const themeTag = document.querySelector('meta[name=theme-color]');
function edges(top, bottom = top) { themeTag.content = hex(top); document.documentElement.style.background = bottom; }
const paint = document.createElement('canvas').getContext('2d');
function hex(c) { paint.fillStyle = '#0b0b0b'; paint.fillStyle = c; paint.fillRect(0, 0, 1, 1); return '#' + [...paint.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v.toString(16).padStart(2, '0')).join(''); }
const BLACK = 'oklch(.13 0 0)';
if (navigator.standalone === true) {
  const size = () => {
    const tall = innerHeight >= innerWidth;
    document.documentElement.classList.toggle('ios-app', tall);
    document.documentElement.style.setProperty('--screen', `${Math.max(screen.width, screen.height)}px`);
  };
  size(); addEventListener('resize', size);
}

let leaving = null;
function show(el, { from, top = BLACK, bottom = BLACK } = {}) {
  edges(top, bottom);
  clearInterval(clockTimer);
  leaving?.remove();
  const old = leaving = app.lastElementChild;
  app.append(el);
  fit(el);
  if (!old) return el;
  old.inert = true;
  const frames = calm.matches ? [{ opacity: 0 }, { opacity: 1 }]
    : [{ clipPath: from || 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }];
  el.animate(frames, from ? { duration: 560, easing: 'cubic-bezier(.77,0,.175,1)' } : { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' })
    .finished.catch(() => {}).then(() => { old.remove(); if (leaving === old) leaving = null; });
  return el;
}

/* ---------- sound and screen ---------- */
let audio;
function tone(freq, ms, type = 'sine', gain = .12, to = freq) {
  if (!S.settings.sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + ms / 1000);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(.0001, t + ms / 1000);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + ms / 1000);
  } catch { /* no sound available */ }
}
let lock;
const stayAwake = async () => { try { lock = await navigator.wakeLock?.request('screen'); } catch { /* not allowed */ } };
const maySleep = () => { lock?.release().catch(() => {}); lock = null; };

/* ---------- start ---------- */
function start(message = '') {
  S.round = null; save(); maySleep();
  const msg = h('p.msg', { role: 'status' }, message);
  const rows = h('div.rows');
  const anyPoints = S.players.some(p => p.points);

  const draw = focus => {
    rows.replaceChildren(...S.players.map((p, i) => {
      const row = h('div.row', { c: COLORS[p.color] },
        h('button.wide', { type: 'button', 'aria-label': `Rename ${p.name}`, onclick: () => edit(row, i) }, p.name),
        anyPoints && h('span.pts', { 'aria-label': `${p.points} points` }, String(p.points)),
        h('button.x', { type: 'button', 'aria-label': `Remove ${p.name}`, press: () => { S.players.splice(i, 1); save(); msg.textContent = ''; draw(); } }, cross()));
      return row;
    }));
    if (S.players.length < MAX) rows.append(adder());
    if (focus) { rows.querySelector('.add input')?.focus(); rows.scrollTop = rows.scrollHeight; }
    info.firstChild.textContent = summary();
  };
  const field = value => h('input.wide', { type: 'text', value, maxlength: String(NAME_MAX), placeholder: 'Add player', 'aria-label': 'Player name', autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false', enterkeyhint: 'done' });

  function adder() {
    const input = field(''), c = freeColor(S.players);
    const add = () => {
      const r = cleanName(input.value, S.players);
      msg.textContent = r.error || '';
      if (r.error) return input.focus();
      S.players.push({ name: r.name, color: c, points: 0 }); save(); draw(true);
    };
    return h('form.row.add', { c: COLORS[c], novalidate: true, onsubmit: e => { e.preventDefault(); add(); } }, input, h('button', { type: 'submit' }, 'Add'));
  }
  function edit(row, i) {
    const input = field(S.players[i].name);
    const done = () => {
      const r = cleanName(input.value, S.players, i);
      msg.textContent = r.error || '';
      if (!r.error) { S.players[i].name = r.name; save(); }
      draw();
    };
    input.addEventListener('blur', done, { once: true });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') input.blur(); });
    row.firstChild.replaceWith(input); input.focus(); input.select();
  }
  const summary = () => {
    const n = S.packs.length, k = imposterCount(S);
    return `${n} ${n === 1 ? 'pack' : 'packs'}, ${k} ${k === 1 ? 'imposter' : 'imposters'}`;
  };
  const info = h('button.setup', { type: 'button', press: () => settings() }, h('span', {}, ''), h('span', {}, 'Settings'));
  const el = h('section.screen.dark', {},
    h('div.title', {}, fitText('Imposter', 90, 'h1')), rows,
    h('div.bar', {}, msg, info, main('Play', () => {
      const typed = rows.querySelector('.add input');
      if (typed?.value.trim()) return typed.form.requestSubmit();
      if (S.players.length < MIN) { msg.textContent = `Need ${MIN} players`; return typed?.focus(); }
      play();
    })));
  draw();
  show(el);
}

/* ---------- settings ---------- */
function settings() {
  const box = (label, checked, onchange, note) => h('label.opt', {}, h('input', { type: 'checkbox', checked, onchange: e => { onchange(e.target.checked); save(); } }), h('span', {}, label), note && h('small', {}, note));
  const seg = (name, value, options, set) => h('div.seg', { role: 'radiogroup', 'aria-label': name }, options.map(([v, label]) =>
    h('label', {}, h('input', { type: 'radio', name, checked: v === value, onchange: () => { set(v); save(); } }), h('span', {}, label))));
  const groups = [...new Set(PACKS.map(p => p.group))];
  const st = S.settings;
  const once = (label, done, act) => { const b = quiet(label, () => { act(); save(); b.textContent = done; b.disabled = true; }); return b; };

  show(h('section.screen.dark', {},
    h('div.title', {}, fitText('Settings', 60, 'h1')),
    h('div.scroll', {},
      groups.map(g => [h('h2.wide', {}, g), PACKS.filter(p => p.group === g).map(p => box(p.name, S.packs.includes(p.id), on => {
        S.packs = PACKS.map(x => x.id).filter(id => (id === p.id ? on : S.packs.includes(id)));
      }, String(p.words.length)))]),
      h('h2.wide', {}, 'Imposters'),
      seg('Imposters', Math.min(st.imposters, maxImposters(S.players.length)), [[0, 'Auto'], ...Array.from({ length: maxImposters(S.players.length) }, (_, i) => [i + 1, String(i + 1)])], v => { st.imposters = v; }),
      h('h2.wide', {}, 'Timer (min)'),
      seg('Timer in minutes', st.timer, TIMES.map(t => [t, t ? String(t) : 'Off']), v => { st.timer = v; }),
      h('h2.wide', {}, 'Other'),
      box('Hint for imposter', st.hint, v => { st.hint = v; }),
      box('Sound', st.sound, v => { st.sound = v; }),
      S.players.some(p => p.points) && once('Reset points', 'Points reset', () => S.players.forEach(p => { p.points = 0; })),
      S.hidden.length > 0 && once(`Restore hidden words (${S.hidden.length})`, 'Words restored', () => { S.hidden = []; }),
      !standalone() && [h('h2.wide', {}, 'Install'), h('p.note', {}, /iPhone|iPad/.test(navigator.userAgent)
        ? 'Safari > Share > Add to Home Screen'
        : 'Browser menu > Add to Home screen')]),
    h('div.bar', {}, main('Done', () => start()))));
}
const standalone = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;

/* ---------- a round ---------- */
function play() {
  S.round = newRound(S);
  if (!S.round) return start('Turn on a pack in Settings');
  save(); stayAwake(); resume();
}
function resume() { ({ pass, talk, accuse, reveal })[S.round.phase](); }
function go(phase) { S.round.phase = phase; save(); resume(); }

// Leaving a round takes two taps, so a stray touch cannot end it.
function closer() {
  let armed;
  const b = h('button.close', { type: 'button', 'aria-label': 'End game', press: () => {
    if (armed) return start();
    armed = true; b.textContent = 'End game?';
    setTimeout(() => { armed = false; b.replaceChildren(cross()); }, 2500);
  } }, cross());
  return b;
}

function pass() {
  const R = S.round, i = R.turn, p = S.players[i], c = color(i), last = i === S.players.length - 1;
  const secret = h('div.secret'), next = h('div.next');
  const label = h('span.wide', {}, 'Hold');
  const pad = h('button.pad', { type: 'button', 'aria-label': 'Hold to see your word' }, label,
    svg('<circle cx="60" cy="60" r="52" stroke-width="2" opacity=".4"/><circle class="prog" cx="60" cy="60" r="52" stroke-width="6" transform="rotate(-90 60 60)"/><circle cx="60" cy="60" r="34" fill="currentColor" stroke="none"/>', 116, 120));
  const el = h('section.screen', { c },
    closer(),
    h('div.say', {}, h('span.count', {}, `${i + 1}/${S.players.length}`),
      h('div.who', {}), next),
    secret, pad);
  const name = fitText(p.name);
  name.classList.add('who');
  el.querySelector('.who').replaceWith(name);

  // The word exists on the page only while the finger is down.
  let finger = null, timer;
  const open = () => {
    if (el.inert) return;
    secret.replaceChildren(band(i));
    el.classList.add('hold'); fit(secret); tone(170, 90, 'sine', .1, 120);
    timer = setTimeout(seen, 300);
  };
  const shut = () => {
    if (!el.classList.contains('hold')) return;
    clearTimeout(timer); finger = null;
    el.classList.remove('hold'); secret.replaceChildren();
  };
  const seen = () => {
    if (el.classList.contains('seen')) return;
    el.classList.add('seen');
    next.append(main(last ? 'Start' : 'Next', () => {
      shut();
      if (last) return go('talk');
      R.turn++; go('pass');
    }));
  };
  pad.addEventListener('pointerdown', e => { if (finger !== null) return shut(); finger = e.pointerId; try { pad.setPointerCapture(finger); } catch { /* fine */ } open(); });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(t, shut);
  pad.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); open(); } });
  pad.addEventListener('keyup', shut);
  pad.addEventListener('blur', shut);
  // Screen readers send a plain click: use it as an on/off switch.
  pad.addEventListener('click', e => { if (e.detail === 0 && !e.pointerType) el.classList.contains('hold') ? shut() : open(); });
  pad.addEventListener('contextmenu', e => e.preventDefault());
  pad.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); // no iPhone long-press gesture
  hideSecret = shut;
  show(el, { top: c, bottom: c });
  say(p.name);
}
let hideSecret = () => {};
for (const [target, type] of [[window, 'blur'], [window, 'pagehide'], [document, 'visibilitychange']]) target.addEventListener(type, () => hideSecret());
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.round) stayAwake(); });

function band(i) {
  const R = S.round, w = wordInfo(R.word);
  if (R.imposters.includes(i)) return h('div.band', {}, fitText('You are the', 90), fitText('imposter', 90), S.settings.hint && h('p', {}, `Hint: ${w.pack}`));
  return h('div.band', { lang: 'sq' }, fitText(w.w, 120), w.m && h('p', {}, w.m), w.e && h('p', {}, w.e));
}

let clockTimer;
function talk() {
  const R = S.round, c = color(R.starter), min = S.settings.timer;
  const digits = h('span.wide'), state = h('span');
  const clock = min ? h('button.clock', { type: 'button', press: () => { toggleClock(R, Date.now()); save(); tick(); } }, digits, state) : null;
  const el = h('section.screen.talk', { c }, closer(),
    h('div.say', {}, h('div.who', {}), h('p', {}, 'starts'), clock),
    h('div.bar', { c }, main('Vote', () => go('accuse'))));
  const name = fitText(S.players[R.starter].name);
  name.classList.add('who'); el.querySelector('.who').replaceWith(name);
  show(el, { top: c, bottom: c });
  say(`${S.players[R.starter].name} starts`);
  if (!min) return;
  startClock(R, min, Date.now()); save();
  let last = secondsLeft(R, Date.now());
  function tick() {
    const left = secondsLeft(R, Date.now()), paused = R.pausedMs != null;
    digits.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    state.textContent = !left ? 'Time’s up' : paused ? 'Paused' : '';
    clock.setAttribute('aria-label', `${digits.textContent} ${state.textContent || 'Pause'}`);
    el.classList.toggle('over', !left);
    if (!left) edges(BLACK);
    if (left !== last) {
      if (!left) { tone(440, 900, 'triangle', .25, 180); say('Time’s up'); } else if (left <= 10) tone(620, 60, 'sine', .12);
      last = left;
    }
    if (!left) clearInterval(clockTimer);
  }
  tick(); clockTimer = setInterval(tick, 200);
}

function accuse() {
  const R = S.round, need = R.imposters.length, chosen = [];
  const msg = h('p.msg', { role: 'status' });
  const picks = S.players.map((p, i) => h('button.pick.wide', { type: 'button', c: color(i), 'aria-pressed': 'false', press: () => {
    const at = chosen.indexOf(i);
    if (at >= 0) chosen.splice(at, 1); else { chosen.push(i); if (chosen.length > need) chosen.shift(); }
    picks.forEach((b, j) => b.setAttribute('aria-pressed', String(chosen.includes(j))));
    msg.textContent = '';
  } }, h('span', {}, p.name), check()));
  const list = h(picks.length > 7 ? 'div.rows.two' : 'div.rows', {}, picks);
  const done = accused => { R.accused = accused; R.guessed = []; R.fresh = true; go('reveal'); };
  show(h('section.screen.dark', {}, closer(),
    h('h1.head.wide', {}, need === 1 ? 'Who?' : `Pick ${need}`), list,
    h('div.bar', {}, msg, main('Reveal', () => {
      if (chosen.length < need) { msg.textContent = `Pick ${need}`; return; }
      done([...chosen]);
    }), quiet('No vote', () => done([])))));
}

function reveal() {
  const R = S.round;
  if (R.fresh && R.accused.length) {
    R.fresh = false; save();
    show(h('section.screen.dark.wait', {}, R.accused.map(i => fitText(S.players[i].name + '?', 96))));
    tone(70, 1300, 'sine', .25, 55);
    const mine = R;
    return setTimeout(() => { if (S.round === mine) result(true); }, calm.matches ? 700 : 1400);
  }
  result(false);
}

function result(dramatic) {
  const R = S.round, imp = R.imposters, w = wordInfo(R.word);
  const caught = imp.filter(i => R.accused.includes(i)), all = caught.length === imp.length;
  const verdict = all ? 'Caught' : caught.length ? `Caught ${caught.length} of ${imp.length}` : 'Got away';
  const grid = h('div.pts-grid');
  const drawPoints = () => {
    const add = score(R, R.accused, R.guessed, S.players.length);
    grid.replaceChildren(...S.players.map((p, i) => h('div', { c: color(i) }, h('span', {}, p.name), h('span', {}, `${p.points + add[i]}${add[i] ? ` (+${add[i]})` : ''}`))));
  };
  const finish = then => {
    score(R, R.accused, R.guessed, S.players.length).forEach((x, i) => { S.players[i].points += x; });
    S.round = null; save(); then();
  };
  const hide = quiet('Hide this word', () => {
    const at = S.hidden.indexOf(R.word);
    if (at < 0) S.hidden.push(R.word); else S.hidden.splice(at, 1);
    save(); hide.textContent = at < 0 ? 'Hidden. Undo' : 'Hide this word';
  });
  drawPoints();
  const el = h('section.screen.dark', {},
    h('div.res', {},
      imp.map((i, k) => h('div.guilty', { c: color(i) },
        k === 0 && h('h1.wide.verdict', {}, verdict),
        fitText(S.players[i].name, [150, 84, 56][imp.length - 1]),
        k === imp.length - 1 && h('p', {}, imp.length === 1 ? 'was the imposter' : 'were the imposters'),
        caught.includes(i) && h('label.opt', {}, h('input', { type: 'checkbox', checked: R.guessed.includes(i), onchange: e => {
          R.guessed = e.target.checked ? [...R.guessed, i] : R.guessed.filter(x => x !== i); save(); drawPoints();
        } }), h('span', {}, 'Guessed the word (+1)')))),
      h('div.word', {}, fitText(w.w, 54, 'h2'), w.m && h('p', {}, w.m), hide),
      grid),
    h('div.bar', {}, main('Next round', () => finish(play)), quiet('Players', () => finish(start))));
  show(el, { top: color(imp[0]), from: dramatic ? 'inset(50% 0)' : undefined });
  if (dramatic) tone(all ? 220 : 110, 600, 'triangle', .22, all ? 440 : 55);
  say(`${verdict} ${imp.map(i => S.players[i].name).join(', ')}. ${w.w}.`);
}

/* ---------- go ---------- */
await Promise.race([Promise.all([document.fonts.load('900 20px Wide'), document.fonts.load('600 20px Text')]), new Promise(r => setTimeout(r, 1500))]).catch(() => {});
if (S.round && wordInfo(S.round.word) && S.round.imposters.every(i => S.players[i])) { stayAwake(); resume(); } else start();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
