// 도면에 그려진 가구. (x,y) 중심, r = 회전(라디안), w×d = 도면에서 잰 크기. 정면은 로컬 -Y.
import { truck, sedan } from './cars.js';
import { windows, roomAt, floorZ } from './plan.js';
const q = Math.PI / 2, I = (f, t, x, y, w, d, r = 0, o = {}) => ({ f, t, x, y, w, d, r, ...o });
export const items = [
  // 거실
  I(1, 'rug', 32.5, 32.6, 12.6, 11.2, 0, { c: 'rug' }), I(1, 'sofa', 36.6, 32.5, 9, 3.2, -q), I(1, 'armchair', 29.7, 37, 2.8, 2.8, 0), I(1, 'armchair', 33.1, 37, 2.8, 2.8, 0),
  I(1, 'armchair', 29.7, 28.1, 2.8, 2.8, 2 * q), I(1, 'armchair', 33.1, 28.1, 2.8, 2.8, 2 * q), I(1, 'coffee', 31.3, 32.5, 3.4, 4.4), I(1, 'fireplace', 21.7, 32.55, 2.3, 6.7),
  // 식탁
  I(1, 'round', 48.7, 32.4, 4.5, 4.5), ...[0, 1, 2, 3, 4, 5].map(i => { const a = q + i * Math.PI / 3; return I(1, 'chair', 48.7 + Math.cos(a) * 3.05, 32.4 + Math.sin(a) * 3.05, 1.5, 1.5, a - q); }),
  // 주방
  I(1, 'island', 59.2, 31.6, 4, 8), ...[34.6, 32.6, 30.6, 28.6].map(y => I(1, 'stool', 56.4, y, 1.25, 1.25)),
  I(1, 'counter', 60, 40.45, 11, 2.02, 0, { sink: 1 }), I(1, 'counter', 66.45, 38.2, 2.5, 2.02, -q), I(1, 'range', 66.4, 35.4, 2.1, 3), I(1, 'counter', 66.45, 32.45, 2.9, 2.02, -q), I(1, 'fridge', 66.15, 29.2, 2.6, 3.5),
  I(1, 'counter', 59.1, 20.13, 5, 2.2, q, { sink: 1 }), I(1, 'shelf', 66.7, 20.1, 1.4, 5), I(1, 'shelf', 62.9, 18.1, 4.3, .95),
  // 식당
  I(1, 'table', 60.5, 7.5, 3.6, 8), ...[10.2, 7.5, 4.8].flatMap(y => [I(1, 'chair', 58, y, 1.6, 1.6, q), I(1, 'chair', 63, y, 1.6, 1.6, -q)]), I(1, 'chair', 60.5, 12.4, 1.6, 1.6, 0), I(1, 'chair', 60.5, 2.6, 1.6, 1.6, 2 * q),
  // 서재
  I(1, 'desk', 26.5, 6.7, 6.6, 2.7), I(1, 'chair', 26.5, 9.3, 1.8, 1.8, 0), I(1, 'chair', 24.8, 3.6, 1.6, 1.6, 2 * q), I(1, 'chair', 28.2, 3.6, 1.6, 1.6, 2 * q), I(1, 'bookcase', 21.2, 6.6, 1.3, 12),
  // 현관
  I(1, 'rug', 39, 8.6, 6, 5.4, 0, { c: 'rug2' }),
  // 안방
  I(1, 'bed', 4.1, 37.7, 6.5, 7, q), I(1, 'nightstand', 1.5, 42.3, 1.6, 1.7, q), I(1, 'nightstand', 1.5, 33.3, 1.6, 1.7, q), I(1, 'dresser', 19.15, 36, 6.9, 1.6, -q),
  I(1, 'armchair', 9, 45.2, 2.6, 2.6, .25), I(1, 'armchair', 13.6, 45.2, 2.6, 2.6, -.28),
  // 안방 욕실
  I(1, 'tub', 2.35, 24.2, 2.9, 5.2), I(1, 'vanity', 8.6, 26.75, 7, 1.8, 0, { n: 2 }), I(1, 'shower', 3.32, 18.65, 5.56, 4.08), I(1, 'cabinet', 8.75, 17.45, 4.2, 1.6), I(1, 'toilet', 13.3, 17.7, 1.6, 2.2, 2 * q),
  I(1, 'benchseat', 10, 9.3, 7, 1.4), I(1, 'hanger', 5, 15.6, 8.8, 1.2), I(1, 'hanger', 1.2, 13.2, 1.3, 4.6),
  // 화장실, 머드룸, 세탁실
  I(1, 'toilet', 45.6, 21.5, 1.6, 2.2), I(1, 'vanity', 48.9, 21.2, 2.2, 1.4, -q, { n: 1 }),
  I(1, 'lockers', 78.2, 23.4, 5.4, 1.6, 2 * q), I(1, 'counter', 77.9, 36.45, 5, 2.02, 0, { sink: 1 }), I(1, 'washer', 81.65, 36.3, 2.3, 2.3), I(1, 'washer', 84.05, 36.3, 2.3, 2.3), I(1, 'counter', 86.35, 36.45, 2.1, 2.02), I(1, 'cabinet', 86.5, 31.2, 1.8, 1.5),
  I(1, 'shelf', 71.5, 36.6, 6.8, 1.6), I(1, 'box', 83, 23.9, 2.3, 2.2, 0, { h: 5.5 }), I(1, 'tank', 86, 24, 1.9, 1.9),
  // 차고
I(1, 'car', 73.6, 5.7, 6.1, 15.4, 0, { car: 'sedan', c: 'carWhite' }), I(1, 'car', 82.6, 5.7, 6.7, 18.6, 0, { car: 'truck', c: 'steelCar' }), I(1, 'car', 95, 9, 6.1, 15.4, 0, { car: 'sedan', c: 'carGrey' }),
  I(1, 'porchbench', 47.9, .8, 5, 1.6),
  // 2층
  I(2, 'bed', 30, 6.05, 5.4, 6.6, -q), I(2, 'nightstand', 32.6, 10.2, 1.5, 1.6, -q), I(2, 'nightstand', 32.6, 1.9, 1.5, 1.6, -q), I(2, 'dresser', 21.4, 12.2, 5, 1.5, q), I(2, 'desk', 21.9, 3, 4, 1.8, q), I(2, 'chair', 24, 3, 1.5, 1.5, -q),
  I(2, 'tub', 21.9, 19.6, 2.5, 5.4), I(2, 'vanity', 25, 21.75, 3, 1.7, 0, { n: 1 }), I(2, 'toilet', 25.9, 18.2, 1.6, 2.2, -q), I(2, 'hanger', 30.6, 21.9, 5.6, 1.4),
  I(2, 'console', 34.7, 6, 5.8, 1.3, q, { tv: 1 }), I(2, 'coffee', 38.5, 6, 1.9, 3.8), I(2, 'sofa', 42, 6, 7, 3, -q), I(2, 'dresser', 34.65, 19.6, 4, 1.2, q), I(2, 'bookcase', 45, 20.4, 1.6, 4.4, 0, { low: 1 }),
  I(2, 'desk', 49.4, 40.35, 4.4, 2, 0), I(2, 'chair', 50.1, 38.5, 1.5, 1.5, 2 * q),
  I(2, 'bed', 63.7, 34.75, 5.4, 6.6, -q), I(2, 'nightstand', 66.7, 38.9, 1.5, 1.6, -q), I(2, 'nightstand', 66.7, 30.6, 1.5, 1.6, -q), I(2, 'dresser', 52.9, 37.6, 5.8, 1.5, q),
  I(2, 'hanger', 55.4, 23.7, 6.4, 1.3), I(2, 'vanity', 60.6, 24, 2.6, 1.8, 2 * q, { n: 1 }), I(2, 'toilet', 63.3, 24.2, 1.6, 2.2, 2 * q), I(2, 'shower', 65.95, 25.6, 3, 5.1),
  I(2, 'vanity', 56, 21.8, 4.8, 1.7, 0, { n: 2 }), I(2, 'tub', 66.1, 20.1, 2.6, 4.9), I(2, 'toilet', 62.6, 18.8, 1.6, 2.2, 2 * q), I(2, 'washer', 51.7, 21.3, 2.3, 2.3, -q), I(2, 'washer', 51.7, 18.9, 2.3, 2.3, -q), I(2, 'box', 50, 26.8, 2.4, 1.9, 0, { h: 5.5 }),
  I(2, 'bed', 63.7, 7, 5.4, 6.6, -q), I(2, 'nightstand', 66.7, 11.2, 1.5, 1.6, -q), I(2, 'nightstand', 66.7, 2.8, 1.5, 1.6, -q), I(2, 'dresser', 54.35, 5.6, 5.6, 1.5, q), I(2, 'hanger', 66.6, 15.2, 1.5, 3.8),
];


