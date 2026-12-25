import { PACKS } from './words.js';

export const MIN = 3, MAX = 12, NAME_MAX = 14;
// A starting imposter is weighted down, never to zero: otherwise starting would prove innocence.
const STARTER_WEIGHT = 0.35;

export const COLORS = [
  'oklch(.78 .19 145)', 'oklch(.76 .17 55)', 'oklch(.74 .14 235)', 'oklch(.86 .17 98)',
  'oklch(.74 .17 350)', 'oklch(.72 .15 300)', 'oklch(.8 .12 190)', 'oklch(.7 .19 28)',
  'oklch(.9 .19 122)', 'oklch(.9 .005 260)', 'oklch(.84 .08 20)', 'oklch(.7 .1 262)',
];

export const freshState = () => ({
  players: [],
  packs: PACKS.filter(p => p.on).map(p => p.id),
  used: [], hidden: [],
  settings: { imposters: 0, hint: true, timer: 3, sound: true }, // imposters 0 = suggested
  round: null,
});

export const suggested = n => (n >= 10 ? 3 : n >= 7 ? 2 : 1);
export const maxImposters = n => Math.max(1, Math.min(3, Math.floor((n - 1) / 2)));
export const imposterCount = s => Math.min(s.settings.imposters || suggested(s.players.length), maxImposters(s.players.length));

// Uniform whole number below n, without modulo bias.
export function rnd(n) {
  const limit = Math.floor(2 ** 32 / n) * n, a = new Uint32Array(1);
  do crypto.getRandomValues(a); while (a[0] >= limit);
  return a[0] % n;
}

export const wordInfo = w => {
  for (const p of PACKS) { const x = p.words.find(x => x.w === w); if (x) return { ...x, pack: p.name }; }
};

export const available = s => {
  const hidden = new Set(s.hidden);
  return PACKS.filter(p => s.packs.includes(p.id)).flatMap(p => p.words.map(x => x.w)).filter(w => !hidden.has(w));
};

export function newRound(s) {
  const n = s.players.length, all = available(s);
  if (!all.length) return null;
  const used = new Set(s.used);
  let pool = all.filter(w => !used.has(w));
  if (!pool.length) {
    const last = s.used.at(-1);
    s.used = s.used.filter(w => !all.includes(w));
    pool = all.length > 1 ? all.filter(w => w !== last) : all;
  }
  const word = pool[rnd(pool.length)];
  s.used.push(word);

  const seats = [...Array(n).keys()], imposters = [];
  for (let k = imposterCount(s); k > 0; k--) imposters.push(...seats.splice(rnd(seats.length), 1));
  imposters.sort((a, b) => a - b);

  const weights = s.players.map((_, i) => (imposters.includes(i) ? STARTER_WEIGHT * 1000 : 1000));
  let roll = rnd(weights.reduce((a, b) => a + b)), starter = 0;
  while (roll >= weights[starter]) roll -= weights[starter++];

  return { word, imposters, starter, phase: 'pass', turn: 0 };
}

// Talking time in minutes; 0 is no timer. The end time is stored, so a locked phone does not slow it.
export const TIMES = [0, 1, 2, 3, 5];
export function startClock(r, minutes, now) {
  if (r.endsAt == null && r.pausedMs == null) r.endsAt = now + minutes * 60000;
}
const msLeft = (r, now) => Math.max(0, r.pausedMs ?? r.endsAt - now);
export const secondsLeft = (r, now) => Math.ceil(msLeft(r, now) / 1000);
export function toggleClock(r, now) {
  const left = msLeft(r, now);
  if (!left) return;
  if (r.pausedMs == null) { r.pausedMs = left; r.endsAt = null; } else { r.endsAt = now + left; r.pausedMs = null; }
}

export function score({ imposters }, accused, guessed, count) {
  const caught = imposters.filter(i => accused.includes(i));
  return Array.from({ length: count }, (_, i) => {
    if (!imposters.includes(i)) return caught.length;
    if (!caught.includes(i)) return 2;
    return guessed.includes(i) ? 1 : 0;
  });
}

export function cleanName(raw, players, self = -1) {
  const name = raw.replace(/\s+/g, ' ').trim().slice(0, NAME_MAX).trim();
  if (!name) return { error: 'Type a name' };
  const key = name.toLocaleLowerCase('sq');
  if (players.some((p, i) => i !== self && p.name.toLocaleLowerCase('sq') === key)) return { error: 'Name taken' };
  return { name };
}

export const freeColor = players => COLORS.findIndex((_, i) => !players.some(p => p.color === i));
