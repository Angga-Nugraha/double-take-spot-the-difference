// Game state and rules: levels, timer, scoring, hints, win and lose.

import { LEVELS } from './levels.js';
import { dist2 } from './rng.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANEL_W = 600;
export const PANEL_H = 560;
export const PANELS = [
  { x: 24, y: 142, label: 'ORIGINAL' },
  { x: 656, y: 142, label: 'CHANGED' },
];

const SAVE_KEY = 'double-take-progress-v1';

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) { /* private mode: play without saving */ }
  return { unlocked: 1, best: 0, cleared: [] };
}

function storeSave(save) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (err) { /* ignore */ }
}

export function createGame() {
  const save = loadSave();
  return {
    screen: 'menu',           // menu | playing | paused | clear | over | campaign
    levelIdx: 0,
    found: new Set(),
    timeLeft: 0,
    elapsed: 0,
    score: 0,
    levelScore: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: 3,
    hintIdx: -1,
    hintUntil: 0,
    flashes: [],              // wrong-click marks {panel, x, y, until}
    particles: [],            // celebration sparks {panel, x, y, vx, vy, born, hue}
    message: '',
    messageUntil: 0,
    stars: 0,
    now: 0,
    frozen: false,
    save,
  };
}

export function levelOf(g) { return LEVELS[g.levelIdx]; }
export function remaining(g) { return levelOf(g).diffs.length - g.found.size; }

export function startLevel(g, idx, keepScore) {
  g.levelIdx = idx;
  g.screen = 'playing';
  g.found = new Set();
  g.timeLeft = LEVELS[idx].time;
  g.elapsed = 0;
  g.combo = 0;
  g.bestCombo = 0;
  g.mistakes = 0;
  g.hintsLeft = 3;
  g.hintIdx = -1;
  g.flashes = [];
  g.particles = [];
  g.levelScore = 0;
  if (!keepScore) g.score = 0;
  say(g, `Find ${LEVELS[idx].diffs.length} differences!`, 2.6);
}

function say(g, text, seconds) {
  g.message = text;
  g.messageUntil = g.now + seconds;
}

function burst(g, diffIdx) {
  const [x, y] = levelOf(g).diffs[diffIdx].at;
  for (let panel = 0; panel < 2; panel++) {
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      g.particles.push({
        panel, x, y,
        vx: Math.cos(a) * (46 + (i % 4) * 22),
        vy: Math.sin(a) * (46 + (i % 3) * 20) - 26,
        born: g.now,
        hue: [48, 150, 190, 330][i % 4],
      });
    }
  }
}

// A click inside a panel, in scene coordinates. Returns what happened so
// the caller can play the matching sound.
export function clickScene(g, panel, x, y) {
  if (g.screen !== 'playing') return 'none';
  const diffs = levelOf(g).diffs;
  let best = -1, bestD = Infinity;
  diffs.forEach((diff, i) => {
    if (g.found.has(i)) return;
    const d = dist2(x, y, diff.at[0], diff.at[1]);
    if (d < diff.r * diff.r && d < bestD) { best = i; bestD = d; }
  });
  if (best >= 0) {
    g.found.add(best);
    g.combo += 1;
    g.bestCombo = Math.max(g.bestCombo, g.combo);
    const gain = 100 + (g.combo - 1) * 25;
    g.score += gain;
    g.levelScore += gain;
    if (g.hintIdx === best) g.hintIdx = -1;
    burst(g, best);
    if (remaining(g) === 0) {
      finishLevel(g);
      return 'win';
    }
    say(g, g.combo >= 3 ? `Combo x${g.combo}! +${gain}` : `Found it! +${gain}`, 1.6);
    return 'found';
  }
  // Already-found spot: no penalty, just a nudge.
  for (const i of g.found) {
    const diff = diffs[i];
    if (dist2(x, y, diff.at[0], diff.at[1]) < diff.r * diff.r) {
      say(g, 'Already found that one.', 1.4);
      return 'again';
    }
  }
  g.combo = 0;
  g.mistakes += 1;
  g.timeLeft = Math.max(0, g.timeLeft - 5);
  g.score = Math.max(0, g.score - 25);
  g.flashes.push({ panel, x, y, until: g.now + 0.65 });
  say(g, 'Not a difference — 5 seconds gone!', 1.6);
  if (g.timeLeft <= 0) { g.screen = 'over'; return 'lose'; }
  return 'wrong';
}

export function useHint(g) {
  if (g.screen !== 'playing' || g.hintsLeft <= 0) return false;
  const open = levelOf(g).diffs.map((d, i) => i).filter((i) => !g.found.has(i));
  if (!open.length) return false;
  g.hintsLeft -= 1;
  g.score = Math.max(0, g.score - 50);
  g.hintIdx = open[Math.floor(Math.random() * open.length)];
  g.hintUntil = g.now + 2.2;
  say(g, 'Hint: look inside the amber ring.', 2);
  return true;
}

function finishLevel(g) {
  const timeBonus = Math.round(g.timeLeft) * 5;
  g.score += timeBonus;
  g.levelScore += timeBonus;
  g.stars = g.mistakes === 0 && g.hintsLeft === 3 ? 3
    : g.mistakes <= 3 ? 2 : 1;
  g.screen = g.levelIdx >= LEVELS.length - 1 ? 'campaign' : 'clear';
  const cleared = new Set(g.save.cleared);
  cleared.add(g.levelIdx);
  g.save.cleared = [...cleared];
  g.save.unlocked = Math.max(g.save.unlocked, Math.min(LEVELS.length, g.levelIdx + 2));
  g.save.best = Math.max(g.save.best, g.score);
  storeSave(g.save);
}

export function update(g, dt) {
  g.now += dt;
  if (g.screen === 'playing' && !g.frozen) {
    g.elapsed += dt;
    g.timeLeft -= dt;
    if (g.timeLeft <= 0) {
      g.timeLeft = 0;
      g.screen = 'over';
      return 'lose';
    }
    if (g.timeLeft < 10.5 && Math.ceil(g.timeLeft) !== Math.ceil(g.timeLeft + dt)) {
      return 'tick';
    }
  }
  g.flashes = g.flashes.filter((f) => f.until > g.now);
  g.particles = g.particles.filter((p) => g.now - p.born < 0.9);
  if (g.hintIdx >= 0 && g.now > g.hintUntil) g.hintIdx = -1;
  return 'none';
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
