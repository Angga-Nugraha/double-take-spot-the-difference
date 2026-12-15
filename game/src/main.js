// Boot, input and the frame loop. Also hosts the screenshot poses
// (?shot=cover|harbor|win|menu) so the entry's screenshots are real
// renders of this exact code in a browser.

import { createGame, startLevel, clickScene, useHint, update, PANELS, PANEL_W, PANEL_H, VIEW_W, VIEW_H } from './game.js';
import { draw, footerButtons, overlayButtons, levelCards } from './render.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const game = createGame();

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function act(id, levelIdx) {
  sfx.unlock();
  if (id === 'level') {
    if (levelIdx < game.save.unlocked) { startLevel(game, levelIdx, false); sfx.click(); }
    return;
  }
  if (id === 'hint') { if (useHint(game)) sfx.hint(); return; }
  if (id === 'pause') {
    if (game.screen === 'playing') game.screen = 'paused';
    else if (game.screen === 'paused') game.screen = 'playing';
    sfx.click();
    return;
  }
  if (id === 'restart') { startLevel(game, game.levelIdx, game.screen === 'over'); sfx.click(); return; }
  if (id === 'next') {
    if (game.screen === 'campaign') startLevel(game, 0, false);
    else startLevel(game, Math.min(game.levelIdx + 1, 5), true);
    sfx.click();
    return;
  }
  if (id === 'menu') { game.screen = 'menu'; sfx.click(); return; }
  if (id === 'mute') { sfx.toggleMute(); return; }
}

function onPointer(ev) {
  const rect = canvas.getBoundingClientRect();
  const x = (ev.clientX - rect.left) * VIEW_W / rect.width;
  const y = (ev.clientY - rect.top) * VIEW_H / rect.height;
  sfx.unlock();

  const targets = game.screen === 'menu' ? levelCards(game)
    : game.screen !== 'playing' ? overlayButtons(game)
    : footerButtons(game);
  for (const b of targets) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      act(b.id, b.level);
      return;
    }
  }
  if (game.screen !== 'playing') return;
  for (let i = 0; i < 2; i++) {
    const p = PANELS[i];
    if (x >= p.x && x <= p.x + PANEL_W && y >= p.y && y <= p.y + PANEL_H) {
      const result = clickScene(game, i, x - p.x, y - p.y);
      if (result === 'found') sfx.found(game.combo);
      else if (result === 'win') { sfx.found(game.combo); setTimeout(() => sfx.win(), 180); }
      else if (result === 'wrong') sfx.wrong();
      else if (result === 'lose') { sfx.wrong(); setTimeout(() => sfx.lose(), 200); }
      return;
    }
  }
}
canvas.addEventListener('pointerdown', onPointer);

window.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (key === 'h') act('hint');
  else if (key === 'p' || key === 'escape') act('pause');
  else if (key === 'r') { if (game.screen !== 'menu') act('restart'); }
  else if (key === 'm') act('mute');
  else if (key === 'enter' || key === ' ') {
    if (game.screen === 'clear' || game.screen === 'campaign') act('next');
    else if (game.screen === 'over') act('restart');
    else if (game.screen === 'menu') act('level', Math.min(game.save.unlocked - 1, 5));
    ev.preventDefault();
  }
});

// Screenshot poses: freeze a representative moment of real gameplay.
function applyShotPose(name) {
  game.frozen = true;
  game.now = 12;
  if (name === 'menu') {
    game.screen = 'menu';
    game.save.unlocked = 6;
    game.save.cleared = [0, 1];
    game.save.best = 8420;
    return;
  }
  if (name === 'win') {
    startLevel(game, 2, false);
    game.found = new Set(game.levelIdx === 2 ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : []);
    game.timeLeft = 74;
    game.mistakes = 1;
    game.bestCombo = 6;
    game.hintsLeft = 2;
    game.levelScore = 1830;
    game.score = 5210;
    game.stars = 2;
    game.save.best = 8420;
    game.screen = 'clear';
    game.message = '';
    return;
  }
  const idx = name === 'harbor' ? 1 : 0;
  startLevel(game, idx, false);
  game.found = new Set(idx === 0 ? [0, 1, 3, 7] : [0, 3, 5, 7, 9]);
  game.combo = 3;
  game.bestCombo = 4;
  game.mistakes = 1;
  game.hintsLeft = 2;
  game.timeLeft = idx === 0 ? 133 : 96;
  game.score = idx === 0 ? 1450 : 2680;
  game.levelScore = game.score;
  game.message = idx === 0 ? 'Combo x3! +150' : 'Found it! +125';
  game.messageUntil = 999;
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShotPose(shot);

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!game.frozen) {
    const event = update(game, dt);
    if (event === 'tick') sfx.tick();
    if (event === 'lose') sfx.lose();
  }
  draw(ctx, game, game.frozen ? 2.4 : game.now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
