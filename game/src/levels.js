// Six hand-built scenes. Each level lists its props once; the right panel
// is the same list with the level's differences applied, so the panels can
// never drift apart anywhere else.

import { makeRng, range, pick, scatter } from './rng.js';

const P = (id, kind, x, y, s, extra) => ({ id, kind, x, y, s: s || 1, ...(extra || {}) });
const D = (id, type, at, extra) => ({ id, type, at, r: 40, ...(extra || {}) });

function stars(seed, n, ymax) {
  const rng = makeRng(seed);
  return scatter(rng, n, (i) => P('star' + i, 'star', range(rng, 16, 584), range(rng, 18, ymax),
    range(rng, 0.55, 1.25), { c: pick(rng, ['#ffe9a8', '#ffffff', '#ffd0e0']) }));
}

function flowerBed(seed, n) {
  const rng = makeRng(seed);
  const cols = ['#e86aa8', '#f7b731', '#b45ae0', '#ff7a6b', '#ffffff', '#4ab8e0'];
  return scatter(rng, n, (i) => {
    let x = range(rng, 18, 582);
    if (x > 252 && x < 356) x += x < 304 ? -120 : 120; // keep the path clear
    return P('fl' + i, 'flower', x, range(rng, 468, 554), range(rng, 0.62, 1.05),
      { c: pick(rng, cols) });
  });
}

function snowfall(seed, n) {
  const rng = makeRng(seed);
  return scatter(rng, n, (i) => P('sf' + i, 'snowflake', range(rng, 16, 584),
    range(rng, 24, 330), range(rng, 0.55, 1.1)));
}

function pebbles(seed, n) {
  const rng = makeRng(seed);
  return scatter(rng, n, (i) => P('pb' + i, 'rock', range(rng, 20, 580),
    range(rng, 486, 554), range(rng, 0.26, 0.45), { c: '#c4a06a' }));
}