// 도면에 없는 소품(평면도에는 그리지 않음)
export const decor = [
  I(1, 'plant', 22.3, 26, 2, 2, 0, { h: 7.4, tree: 1 }), I(1, 'plant', 1.7, 46.2, 1.6, 1.6, 1, { h: 5.2, tree: 1 }), I(1, 'plant', 54.8, 1.9, 1.6, 1.6, 2, { h: 5.8, tree: 1 }), I(1, 'plant', 42.9, 11.8, 1.3, 1.3, 3, { h: 3.4 }),
  I(1, 'plant', 44.7, .9, 1.4, 1.4, 1, { h: 3.4 }), I(1, 'plant', 34.9, .6, 1.4, 1.4, 4, { h: 3.4 }), I(2, 'plant', 45.1, 40.2, 1.4, 1.4, 2, { h: 4.6, tree: 1 }), I(1, 'plant', .9, 21.4, .9, .9, 2, { h: 2.4 }),
  I(1, 'art', 43.93, 7.6, 3.4, .1, -q, { z: 5.6, h: 4.4, s: 1 }), I(1, 'art', 67.4, 7.5, 5.2, .1, -q, { z: 5.7, h: 3.4, s: 2 }), I(1, 'art', .6, 37.7, 4.2, .1, q, { z: 6.5, h: 2.8, s: 3 }), I(1, 'art', 28, 23.09, 4.4, .1, 2 * q, { z: 6, h: 5.4, s: 4 }),
  I(2, 'art', 33.4, 6.05, 3.4, .1, -q, { z: 6.1, h: 2.6, s: 5 }), I(2, 'art', 67.4, 7, 3.4, .1, -q, { z: 6.1, h: 2.6, s: 6 }), I(2, 'art', 67.4, 33.6, 3.4, .1, -q, { z: 6.1, h: 2.6, s: 7 }),
];

// 창 양옆 커튼: 물결 모양 천
export function curtains(B) {
  const rooms = ['study', 'dining', 'bed1', 'bed2', 'bed3', 'bed4', 'great', 'loft'];
  for (const w of windows) {
    if (w.ax !== 'h' || (w.b - w.a) < 7) continue; const m = (w.a + w.b) / 2, s = [-1, 1].find(k => rooms.includes(roomAt(m, w.c + k * .8, w.z0 + 1)?.id)); if (!s) continue; const f = roomAt(m, w.c + s * .8, w.z0 + 1), base = f.id === 'great' ? w.z0 - 1.2 : f.z0 + .06, top = w.z1 + .75, y = w.c + s * .62;
    for (const e of [-1, 1]) { const x0 = e < 0 ? w.a - 1 : w.b - .45, P = []; for (let i = 0; i <= 36; i++) { const u = i / 36; P.push([0, .5, 1].map(t => [x0 + u * 1.45, y + Math.sin(u * 9 * Math.PI) * (.13 + .05 * (1 - t)) * (1 + .2 * Math.sin(i * 1.7)), base + (top - base) * t])); } B.skin(P, 'curtain', () => [0, s, 0]); B.addOcc([x0, y - .12, x0 + 1.45, y + .12, base, top], 0); }
    B.tube([[w.a - 1.3, y, top + .05], [w.b + 1.3, y, top + .05]], .045, 'black', 8);
  }
}

