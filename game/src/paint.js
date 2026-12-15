// Procedural scene painting: every object in both panels is drawn here
// with canvas paths and gradients. No images, no fonts, no network.

function grad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function circle(ctx, x, y, r, color) { ellipse(ctx, x, y, r, r, color); }

function rrect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function shadow(ctx, x, y, rx) {
  ellipse(ctx, x, y, rx, rx * 0.22, 'rgba(20,16,40,0.22)');
}

function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
  ctx.closePath(); ctx.fill();
}

// ---------------------------------------------------------------- backgrounds
export const BACKGROUNDS = {
  market(ctx, W, H, t) {
    ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#241b4d'], [0.55, '#5b2a63'], [0.78, '#b34a5e'], [1, '#3a2340']]);
    ctx.fillRect(0, 0, W, H);
    // distant rooftops
    ctx.fillStyle = '#2c1e4a';
    const roofs = [[0, 250, 120], [105, 215, 95], [195, 262, 130], [318, 205, 105], [415, 248, 120], [528, 222, 90]];
    for (const [x, y, w] of roofs) {
      ctx.fillRect(x, y, w, 240);
      tri(ctx, x - 6, y, x + w / 2, y - 42, x + w + 6, y, '#221743');
    }
    ctx.fillStyle = 'rgba(255,196,96,0.85)';
    for (let i = 0; i < 46; i++) {
      const x = (i * 137) % 580 + 5, y = 238 + ((i * 89) % 112);
      if ((i * 13) % 5 !== 0) ctx.fillRect(x, y, 7, 10);
    }
    // cobbled ground
    ctx.fillStyle = grad(ctx, 0, 430, 0, H, [[0, '#6d3f57'], [1, '#40263e']]);
    ctx.fillRect(0, 430, W, H - 430);
    ctx.strokeStyle = 'rgba(255,190,150,0.14)';
    ctx.lineWidth = 2;
    for (let r = 0; r < 5; r++) {
      ctx.beginPath();
      ctx.moveTo(0, 452 + r * 26);
      ctx.bezierCurveTo(180, 444 + r * 26, 420, 460 + r * 26, W, 450 + r * 26);
      ctx.stroke();
    }
    // warm pools of light
    for (const x of [95, 300, 505]) {
      const g = ctx.createRadialGradient(x, 470, 8, x, 470, 150);
      g.addColorStop(0, 'rgba(255,190,100,0.34)');
      g.addColorStop(1, 'rgba(255,190,100,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - 160, 320, 320, 240);
    }
  },
  harbor(ctx, W, H, t) {
    ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#7fb6d9'], [0.45, '#cfe8ef'], [0.62, '#f6d9a8'], [1, '#e8b98a']]);
    ctx.fillRect(0, 0, W, H);
    // far headland
    ctx.fillStyle = '#5d7f92';
    ctx.beginPath();
    ctx.moveTo(0, 330); ctx.quadraticCurveTo(150, 262, 330, 322);
    ctx.quadraticCurveTo(470, 360, W, 330); ctx.lineTo(W, 400); ctx.lineTo(0, 400);
    ctx.closePath(); ctx.fill();
    // sea
    ctx.fillStyle = grad(ctx, 0, 348, 0, H, [[0, '#3f8fae'], [0.5, '#2c6f96'], [1, '#1d4f73']]);
    ctx.fillRect(0, 348, W, H - 348);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2.4;
    for (let i = 0; i < 26; i++) {
      const y = 366 + i * 7.4, x = ((i * 97) % 520) + Math.sin(t * 1.4 + i) * 4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34 + (i % 4) * 12, y); ctx.stroke();
    }
    // sun glitter path
    const g = ctx.createLinearGradient(430, 348, 520, H);
    g.addColorStop(0, 'rgba(255,220,150,0.5)');
    g.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(452, 348); ctx.lineTo(498, 348); ctx.lineTo(545, H); ctx.lineTo(405, H);
    ctx.closePath(); ctx.fill();
    // quay
    ctx.fillStyle = grad(ctx, 0, 492, 0, H, [[0, '#9a7a5c'], [1, '#6e5138']]);
    ctx.fillRect(0, 492, W, H - 492);
    ctx.strokeStyle = 'rgba(60,38,20,0.35)';
    for (let x = 0; x < W; x += 54) {
      ctx.beginPath(); ctx.moveTo(x, 492); ctx.lineTo(x - 14, H); ctx.stroke();
    }
    ctx.fillStyle = '#54382a'; ctx.fillRect(0, 488, W, 7);
  },
  garden(ctx, W, H, t) {
    ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#8fd0e8'], [0.5, '#d8f0d8'], [1, '#bfe6b0']]);
    ctx.fillRect(0, 0, W, H);
    // hedge band
    ctx.fillStyle = '#3f7d46';
    ctx.fillRect(0, 300, W, 90);
    for (let i = 0; i < 30; i++) {
      circle(ctx, (i * 43) % 610, 302 + ((i * 29) % 26), 26, i % 2 ? '#478a4e' : '#39703f');
    }
    // lawn
    ctx.fillStyle = grad(ctx, 0, 384, 0, H, [[0, '#69b45e'], [1, '#3e7d3c']]);
    ctx.fillRect(0, 384, W, H - 384);
    ctx.fillStyle = 'rgba(255,255,220,0.10)';
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 92, 384); ctx.lineTo(i * 92 + 46, 384);
      ctx.lineTo(i * 92 + 96, H); ctx.lineTo(i * 92 + 10, H);
      ctx.closePath(); ctx.fill();
    }
    // gravel path
    ctx.fillStyle = '#e6d3a3';
    ctx.beginPath();
    ctx.moveTo(258, H); ctx.quadraticCurveTo(286, 470, 272, 392);
    ctx.lineTo(336, 392); ctx.quadraticCurveTo(330, 478, 368, H);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(150,120,70,0.4)';
    for (let i = 0; i < 40; i++) circle(ctx, 272 + ((i * 37) % 84), 410 + ((i * 53) % 140), 2.2, 'rgba(150,120,70,0.45)');
  },
  alpine(ctx, W, H, t) {
    ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#a8c8e8'], [0.55, '#dcecf8'], [1, '#f4f9ff']]);
    ctx.fillRect(0, 0, W, H);
    // peaks
    const peak = (x, base, h, w, c) => {
      tri(ctx, x - w / 2, base, x, base - h, x + w / 2, base, c);
      tri(ctx, x - w * 0.16, base - h * 0.68, x, base - h, x + w * 0.16, base - h * 0.68, '#ffffff');
    };
    peak(105, 350, 250, 300, '#7d9cc0');
    peak(330, 360, 300, 340, '#6d8fb8');
    peak(525, 348, 225, 270, '#86a6c8');
    // snow field
    ctx.fillStyle = grad(ctx, 0, 348, 0, H, [[0, '#eef6ff'], [1, '#cfe2f4']]);
    ctx.fillRect(0, 348, W, H - 348);
    ctx.fillStyle = 'rgba(140,175,220,0.35)';
    for (let i = 0; i < 8; i++) ellipse(ctx, 60 + i * 78, 430 + (i % 3) * 42, 66, 11, 'rgba(140,175,220,0.28)');
    // frozen pond
    ellipse(ctx, 452, 508, 118, 30, '#a9d2ee');
    ellipse(ctx, 452, 504, 104, 24, '#c4e4f8');
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(392, 500); ctx.lineTo(452, 512); ctx.lineTo(508, 498); ctx.stroke();
  },
  desert(ctx, W, H, t) {
    ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#f7c873'], [0.5, '#f9dc9e'], [1, '#f3e2b8']]);
    ctx.fillRect(0, 0, W, H);
    const dune = (y, amp, c) => {
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, y);
      ctx.bezierCurveTo(160, y - amp, 300, y + amp, 440, y - amp * 0.4);
      ctx.bezierCurveTo(520, y - amp * 0.9, 570, y, W, y - 14);
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    };
    dune(320, 66, '#eebd7d');
    dune(398, 52, '#e5ab5e');
    dune(478, 40, '#d9963f');
    ctx.strokeStyle = 'rgba(255,240,200,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 478);
    ctx.bezierCurveTo(160, 438, 300, 518, 440, 462); ctx.stroke();
    // oasis pool
    ellipse(ctx, 300, 508, 132, 30, '#3d9db8');
    ellipse(ctx, 300, 503, 116, 24, '#5fc2d8');
    ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(222 + i * 42, 500 + (i % 2) * 8);
      ctx.lineTo(248 + i * 42, 500 + (i % 2) * 8); ctx.stroke();
    }
  },
  city(ctx, W, H, t) {
    ctx.fillStyle = grad(ctx, 0, 0, 0, H, [[0, '#4a5878'], [0.6, '#6d7ea3'], [1, '#8b98b5']]);
    ctx.fillRect(0, 0, W, H);
    // building rows
    const blocks = [[0, 120, 128, '#5c4a63'], [122, 84, 118, '#4c5a75'], [234, 142, 108, '#6b5468'],
      [336, 96, 126, '#54627e'], [456, 130, 144, '#5e4e6e']];
    for (const [x, y, w, c] of blocks) {
      ctx.fillStyle = c; ctx.fillRect(x, y, w, 400 - y);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x, y, w, 10);
      for (let r = 0; r < 6; r++) for (let col = 0; col < 3; col++) {
        const lit = ((r * 7 + col * 3 + x) % 4) !== 0;
        ctx.fillStyle = lit ? 'rgba(255,205,110,0.92)' : 'rgba(30,38,58,0.9)';
        ctx.fillRect(x + 14 + col * (w - 34) / 2.4, y + 24 + r * 42, 20, 26);
      }
    }
    // wet street
    ctx.fillStyle = grad(ctx, 0, 400, 0, H, [[0, '#3c445c'], [1, '#262c40']]);
    ctx.fillRect(0, 400, W, H - 400);
    ctx.fillStyle = '#7e8aa8'; ctx.fillRect(0, 400, W, 14);
    for (let i = 0; i < 9; i++) {
      const x = 30 + i * 68;
      const g = ctx.createLinearGradient(0, 414, 0, 540);
      g.addColorStop(0, i % 2 ? 'rgba(255,190,90,0.4)' : 'rgba(140,190,255,0.35)');
      g.addColorStop(1, 'rgba(255,190,90,0)');
      ctx.fillStyle = g; ctx.fillRect(x, 414, 16, 120);
    }
    // rain
    ctx.strokeStyle = 'rgba(210,228,255,0.4)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 70; i++) {
      const x = (i * 53 + Math.floor(t * 260)) % 640 - 20;
      const y = (i * 89 + Math.floor(t * 520)) % 560;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 17); ctx.stroke();
    }
  },
};