export const LEVELS = [
  {
    name: 'Lantern Night Market', theme: 'market', time: 180,
    tagline: 'Stalls, lanterns and one very smug cat.',
    props: () => [
      ...stars(1101, 30, 190),
      P('moon', 'moon', 518, 80, 1, { c: '#4c2a66' }),
      P('lightsL', 'stringlights', 152, 116, 1, { v: 0 }),
      P('lightsR', 'stringlights', 452, 100, 1, { v: 2 }),
      P('stallL', 'stall', 108, 480, 1, { c: '#c93b4e', v: 0 }),
      P('stallM', 'stall', 300, 494, 1.04, { c: '#2e8a7d', v: 2 }),
      P('stallR', 'stall', 494, 480, 1, { c: '#7a4ab8', v: 4 }),
      P('lantA', 'lantern', 204, 198, 1, { c: '#e84a4a' }),
      P('lantB', 'lantern', 400, 186, 0.92, { c: '#f39c2c' }),
      P('lantC', 'lantern', 66, 286, 0.85, { c: '#e86aa8' }),
      P('lantD', 'lantern', 540, 292, 0.85, { c: '#2eb8a8' }),
      P('sign', 'sign', 58, 436, 0.92, { c: '#2e7d6b' }),
      P('teapot', 'teapot', 300, 464, 0.74, { c: '#4a7db8' }),
      P('crateA', 'crate', 192, 524, 1, { v: 1 }),
      P('crateB', 'crate', 414, 530, 0.94),
      P('barrelA', 'barrel', 248, 528, 0.95),
      P('barrelB', 'barrel', 354, 522, 0.9, { c: '#7a4a5e' }),
      P('jar', 'jar', 148, 536, 0.9),
      P('cat', 'cat', 452, 544, 1, { c: '#3a3350' }),
      P('balloon', 'balloon', 548, 480, 0.82, { c: '#e84a7a' }),
      P('gift', 'gift', 512, 540, 0.9, { c: '#2e7d9e', c2: '#ffd76e' }),
    ],
    diffs: [
      D('moon', 'scale', [518, 80], { ds: 0.68, r: 42 }),
      D('lantA', 'color', [204, 218], { c: '#2eb8a8' }),
      D('stallM', 'color', [300, 368], { c: '#e8762c', r: 52 }),
      D('crateA', 'remove', [192, 504]),
      D('cat', 'flip', [452, 518]),
      D('lightsR', 'variant', [452, 138], { v: 4, r: 56 }),
      D('barrelB', 'move', [368, 496], { dx: 28, dy: 0 }),
      D('balloon', 'color', [550, 370], { c: '#4a7de8' }),
      D('sign', 'color', [58, 352], { c: '#7a4ab8' }),
      D('shroom', 'add', [238, 530], { prop: P('shroom', 'mushroom', 238, 552, 0.95, { c: '#8a4ae0' }) }),
    ],
  },
  {
    name: 'Harbor at Dawn', theme: 'harbor', time: 170,
    tagline: 'First light, fishing boats and gulls with opinions.',
    props: () => [
      P('sun', 'sun', 482, 94, 1),
      P('cloudA', 'cloud', 118, 78, 1),
      P('cloudB', 'cloud', 326, 56, 0.78),
      P('gullA', 'gull', 208, 134, 1),
      P('gullB', 'gull', 272, 106, 0.9, { flip: true }),
      P('gullC', 'gull', 146, 172, 0.82),
      P('lighthouse', 'lighthouse', 82, 474, 1, { c: '#d8453a' }),
      P('boatA', 'boat', 252, 434, 1, { c: '#b8452e', c2: '#f7f2e2' }),
      P('boatB', 'boat', 452, 456, 0.9, { c: '#2e7d8a', c2: '#ffe9c9', flip: true }),
      P('buoyA', 'buoy', 356, 490, 1, { c: '#e84a4a' }),
      P('buoyB', 'buoy', 542, 424, 0.8, { c: '#f39c2c' }),
      P('crateA', 'crate', 152, 550, 1, { v: 1 }),
      P('barrelA', 'barrel', 208, 554, 0.95),
      P('lifebuoy', 'lifebuoy', 262, 540, 0.95, { c: '#e84a4a' }),
      P('cat', 'cat', 318, 558, 0.95, { c: '#8a8fa8' }),
      P('shellA', 'shell', 418, 550, 1),
      P('shellB', 'shell', 462, 558, 0.8, { c: '#f2a8c0' }),
      P('anchor', 'anchor', 522, 556, 0.95),
      P('crateB', 'crate', 566, 542, 0.85, { c: '#8a6a44' }),
    ],
    diffs: [
      D('sun', 'scale', [482, 94], { ds: 0.7, r: 44 }),
      D('gullB', 'remove', [272, 106], { r: 34 }),
      D('boatA', 'color2', [272, 368], { c2: '#ffd76e', r: 48 }),
      D('lighthouse', 'color', [82, 376], { c: '#2e6bb8', r: 52 }),
      D('buoyA', 'color', [356, 472], { c: '#2eb85e' }),
      D('lifebuoy', 'color', [262, 540], { c: '#2e6bb8', r: 36 }),
      D('cat', 'color', [318, 534], { c: '#e8862c' }),
      D('anchor', 'remove', [522, 528]),
      D('cloudB', 'move', [309, 56], { dx: -34, dy: 0, r: 48 }),
      D('crateA', 'variant', [152, 514], { v: 0 }),
    ],
  },
  {
    name: 'Botanical Garden', theme: 'garden', time: 170,
    tagline: 'Fountain, flower beds and butterflies on patrol.',
    props: () => [
      P('sun', 'sun', 90, 82, 0.95),
      P('cloudA', 'cloud', 298, 64, 0.9),
      P('cloudB', 'cloud', 494, 98, 0.8),
      P('birdA', 'bird', 166, 142, 1),
      P('birdB', 'bird', 210, 118, 0.85),
      P('kite', 'kite', 356, 158, 0.95, { c: '#f39c2c', c2: '#e84a4a' }),
      P('treeL', 'tree', 94, 434, 1.05, { v: 1, c2: '#e84a4a' }),
      P('treeR', 'tree', 514, 438, 0.96, { c: '#357a3c' }),
      P('fence', 'fence', 452, 456, 0.95, { c: '#f0e6d2' }),
      P('bushA', 'bush', 208, 474, 1, { v: 1, c2: '#ff8ab0' }),
      P('bushB', 'bush', 398, 482, 0.95, { v: 1, c2: '#ffd76e' }),
      ...flowerBed(3303, 34),
      P('fountain', 'fountain', 300, 522, 1.05, { c: '#e8b13c' }),
      P('bench', 'bench', 148, 530, 1, { c: '#8a5a34' }),
      P('butterA', 'butterfly', 238, 298, 1.1, { c: '#b45ae0', c2: '#e8a8ff' }),
      P('butterB', 'butterfly', 424, 262, 1, { c: '#f39c2c', c2: '#ffd76e', flip: true }),
      P('mushroom', 'mushroom', 64, 544, 1, { c: '#d8453a' }),
      P('bigflower', 'flower', 258, 552, 1.6, { c: '#e86aa8' }),
      P('can', 'wateringcan', 524, 546, 1, { c: '#3e9a8a' }),
      P('cat', 'cat', 452, 552, 0.9, { c: '#5e4a3a' }),
    ],
    diffs: [
      D('treeR', 'variant', [514, 322], { v: 1, r: 56 }),
      D('fountain', 'color', [300, 417], { c: '#e84a4a', r: 36 }),
      D('bench', 'color', [148, 492], { c: '#2e7d5e', r: 52 }),
      D('butterA', 'color', [238, 298], { c: '#2eb8a8', r: 36 }),
      D('kite', 'color', [356, 158], { c: '#3ec96b', r: 44 }),
      D('mushroom', 'remove', [64, 522]),
      D('can', 'color', [524, 524], { c: '#e84a4a' }),
      D('bushB', 'remove', [398, 458], { r: 48 }),
      D('bigflower', 'color', [258, 504], { c: '#ffd76e', r: 38 }),
      D('fence', 'color', [452, 420], { c: '#f2a8c8', r: 52 }),
      D('cloudB', 'scale', [494, 98], { ds: 0.66, r: 44 }),
    ],
  },
  {
    name: 'Alpine Village', theme: 'alpine', time: 160,
    tagline: 'Snow, a wreath, and a snowman guarding the pond.',
    props: () => [
      P('sun', 'sun', 514, 80, 0.9),
      P('cloudA', 'cloud', 148, 72, 0.95),
      P('cloudB', 'cloud', 356, 52, 0.72),
      ...snowfall(4404, 24),
      P('pineA', 'pine', 64, 502, 1.1),
      P('cabin', 'cabin', 212, 480, 1.05, { v: 1 }),
      P('icicleA', 'icicle', 152, 396, 1),
      P('icicleB', 'icicle', 264, 396, 0.9),
      P('pineB', 'pine', 358, 488, 0.95, { c: '#2e6b4a' }),
      P('pineC', 'pine', 542, 508, 1.15, { v: 1 }),
      P('lamp', 'lamp', 400, 544, 0.95),
      P('snowman', 'snowman', 458, 538, 1, { c: '#e84a4a' }),
      P('sled', 'sled', 118, 550, 1, { c: '#c93b4e' }),
      P('giftA', 'gift', 296, 554, 0.95, { c: '#2e7d9e', c2: '#ffd76e' }),
      P('giftB', 'gift', 334, 558, 0.78, { c: '#7a4ab8', c2: '#ffb3d9' }),
      P('rock', 'rock', 58, 558, 0.9, { c: '#8a97a8' }),
      P('cat', 'cat', 512, 558, 0.9, { c: '#3a3350' }),
    ],
    diffs: [
      D('cabin', 'variant', [212, 438], { v: 0, r: 38 }),
      D('pineC', 'variant', [542, 287], { v: 0, r: 38 }),
      D('snowman', 'color', [458, 452], { c: '#2eb8a8', r: 46 }),
      D('sled', 'color', [118, 534], { c: '#2e6bb8', r: 46 }),
      D('giftA', 'color', [296, 532], { c: '#e84a7a' }),
      D('lamp', 'remove', [400, 470], { r: 48 }),
      D('icicleB', 'remove', [264, 410], { r: 32 }),
      D('cloudA', 'move', [165, 72], { dx: 34, dy: 0, r: 48 }),
      D('sun', 'scale', [514, 80], { ds: 0.7, r: 42 }),
      D('pineB', 'color', [358, 392], { c: '#4a7d9e', r: 52 }),
      D('rock', 'remove', [58, 540]),
    ],
  },
  {
    name: 'Desert Oasis', theme: 'desert', time: 150,
    tagline: 'Palms, a patient camel and very warm sand.',
    props: () => [
      P('sun', 'sun', 300, 98, 1.2),
      P('cloudA', 'cloud', 108, 68, 0.72, { c: 'rgba(255,246,224,0.92)' }),
      P('cloudB', 'cloud', 492, 60, 0.62, { c: 'rgba(255,246,224,0.9)' }),
      P('birdA', 'bird', 166, 130, 1, { c: '#7a5a3a' }),
      P('birdB', 'bird', 212, 106, 0.85, { c: '#7a5a3a' }),
      P('kite', 'kite', 450, 152, 0.92, { c: '#f39c2c', c2: '#e84a4a' }),
      P('palmL', 'palm', 94, 502, 1.05),
      P('tent', 'tent', 300, 456, 1.02, { c: '#c9563c', c2: '#e8d9b8' }),
      P('palmR', 'palm', 510, 494, 1, { flip: true }),
      P('cactusB', 'cactus', 558, 456, 0.85),
      P('bush', 'bush', 394, 482, 0.85, { c: '#a8a04a' }),
      P('rock', 'rock', 142, 472, 1, { c: '#b08a5e' }),
      ...pebbles(5505, 14),
      P('cactusA', 'cactus', 64, 550, 1, { v: 1 }),
      P('jarA', 'jar', 194, 550, 1, { c: '#b45a3c' }),
      P('jarB', 'jar', 232, 558, 0.8, { c: '#2e8a7d' }),
      P('camel', 'camel', 448, 542, 1, { c2: '#b83a5e' }),
      P('sign', 'sign', 548, 556, 0.88, { c: '#2e7d6b', v: '≈' }),
    ],
    diffs: [
      D('sun', 'scale', [300, 98], { ds: 0.72, r: 50 }),
      D('palmL', 'flip', [94, 388], { r: 58 }),
      D('tent', 'color', [300, 404], { c: '#2e8a7d', r: 58 }),
      D('camel', 'color2', [448, 446], { c2: '#2e6bb8', r: 50 }),
      D('cactusA', 'variant', [64, 448], { v: 0, r: 38 }),
      D('jarA', 'color', [194, 524], { c: '#7a4ab8' }),
      D('rock', 'move', [157, 456], { dx: 30, dy: 0 }),
      D('bush', 'remove', [394, 458], { r: 46 }),
      D('kite', 'color2', [450, 152], { c2: '#8a4ae0', r: 44 }),
      D('birdB', 'remove', [212, 106], { r: 32 }),
      D('sign', 'color', [548, 474], { c: '#c9563c' }),
      D('cactusB', 'scale', [558, 414], { ds: 1.3, r: 46 }),
    ],
  },
  {
    name: 'Rainy City Corner', theme: 'city', time: 150,
    tagline: 'Wet pavement, lit windows and umbrellas up.',
    props: () => [
      P('lampL', 'lamp', 82, 522, 1),
      P('lampR', 'lamp', 518, 522, 1),
      P('busstop', 'busstop', 142, 550, 1, { c: '#2e7d9e' }),
      P('balloon', 'balloon', 214, 474, 0.92, { c: '#f7b731' }),
      P('traffic', 'trafficlight', 302, 542, 1, { v: 2 }),
      P('sign', 'sign', 556, 444, 0.9, { c: '#2e7d6b' }),
      P('puddleA', 'puddle', 248, 538, 1),
      P('puddleB', 'puddle', 468, 534, 0.8),
      P('cat', 'cat', 342, 558, 0.95, { c: '#3a3350' }),
      P('umbA', 'umbrella', 422, 550, 1, { c: '#e84a4a', c2: '#2e7d9e' }),
      P('umbB', 'umbrella', 514, 558, 0.9, { c: '#2e6bb8', c2: '#e8b13c' }),
      P('crate', 'crate', 562, 550, 0.88),
    ],
    diffs: [
      D('traffic', 'variant', [302, 402], { v: 0, r: 46 }),
      D('umbA', 'color', [422, 452], { c: '#8a4ae0', r: 52 }),
      D('umbB', 'color2', [514, 528], { c2: '#e84a7a', r: 38 }),
      D('lampR', 'remove', [518, 444], { r: 50 }),
      D('busstop', 'color', [142, 442], { c: '#e8762c', r: 58 }),
      D('puddleA', 'scale', [248, 536], { ds: 1.45, r: 36 }),
      D('cat', 'flip', [342, 534]),
      D('crate', 'variant', [562, 516], { v: 1, r: 34 }),
      D('balloon', 'color', [214, 372], { c: '#3ec96b' }),
      D('sign', 'color', [556, 362], { c: '#c93b4e' }),
      D('puddleB', 'remove', [468, 534], { r: 34 }),
      D('gift', 'add', [142, 500], { prop: P('gift', 'gift', 142, 524, 0.8, { c: '#b83a5e', c2: '#ffd76e' }) }),
    ],
  },
];

// The right-hand panel: same props, differences applied.
export function rightPanelProps(level) {
  const props = level.props().map((p) => ({ ...p }));
  const byId = new Map(props.map((p) => [p.id, p]));
  const removed = new Set();
  for (const diff of level.diffs) {
    if (diff.type === 'add') { props.push({ ...diff.prop }); continue; }
    const p = byId.get(diff.id);
    if (!p) continue;
    if (diff.type === 'remove') removed.add(diff.id);
    else if (diff.type === 'color') p.c = diff.c;
    else if (diff.type === 'color2') p.c2 = diff.c2;
    else if (diff.type === 'move') { p.x += diff.dx; p.y += diff.dy; }
    else if (diff.type === 'scale') p.s *= diff.ds;
    else if (diff.type === 'flip') p.flip = !p.flip;
    else if (diff.type === 'variant') p.v = diff.v;
  }
  return props.filter((p) => !removed.has(p.id));
}

export function leftPanelProps(level) {
  return level.props();
}