// 각 종류의 형태. B는 geometry.js의 Builder. 정면은 로컬 -Y.
export function buildItem(B, it) {
  const { w, d } = it, X = w / 2, Y = d / 2, q2 = Math.PI * 2;
  const b = (x0, y0, x1, y1, z0, z1, m, occ = 1) => B.box([x0, y0, x1, y1, z0, z1], m, { occ });
  const r = (x0, y0, x1, y1, z0, z1, k, m, o) => B.rbox(x0, y0, x1, y1, z0, z1, k, m, o);
  const cush = (x0, y0, x1, y1, z0, z1, m, p = .1, k = .16, o = {}) => B.rbox(x0, y0, x1, y1, z0, z1, k, m, { puff: [.02, .02, p], seg: 2, occ: 0, ...o });
  const legs = (h, m, t = .15, i = .1) => { for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b(sx * (X - i) - (sx > 0 ? t : 0), sy * (Y - i) - (sy > 0 ? t : 0), sx * (X - i) + (sx < 0 ? t : 0), sy * (Y - i) + (sy < 0 ? t : 0), 0, h, m, 0); };
  const tap = (x, y, z, s = 1) => { B.tube([[x, y, z], [x, y, z + .75], [x, y - s * .06, z + .95], [x, y - s * .25, z + 1.08], [x, y - s * .48, z + 1.02], [x, y - s * .55, z + .86]], .042, 'steel', 8); B.lathe(x, y, [[.09, z], [.09, z + .05], [.05, z + .06]], 'steel', 10, 1, 1, 0); };
  // 서랍·문짝 앞판(-Y면). n칸 × rows단, 틈과 손잡이 포함
  const fronts = (x0, x1, y, z0, z1, n, rows, m, hm = 'black') => { const cw = (x1 - x0) / n, H = z1 - z0; let z = z1; b(x0, y - .014, x1, y - .004, z0, z1, 'black', 0); for (const f of rows) { const h = H * f; for (let i = 0; i < n; i++) { const a = x0 + i * cw + .014, c = x0 + (i + 1) * cw - .014; B.rbox(a, y - .06, c, y + .02, z - h + .014, z - .014, .014, m, { occ: 0, div: 1 }); if (hm) h > 1.4 ? b(i % 2 ? a + .1 : c - .13, y - .11, i % 2 ? a + .13 : c - .1, y - .06, z - .85, z - .2, hm, 0) : b((a + c) / 2 - .28, y - .11, (a + c) / 2 + .28, y - .06, z - .17, z - .14, hm, 0); } z -= h; } };
  const vase = (x, y, z, h, m = 'ceramic', st = 1, sd = 1) => { B.lathe(x, y, [[.001, z], [h * .22, z], [h * .36, z + h * .3], [h * .33, z + h * .6], [h * .15, z + h * .88], [h * .17, z + h], [h * .13, z + h], [h * .1, z + h * .86]], m, 18, 1, 1, 0); if (st) branch(x, y, z + h * .9, h * 1.5, 7, sd); };
  const leaf = (p, dir, L, W, m) => { const l = Math.hypot(...dir), u = dir.map(v => v / l), s = [-u[1], u[0], 0], k = Math.hypot(...s) || 1, v = s.map(e => e / k * W / 2), mid = [0, 1, 2].map(i => p[i] + u[i] * L * .45 + (i === 2 ? L * .06 : 0)), tip = [0, 1, 2].map(i => p[i] + u[i] * L - (i === 2 ? L * .12 : 0)); const pt = [p, mid.map((e, i) => e + v[i]), tip, mid.map((e, i) => e - v[i])], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], g = Math.hypot(...n) || 1, sg = n[2] < 0 ? -1 : 1; B.quad(pt, n.map(e => e / g * sg), [[0, 0], [.5, .5], [1, 0], [.5, -.5]], m); };
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const branch = (x, y, z, h, n, sd) => { const R = rng(sd * 7919 + 3); for (let i = 0; i < n; i++) { const a = R() * q2, t = .18 + R() * .4, e = [x + Math.cos(a) * h * t, y + Math.sin(a) * h * t, z + h * (.75 + R() * .35)], m = [x + Math.cos(a) * h * t * .35, y + Math.sin(a) * h * t * .35, z + h * .5]; B.tube([[x, y, z], m, e], .012, 'bark', 4, 0); for (let k = 0; k < 7; k++) { const f = .35 + k * .1, p = m.map((v, j) => v + (e[j] - v) * f), g = R() * q2; leaf(p, [Math.cos(g), Math.sin(g), .3 + R() * .5], .22 + R() * .12, .09, 'leaf'); } } };
  switch (it.t) {
    case 'rug': r(-X, -Y, X, Y, -.02, .055, .03, it.c, { occ: 0, div: Math.ceil(Math.max(w, d) / .8) }); break;
    case 'sofa': case 'armchair': {
      const S = it.t === 'sofa', a = S ? .62 : .42, n = S ? 3 : 1, cw = (w - 2 * a) / n;
      r(-X + .08, -Y + .16, X - .08, Y - .08, .42, 1.12, .1, 'fabric', { seg: 2 }); B.rbox(-X, Y - .78, X, Y, .5, 2.5, .2, 'fabric', { seg: 2, puff: [0, .04, .03] });
      for (const s of [-1, 1]) B.rbox(s < 0 ? -X : X - a, -Y, s < 0 ? -X + a : X, Y - .3, .45, 1.98, .19, 'fabric', { seg: 2, puff: [.04, .02, .05] });
      for (let i = 0; i < n; i++) { const x0 = -X + a + i * cw; cush(x0 + .015, -Y + .02, x0 + cw - .015, Y - .7, 1.08, 1.62, 'fabric', .09, .17); B.rbox(x0 + .03, Y - 1.28, x0 + cw - .03, Y - .66, 1.55, 2.86, .22, 'fabric', { puff: [.02, .13, .04], seg: 2, occ: 0 }); }
      if (S) { cush(-X + a + .1, Y - 1.62, -X + a + 1.6, Y - 1.2, 1.66, 2.85, 'linen', .02, .16, { puff: [.02, .16, .02] }); cush(X - a - 1.7, Y - 1.6, X - a - .25, Y - 1.2, 1.66, 2.75, 'rust', .02, .16, { puff: [.02, .16, .02] }); }
      for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.tube([[sx * (X - .35), sy * (Y - .4), .45], [sx * (X - .28), sy * (Y - .32), 0]], [.07, .045], 'oak', 8, 0); break;
    }
    case 'coffee': r(-X, -Y, X, Y, 1.18, 1.36, .07, 'walnut', { seg: 2 }); r(-X + .3, -Y + .3, X - .3, Y - .3, .42, .5, .03, 'walnut'); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) r(sx * (X - .28) - .1, sy * (Y - .28) - .1, sx * (X - .28) + .1, sy * (Y - .28) + .1, 0, 1.2, .03, 'walnut', { occ: 0 });
      r(-.55, -.95, .4, -.2, 1.36, 1.46, .015, 'bookC', { occ: 0 }); r(-.45, -.88, .35, -.25, 1.46, 1.54, .015, 'bookB', { occ: 0 }); B.lathe(.1, .75, [[.001, 1.36], [.2, 1.36], [.42, 1.62], [.4, 1.62], [.18, 1.42], [.001, 1.41]], 'ceramic', 20, 1, 1, 0); break;
    case 'fireplace': {
      b(-X, -Y, X, -1.75, 0, 20.41, 'stone'); b(-X, 1.75, X, Y, 0, 20.41, 'stone'); b(-X, -1.75, X, 1.75, 3.1, 20.41, 'stone'); b(-X, -1.75, X, 1.75, 0, .5, 'stone'); b(-X, -1.75, -X + .5, 1.75, .5, 3.1, 'black');
      r(X, -Y - .2, X + 1.5, Y + .2, 0, .5, .05, 'blackstone'); r(X, -Y - .3, X + .75, Y + .3, 4.6, 5.02, .04, 'oak'); vase(X + .4, 2.6, 5.02, .75, 'ceramic', 1, 5); vase(X + .38, -2.7, 5.02, .5, 'black', 0);
      b(X - .06, -1.85, X + .03, -1.75, .5, 3.2, 'black', 0); b(X - .06, 1.75, X + .03, 1.85, .5, 3.2, 'black', 0); b(X - .06, -1.85, X + .03, 1.85, 3.1, 3.2, 'black', 0);
      B.tube([[.1, -1, .68], [.15, 1, .7]], .16, 'bark', 10); B.tube([[-.2, -.9, .7], [-.15, .9, .68]], .15, 'bark', 10); B.tube([[-.1, -.75, .93], [.1, .8, .98]], .13, 'bark', 10); break;
    }
    case 'round': B.lathe(0, 0, [[.001, 2.32], [X - .12, 2.32], [X, 2.42], [X - .015, 2.49], [X - .05, 2.5], [.001, 2.5]], 'oak', 48); B.lathe(0, 0, [[1.15, 0], [1.13, .06], [.5, .22], [.3, .7], [.28, 1.6], [.55, 2.32]], 'oak', 28); vase(0, 0, 2.5, .85, 'ceramic', 1, 2); break;
    case 'table': r(-X, -Y, X, Y, 2.32, 2.5, .05, 'oak', { seg: 2 }); for (const s of [-1, 1]) { r(-X + .5, s * (Y - 1.25) - .16, X - .5, s * (Y - 1.25) + .16, 0, .16, .04, 'oak'); for (const k of [-1, 1]) B.tube([[k * .9, s * (Y - 1.25), .12], [k * .45, s * (Y - 1.25), 2.34]], .13, 'oak', 10, 0); B.addOcc([-X + .5, s * (Y - 1.25) - .16, X - .5, s * (Y - 1.25) + .16, 0, 2.3]); }
      vase(0, .5, 2.5, 1, 'ceramic', 1, 9); B.lathe(.1, -1.1, [[.001, 2.5], [.3, 2.5], [.55, 2.72], [.53, 2.72], [.27, 2.55], [.001, 2.54]], 'walnut', 24, 1, 1, 0); break;
    case 'chair': { // 휜 등받이를 가진 원목 의자
      const k = Math.min(X, Y), zz = 1.42; cush(-k + .06, -k + .04, k - .06, k - .14, zz, zz + .2, 'fabricLt', .05, .09); r(-k + .1, -k + .1, k - .1, k - .16, zz - .12, zz + .02, .03, 'oak', { occ: 0 }); B.addOcc([-k, -k, k, k, zz, zz + .2], 0);
      for (const s of [-1, 1]) { B.tube([[s * (k - .16), -k + .2, zz], [s * (k - .06), -k + .1, 0]], [.075, .05], 'oak', 8, 0); B.tube([[s * (k - .02), k - .02, 0], [s * (k - .1), k - .22, zz], [s * (k - .02), k - .24, 2.4]], [.05, .075, .06], 'oak', 8, 0); }
      const P = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (-.04 + i / 14 * 1.08), t = Math.sin(Math.max(0, Math.min(Math.PI, a))), h = .1 + .17 * t ** 2, x = Math.cos(a) * (k + .02), y = k - .62 + Math.sin(a) * .62, nx = Math.cos(a), ny = Math.sin(a); P.push([[1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]].map(([e, f]) => [x + nx * e * .045, y + ny * e * .045, 2.42 + .1 * t + f * h])); }
      for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) { const p = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]], a = Math.PI * (-.04 + (i + .5) / 14 * 1.08), n = j === 0 ? [Math.cos(a), Math.sin(a), 0] : j === 1 ? [0, 0, -1] : j === 2 ? [-Math.cos(a), -Math.sin(a), 0] : [0, 0, 1]; B.quad(p, n, [[i * .15, j * .2], [i * .15 + .15, j * .2], [i * .15 + .15, j * .2 + .2], [i * .15, j * .2 + .2]], 'oak'); } break;
    }
    case 'stool': cush(-X + .02, -X + .02, X - .02, X - .02, 2.18, 2.42, 'leather', .03, .1); B.addOcc([-X, -X, X, X, 2.2, 2.4], 0); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.tube([[sx * (X - .18), sy * (X - .18), 2.2], [sx * (X + .02), sy * (X + .02), 0]], .035, 'black', 6, 0); { const z = .75, e = X - .05; B.tube([[-e, -e, z], [e, -e, z], [e, e, z], [-e, e, z], [-e, -e, z]], .025, 'black', 6, 0); } break;
    case 'island': r(-X + .95, -Y + .2, X - .12, Y - .2, .3, 2.88, .02, 'oak'); b(-X + 1.1, -Y + .35, X - .3, Y - .35, 0, .3, 'black'); r(-X, -Y, X, Y, 2.88, 3.04, .025, 'marble', { seg: 1 }); for (const s of [-1, 1]) r(-X, s < 0 ? -Y : Y - .16, X, s < 0 ? -Y + .16 : Y, 0, 2.9, .02, 'marble');
      for (let i = 0; i < 30; i++) { const y = -Y + .3 + i * (d - .6) / 30; r(-X + .88, y, -X + .96, y + .15, .3, 2.88, .02, 'oak', { occ: 0, div: 1 }); }
      r(.3, -.75, 1.35, .75, 3.0, 3.045, .02, 'steel', { occ: 0 }); b(.38, -.67, 1.27, .67, 3.046, 3.05, 'black', 0); B.tube([[1.55, 0, 3.04], [1.55, 0, 4.15], [1.45, 0, 4.4], [1.2, 0, 4.48], [.95, 0, 4.38], [.88, 0, 4.1]], .045, 'black', 8); B.lathe(-.6, 2.3, [[.001, 3.04], [.25, 3.04], [.62, 3.32], [.6, 3.33], [.22, 3.1], [.001, 3.09]], 'walnut', 24, 1, 1, 0); for (const [a, c] of [[-.7, 2.2], [-.45, 2.4], [-.65, 2.5], [-.5, 2.15]]) B.lathe(a, c, [[.001, 3.12], [.1, 3.15], [.15, 3.27], [.1, 3.39], [.001, 3.41]], 'fruit', 10, 1, 1, 0); r(-.9, -2.9, .3, -2.2, 3.04, 3.11, .03, 'oak', { occ: 0 }); break;
    case 'counter': {
      b(-X + .02, -Y + .12, X - .02, Y, .3, 2.88, 'cabinet'); b(-X + .05, -Y + .35, X - .05, Y, 0, .3, 'black'); fronts(-X + .03, X - .03, -Y + .12, .34, 2.84, Math.max(1, Math.round(w / 1.7)), w < 3.2 ? [.28, .36, .36] : [1], 'cabinet'); r(-X, -Y - .02, X, Y, 2.88, 3.02, .02, 'marble');
      if (w > 9) b(-X, Y - .04, X, Y, 3.02, 3.98, 'marble', 0);
      if (it.sink) { const sx = w > 9 ? .7 : 0; r(sx - 1.15, -.72, sx + 1.15, .5, 2.98, 3.03, .02, 'steel', { occ: 0 }); b(sx - 1.07, -.64, sx + 1.07, .42, 3.031, 3.035, 'black', 0); tap(sx, .72, 3.02); }
      if (w > 9) { r(-4.6, .3, -3.6, .75, 3.02, 3.75, .05, 'steel', { occ: 0 }); r(-2.9, .55, -1.8, .7, 3.02, 4.3, .06, 'oak', { occ: 0 }); vase(3.6, .3, 3.02, .55, 'ceramic', 1, 4); } break;
    }
    case 'range': { b(-X + .15, -Y + .02, X, Y - .02, .2, 2.9, 'steel'); r(-X, -Y + .08, -X + .18, Y - .08, .75, 2.4, .03, 'steel', { occ: 0 }); b(-X - .01, -Y + .45, -X + .01, Y - .45, 1.1, 1.95, 'glassDark', 0); B.tube([[-X - .12, -Y + .3, 2.22], [-X - .12, Y - .3, 2.22]], .04, 'steel', 8); r(-X + .02, -Y + .02, X, Y - .02, 2.45, 2.94, .03, 'steel', { occ: 0 }); for (let i = 0; i < 6; i++) B.tube([[-X + .02, -Y + .4 + i * .44, 2.7], [-X - .1, -Y + .4 + i * .44, 2.7]], .08, 'black', 12);
      r(-X + .1, -Y + .05, X, Y - .05, 2.94, 3.0, .02, 'glassDark', { occ: 0 }); for (const y of [-.95, 0, .95]) { for (const x of [-.45, .45]) B.lathe(x, y, [[.22, 3], [.22, 3.05], [.001, 3.06]], 'black', 14, 1, 1, 0); r(-X + .3, y - .44, X - .2, y - .41, 3.05, 3.09, .01, 'black', { occ: 0, div: 1 }); r(-X + .3, y + .41, X - .2, y + .44, 3.05, 3.09, .01, 'black', { occ: 0, div: 1 }); }
      B.frustum(-X + .15, -Y, X, Y, 5.9, 6.25, 0, 0, 'steel'); B.frustum(-X + .15, -Y, X, Y, 6.25, 7.6, .5, 1, 'steel'); b(X - 1, -.5, X, .5, 7.6, 9.98, 'steel'); break; }
    case 'fridge': b(-X + .12, -Y + .02, X, Y - .02, .1, 6.95, 'steel'); for (const s of [-1, 1]) { r(-X, s < 0 ? -Y + .03 : .012, -X + .16, s < 0 ? -.012 : Y - .03, 2.3, 6.9, .03, 'steel', { occ: 0 }); B.tube([[-X - .12, s * .16, 2.9], [-X - .12, s * .16, 5.9]], .035, 'steel', 8); } r(-X, -Y + .03, -X + .16, Y - .03, .2, 2.26, .03, 'steel', { occ: 0 }); B.tube([[-X - .12, -Y + .6, 2.05], [-X - .12, Y - .6, 2.05]], .035, 'steel', 8); b(-X, -Y, X, Y, 6.98, 9.98, 'cabinet'); break;
    case 'shelf': { const R = rng(it.x * 10 | 0); for (const z of [1, 2.4, 3.8, 5.2, 6.6]) { r(-X, -Y, X, Y, z, z + .1, .02, 'oak'); const lg = w > d; for (let i = 0; i < 6; i++) { const t = ((i + .5) / 6 - .5) * ((lg ? w : d) - .4) + R() * .2, k = .16 + R() * .12, h = .35 + R() * .5; if (R() < .15) continue; R() < .5 ? B.lathe(lg ? t : 0, lg ? 0 : t, [[.001, z + .1], [k, z + .1], [k, z + .1 + h], [k * .8, z + .16 + h], [.001, z + .16 + h]], ['ceramic', 'jar', 'linen'][R() * 3 | 0], 14, 1, 1, 0) : r(lg ? t - .26 : -.3, lg ? -.3 : t - .26, lg ? t + .26 : .3, lg ? .3 : t + .26, z + .1, z + .1 + h, .04, ['basket', 'linen', 'basket'][R() * 3 | 0], { occ: 0 }); } } break; }
    case 'bookcase': {
      const H = it.low ? 3.4 : 8.4; b(-X, -Y, X, -Y + .1, 0, H, 'walnut'); b(-X, Y - .1, X, Y, 0, H, 'walnut'); b(-X, -Y, -X + .06, Y, 0, H, 'walnut'); b(-X, -Y, X, Y, H - .1, H, 'walnut');
      const n = Math.max(1, Math.round(d / 3)); for (let i = 1; i < n; i++) b(-X, -Y + i * d / n - .05, X, -Y + i * d / n + .05, 0, H, 'walnut');
      const cols = ['bookA', 'bookB', 'bookC', 'bookD', 'bookC', 'linen'], R = rng(7);
      for (let z = .15; z < H - .6; z += 1.35) { b(-X, -Y, X, Y, z - .1, z, 'walnut'); for (let i = 0; i < n; i++) { let y = -Y + i * d / n + .1; const y1 = -Y + (i + 1) * d / n - .1, k = R(); if (k < .22) { vase(0, (y + y1) / 2, z, .55 + R() * .25, R() < .5 ? 'ceramic' : 'jar', 0); r(-X + .2, y1 - .85, X - .25, y1 - .15, z, z + .12, .015, cols[R() * 5 | 0], { occ: 0, div: 1 }); r(-X + .25, y1 - .8, X - .3, y1 - .2, z + .12, z + .22, .015, cols[R() * 5 | 0], { occ: 0, div: 1 }); continue; } const e = y + (y1 - y) * (.5 + R() * .48); while (y < e) { const t = .07 + R() * .14, dp = R() * .16; b(-X + .12, y, X - .2 - dp, Math.min(e, y + t - .008), z, z + .68 + R() * .42, cols[R() * 6 | 0], 0); y += t; } } }
      break;
    }
    case 'desk': r(-X, -Y, X, Y, 2.34, 2.48, .035, 'walnut', { seg: 2 }); b(-X + .12, -Y + .12, -X + 1.45, Y - .12, .25, 2.34, 'walnut'); fronts(-X + .13, -X + 1.44, -Y + .12, .28, 2.3, 1, [.28, .28, .44], 'walnut'); w > 5 ? (b(X - 1.45, -Y + .12, X - .12, Y - .12, .25, 2.34, 'walnut'), fronts(X - 1.44, X - .13, -Y + .12, .28, 2.3, 1, [.28, .28, .44], 'walnut')) : [-1, 1].forEach(s => B.tube([[X - .2, s * (Y - .2), 2.34], [X - .12, s * (Y - .12), 0]], [.07, .045], 'walnut', 8, 0));
      r(-.55, -.32, .55, .4, 2.48, 2.52, .015, 'steel', { occ: 0 }); r(-.55, -.4, .55, -.36, 2.52, 3.22, .015, 'steel', { occ: 0, div: 1 }); B.lathe(-X + .6, -Y + .5, [[.001, 2.48], [.25, 2.48], [.25, 2.53], [.03, 2.55], [.03, 3.5], [.28, 3.5], [.18, 3.9], [.16, 3.9], [.26, 3.52]], 'black', 18, 1, 1, 0); r(X - 1.3, 0, X - .5, .6, 2.48, 2.56, .01, 'bookB', { occ: 0 }); break;
    case 'bed': {
      r(-X, -Y + .1, X, Y - .25, .45, 1.15, .07, 'fabric', { seg: 2 }); for (const [sx, sy] of [[-1, -1], [1, -1]]) B.tube([[sx * (X - .35), sy * (Y - .5), .5], [sx * (X - .3), sy * (Y - .45), 0]], [.08, .06], 'oak', 8, 0);
      for (let i = 0; i < 4; i++) { const cw = (w + .3) / 4, x0 = -X - .15 + i * cw; B.rbox(x0 + .005, Y - .34, x0 + cw - .005, Y, .3, 4, .1, 'fabric', { puff: [0, .05, .02], seg: 2 }); }
      cush(-X + .06, -Y + .14, X - .06, Y - .32, 1.1, 1.95, 'linen', .02, .16); // 매트리스
      B.rbox(-X - .1, -Y + .04, X + .1, Y - 2.2, 1.18, 2.2, .24, 'duvet', { puff: [.05, .05, .1], seg: 2, div: 5 }); B.rbox(-X - .12, Y - 2.75, X + .12, Y - 2.02, 1.5, 2.33, .14, 'linen', { puff: [.03, .02, .06], seg: 2, div: 4 });
      B.rbox(-X - .15, -Y + .5, X + .15, -Y + 2, 1.3, 2.27, .2, 'throw', { puff: [.04, .02, .1], seg: 2, div: 5, occ: 0 });
      for (const s of [-1, 1]) { B.rbox(s * X / 2 - 1.18, Y - 1.05, s * X / 2 + 1.18, Y - .4, 1.98, 3.15, .24, 'linen', { puff: [.03, .16, .06], seg: 2, occ: 0 }); B.rbox(s * X / 2 - 1.08, Y - 1.62, s * X / 2 + 1.08, Y - 1.02, 1.98, 2.9, .24, 'duvet', { puff: [.03, .16, .05], seg: 2, occ: 0 }); } B.rbox(-.75, Y - 1.95, .75, Y - 1.5, 2.0, 2.65, .18, 'rust', { puff: [.02, .14, .03], seg: 2, occ: 0 }); break;
    }
    case 'nightstand': r(-X, -Y, X, Y, .45, 1.98, .04, 'walnut'); fronts(-X + .06, X - .06, -Y, .52, 1.9, 1, [.5, .5], 'walnut'); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.tube([[sx * (X - .18), sy * (Y - .18), .46], [sx * (X - .12), sy * (Y - .12), 0]], [.055, .04], 'walnut', 8, 0); B.lathe(0, 0, [[.001, 1.98], [.24, 1.98], [.3, 2.1], [.33, 2.35], [.2, 2.62], [.07, 2.72], [.05, 2.95]], 'ceramic', 20, 1, 1, 0); break;
    case 'dresser': r(-X, -Y, X, Y, .45, 2.95, .04, 'walnut'); fronts(-X + .08, X - .08, -Y, .55, 2.85, Math.max(2, Math.round(w / 2.4)), [.3, .35, .35], 'walnut'); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.tube([[sx * (X - .25), sy * (Y - .2), .46], [sx * (X - .18), sy * (Y - .14), 0]], [.06, .045], 'walnut', 8, 0); vase(-X + .9, 0, 2.95, .7, 'ceramic', 1, 6); r(X - 1.7, -.35, X - .7, .35, 2.95, 3.05, .015, 'bookC', { occ: 0 }); B.lathe(X - 1.2, 0, [[.001, 3.05], [.14, 3.05], [.2, 3.2], [.12, 3.38], [.001, 3.4]], 'black', 14, 1, 1, 0); break;
    case 'console': r(-X, -Y, X, Y, .5, 1.85, .04, 'walnut'); fronts(-X + .06, X - .06, -Y, .58, 1.77, 4, [1], 'walnut', ''); for (const s of [-1, 1]) b(s * (X - .4) - .05, -Y + .15, s * (X - .4) + .05, Y - .15, 0, .5, 'black', 0); r(-X + .6, Y - .16, X - .6, Y - .03, 2.6, 5.35, .03, 'black', { occ: 0 }); b(-X + .64, Y - .166, X - .64, Y - .158, 2.64, 5.31, 'glassDark', 0); vase(X - .6, 0, 1.85, .6, 'ceramic', 1, 8); break;
    case 'tub': { const k = Y / X, pf = [[.001, .02], [X * .72, .02], [X * .8, .2], [X * .88, .9], [X * .97, 1.8], [X, 1.98], [X * .985, 2.04], [X * .93, 2.02], [X * .86, 1.7], [X * .76, .7], [X * .62, .42], [.001, .4]]; B.lathe(0, 0, pf, 'porcelain', 44, 1, k, 0); B.addOcc([-X * .5, -Y * .5, X * .5, Y * .5, 0, .36]); const wp = Array.from({ length: 21 }, (_, i) => { const a = i / 20 * q2; return [0, X * .835].map(R => [Math.cos(a) * R, Math.sin(a) * R * k, 1.5]); }); B.skin(wp, 'water', () => [0, 0, 1], { loop: 1 }); B.tube([[X * .5, Y - .02, 0], [X * .5, Y - .02, 2.9], [X * .5, Y - .15, 3.05], [X * .5, Y - .7, 3.05], [X * .5, Y - .78, 2.9]], .045, 'black', 8); break; }
    case 'vanity': {
      b(-X, -Y + .05, X, Y, .75, 2.78, 'oak'); fronts(-X + .02, X - .02, -Y + .05, .77, 2.76, Math.max(1, Math.round(w / 1.7)), [.5, .5], 'oak'); r(-X, -Y, X, Y, 2.78, 2.92, .02, 'marble'); b(-X, Y - .04, X, Y, 2.92, 3.25, 'marble', 0);
      for (let i = 0; i < it.n; i++) { const x = it.n > 1 ? (i - .5) * w / 2 : 0, mw = Math.min(w / it.n - .4, 2.4) / 2; B.lathe(x, -.08, [[.001, 2.93], [.36, 2.93], [.56, 3.1], [.6, 3.3], [.575, 3.31], [.52, 3.14], [.3, 3.02], [.001, 3.01]], 'porcelain', 26, 1, .82, 0); tap(x, .62, 2.92); r(x - mw, Y - .1, x + mw, Y - .01, 3.85, 6.7, .03, 'black', { occ: 0 }); b(x - mw + .04, Y - .106, x + mw - .04, Y - .1, 3.89, 6.66, 'mirror', 0); }
      B.lathe(X - .3, .1, [[.001, 2.92], [.1, 2.92], [.1, 3.3], [.04, 3.36], [.04, 3.46], [.001, 3.47]], 'jar', 12, 1, 1, 0); break;
    }
    case 'shower': r(-X, -Y, X, Y, -.02, .12, .03, 'tileDark', { occ: 0 }); b(-X, -Y, -X + .05, Y, .12, 8, 'tileDark', 0); B.tube([[-X + .1, 0, 3.4], [-X + .1, 0, 7.2], [-X + .25, 0, 7.35], [-X + 1.1, 0, 7.35]], .04, 'black', 8); B.lathe(-X + 1.1, 0, [[.42, 7.24], [.42, 7.29], [.05, 7.36]], 'black', 24, 1, 1, 0); b(-X + 1.09 - .4, -.4, -X + 1.1 + .4, .4, 7.235, 7.24, 'steel', 0); break;
    case 'cabinet': b(-X, -Y + .05, X, Y, .3, 7, 'cabinet'); b(-X + .04, -Y + .25, X - .04, Y, 0, .3, 'black'); fronts(-X + .02, X - .02, -Y + .05, .32, 6.96, Math.max(1, Math.round(w / 1.6)), [.62, .38], 'cabinet'); break;
    case 'toilet': r(-.72, Y - .68, .72, Y - .02, 1.1, 2.55, .1, 'porcelain', { seg: 2 }); r(-.76, Y - .72, .76, Y, 2.53, 2.66, .05, 'porcelain', { seg: 2, occ: 0 }); B.lathe(0, -.2, [[.38, 0], [.36, .3], [.42, .8], [.66, 1.2], [.7, 1.36], [.66, 1.4], [.001, 1.41]], 'porcelain', 28, 1, 1.22); B.lathe(0, -.2, [[.69, 1.41], [.7, 1.46], [.66, 1.5], [.001, 1.51]], 'porcelain', 28, 1, 1.22, 0); r(-.4, -.1, .4, Y - .1, 0, 1.2, .1, 'porcelain'); break;
    case 'washer': { r(-X, -Y, X, Y, .06, 3.2, .06, 'porcelain', { seg: 2 }); for (const [R0, y, m] of [[.82, -.05, 'steel'], [.68, -.09, 'glassDark']]) { const P = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * q2; P.push([[R0, 0], [R0, y], [R0 * .92, y - .02], [.001, y - .02]].map(([R, e]) => [Math.cos(a) * R, -Y + e, 1.45 + Math.sin(a) * R])); } B.skin(P, m, p => [p[0], -.5, p[2] - 1.45], { loop: 1 }); } b(-X + .15, -Y - .01, X - .15, -Y, 2.72, 3.06, 'glassDark', 0); break; }
    case 'lockers': { const n = 4, s = w / n; for (let i = 0; i <= n; i++) b(-X + i * s - .05, -Y + .2, -X + i * s + .05, Y, 0, 7, 'oak'); r(-X, -Y, X, Y, 1.4, 1.58, .03, 'oak'); b(-X, Y - .1, X, Y, 0, 7, 'oak'); b(-X, -Y + .2, X, Y, 5.6, 5.72, 'oak'); b(-X, -Y + .2, X, Y, 6.9, 7.02, 'oak'); for (let i = 0; i < n; i++) { const x = -X + (i + .5) * s; r(x - .5, -.45, x + .5, .55, .05, .95, .06, 'basket', { occ: 0 }); r(x - .48, -.4, x + .48, .5, 5.72, 6.4, .06, 'basket', { occ: 0 }); for (const e of [-.3, .3]) B.tube([[x + e, Y - .1, 5], [x + e, Y - .3, 4.95], [x + e, Y - .32, 5.08]], .025, 'black', 6); if (i !== 2) B.rbox(x - .42, Y - .55, x + .35, Y - .15, 2.3, 4.95, .16, ['bookD', 'fabric', '', 'rust'][i], { occ: 0, puff: [.02, .08, .03], seg: 2 }); } break; }
    case 'benchseat': r(-X, -Y, X, Y, 0, 1.45, .02, 'oak'); fronts(-X + .02, X - .02, -Y, .05, 1.42, Math.round(w / 2.3), [1], 'oak', ''); cush(-X + .02, -Y + .02, X - .02, Y - .02, 1.45, 1.8, 'fabric', .05, .12); break;
    case 'hanger': {
      const al = w > d; r(-X, -Y, X, Y, 6.2, 6.3, .02, 'oak'); B.tube(al ? [[-X, 0, 5.98], [X, 0, 5.98]] : [[0, -Y, 5.98], [0, Y, 5.98]], .045, 'black', 8); const n = Math.floor((al ? w : d) / .24), R = rng(11);
      for (let i = 1; i < n; i++) { if (R() < .22) continue; const p = (al ? -X : -Y) + i * .24, m = ['bookA', 'fabric', 'linen', 'bookD', 'duvet', 'black', 'linen'][R() * 7 | 0], z = 2.2 + R() * 1.5, k = (al ? Y : X) - .14, g = .07 + R() * .05; const o = [[-k * .82, z], [k * .82, z], [k, 5.3], [k * .2, 5.82], [-k * .2, 5.82], [-k, 5.3]]; // 어깨선이 있는 옷
        for (const s of [-1, 1]) for (const t of [[0, 1, 2, 5], [5, 2, 3, 4]]) { const P = t.map(e => al ? [p + s * g, o[e][0], o[e][1]] : [o[e][0], p + s * g, o[e][1]]); B.grid(P, al ? [s, 0, 0] : [0, s, 0], t.map(e => o[e]), m, 1.6); } const F = o.map((a, e) => { const c = o[(e + 1) % 6], P = [[a, -g], [c, -g], [c, g], [a, g]].map(([v, e2]) => al ? [p + e2, v[0], v[1]] : [v[0], p + e2, v[1]]), nn = [c[1] - a[1], -(c[0] - a[0])], l = Math.hypot(...nn); B.quad(P, al ? [0, nn[0] / l, nn[1] / l] : [nn[0] / l, 0, nn[1] / l], [[0, 0], [1, 0], [1, .1], [0, .1]], m); }); }
      B.addOcc([-X + .1, -Y + .1, X - .1, Y - .1, 3, 5.6], 0); break;
    }
    case 'box': r(-X, -Y, X, Y, .1, it.h, .06, 'steel'); b(-X + .3, -Y - .01, X - .3, -Y, it.h - 1.6, it.h - .5, 'black', 0); B.tube([[0, 0, it.h], [0, 0, it.h + 4]], .4, 'steel', 14); break;
    case 'tank': B.lathe(0, 0, [[X - .05, 0], [X, .1], [X, 4.8], [X - .2, 5.05], [.001, 5.15]], 'porcelain', 24); B.tube([[.3, 0, 5.1], [.3, 0, 9]], .06, 'copper', 8); B.tube([[-.3, 0, 5.1], [-.3, 0, 9]], .06, 'copper', 8); break;
    case 'porchbench': for (let i = 0; i < 4; i++) r(-X, -Y + .2 + i * .3, X, -Y + .47 + i * .3, 1.38, 1.48, .02, 'cedar'); for (let i = 0; i < 3; i++) r(-X, Y - .2, X, Y - .1, 1.75 + i * .42, 2.08 + i * .42, .02, 'cedar'); legs(1.38, 'cedar', .22, .15); for (const s of [-1, 1]) { r(s * (X - .2) - .1, Y - .25, s * (X - .2) + .1, Y - .05, 0, 3.05, .03, 'cedar', { occ: 0 }); r(s * (X - .15) - .15, -Y + .1, s * (X - .15) + .15, Y - .1, 2.1, 2.2, .03, 'cedar', { occ: 0 }); r(s * (X - .2) - .1, -Y + .2, s * (X - .2) + .1, -Y + .4, 1.4, 2.1, .02, 'cedar', { occ: 0 }); } cush(-X + .35, -Y + .25, X - .35, Y - .3, 1.48, 1.78, 'linen', .05, .1); break;
    case 'plant': {
      const R = rng((it.x * 91 | 0) + 5), P = X * .72, ph = Math.min(1.5, it.h * .3), H = it.h; B.lathe(0, 0, [[.001, 0], [P * .72, 0], [P * .95, ph * .5], [P, ph], [P * .9, ph], [P * .88, ph - .12], [.001, ph - .12]], it.tree ? 'ceramic' : 'jar', 24);
      const n = it.tree ? 9 : 20; if (it.tree) B.tube([[0, 0, ph - .15], [.08, .03, ph + (H - ph) * .25], [-.03, .06, ph + (H - ph) * .5]], [.075, .06, .045], 'bark', 7, 0);
      for (let i = 0; i < n; i++) { const a = i * 2.4 + R(), t = it.tree ? .55 + R() * .5 : .3 + R() * .5, z0 = it.tree ? ph + (H - ph) * (.3 + .2 * R()) : ph - .1, L = (H - z0) * (it.tree ? .8 : .95), e = [Math.cos(a) * X * t * 1.35, Math.sin(a) * X * t * 1.35, z0 + L * (.55 + R() * .45)], m = [e[0] * .4, e[1] * .4, z0 + L * .45]; B.tube([[0, 0, z0], m, e], [.03, .022, .01], it.tree ? 'bark' : 'leaf', 4, 0); const k = it.tree ? 16 : 5; for (let j = 0; j < k; j++) { const f = .1 + .95 * j / k, p = f < .5 ? m.map((v, c) => v * f * 2 + (c === 2 ? z0 * (1 - f * 2) : 0)) : m.map((v, c) => v + (e[c] - v) * (f - .5) * 2), g = j * 2.4 + a; if (it.tree) leaf(p, [Math.cos(g), Math.sin(g), .1 + R() * .7], .34 + R() * .2, .17, 'leaf'); else leaf(p, [Math.cos(a) + .6 * Math.cos(g), Math.sin(a) + .6 * Math.sin(g), .4], .55 + R() * .35, .22, 'leaf'); } } break;
    }
    case 'art': { const z0 = it.z - it.h / 2, z1 = it.z + it.h / 2; r(-X, -.02, X, .06, z0, z1, .02, it.s % 2 ? 'oak' : 'black', { occ: 0, div: 1 }); B.quad([[-X + .07, -.024, z0 + .07], [X - .07, -.024, z0 + .07], [X - .07, -.024, z1 - .07], [-X + .07, -.024, z1 - .07]], [0, -1, 0], [[it.s * 10, 0], [it.s * 10 + 1, 0], [it.s * 10 + 1, 1], [it.s * 10, 1]], 'art'); break; }
    case 'car': it.car === 'truck' ? truck(B, it.c) : sedan(B, it.c); break;
  }
}
