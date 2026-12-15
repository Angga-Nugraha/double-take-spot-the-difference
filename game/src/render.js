// All screen drawing: header HUD with the remaining counter, the two
// scene panels with found markers, footer controls and overlay screens.

import { LEVELS, leftPanelProps, rightPanelProps } from './levels.js';
import { drawBackground, drawProp } from './paint.js';
import { PANELS, PANEL_W, PANEL_H, VIEW_W, VIEW_H, levelOf, remaining, formatTime } from './game.js';

const INK = '#f4f1e6';
const GOLD = '#ffd76e';
const TEAL = '#2eb8a8';
const FONT = '"Trebuchet MS", "Segoe UI", Verdana, sans-serif';

const sceneCache = new Map();
function sceneProps(idx) {
  if (!sceneCache.has(idx)) {
    sceneCache.set(idx, [leftPanelProps(LEVELS[idx]), rightPanelProps(LEVELS[idx])]);
  }
  return sceneCache.get(idx);
}

function text(ctx, str, x, y, size, color, align, weight) {
  ctx.fillStyle = color;
  ctx.font = `${weight || 'bold'} ${size}px ${FONT}`;
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function panel(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

function drawMarker(ctx, x, y, r, t, fresh) {
  const pulse = 1 + Math.sin(t * 4) * 0.045;
  ctx.lineWidth = 7;
  ctx.strokeStyle = 'rgba(20,26,44,0.55)';
  ctx.beginPath(); ctx.arc(x, y, r * pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 4.6;
  ctx.strokeStyle = fresh ? GOLD : '#3ec96b';
  ctx.beginPath(); ctx.arc(x, y, r * pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.beginPath(); ctx.arc(x, y, (r - 5) * pulse, 0, Math.PI * 2); ctx.stroke();
  // check badge at the top of the ring
  const bx = x + r * 0.72, by = y - r * 0.72;
  ctx.fillStyle = fresh ? GOLD : '#3ec96b';
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#17301f'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 1.6, by + 5); ctx.lineTo(bx + 6.4, by - 5.4);
  ctx.stroke();
}

function drawScenePanel(ctx, g, panelIdx, t) {
  const rect = PANELS[panelIdx];
  const level = levelOf(g);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, PANEL_W, PANEL_H, 16);
  ctx.clip();
  ctx.translate(rect.x, rect.y);
  drawBackground(ctx, level.theme, PANEL_W, PANEL_H, t);
  for (const prop of sceneProps(g.levelIdx)[panelIdx]) drawProp(ctx, prop, t);
  // found markers on both panels
  for (const i of g.found) {
    const diff = level.diffs[i];
    drawMarker(ctx, diff.at[0], diff.at[1], Math.max(30, diff.r - 4), t, false);
  }
  // hint ring
  if (g.hintIdx >= 0 && g.screen === 'playing') {
    const diff = level.diffs[g.hintIdx];
    const r = 52 + Math.sin(t * 7) * 7;
    ctx.strokeStyle = '#ffb02e'; ctx.lineWidth = 5;
    ctx.setLineDash([13, 9]);
    ctx.beginPath(); ctx.arc(diff.at[0], diff.at[1], r, t * 1.6, t * 1.6 + Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
  // wrong-click flashes
  for (const f of g.flashes) {
    if (f.panel !== panelIdx) continue;
    const a = Math.max(0, (f.until - g.now) / 0.65);
    ctx.strokeStyle = `rgba(232,74,74,${a})`;
    ctx.lineWidth = 6; ctx.lineCap = 'round';
    const s = 17;
    ctx.beginPath();
    ctx.moveTo(f.x - s, f.y - s); ctx.lineTo(f.x + s, f.y + s);
    ctx.moveTo(f.x + s, f.y - s); ctx.lineTo(f.x - s, f.y + s);
    ctx.stroke();
  }
  // celebration sparks
  for (const p of g.particles) {
    if (p.panel !== panelIdx) continue;
    const age = g.now - p.born;
    const x = p.x + p.vx * age, y = p.y + p.vy * age + 130 * age * age;
    ctx.fillStyle = `hsla(${p.hue}, 90%, 65%, ${1 - age / 0.9})`;
    ctx.beginPath(); ctx.arc(x, y, 4.2 - age * 2.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  panel(ctx, rect.x, rect.y, PANEL_W, PANEL_H, 16, null, 'rgba(255,255,255,0.34)');
  // panel label tag
  const labelW = panelIdx === 0 ? 118 : 104;
  panel(ctx, rect.x + 14, rect.y + 12, labelW, 30, 15, 'rgba(16,20,38,0.78)', 'rgba(255,255,255,0.35)');
  text(ctx, rect.label, rect.x + 14 + labelW / 2, rect.y + 28, 16, INK, 'center');
}

function drawHeader(ctx, g) {
  const level = levelOf(g);
  text(ctx, 'DOUBLE TAKE', 26, 36, 34, GOLD, 'left');
  text(ctx, `Level ${g.levelIdx + 1} · ${level.name}`, 27, 72, 21, INK, 'left');
  text(ctx, level.tagline, 27, 100, 16, 'rgba(244,241,230,0.66)', 'left', 'normal');

  // the counter the whole game turns on
  const left = remaining(g);
  const pillW = 268, pillX = VIEW_W / 2 - pillW / 2;
  panel(ctx, pillX, 16, pillW, 92, 20, 'rgba(255,215,110,0.14)', GOLD);
  text(ctx, `${left} LEFT`, VIEW_W / 2, 52, 52, GOLD, 'center');
  text(ctx, `${g.found.size} of ${level.diffs.length} differences found`,
    VIEW_W / 2, 90, 17, INK, 'center', 'normal');

  // timer + score, right side
  const low = g.timeLeft < 30 && g.screen === 'playing';
  text(ctx, formatTime(g.timeLeft), VIEW_W - 26, 40, 44, low ? '#ff7a6b' : INK, 'right');
  const barW = 230, frac = Math.max(0, g.timeLeft / level.time);
  panel(ctx, VIEW_W - 26 - barW, 70, barW, 13, 7, 'rgba(255,255,255,0.16)');
  panel(ctx, VIEW_W - 26 - barW, 70, Math.max(13, barW * frac), 13, 7, low ? '#e84a4a' : TEAL);
  text(ctx, `Score ${g.score.toLocaleString('en-US')}`, VIEW_W - 26, 102, 20, INK, 'right');
  if (g.combo >= 2) text(ctx, `Combo x${g.combo}`, VIEW_W - 196, 102, 19, GOLD, 'right');
}

export function footerButtons(g) {
  const y = 726, h = 52;
  return [
    { id: 'hint', x: 24, y, w: 196, h, label: `Hint (H) · ${g.hintsLeft} left` },
    { id: 'pause', x: 236, y, w: 150, h, label: g.screen === 'paused' ? 'Resume (P)' : 'Pause (P)' },
    { id: 'restart', x: 402, y, w: 150, h, label: 'Restart (R)' },
    { id: 'menu', x: 568, y, w: 130, h, label: 'Levels' },
    { id: 'mute', x: 1126, y, w: 130, h, label: 'Sound (M)' },
  ];
}

function drawFooter(ctx, g) {
  const level = levelOf(g);
  // progress dots
  const dotsW = level.diffs.length * 30;
  const startX = 912 - dotsW / 2 + 15;
  level.diffs.forEach((diff, i) => {
    const x = startX + i * 30;
    ctx.beginPath(); ctx.arc(x, 740, 10, 0, Math.PI * 2);
    ctx.fillStyle = g.found.has(i) ? '#3ec96b' : 'rgba(255,255,255,0.18)';
    ctx.fill();
    if (g.found.has(i)) {
      ctx.strokeStyle = '#17301f'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x - 4.4, 740); ctx.lineTo(x - 1, 744); ctx.lineTo(x + 5, 735); ctx.stroke();
    }
  });
  text(ctx, 'Click a difference in either picture',
    912, 770, 15, 'rgba(244,241,230,0.62)', 'center', 'normal');
  for (const b of footerButtons(g)) {
    const dim = b.id === 'hint' && g.hintsLeft <= 0;
    panel(ctx, b.x, b.y, b.w, b.h, 13,
      dim ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.11)',
      'rgba(255,255,255,0.3)');
    text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 18,
      dim ? 'rgba(244,241,230,0.4)' : INK, 'center');
  }
  if (g.message && g.now < g.messageUntil) {
    const w = Math.max(300, g.message.length * 11.4);
    panel(ctx, VIEW_W / 2 - w / 2, 648, w, 44, 22, 'rgba(16,20,38,0.9)', GOLD);
    text(ctx, g.message, VIEW_W / 2, 671, 20, GOLD, 'center');
  }
}

function starsRow(ctx, cx, y, earned) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * 74;
    ctx.fillStyle = i < earned ? GOLD : 'rgba(255,255,255,0.18)';
    ctx.beginPath();
    for (let k = 0; k < 10; k++) {
      const r = k % 2 ? 15 : 34;
      const a = -Math.PI / 2 + k * Math.PI / 5;
      const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  }
}

export function overlayButtons(g) {
  if (g.screen === 'clear' || g.screen === 'campaign') {
    return [
      { id: 'next', x: VIEW_W / 2 - 252, y: 548, w: 240, h: 60,
        label: g.screen === 'campaign' ? 'Play again' : 'Next level ▸' },
      { id: 'menu', x: VIEW_W / 2 + 12, y: 548, w: 240, h: 60, label: 'Levels' },
    ];
  }
  if (g.screen === 'over') {
    return [
      { id: 'restart', x: VIEW_W / 2 - 252, y: 548, w: 240, h: 60, label: 'Try again' },
      { id: 'menu', x: VIEW_W / 2 + 12, y: 548, w: 240, h: 60, label: 'Levels' },
    ];
  }
  if (g.screen === 'paused') {
    return [
      { id: 'pause', x: VIEW_W / 2 - 252, y: 470, w: 240, h: 60, label: 'Resume' },
      { id: 'restart', x: VIEW_W / 2 + 12, y: 470, w: 240, h: 60, label: 'Restart' },
    ];
  }
  return [];
}

function drawOverlay(ctx, g) {
  ctx.fillStyle = 'rgba(10,13,28,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const level = levelOf(g);
  if (g.screen === 'clear' || g.screen === 'campaign') {
    panel(ctx, VIEW_W / 2 - 330, 168, 660, 452, 24, 'rgba(24,30,54,0.97)', GOLD);
    text(ctx, g.screen === 'campaign' ? 'CAMPAIGN COMPLETE!' : 'LEVEL CLEAR!',
      VIEW_W / 2, 232, 46, GOLD, 'center');
    text(ctx, g.screen === 'campaign'
      ? 'Every scene solved. Sharp eyes, detective.'
      : `${level.name} — every difference found.`,
      VIEW_W / 2, 278, 20, INK, 'center', 'normal');
    starsRow(ctx, VIEW_W / 2, 348, g.stars);
    text(ctx, `Time left ${formatTime(g.timeLeft)}   ·   Mistakes ${g.mistakes}   ·   Best combo x${Math.max(1, g.bestCombo)}`,
      VIEW_W / 2, 424, 20, INK, 'center', 'normal');
    text(ctx, `Level score ${g.levelScore.toLocaleString('en-US')}    Total ${g.score.toLocaleString('en-US')}`,
      VIEW_W / 2, 462, 24, GOLD, 'center');
    text(ctx, `Best total ${g.save.best.toLocaleString('en-US')}`,
      VIEW_W / 2, 500, 17, 'rgba(244,241,230,0.65)', 'center', 'normal');
  } else if (g.screen === 'over') {
    panel(ctx, VIEW_W / 2 - 330, 168, 660, 452, 24, 'rgba(24,30,54,0.97)', '#e84a4a');
    text(ctx, "TIME'S UP!", VIEW_W / 2, 240, 50, '#ff7a6b', 'center');
    text(ctx, `${remaining(g)} difference${remaining(g) === 1 ? '' : 's'} still hiding in ${level.name}.`,
      VIEW_W / 2, 292, 21, INK, 'center', 'normal');
    text(ctx, `You found ${g.found.size} of ${level.diffs.length} · Score ${g.score.toLocaleString('en-US')}`,
      VIEW_W / 2, 356, 24, GOLD, 'center');
    text(ctx, 'Tip: scan in rows, and compare the edges first.',
      VIEW_W / 2, 420, 18, 'rgba(244,241,230,0.7)', 'center', 'normal');
    text(ctx, 'Hints ring one hiding spot in amber.',
      VIEW_W / 2, 452, 18, 'rgba(244,241,230,0.7)', 'center', 'normal');
  } else if (g.screen === 'paused') {
    panel(ctx, VIEW_W / 2 - 330, 210, 660, 340, 24, 'rgba(24,30,54,0.97)', TEAL);
    text(ctx, 'PAUSED', VIEW_W / 2, 292, 48, INK, 'center');
    text(ctx, `${remaining(g)} left · ${formatTime(g.timeLeft)} on the clock`,
      VIEW_W / 2, 350, 21, 'rgba(244,241,230,0.75)', 'center', 'normal');
    text(ctx, 'H hint · P pause · R restart · M sound',
      VIEW_W / 2, 402, 18, 'rgba(244,241,230,0.6)', 'center', 'normal');
  }
  for (const b of overlayButtons(g)) {
    panel(ctx, b.x, b.y, b.w, b.h, 15, b.id === 'next' || b.id === 'restart' ? GOLD : 'rgba(255,255,255,0.12)',
      'rgba(255,255,255,0.35)');
    text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 23,
      b.id === 'next' || b.id === 'restart' ? '#2a2110' : INK, 'center');
  }
}

export function levelCards(g) {
  const cards = [];
  for (let i = 0; i < LEVELS.length; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    cards.push({ id: 'level', level: i, x: 92 + col * 380, y: 356 + row * 168, w: 340, h: 146 });
  }
  return cards;
}

function drawMenu(ctx, g, t) {
  // backdrop: the first scene, dimmed, split down the middle
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, VIEW_W / 2, VIEW_H); ctx.clip();
  ctx.save(); ctx.translate(20, 120); ctx.scale(1.07, 1.07);
  drawBackground(ctx, 'market', PANEL_W, PANEL_H, t);
  for (const p of sceneProps(0)[0]) drawProp(ctx, p, t);
  ctx.restore(); ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.rect(VIEW_W / 2, 0, VIEW_W / 2, VIEW_H); ctx.clip();
  ctx.save(); ctx.translate(VIEW_W / 2 + 8, 120); ctx.scale(1.07, 1.07);
  drawBackground(ctx, 'market', PANEL_W, PANEL_H, t);
  for (const p of sceneProps(0)[1]) drawProp(ctx, p, t);
  ctx.restore(); ctx.restore();
  ctx.fillStyle = 'rgba(10,13,28,0.66)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  text(ctx, 'DOUBLE TAKE', VIEW_W / 2, 92, 76, GOLD, 'center');
  text(ctx, 'Spot the difference — two pictures, a handful of lies.',
    VIEW_W / 2, 152, 24, INK, 'center', 'normal');
  text(ctx, 'Click each difference in either picture before the clock runs out. Wrong clicks cost 5 seconds. H = hint.',
    VIEW_W / 2, 196, 18, 'rgba(244,241,230,0.78)', 'center', 'normal');
  if (g.save.best > 0) {
    text(ctx, `Best total score ${g.save.best.toLocaleString('en-US')}`,
      VIEW_W / 2, 232, 18, TEAL, 'center');
  }
  text(ctx, 'CHOOSE A SCENE', VIEW_W / 2, 300, 22, INK, 'center');

  for (const card of levelCards(g)) {
    const level = LEVELS[card.level];
    const locked = card.level >= g.save.unlocked;
    const cleared = g.save.cleared.includes(card.level);
    panel(ctx, card.x, card.y, card.w, card.h, 18,
      locked ? 'rgba(24,30,54,0.72)' : 'rgba(24,30,54,0.94)',
      cleared ? '#3ec96b' : 'rgba(255,215,110,0.55)');
    text(ctx, `LEVEL ${card.level + 1}`, card.x + 24, card.y + 34, 16,
      locked ? 'rgba(244,241,230,0.45)' : TEAL, 'left');
    text(ctx, level.name, card.x + 24, card.y + 70, 27,
      locked ? 'rgba(244,241,230,0.5)' : INK, 'left');
    text(ctx, locked ? 'Clear the previous scene to unlock'
      : `${level.diffs.length} differences · ${formatTime(level.time)} on the clock`,
      card.x + 24, card.y + 108, 17, 'rgba(244,241,230,0.72)', 'left', 'normal');
    if (cleared) text(ctx, '✓ cleared', card.x + card.w - 24, card.y + 34, 17, '#3ec96b', 'right');
    if (locked) text(ctx, '🔒', card.x + card.w - 34, card.y + 66, 30, INK, 'center');
  }
  text(ctx, 'Keyboard: H hint · P pause · R restart · M sound · Enter next level',
    VIEW_W / 2, 758, 17, 'rgba(244,241,230,0.66)', 'center', 'normal');
}

export function draw(ctx, g, t) {
  const frame = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  frame.addColorStop(0, '#1b2142');
  frame.addColorStop(1, '#10142a');
  ctx.fillStyle = frame;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  if (g.screen === 'menu') {
    drawMenu(ctx, g, t);
    return;
  }
  drawHeader(ctx, g);
  drawScenePanel(ctx, g, 0, t);
  drawScenePanel(ctx, g, 1, t);
  drawFooter(ctx, g);
  if (g.screen !== 'playing') drawOverlay(ctx, g);
}