// ------------------------------------------------------------------- props
// Anchor convention: (x, y) is the base centre unless noted; s scales ~1.
const PAINTERS = {
  star(ctx, p) {
    ctx.fillStyle = p.c || '#ffe9a8';
    ctx.beginPath();
    const r = 5 * p.s;
    ctx.moveTo(p.x, p.y - r); ctx.quadraticCurveTo(p.x, p.y, p.x + r, p.y);
    ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + r); ctx.quadraticCurveTo(p.x, p.y, p.x - r, p.y);
    ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - r); ctx.fill();
  },
  moon(ctx, p) {
    circle(ctx, p.x, p.y, 30 * p.s, '#f7ead0');
    circle(ctx, p.x + 14 * p.s, p.y - 8 * p.s, 25 * p.s, p.c || '#3a2560');
    circle(ctx, p.x - 12 * p.s, p.y + 8 * p.s, 4.5 * p.s, 'rgba(210,190,150,0.7)');
    circle(ctx, p.x - 4 * p.s, p.y - 14 * p.s, 3.4 * p.s, 'rgba(210,190,150,0.7)');
  },
  sun(ctx, p) {
    const g = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, 64 * p.s);
    g.addColorStop(0, 'rgba(255,236,170,0.95)');
    g.addColorStop(0.45, 'rgba(255,205,110,0.55)');
    g.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = g; ctx.fillRect(p.x - 70 * p.s, p.y - 70 * p.s, 140 * p.s, 140 * p.s);
    circle(ctx, p.x, p.y, 27 * p.s, '#ffd76e');
    circle(ctx, p.x, p.y, 22 * p.s, '#ffe79a');
  },
  cloud(ctx, p) {
    const c = p.c || 'rgba(255,255,255,0.92)';
    ellipse(ctx, p.x, p.y, 42 * p.s, 17 * p.s, c);
    ellipse(ctx, p.x - 24 * p.s, p.y + 5 * p.s, 28 * p.s, 13 * p.s, c);
    ellipse(ctx, p.x + 26 * p.s, p.y + 4 * p.s, 30 * p.s, 14 * p.s, c);
    ellipse(ctx, p.x + 2 * p.s, p.y - 11 * p.s, 26 * p.s, 16 * p.s, c);
  },
  bird(ctx, p) {
    ctx.strokeStyle = p.c || '#33415e'; ctx.lineWidth = 2.6 * p.s; ctx.lineCap = 'round';
    const w = 13 * p.s, f = (p.flip ? -1 : 1);
    ctx.beginPath();
    ctx.moveTo(p.x - w, p.y);
    ctx.quadraticCurveTo(p.x - w * 0.4, p.y - 8 * p.s, p.x, p.y);
    ctx.quadraticCurveTo(p.x + w * 0.4, p.y - 8 * p.s, p.x + w, p.y - (f > 0 ? 2 : 5) * p.s);
    ctx.stroke();
  },
  gull(ctx, p) {
    const f = p.flip ? -1 : 1;
    ellipse(ctx, p.x, p.y, 15 * p.s, 7 * p.s, '#ffffff');
    circle(ctx, p.x + 14 * f * p.s, p.y - 5 * p.s, 6 * p.s, '#ffffff');
    tri(ctx, p.x + 19 * f * p.s, p.y - 6 * p.s, p.x + 28 * f * p.s, p.y - 3.4 * p.s,
      p.x + 19 * f * p.s, p.y - 1.6 * p.s, '#f39c2c');
    circle(ctx, p.x + 15.5 * f * p.s, p.y - 6 * p.s, 1.6 * p.s, '#223');
    ctx.strokeStyle = '#c9d6e2'; ctx.lineWidth = 3 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x - 4 * p.s, p.y - 3 * p.s);
    ctx.quadraticCurveTo(p.x - 16 * f * p.s, p.y - 14 * p.s, p.x - 26 * f * p.s, p.y - 12 * p.s);
    ctx.stroke();
  },
  lantern(ctx, p, t) {
    const sway = Math.sin(t * 1.6 + p.x * 0.05) * 3;
    const x = p.x + sway, top = p.y;
    ctx.strokeStyle = 'rgba(30,20,50,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(p.x, top - 26 * p.s); ctx.lineTo(x, top); ctx.stroke();
    const g = ctx.createRadialGradient(x, top + 20 * p.s, 2, x, top + 20 * p.s, 44 * p.s);
    g.addColorStop(0, 'rgba(255,205,110,0.5)'); g.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 46 * p.s, top - 26 * p.s, 92 * p.s, 92 * p.s);
    ellipse(ctx, x, top + 20 * p.s, 17 * p.s, 21 * p.s, p.c || '#e84a4a');
    ctx.strokeStyle = 'rgba(120,20,30,0.55)'; ctx.lineWidth = 1.6;
    for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
      ctx.beginPath();
      ctx.ellipse(x, top + 20 * p.s, Math.max(2, 17 * p.s * Math.cos(k * 1.4)), 21 * p.s, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    rrect(ctx, x - 8 * p.s, top - 3 * p.s, 16 * p.s, 6 * p.s, 2, '#8a5a20');
    rrect(ctx, x - 8 * p.s, top + 38 * p.s, 16 * p.s, 6 * p.s, 2, '#8a5a20');
    ctx.strokeStyle = '#d8a03c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, top + 44 * p.s); ctx.lineTo(x, top + 58 * p.s); ctx.stroke();
    circle(ctx, x, top + 20 * p.s, 6 * p.s, 'rgba(255,240,190,0.95)');
  },
  stringlights(ctx, p, t) {
    const sag = 34 * p.s;
    ctx.strokeStyle = 'rgba(25,18,45,0.85)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(p.x - 150 * p.s, p.y);
    ctx.quadraticCurveTo(p.x, p.y + sag * 2, p.x + 150 * p.s, p.y); ctx.stroke();
    const cols = ['#ffd76e', '#ff8a7a', '#8ae0c8', '#a8c8ff', '#ffb3d9'];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const x = p.x - 150 * p.s + u * 300 * p.s;
      const y = p.y + 2 * sag * u * (1 - u) * 2 * 0.5 + sag * 0.5 * Math.sin(u * Math.PI);
      const c = cols[(i + (p.v || 0)) % cols.length];
      circle(ctx, x, y + 7, 9, 'rgba(255,220,150,0.28)');
      circle(ctx, x, y + 7, 4.6, c);
    }
  },
  stall(ctx, p) {
    const w = 128 * p.s, h = 96 * p.s, x = p.x - w / 2, y = p.y;
    shadow(ctx, p.x, y + 4, w * 0.56);
    rrect(ctx, x + 6, y - h, w - 12, h, 4, '#7a4a34');
    rrect(ctx, x + 12, y - h + 26, w - 24, h - 40, 3, '#5e3826');
    // goods on the counter
    const goods = ['#e84a4a', '#f39c2c', '#7ac74f', '#e8d44a', '#b45ae0', '#4ab8e0'];
    for (let i = 0; i < 6; i++) {
      const gx = x + 20 + i * (w - 40) / 5;
      circle(ctx, gx, y - 34 * p.s, 8.5 * p.s, goods[(i + (p.v || 0)) % goods.length]);
      circle(ctx, gx - 3, y - 38 * p.s, 3 * p.s, 'rgba(255,255,255,0.55)');
    }
    rrect(ctx, x + 2, y - 28 * p.s, w - 4, 9 * p.s, 3, '#96603c');
    // posts + striped awning
    ctx.fillStyle = '#4e2f1e';
    ctx.fillRect(x + 4, y - h - 34 * p.s, 6, h + 34 * p.s);
    ctx.fillRect(x + w - 10, y - h - 34 * p.s, 6, h + 34 * p.s);
    const aw = w + 26 * p.s, ax = p.x - aw / 2, ay = y - h - 40 * p.s;
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? (p.c2 || '#f4ead8') : (p.c || '#c93b4e');
      ctx.beginPath();
      const sx = ax + i * aw / 8;
      ctx.moveTo(sx, ay + 26 * p.s); ctx.lineTo(sx + aw / 16, ay);
      ctx.lineTo(sx + aw / 8 + aw / 16, ay); ctx.lineTo(sx + aw / 8, ay + 26 * p.s);
      ctx.closePath(); ctx.fill();
      circle(ctx, sx + aw / 16, ay + 27 * p.s, aw / 16, i % 2 ? (p.c2 || '#f4ead8') : (p.c || '#c93b4e'));
    }
  },
  crate(ctx, p) {
    const w = 46 * p.s, h = 38 * p.s, x = p.x - w / 2, y = p.y - h;
    shadow(ctx, p.x, p.y + 3, w * 0.55);
    rrect(ctx, x, y, w, h, 3, p.c || '#a9743f');
    ctx.strokeStyle = 'rgba(70,42,18,0.7)'; ctx.lineWidth = 2.4;
    ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
    ctx.beginPath(); ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + w - 3, y + h - 3);
    ctx.moveTo(x + w - 3, y + 3); ctx.lineTo(x + 3, y + h - 3); ctx.stroke();
    if (p.v) for (let i = 0; i < 4; i++)
      circle(ctx, x + 10 + i * 9 * p.s, y - 3, 6.4 * p.s, ['#e84a4a', '#f39c2c', '#7ac74f', '#e8d44a'][i]);
  },
  barrel(ctx, p) {
    const w = 40 * p.s, h = 52 * p.s;
    shadow(ctx, p.x, p.y + 3, w * 0.55);
    ctx.fillStyle = p.c || '#8a5a34';
    ctx.beginPath();
    ctx.moveTo(p.x - w / 2, p.y);
    ctx.quadraticCurveTo(p.x - w * 0.62, p.y - h / 2, p.x - w / 2, p.y - h);
    ctx.lineTo(p.x + w / 2, p.y - h);
    ctx.quadraticCurveTo(p.x + w * 0.62, p.y - h / 2, p.x + w / 2, p.y);
    ctx.closePath(); ctx.fill();
    ellipse(ctx, p.x, p.y - h, w / 2, 7 * p.s, '#a9743f');
    ctx.strokeStyle = 'rgba(50,32,16,0.75)'; ctx.lineWidth = 4 * p.s;
    for (const k of [0.22, 0.55, 0.86]) {
      ctx.beginPath();
      ctx.ellipse(p.x, p.y - h * k, w * 0.56, 7 * p.s, 0, 0, Math.PI);
      ctx.stroke();
    }
  },
  cat(ctx, p) {
    const f = p.flip ? -1 : 1, c = p.c || '#3a3350';
    shadow(ctx, p.x, p.y + 2, 26 * p.s);
    ellipse(ctx, p.x, p.y - 13 * p.s, 21 * p.s, 14 * p.s, c);
    circle(ctx, p.x + 19 * f * p.s, p.y - 26 * p.s, 11.5 * p.s, c);
    tri(ctx, p.x + 11 * f * p.s, p.y - 34 * p.s, p.x + 14 * f * p.s, p.y - 45 * p.s, p.x + 19 * f * p.s, p.y - 35 * p.s, c);
    tri(ctx, p.x + 21 * f * p.s, p.y - 35 * p.s, p.x + 27 * f * p.s, p.y - 44 * p.s, p.x + 29 * f * p.s, p.y - 33 * p.s, c);
    ctx.strokeStyle = c; ctx.lineWidth = 6 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x - 19 * f * p.s, p.y - 16 * p.s);
    ctx.quadraticCurveTo(p.x - 34 * f * p.s, p.y - 30 * p.s, p.x - 30 * f * p.s, p.y - 46 * p.s);
    ctx.stroke();
    circle(ctx, p.x + 22 * f * p.s, p.y - 27 * p.s, 2 * p.s, '#ffd76e');
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(p.x + 28 * f * p.s, p.y - (24 + i * 3) * p.s);
      ctx.lineTo(p.x + 38 * f * p.s, p.y - (25 + i * 3.4) * p.s); ctx.stroke();
    }
  },
  sign(ctx, p) {
    ctx.fillStyle = '#5e4028';
    ctx.fillRect(p.x - 3.4 * p.s, p.y - 74 * p.s, 6.8 * p.s, 74 * p.s);
    rrect(ctx, p.x - 40 * p.s, p.y - 112 * p.s, 80 * p.s, 42 * p.s, 6, p.c || '#2e7d6b');
    rrect(ctx, p.x - 35 * p.s, p.y - 107 * p.s, 70 * p.s, 32 * p.s, 4, 'rgba(255,255,255,0.16)');
    circle(ctx, p.x, p.y - 91 * p.s, 11 * p.s, '#ffd76e');
    ctx.fillStyle = '#2e7d6b';
    ctx.font = `bold ${17 * p.s}px Trebuchet MS, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(p.v || '★', p.x, p.y - 90 * p.s);
  },
  boat(ctx, p, t) {
    const bob = Math.sin(t * 1.5 + p.x * 0.04) * 2.4;
    const y = p.y + bob, f = p.flip ? -1 : 1;
    ellipse(ctx, p.x, p.y + 8, 62 * p.s, 7 * p.s, 'rgba(255,255,255,0.3)');
    ctx.fillStyle = p.c || '#b8452e';
    ctx.beginPath();
    ctx.moveTo(p.x - 58 * p.s, y - 20 * p.s);
    ctx.lineTo(p.x + 58 * p.s, y - 20 * p.s);
    ctx.lineTo(p.x + 40 * p.s, y + 6 * p.s);
    ctx.lineTo(p.x - 40 * p.s, y + 6 * p.s);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(p.x - 58 * p.s, y - 24 * p.s, 116 * p.s, 6 * p.s);
    ctx.strokeStyle = '#6e4a2a'; ctx.lineWidth = 4 * p.s;
    ctx.beginPath(); ctx.moveTo(p.x, y - 20 * p.s); ctx.lineTo(p.x, y - 104 * p.s); ctx.stroke();
    tri(ctx, p.x + 3 * f * p.s, y - 102 * p.s, p.x + 3 * f * p.s, y - 28 * p.s,
      p.x + 46 * f * p.s, y - 28 * p.s, p.c2 || '#f7f2e2');
    tri(ctx, p.x - 3 * f * p.s, y - 96 * p.s, p.x - 3 * f * p.s, y - 28 * p.s,
      p.x - 34 * f * p.s, y - 28 * p.s, '#e8dfc8');
    tri(ctx, p.x, y - 104 * p.s, p.x + 20 * f * p.s, y - 98 * p.s, p.x, y - 92 * p.s, '#e84a4a');
    circle(ctx, p.x - 24 * p.s, y - 10 * p.s, 5 * p.s, '#ffd76e');
    circle(ctx, p.x + 2 * p.s, y - 10 * p.s, 5 * p.s, '#ffd76e');
    circle(ctx, p.x + 28 * p.s, y - 10 * p.s, 5 * p.s, '#ffd76e');
  },
  lighthouse(ctx, p, t) {
    shadow(ctx, p.x, p.y + 4, 44 * p.s);
    const h = 196 * p.s;
    for (let i = 0; i < 5; i++) {
      const y0 = p.y - (h / 5) * (i + 1), w0 = (46 - i * 4.4) * p.s, w1 = (46 - (i + 1) * 4.4) * p.s;
      ctx.fillStyle = i % 2 ? (p.c || '#d8453a') : '#f7f2e8';
      ctx.beginPath();
      ctx.moveTo(p.x - w0 / 2, y0 + h / 5); ctx.lineTo(p.x - w1 / 2, y0);
      ctx.lineTo(p.x + w1 / 2, y0); ctx.lineTo(p.x + w0 / 2, y0 + h / 5);
      ctx.closePath(); ctx.fill();
    }
    rrect(ctx, p.x - 9 * p.s, p.y - 34 * p.s, 18 * p.s, 34 * p.s, 8 * p.s, '#4a3428');
    rrect(ctx, p.x - 20 * p.s, p.y - h - 8 * p.s, 40 * p.s, 10 * p.s, 3, '#33415e');
    rrect(ctx, p.x - 13 * p.s, p.y - h - 34 * p.s, 26 * p.s, 26 * p.s, 3, '#ffd76e');
    circle(ctx, p.x, p.y - h - 21 * p.s, 7 * p.s, '#fff3c4');
    tri(ctx, p.x - 19 * p.s, p.y - h - 34 * p.s, p.x, p.y - h - 56 * p.s, p.x + 19 * p.s, p.y - h - 34 * p.s, '#33415e');
    const beam = 0.16 + 0.05 * Math.sin(t * 0.9);
    ctx.fillStyle = `rgba(255,230,150,${beam})`;
    ctx.beginPath();
    ctx.moveTo(p.x + 12 * p.s, p.y - h - 21 * p.s);
    ctx.lineTo(p.x + 190 * p.s, p.y - h - 58 * p.s);
    ctx.lineTo(p.x + 190 * p.s, p.y - h + 16 * p.s);
    ctx.closePath(); ctx.fill();
  },
  buoy(ctx, p, t) {
    const bob = Math.sin(t * 2 + p.x) * 3;
    ellipse(ctx, p.x, p.y + 6, 24 * p.s, 5 * p.s, 'rgba(255,255,255,0.35)');
    tri(ctx, p.x - 16 * p.s, p.y + bob, p.x, p.y - 34 * p.s + bob, p.x + 16 * p.s, p.y + bob, p.c || '#e84a4a');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(p.x - 10.5 * p.s, p.y - 20 * p.s + bob, 21 * p.s, 7 * p.s);
    circle(ctx, p.x, p.y - 38 * p.s + bob, 5 * p.s, '#ffd76e');
  },
  tree(ctx, p) {
    shadow(ctx, p.x, p.y + 4, 52 * p.s);
    ctx.fillStyle = '#6e4a2a';
    ctx.beginPath();
    ctx.moveTo(p.x - 9 * p.s, p.y); ctx.quadraticCurveTo(p.x - 5 * p.s, p.y - 60 * p.s, p.x - 14 * p.s, p.y - 92 * p.s);
    ctx.lineTo(p.x - 4 * p.s, p.y - 96 * p.s); ctx.quadraticCurveTo(p.x, p.y - 70 * p.s, p.x + 6 * p.s, p.y - 98 * p.s);
    ctx.lineTo(p.x + 15 * p.s, p.y - 92 * p.s); ctx.quadraticCurveTo(p.x + 7 * p.s, p.y - 55 * p.s, p.x + 10 * p.s, p.y);
    ctx.closePath(); ctx.fill();
    const greens = [p.c || '#3e8a44', '#4c9a4e', '#357a3c', '#57a856'];
    const blobs = [[0, -128, 52], [-42, -104, 38], [42, -106, 40], [-20, -146, 36], [24, -148, 34], [0, -104, 42]];
    blobs.forEach(([dx, dy, r], i) => circle(ctx, p.x + dx * p.s, p.y + dy * p.s, r * p.s, greens[i % 4]));
    if (p.v) for (let i = 0; i < 9; i++) {
      const a = i * 2.4, rr = (26 + (i % 3) * 16) * p.s;
      circle(ctx, p.x + Math.cos(a) * rr, p.y - 122 * p.s + Math.sin(a) * rr * 0.8, 5.4 * p.s, p.c2 || '#e84a4a');
    }
  },
  pine(ctx, p) {
    shadow(ctx, p.x, p.y + 4, 40 * p.s);
    ctx.fillStyle = '#5e4028';
    ctx.fillRect(p.x - 6 * p.s, p.y - 30 * p.s, 12 * p.s, 30 * p.s);
    const tiers = [[64, -26], [52, -66], [40, -104], [27, -138]];
    for (const [w, dy] of tiers) {
      tri(ctx, p.x - w * p.s / 1.4, p.y + dy * p.s, p.x, p.y + (dy - 52) * p.s, p.x + w * p.s / 1.4, p.y + dy * p.s, p.c || '#2e6b4a');
      tri(ctx, p.x - w * p.s / 2.6, p.y + (dy - 30) * p.s, p.x, p.y + (dy - 52) * p.s,
        p.x + w * p.s / 2.6, p.y + (dy - 30) * p.s, 'rgba(255,255,255,0.75)');
    }
    if (p.v) circle(ctx, p.x, p.y - 192 * p.s, 6 * p.s, '#ffd76e');
  },
  flower(ctx, p) {
    ctx.strokeStyle = '#2e7d3c'; ctx.lineWidth = 2.4 * p.s;
    ctx.beginPath(); ctx.moveTo(p.x, p.y);
    ctx.quadraticCurveTo(p.x + 3 * p.s, p.y - 14 * p.s, p.x, p.y - 26 * p.s); ctx.stroke();
    ellipse(ctx, p.x + 6 * p.s, p.y - 10 * p.s, 7 * p.s, 3.4 * p.s, '#3e9a4e');
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      circle(ctx, p.x + Math.cos(a) * 7.4 * p.s, p.y - 30 * p.s + Math.sin(a) * 7.4 * p.s, 6 * p.s, p.c || '#e86aa8');
    }
    circle(ctx, p.x, p.y - 30 * p.s, 4.6 * p.s, '#ffd76e');
  },
  bush(ctx, p) {
    shadow(ctx, p.x, p.y + 3, 40 * p.s);
    const greens = [p.c || '#3e8a44', '#4c9a4e', '#357a3c'];
    [[-26, -16, 24], [0, -26, 30], [26, -16, 24], [-12, -34, 22], [14, -36, 20]]
      .forEach(([dx, dy, r], i) => circle(ctx, p.x + dx * p.s, p.y + dy * p.s, r * p.s, greens[i % 3]));
    if (p.v) for (let i = 0; i < 7; i++)
      circle(ctx, p.x + ((i * 23) % 56 - 28) * p.s, p.y - (14 + (i * 17) % 30) * p.s, 4 * p.s, p.c2 || '#ff8ab0');
  },
  bench(ctx, p) {
    shadow(ctx, p.x, p.y + 4, 58 * p.s);
    const c = p.c || '#8a5a34';
    for (let i = 0; i < 3; i++) rrect(ctx, p.x - 56 * p.s, p.y - 66 * p.s + i * 13 * p.s, 112 * p.s, 9 * p.s, 3, c);
    rrect(ctx, p.x - 58 * p.s, p.y - 30 * p.s, 116 * p.s, 10 * p.s, 3, c);
    ctx.fillStyle = '#33415e';
    ctx.fillRect(p.x - 50 * p.s, p.y - 66 * p.s, 7 * p.s, 66 * p.s);
    ctx.fillRect(p.x + 43 * p.s, p.y - 66 * p.s, 7 * p.s, 66 * p.s);
    ctx.fillRect(p.x - 52 * p.s, p.y - 22 * p.s, 7 * p.s, 22 * p.s);
    ctx.fillRect(p.x + 45 * p.s, p.y - 22 * p.s, 7 * p.s, 22 * p.s);
  },
  fountain(ctx, p, t) {
    shadow(ctx, p.x, p.y + 6, 84 * p.s);
    ellipse(ctx, p.x, p.y, 84 * p.s, 24 * p.s, '#9db4c4');
    ellipse(ctx, p.x, p.y - 6 * p.s, 76 * p.s, 20 * p.s, '#5fc2d8');
    ellipse(ctx, p.x, p.y - 8 * p.s, 62 * p.s, 15 * p.s, '#8fd8ec');
    rrect(ctx, p.x - 8 * p.s, p.y - 78 * p.s, 16 * p.s, 72 * p.s, 5, '#b8c9d6');
    ellipse(ctx, p.x, p.y - 76 * p.s, 34 * p.s, 10 * p.s, '#9db4c4');
    ellipse(ctx, p.x, p.y - 79 * p.s, 28 * p.s, 8 * p.s, '#8fd8ec');
    ctx.strokeStyle = 'rgba(190,235,255,0.9)'; ctx.lineWidth = 3 * p.s; ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(p.x, p.y - 96 * p.s);
      ctx.quadraticCurveTo(p.x + dir * 30 * p.s, p.y - 104 * p.s, p.x + dir * 40 * p.s, p.y - 62 * p.s);
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(p.x + dir * 22 * p.s, p.y - 76 * p.s);
      ctx.quadraticCurveTo(p.x + dir * 52 * p.s, p.y - 66 * p.s, p.x + dir * 60 * p.s, p.y - 18 * p.s);
      ctx.stroke();
    }
    circle(ctx, p.x, p.y - 100 * p.s, 7 * p.s, p.c || '#e8b13c');
    for (let i = 0; i < 6; i++)
      circle(ctx, p.x + ((i * 31) % 90 - 45) * p.s, p.y - (16 + (i * 13) % 26) * p.s, 2.6 * p.s, 'rgba(255,255,255,0.85)');
  },
  butterfly(ctx, p, t) {
    const flap = 0.55 + Math.abs(Math.sin(t * 7 + p.x)) * 0.45;
    const c = p.c || '#b45ae0';
    for (const dir of [-1, 1]) {
      ellipse(ctx, p.x + dir * 11 * p.s * flap, p.y - 6 * p.s, 11 * p.s * flap, 8 * p.s, c);
      ellipse(ctx, p.x + dir * 9 * p.s * flap, p.y + 5 * p.s, 8.4 * p.s * flap, 6.4 * p.s, p.c2 || '#e8a8ff');
      circle(ctx, p.x + dir * 11 * p.s * flap, p.y - 6 * p.s, 2.6 * p.s, 'rgba(255,255,255,0.8)');
    }
    ellipse(ctx, p.x, p.y, 3 * p.s, 10 * p.s, '#33415e');
    circle(ctx, p.x, p.y - 11 * p.s, 3.6 * p.s, '#33415e');
  },
  fence(ctx, p) {
    ctx.fillStyle = p.c || '#f0e6d2';
    const n = 7, w = 118 * p.s;
    ctx.fillRect(p.x - w / 2, p.y - 40 * p.s, w, 7 * p.s);
    ctx.fillRect(p.x - w / 2, p.y - 20 * p.s, w, 7 * p.s);
    for (let i = 0; i < n; i++) {
      const x = p.x - w / 2 + i * (w / (n - 1)) - 5 * p.s;
      ctx.fillRect(x, p.y - 52 * p.s, 10 * p.s, 52 * p.s);
      tri(ctx, x, p.y - 52 * p.s, x + 5 * p.s, p.y - 62 * p.s, x + 10 * p.s, p.y - 52 * p.s, p.c || '#f0e6d2');
    }
  },
  cabin(ctx, p) {
    const w = 132 * p.s, h = 84 * p.s, x = p.x - w / 2, y = p.y;
    shadow(ctx, p.x, y + 5, w * 0.58);
    rrect(ctx, x, y - h, w, h, 4, p.c || '#8a5a3c');
    ctx.strokeStyle = 'rgba(70,42,20,0.55)'; ctx.lineWidth = 2.4;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(x + 4, y - h + i * h / 4); ctx.lineTo(x + w - 4, y - h + i * h / 4); ctx.stroke();
    }
    tri(ctx, x - 16 * p.s, y - h, p.x, y - h - 58 * p.s, x + w + 16 * p.s, y - h, '#6e4230');
    tri(ctx, x - 16 * p.s, y - h, p.x, y - h - 58 * p.s, x + w + 16 * p.s, y - h, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(x - 16 * p.s, y - h); ctx.lineTo(p.x, y - h - 58 * p.s); ctx.lineTo(x + w + 16 * p.s, y - h);
    ctx.lineTo(x + w + 2 * p.s, y - h - 4 * p.s); ctx.lineTo(p.x, y - h - 46 * p.s); ctx.lineTo(x - 2 * p.s, y - h - 4 * p.s);
    ctx.closePath(); ctx.fill();
    rrect(ctx, p.x + 34 * p.s, y - h - 62 * p.s, 18 * p.s, 40 * p.s, 3, '#7a6a5e');
    ellipse(ctx, p.x + 43 * p.s, y - h - 74 * p.s, 10 * p.s, 7 * p.s, 'rgba(255,255,255,0.8)');
    ellipse(ctx, p.x + 50 * p.s, y - h - 90 * p.s, 13 * p.s, 9 * p.s, 'rgba(255,255,255,0.6)');
    rrect(ctx, p.x - 15 * p.s, y - 54 * p.s, 30 * p.s, 54 * p.s, 12 * p.s, '#5e3826');
    circle(ctx, p.x + 8 * p.s, y - 27 * p.s, 3 * p.s, '#ffd76e');
    for (const dx of [-44, 44]) {
      rrect(ctx, p.x + dx * p.s - 14 * p.s, y - 66 * p.s, 28 * p.s, 28 * p.s, 3, '#ffd76e');
      ctx.strokeStyle = '#5e4028'; ctx.lineWidth = 3;
      ctx.strokeRect(p.x + dx * p.s - 14 * p.s, y - 66 * p.s, 28 * p.s, 28 * p.s);
      ctx.beginPath();
      ctx.moveTo(p.x + dx * p.s, y - 66 * p.s); ctx.lineTo(p.x + dx * p.s, y - 38 * p.s);
      ctx.moveTo(p.x + dx * p.s - 14 * p.s, y - 52 * p.s); ctx.lineTo(p.x + dx * p.s + 14 * p.s, y - 52 * p.s);
      ctx.stroke();
    }
    if (p.v) { // wreath on the door
      ctx.strokeStyle = '#2e7d3c'; ctx.lineWidth = 6 * p.s;
      ctx.beginPath(); ctx.arc(p.x, y - 40 * p.s, 10 * p.s, 0, Math.PI * 2); ctx.stroke();
      circle(ctx, p.x, y - 30 * p.s, 3.4 * p.s, '#e84a4a');
    }
  },
  snowman(ctx, p) {
    shadow(ctx, p.x, p.y + 4, 38 * p.s);
    circle(ctx, p.x, p.y - 26 * p.s, 30 * p.s, '#ffffff');
    circle(ctx, p.x, p.y - 68 * p.s, 21 * p.s, '#ffffff');
    circle(ctx, p.x, p.y - 100 * p.s, 15 * p.s, '#ffffff');
    circle(ctx, p.x - 5 * p.s, p.y - 104 * p.s, 2.2 * p.s, '#223');
    circle(ctx, p.x + 5 * p.s, p.y - 104 * p.s, 2.2 * p.s, '#223');
    tri(ctx, p.x, p.y - 100 * p.s, p.x + 20 * p.s, p.y - 97 * p.s, p.x, p.y - 94 * p.s, '#f39c2c');
    for (let i = 0; i < 3; i++) circle(ctx, p.x, p.y - (76 - i * 13) * p.s, 2.8 * p.s, '#33415e');
    ctx.strokeStyle = p.c || '#e84a4a'; ctx.lineWidth = 8 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x - 13 * p.s, p.y - 88 * p.s);
    ctx.quadraticCurveTo(p.x, p.y - 82 * p.s, p.x + 13 * p.s, p.y - 88 * p.s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p.x + 10 * p.s, p.y - 86 * p.s); ctx.lineTo(p.x + 16 * p.s, p.y - 62 * p.s); ctx.stroke();
    ctx.strokeStyle = '#6e4a2a'; ctx.lineWidth = 4 * p.s;
    ctx.beginPath(); ctx.moveTo(p.x - 18 * p.s, p.y - 70 * p.s); ctx.lineTo(p.x - 44 * p.s, p.y - 92 * p.s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p.x + 18 * p.s, p.y - 70 * p.s); ctx.lineTo(p.x + 44 * p.s, p.y - 88 * p.s); ctx.stroke();
    rrect(ctx, p.x - 15 * p.s, p.y - 116 * p.s, 30 * p.s, 6 * p.s, 3, '#33415e');
    rrect(ctx, p.x - 10 * p.s, p.y - 138 * p.s, 20 * p.s, 23 * p.s, 3, '#33415e');
    ctx.fillStyle = p.c || '#e84a4a'; ctx.fillRect(p.x - 10 * p.s, p.y - 121 * p.s, 20 * p.s, 6 * p.s);
  },
  sled(ctx, p) {
    shadow(ctx, p.x, p.y + 4, 48 * p.s);
    ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 5 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x - 46 * p.s, p.y);
    ctx.lineTo(p.x + 38 * p.s, p.y);
    ctx.quadraticCurveTo(p.x + 52 * p.s, p.y, p.x + 52 * p.s, p.y - 14 * p.s); ctx.stroke();
    ctx.fillStyle = p.c || '#c93b4e';
    for (let i = 0; i < 4; i++) rrect(ctx, p.x - 42 * p.s + i * 22 * p.s, p.y - 22 * p.s, 17 * p.s, 8 * p.s, 3, p.c || '#c93b4e');
    ctx.strokeStyle = '#6e4a2a'; ctx.lineWidth = 4 * p.s;
    ctx.beginPath(); ctx.moveTo(p.x - 36 * p.s, p.y - 14 * p.s); ctx.lineTo(p.x - 36 * p.s, p.y - 2 * p.s);
    ctx.moveTo(p.x + 30 * p.s, p.y - 14 * p.s); ctx.lineTo(p.x + 30 * p.s, p.y - 2 * p.s); ctx.stroke();
  },
  palm(ctx, p) {
    shadow(ctx, p.x, p.y + 4, 40 * p.s);
    const f = p.flip ? -1 : 1;
    ctx.strokeStyle = '#9a6b3f'; ctx.lineWidth = 11 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x, p.y);
    ctx.quadraticCurveTo(p.x + 8 * f * p.s, p.y - 70 * p.s, p.x + 30 * f * p.s, p.y - 122 * p.s);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(110,74,42,0.6)'; ctx.lineWidth = 2.4;
    for (let i = 1; i < 6; i++) {
      const yy = p.y - i * 20 * p.s, xx = p.x + (i * i * 0.9) * f * p.s;
      ctx.beginPath(); ctx.moveTo(xx - 6 * p.s, yy); ctx.lineTo(xx + 6 * p.s, yy - 3 * p.s); ctx.stroke();
    }
    const tx = p.x + 30 * f * p.s, ty = p.y - 122 * p.s;
    ctx.strokeStyle = p.c || '#3e9a4e'; ctx.lineWidth = 6.4 * p.s;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI * (0.08 + i * 0.14);
      ctx.beginPath(); ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * 52 * p.s, ty + Math.sin(a) * 44 * p.s - 12 * p.s,
        tx + Math.cos(a) * 78 * p.s, ty + Math.sin(a) * 58 * p.s + 22 * p.s);
      ctx.stroke();
    }
    circle(ctx, tx - 7 * p.s, ty + 7 * p.s, 7 * p.s, '#7a4a22');
    circle(ctx, tx + 8 * p.s, ty + 9 * p.s, 6.4 * p.s, '#8a5a2a');
  },
  cactus(ctx, p) {
    shadow(ctx, p.x, p.y + 3, 30 * p.s);
    const c = p.c || '#3e8a5e';
    rrect(ctx, p.x - 13 * p.s, p.y - 96 * p.s, 26 * p.s, 96 * p.s, 13 * p.s, c);
    rrect(ctx, p.x - 38 * p.s, p.y - 74 * p.s, 16 * p.s, 40 * p.s, 8 * p.s, c);
    rrect(ctx, p.x - 38 * p.s, p.y - 44 * p.s, 28 * p.s, 15 * p.s, 7 * p.s, c);
    rrect(ctx, p.x + 22 * p.s, p.y - 86 * p.s, 16 * p.s, 44 * p.s, 8 * p.s, c);
    rrect(ctx, p.x + 10 * p.s, p.y - 52 * p.s, 28 * p.s, 15 * p.s, 7 * p.s, c);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2;
    for (const dx of [-6, 0, 6]) {
      ctx.beginPath(); ctx.moveTo(p.x + dx * p.s, p.y - 88 * p.s); ctx.lineTo(p.x + dx * p.s, p.y - 8 * p.s); ctx.stroke();
    }
    if (p.v) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        circle(ctx, p.x + Math.cos(a) * 6 * p.s, p.y - 102 * p.s + Math.sin(a) * 6 * p.s, 5.4 * p.s, '#ff8ab0');
      }
      circle(ctx, p.x, p.y - 102 * p.s, 4 * p.s, '#ffd76e');
    }
  },
  tent(ctx, p) {
    shadow(ctx, p.x, p.y + 5, 78 * p.s);
    tri(ctx, p.x - 82 * p.s, p.y, p.x, p.y - 104 * p.s, p.x + 82 * p.s, p.y, p.c || '#c9563c');
    tri(ctx, p.x - 82 * p.s, p.y, p.x, p.y - 104 * p.s, p.x - 20 * p.s, p.y, 'rgba(0,0,0,0.14)');
    tri(ctx, p.x - 26 * p.s, p.y, p.x, p.y - 62 * p.s, p.x + 26 * p.s, p.y, '#5e2f22');
    tri(ctx, p.x - 26 * p.s, p.y, p.x, p.y - 62 * p.s, p.x - 4 * p.s, p.y, p.c2 || '#e8d9b8');
    ctx.strokeStyle = '#8a5a34'; ctx.lineWidth = 3.4 * p.s;
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 104 * p.s); ctx.lineTo(p.x, p.y - 128 * p.s); ctx.stroke();
    tri(ctx, p.x, p.y - 128 * p.s, p.x + 30 * p.s, p.y - 120 * p.s, p.x, p.y - 112 * p.s, '#ffd76e');
    ctx.strokeStyle = 'rgba(90,60,30,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(p.x - 60 * p.s, p.y - 34 * p.s); ctx.lineTo(p.x - 96 * p.s, p.y + 2 * p.s);
    ctx.moveTo(p.x + 60 * p.s, p.y - 34 * p.s); ctx.lineTo(p.x + 96 * p.s, p.y + 2 * p.s); ctx.stroke();
  },
  camel(ctx, p) {
    const f = p.flip ? -1 : 1, c = p.c || '#c98d4e', dark = '#a8743a';
    shadow(ctx, p.x, p.y + 4, 62 * p.s);
    ctx.fillStyle = dark;
    for (const dx of [-38, -22, 26, 42]) ctx.fillRect(p.x + dx * f * p.s - 5 * p.s, p.y - 58 * p.s, 10 * p.s, 58 * p.s);
    ellipse(ctx, p.x, p.y - 74 * p.s, 56 * p.s, 27 * p.s, c);
    ellipse(ctx, p.x - 16 * f * p.s, p.y - 98 * p.s, 21 * p.s, 17 * p.s, c);
    ellipse(ctx, p.x + 18 * f * p.s, p.y - 100 * p.s, 20 * p.s, 16 * p.s, c);
    rrect(ctx, p.x - 20 * f * p.s - 20 * p.s, p.y - 112 * p.s, 42 * p.s, 26 * p.s, 6, p.c2 || '#b83a5e');
    ctx.strokeStyle = c; ctx.lineWidth = 17 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x + 48 * f * p.s, p.y - 84 * p.s);
    ctx.quadraticCurveTo(p.x + 66 * f * p.s, p.y - 116 * p.s, p.x + 74 * f * p.s, p.y - 132 * p.s);
    ctx.stroke();
    ellipse(ctx, p.x + 82 * f * p.s, p.y - 134 * p.s, 17 * p.s, 10 * p.s, c);
    circle(ctx, p.x + 78 * f * p.s, p.y - 137 * p.s, 2.4 * p.s, '#33241a');
    tri(ctx, p.x + 68 * f * p.s, p.y - 140 * p.s, p.x + 72 * f * p.s, p.y - 150 * p.s, p.x + 76 * f * p.s, p.y - 140 * p.s, dark);
    ctx.strokeStyle = dark; ctx.lineWidth = 5 * p.s;
    ctx.beginPath(); ctx.moveTo(p.x - 54 * f * p.s, p.y - 82 * p.s);
    ctx.quadraticCurveTo(p.x - 64 * f * p.s, p.y - 58 * p.s, p.x - 60 * f * p.s, p.y - 40 * p.s);
    ctx.stroke();
    circle(ctx, p.x - 60 * f * p.s, p.y - 38 * p.s, 5 * p.s, '#6e4a2a');
  },
  rock(ctx, p) {
    shadow(ctx, p.x, p.y + 3, 34 * p.s);
    ctx.fillStyle = p.c || '#9a8d7d';
    ctx.beginPath();
    ctx.moveTo(p.x - 34 * p.s, p.y);
    ctx.lineTo(p.x - 24 * p.s, p.y - 26 * p.s); ctx.lineTo(p.x - 2 * p.s, p.y - 38 * p.s);
    ctx.lineTo(p.x + 24 * p.s, p.y - 28 * p.s); ctx.lineTo(p.x + 34 * p.s, p.y);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath();
    ctx.moveTo(p.x - 24 * p.s, p.y - 26 * p.s); ctx.lineTo(p.x - 2 * p.s, p.y - 38 * p.s);
    ctx.lineTo(p.x + 6 * p.s, p.y - 18 * p.s); ctx.lineTo(p.x - 14 * p.s, p.y - 12 * p.s);
    ctx.closePath(); ctx.fill();
  },
  lamp(ctx, p) {
    ctx.fillStyle = '#2c3550';
    ctx.fillRect(p.x - 4 * p.s, p.y - 128 * p.s, 8 * p.s, 128 * p.s);
    rrect(ctx, p.x - 13 * p.s, p.y - 8 * p.s, 26 * p.s, 9 * p.s, 3, '#2c3550');
    const g = ctx.createRadialGradient(p.x, p.y - 142 * p.s, 2, p.x, p.y - 142 * p.s, 52 * p.s);
    g.addColorStop(0, 'rgba(255,214,130,0.65)'); g.addColorStop(1, 'rgba(255,214,130,0)');
    ctx.fillStyle = g; ctx.fillRect(p.x - 54 * p.s, p.y - 196 * p.s, 108 * p.s, 108 * p.s);
    circle(ctx, p.x, p.y - 142 * p.s, 15 * p.s, '#ffe3a1');
    circle(ctx, p.x, p.y - 142 * p.s, 10 * p.s, '#fff3cf');
    tri(ctx, p.x - 19 * p.s, p.y - 152 * p.s, p.x, p.y - 172 * p.s, p.x + 19 * p.s, p.y - 152 * p.s, '#2c3550');
  },
  umbrella(ctx, p) {
    const c = p.c || '#e84a4a';
    ctx.strokeStyle = '#33415e'; ctx.lineWidth = 4 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x, p.y - 74 * p.s); ctx.stroke();
    ctx.beginPath(); ctx.arc(p.x - 8 * p.s, p.y, 8 * p.s, 0, Math.PI); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a0 = Math.PI + (i / 6) * Math.PI, a1 = Math.PI + ((i + 1) / 6) * Math.PI;
      ctx.fillStyle = i % 2 ? '#f7f2e8' : c;
      ctx.beginPath(); ctx.moveTo(p.x, p.y - 76 * p.s);
      ctx.arc(p.x, p.y - 74 * p.s, 56 * p.s, a0, a1);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = '#33415e'; ctx.lineWidth = 3 * p.s;
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 130 * p.s); ctx.lineTo(p.x, p.y - 140 * p.s); ctx.stroke();
    // the person under it
    circle(ctx, p.x + 4 * p.s, p.y - 56 * p.s, 10 * p.s, '#f2c49b');
    rrect(ctx, p.x - 7 * p.s, p.y - 47 * p.s, 22 * p.s, 34 * p.s, 8, p.c2 || '#2e7d9e');
    ctx.fillStyle = '#33415e';
    ctx.fillRect(p.x - 5 * p.s, p.y - 14 * p.s, 8 * p.s, 14 * p.s);
    ctx.fillRect(p.x + 7 * p.s, p.y - 14 * p.s, 8 * p.s, 14 * p.s);
  },
  trafficlight(ctx, p) {
    ctx.fillStyle = '#2c3550';
    ctx.fillRect(p.x - 4 * p.s, p.y - 104 * p.s, 8 * p.s, 104 * p.s);
    rrect(ctx, p.x - 17 * p.s, p.y - 176 * p.s, 34 * p.s, 76 * p.s, 8, '#232a42');
    const lights = [['#e84a4a', -158], ['#f7b731', -134], ['#3ec96b', -110]];
    lights.forEach(([c, dy], i) => {
      const on = (p.v || 0) === i;
      if (on) circle(ctx, p.x, p.y + dy * p.s, 15 * p.s, 'rgba(255,240,190,0.35)');
      circle(ctx, p.x, p.y + dy * p.s, 10 * p.s, on ? c : 'rgba(120,130,155,0.5)');
    });
  },
  busstop(ctx, p) {
    shadow(ctx, p.x, p.y + 4, 66 * p.s);
    ctx.fillStyle = '#33415e';
    ctx.fillRect(p.x - 58 * p.s, p.y - 104 * p.s, 7 * p.s, 104 * p.s);
    ctx.fillRect(p.x + 51 * p.s, p.y - 104 * p.s, 7 * p.s, 104 * p.s);
    rrect(ctx, p.x - 68 * p.s, p.y - 118 * p.s, 136 * p.s, 16 * p.s, 7, p.c || '#2e7d9e');
    rrect(ctx, p.x - 50 * p.s, p.y - 98 * p.s, 44 * p.s, 62 * p.s, 4, 'rgba(190,225,245,0.5)');
    rrect(ctx, p.x + 4 * p.s, p.y - 98 * p.s, 44 * p.s, 62 * p.s, 4, 'rgba(190,225,245,0.38)');
    rrect(ctx, p.x - 52 * p.s, p.y - 30 * p.s, 104 * p.s, 9 * p.s, 3, '#8a5a34');
    circle(ctx, p.x + 66 * p.s, p.y - 132 * p.s, 17 * p.s, '#f7b731');
    ctx.fillStyle = '#33415e';
    ctx.font = `bold ${19 * p.s}px Trebuchet MS, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('B', p.x + 66 * p.s, p.y - 131 * p.s);
  },
  puddle(ctx, p) {
    ellipse(ctx, p.x, p.y, 44 * p.s, 11 * p.s, 'rgba(150,195,235,0.55)');
    ellipse(ctx, p.x - 8 * p.s, p.y - 2 * p.s, 30 * p.s, 7 * p.s, 'rgba(200,228,255,0.6)');
    ctx.strokeStyle = 'rgba(230,245,255,0.8)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(p.x + 12 * p.s, p.y, 13 * p.s, 3.6 * p.s, 0, 0, Math.PI * 2); ctx.stroke();
  },
  balloon(ctx, p, t) {
    const sway = Math.sin(t * 1.3 + p.x * 0.07) * 5;
    const x = p.x + sway;
    ctx.strokeStyle = 'rgba(50,40,70,0.7)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(p.x, p.y);
    ctx.quadraticCurveTo(p.x + sway * 0.4, p.y - 44 * p.s, x, p.y - 84 * p.s); ctx.stroke();
    ellipse(ctx, x, p.y - 112 * p.s, 27 * p.s, 33 * p.s, p.c || '#e84a7a');
    ellipse(ctx, x - 10 * p.s, p.y - 124 * p.s, 8 * p.s, 14 * p.s, 'rgba(255,255,255,0.45)');
    tri(ctx, x - 5 * p.s, p.y - 80 * p.s, x + 5 * p.s, p.y - 80 * p.s, x, p.y - 72 * p.s, p.c || '#e84a7a');
  },
  kite(ctx, p, t) {
    const sway = Math.sin(t * 1.1 + p.x) * 6;
    const x = p.x + sway, y = p.y;
    tri(ctx, x, y - 44 * p.s, x + 30 * p.s, y, x, y + 52 * p.s, p.c || '#f39c2c');
    tri(ctx, x, y - 44 * p.s, x - 30 * p.s, y, x, y + 52 * p.s, p.c2 || '#e84a4a');
    ctx.strokeStyle = 'rgba(60,50,80,0.6)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y + 52 * p.s);
    ctx.quadraticCurveTo(x - 18 * p.s, y + 92 * p.s, x + 6 * p.s, y + 128 * p.s); ctx.stroke();
    for (let i = 0; i < 4; i++)
      circle(ctx, x - 8 * p.s + (i % 2) * 14 * p.s, y + (66 + i * 18) * p.s, 4.4 * p.s,
        ['#4ab8e0', '#7ac74f', '#e86aa8', '#ffd76e'][i]);
  },
  mushroom(ctx, p) {
    shadow(ctx, p.x, p.y + 2, 22 * p.s);
    rrect(ctx, p.x - 7 * p.s, p.y - 26 * p.s, 14 * p.s, 26 * p.s, 6, '#f4ead8');
    ctx.fillStyle = p.c || '#d8453a';
    ctx.beginPath(); ctx.arc(p.x, p.y - 24 * p.s, 25 * p.s, Math.PI, 0); ctx.closePath(); ctx.fill();
    for (const [dx, dy, r] of [[-12, -36, 4.4], [2, -44, 5.2], [13, -33, 3.8], [-3, -30, 3.2]])
      circle(ctx, p.x + dx * p.s, p.y + dy * p.s, r * p.s, 'rgba(255,255,255,0.9)');
  },
  gift(ctx, p) {
    shadow(ctx, p.x, p.y + 3, 30 * p.s);
    rrect(ctx, p.x - 24 * p.s, p.y - 38 * p.s, 48 * p.s, 38 * p.s, 4, p.c || '#2e7d9e');
    rrect(ctx, p.x - 27 * p.s, p.y - 48 * p.s, 54 * p.s, 13 * p.s, 4, p.c2 || '#ffd76e');
    ctx.fillStyle = p.c2 || '#ffd76e';
    ctx.fillRect(p.x - 5 * p.s, p.y - 48 * p.s, 10 * p.s, 48 * p.s);
    ellipse(ctx, p.x - 10 * p.s, p.y - 56 * p.s, 10 * p.s, 6 * p.s, p.c2 || '#ffd76e');
    ellipse(ctx, p.x + 10 * p.s, p.y - 56 * p.s, 10 * p.s, 6 * p.s, p.c2 || '#ffd76e');
  },
  snowflake(ctx, p) {
    ctx.strokeStyle = p.c || 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2.2 * p.s; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI;
      ctx.beginPath();
      ctx.moveTo(p.x - Math.cos(a) * 10 * p.s, p.y - Math.sin(a) * 10 * p.s);
      ctx.lineTo(p.x + Math.cos(a) * 10 * p.s, p.y + Math.sin(a) * 10 * p.s);
      ctx.stroke();
    }
    circle(ctx, p.x, p.y, 2.4 * p.s, '#ffffff');
  },
  icicle(ctx, p) {
    tri(ctx, p.x - 7 * p.s, p.y, p.x + 7 * p.s, p.y, p.x, p.y + 34 * p.s, 'rgba(190,228,250,0.92)');
    tri(ctx, p.x - 3 * p.s, p.y, p.x + 2 * p.s, p.y, p.x, p.y + 26 * p.s, 'rgba(255,255,255,0.75)');
  },
  shell(ctx, p) {
    ctx.fillStyle = p.c || '#f6c9a8';
    ctx.beginPath(); ctx.arc(p.x, p.y, 15 * p.s, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(190,120,80,0.7)'; ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + i * 6.4 * p.s, p.y - 14 * p.s); ctx.stroke();
    }
  },
  anchor(ctx, p) {
    ctx.strokeStyle = p.c || '#4a5468'; ctx.lineWidth = 6 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(p.x, p.y - 52 * p.s, 9 * p.s, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p.x, p.y - 43 * p.s); ctx.lineTo(p.x, p.y - 4 * p.s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p.x - 20 * p.s, p.y - 34 * p.s); ctx.lineTo(p.x + 20 * p.s, p.y - 34 * p.s); ctx.stroke();
    ctx.beginPath(); ctx.arc(p.x, p.y - 26 * p.s, 26 * p.s, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    tri(ctx, p.x - 30 * p.s, p.y - 22 * p.s, p.x - 16 * p.s, p.y - 30 * p.s, p.x - 20 * p.s, p.y - 12 * p.s, p.c || '#4a5468');
    tri(ctx, p.x + 30 * p.s, p.y - 22 * p.s, p.x + 16 * p.s, p.y - 30 * p.s, p.x + 20 * p.s, p.y - 12 * p.s, p.c || '#4a5468');
  },
  lifebuoy(ctx, p) {
    circle(ctx, p.x, p.y, 24 * p.s, '#f7f2e8');
    ctx.strokeStyle = p.c || '#e84a4a'; ctx.lineWidth = 13 * p.s;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 17.5 * p.s, i * Math.PI / 2 + 0.35, i * Math.PI / 2 + 1.22);
      ctx.stroke();
    }
    circle(ctx, p.x, p.y, 10.5 * p.s, 'rgba(60,90,120,0.35)');
  },
  wateringcan(ctx, p) {
    shadow(ctx, p.x, p.y + 3, 34 * p.s);
    const c = p.c || '#3e9a8a';
    rrect(ctx, p.x - 24 * p.s, p.y - 40 * p.s, 48 * p.s, 40 * p.s, 7, c);
    ctx.strokeStyle = c; ctx.lineWidth = 7 * p.s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p.x + 22 * p.s, p.y - 32 * p.s);
    ctx.lineTo(p.x + 46 * p.s, p.y - 52 * p.s); ctx.stroke();
    ellipse(ctx, p.x + 50 * p.s, p.y - 55 * p.s, 9 * p.s, 6 * p.s, c);
    ctx.beginPath(); ctx.arc(p.x - 4 * p.s, p.y - 42 * p.s, 17 * p.s, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p.x - 24 * p.s, p.y - 30 * p.s);
    ctx.quadraticCurveTo(p.x - 40 * p.s, p.y - 22 * p.s, p.x - 24 * p.s, p.y - 10 * p.s); ctx.stroke();
  },
  jar(ctx, p) {
    shadow(ctx, p.x, p.y + 3, 26 * p.s);
    ctx.fillStyle = p.c || '#b45a3c';
    ctx.beginPath();
    ctx.moveTo(p.x - 13 * p.s, p.y - 52 * p.s);
    ctx.quadraticCurveTo(p.x - 27 * p.s, p.y - 34 * p.s, p.x - 23 * p.s, p.y - 12 * p.s);
    ctx.quadraticCurveTo(p.x - 19 * p.s, p.y, p.x, p.y);
    ctx.quadraticCurveTo(p.x + 19 * p.s, p.y, p.x + 23 * p.s, p.y - 12 * p.s);
    ctx.quadraticCurveTo(p.x + 27 * p.s, p.y - 34 * p.s, p.x + 13 * p.s, p.y - 52 * p.s);
    ctx.closePath(); ctx.fill();
    rrect(ctx, p.x - 15 * p.s, p.y - 60 * p.s, 30 * p.s, 10 * p.s, 4, '#8a4228');
    ctx.strokeStyle = 'rgba(255,230,190,0.75)'; ctx.lineWidth = 3.4 * p.s;
    ctx.beginPath(); ctx.moveTo(p.x - 21 * p.s, p.y - 30 * p.s);
    ctx.quadraticCurveTo(p.x, p.y - 22 * p.s, p.x + 21 * p.s, p.y - 30 * p.s); ctx.stroke();
  },
  teapot(ctx, p) {
    shadow(ctx, p.x, p.y + 3, 34 * p.s);
    const c = p.c || '#4a7db8';
    ellipse(ctx, p.x, p.y - 22 * p.s, 30 * p.s, 23 * p.s, c);
    tri(ctx, p.x + 24 * p.s, p.y - 30 * p.s, p.x + 48 * p.s, p.y - 46 * p.s, p.x + 28 * p.s, p.y - 16 * p.s, c);
    ctx.strokeStyle = c; ctx.lineWidth = 6 * p.s;
    ctx.beginPath(); ctx.arc(p.x - 30 * p.s, p.y - 24 * p.s, 13 * p.s, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ellipse(ctx, p.x, p.y - 44 * p.s, 13 * p.s, 6 * p.s, c);
    circle(ctx, p.x, p.y - 51 * p.s, 5 * p.s, '#ffd76e');
    circle(ctx, p.x - 8 * p.s, p.y - 24 * p.s, 4 * p.s, 'rgba(255,255,255,0.7)');
    circle(ctx, p.x + 9 * p.s, p.y - 17 * p.s, 3.2 * p.s, 'rgba(255,255,255,0.7)');
  },
};

export function drawProp(ctx, prop, t) {
  const painter = PAINTERS[prop.kind];
  if (painter) painter(ctx, prop, t);
}

export function drawBackground(ctx, theme, W, H, t) {
  BACKGROUNDS[theme](ctx, W, H, t);
}
