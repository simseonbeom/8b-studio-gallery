// 도면에 그려진 가구. (x,y) 중심, r = 회전(라디안), w×d = 도면에서 잰 크기. 정면은 로컬 -Y.
const q = Math.PI / 2, I = (f, t, x, y, w, d, r = 0, o = {}) => ({ f, t, x, y, w, d, r, ...o });
export const items = [
  // 거실
  I(1, 'rug', 32.5, 32.6, 12.6, 11.2, 0, { c: 'rug' }), I(1, 'sofa', 36.6, 32.5, 9, 3.2, -q), I(1, 'armchair', 29.7, 37, 2.8, 2.8, 0), I(1, 'armchair', 33.1, 37, 2.8, 2.8, 0),
  I(1, 'armchair', 29.7, 28.1, 2.8, 2.8, 2 * q), I(1, 'armchair', 33.1, 28.1, 2.8, 2.8, 2 * q), I(1, 'coffee', 31.3, 32.5, 3.4, 4.4), I(1, 'fireplace', 21.7, 32.55, 2.3, 6.7),
  // 식탁
  I(1, 'round', 48.7, 32.4, 4.5, 4.5), ...[0, 1, 2, 3, 4, 5].map(i => { const a = q + i * Math.PI / 3; return I(1, 'chair', 48.7 + Math.cos(a) * 3.05, 32.4 + Math.sin(a) * 3.05, 1.5, 1.5, a - q); }),
  // 주방
  I(1, 'island', 59.2, 31.6, 4, 8), ...[34.6, 32.6, 30.6, 28.6].map(y => I(1, 'stool', 56.4, y, 1.25, 1.25)),
  I(1, 'counter', 60, 40.45, 11, 2.02, 0, { sink: 1 }), I(1, 'counter', 66.45, 38.2, 2.02, 2.5), I(1, 'range', 66.4, 35.4, 2.1, 3), I(1, 'counter', 66.45, 32.45, 2.02, 2.9), I(1, 'fridge', 66.15, 29.2, 2.6, 3.5),
  I(1, 'counter', 59.1, 20.13, 2.2, 5, 0, { sink: 1 }), I(1, 'shelf', 66.7, 20.1, 1.4, 5), I(1, 'shelf', 62.9, 18.1, 4.3, .95),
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
  I(1, 'car', 73.6, 5.7, 6.2, 16.6, 0, { c: 'carBlue' }), I(1, 'car', 82.7, 5.7, 6.2, 16.6, 0, { c: 'carWhite' }), I(1, 'car', 95, 9, 6.2, 16.6, 0, { c: 'carBlack' }),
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

// 각 종류를 상자·원기둥 조합으로. B는 geometry.js의 Builder.
export function buildItem(B, it) {
  const { w, d } = it, X = w / 2, Y = d / 2;
  const b = (x0, y0, x1, y1, z0, z1, m, occ = 1) => B.box([x0, y0, x1, y1, z0, z1], m, { occ });
  const legs = (h, m, t = .15, i = .1) => { for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b(sx * (X - i) - (sx > 0 ? t : 0), sy * (Y - i) - (sy > 0 ? t : 0), sx * (X - i) + (sx < 0 ? t : 0), sy * (Y - i) + (sy < 0 ? t : 0), 0, h, m, 0); };
  switch (it.t) {
    case 'rug': b(-X, -Y, X, Y, 0, .05, it.c, 0); break;
    case 'sofa': case 'armchair': {
      const a = it.t === 'sofa' ? .6 : .5; b(-X, -Y + .1, X, Y, .35, 1.05, 'fabric'); b(-X, Y - .8, X, Y, 1.05, 2.75, 'fabric');
      b(-X, -Y, -X + a, Y - .8, .35, 2.05, 'fabric'); b(X - a, -Y, X, Y - .8, .35, 2.05, 'fabric');
      const n = it.t === 'sofa' ? 3 : 1, cw = (w - 2 * a) / n; for (let i = 0; i < n; i++) { B.frustum(-X + a + i * cw + .03, -Y - .02, -X + a + (i + 1) * cw - .03, Y - .8, 1.05, 1.55, .06, .06, 'fabricLt'); B.frustum(-X + a + i * cw + .05, Y - 1.25, -X + a + (i + 1) * cw - .05, Y - .78, 1.55, 2.95, .08, .06, 'fabricLt'); }
      legs(.35, 'black', .2, .15); break;
    }
    case 'coffee': b(-X, -Y, X, Y, 1.15, 1.4, 'walnut'); b(-X + .2, -Y + .2, X - .2, Y - .2, .4, .5, 'walnut', 0); legs(1.15, 'walnut', .22); break;
    case 'fireplace': {
      b(-X, -Y, X, -1.75, 0, 20.41, 'stone'); b(-X, 1.75, X, Y, 0, 20.41, 'stone'); b(-X, -1.75, X, 1.75, 3.1, 20.41, 'stone'); b(-X, -1.75, X, 1.75, 0, .5, 'stone'); b(-X, -1.75, -X + .5, 1.75, .5, 3.1, 'black');
      b(X, -Y - .2, X + 1.5, Y + .2, 0, .5, 'stone'); b(X, -Y - .3, X + .75, Y + .3, 4.6, 5.1, 'cedar');
      for (const y of [-.7, 0, .6]) b(-.2, y - .9 + .4, .15, y + .9 - .1, .55, .85, 'black', 0); break;
    }
    case 'round': B.cyl(0, 0, X, 2.3, 2.5, 'walnut'); B.cyl(0, 0, .35, .15, 2.3, 'walnut'); B.cyl(0, 0, 1.2, 0, .15, 'walnut'); break;
    case 'table': b(-X, -Y, X, Y, 2.3, 2.5, 'walnut'); b(-X + .35, -Y + 1, X - .35, -Y + 1.35, 0, 2.3, 'walnut'); b(-X + .35, Y - 1.35, X - .35, Y - 1, 0, 2.3, 'walnut'); break;
    case 'chair': b(-X, -Y, X, Y, 1.4, 1.62, 'fabric', 0); b(-X, Y - .16, X, Y, 1.62, 3.05, 'fabric', 0); legs(1.4, 'black', .11, .02); break;
    case 'stool': B.cyl(0, 0, X, 2.15, 2.35, 'walnut'); B.cyl(0, 0, .1, 0, 2.15, 'black'); B.cyl(0, 0, .5, 0, .06, 'black'); break;
    case 'island': b(-X + .9, -Y + .15, X - .1, Y - .15, 0, 2.9, 'walnut'); b(-X, -Y, X, Y, 2.9, 3.05, 'blackstone'); b(.35, -.6, 1.5, .6, 3.05, 3.07, 'steel', 0); B.cyl(1.7, 0, .05, 3.05, 4.1, 'steel'); break;
    case 'counter': {
      b(-X, -Y, X, Y, 0, 2.9, 'cabinet'); b(-X, -Y - .04, X, Y, 2.9, 3.05, 'blackstone');
      if (it.sink) { const sx = it.w > 9 ? .7 : 0; b(sx - 1.1, -.65, sx + 1.1, .55, 3.05, 3.07, 'steel', 0); B.cyl(sx, .75, .05, 3.05, 4.2, 'steel'); }
      break;
    }
    case 'range': b(-X, -Y, X, Y, 0, 2.95, 'steel'); b(-X, -Y, X, Y, 2.95, 3.08, 'black'); b(-X + .1, -Y, X, Y, 5.8, 6.6, 'steel'); b(X - 1, -.6, X, .6, 6.6, 9.98, 'steel'); break;
    case 'fridge': b(-X, -Y, X, Y, 0, 6.9, 'steel'); b(-X - .02, -.02, -X, .02, .2, 6.8, 'black', 0); b(-X - .15, .12, -X - .05, .2, 2.4, 5.4, 'black', 0); b(-X - .15, -.2, -X - .05, -.12, 2.4, 5.4, 'black', 0); b(-X, -Y, X, Y, 6.9, 9.98, 'cabinet'); break;
    case 'shelf': for (const z of [1, 2.4, 3.8, 5.2, 6.6]) b(-X, -Y, X, Y, z, z + .1, 'oak'); break;
    case 'bookcase': {
      const H = it.low ? 3.4 : 8.4; b(-X, -Y, X, -Y + .12, 0, H, 'walnut'); b(-X, Y - .12, X, Y, 0, H, 'walnut'); b(-X, -Y, -X + .1, Y, 0, H, 'walnut'); b(-X, -Y, X, Y, H - .12, H, 'walnut');
      const n = Math.max(1, Math.round(d / 3)); for (let i = 1; i < n; i++) b(-X, -Y + i * d / n - .06, X, -Y + i * d / n + .06, 0, H, 'walnut');
      const cols = ['bookA', 'bookB', 'bookC', 'bookD']; let s = 7;
      const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let z = .15; z < H - .6; z += 1.35) { b(-X, -Y, X, Y, z - .1, z, 'walnut'); for (let i = 0; i < n; i++) { let y = -Y + i * d / n + .15; const e = y + (d / n - .3) * (.45 + rnd() * .5); while (y < e) { const t = .12 + rnd() * .3; b(-X + .15, y, X - .2 - rnd() * .15, Math.min(e, y + t - .02), z, z + .75 + rnd() * .4, cols[rnd() * 4 | 0], 0); y += t; } } }
      break;
    }
    case 'desk': b(-X, -Y, X, Y, 2.3, 2.48, 'walnut'); b(-X + .1, -Y + .1, -X + 1.4, Y - .1, 0, 2.3, 'walnut'); w > 5 ? b(X - 1.4, -Y + .1, X - .1, Y - .1, 0, 2.3, 'walnut') : legs(2.3, 'walnut'); break;
    case 'bed': {
      b(-X, -Y + .1, X, Y - .25, .4, 1.1, 'walnut'); b(-X - .15, Y - .25, X + .15, Y, 0, 4.1, 'walnut');
      B.frustum(-X + .08, -Y + .15, X - .08, Y - .27, 1.1, 2, .08, .08, 'linen'); B.frustum(-X - .02, -Y + .05, X + .02, Y - 2.3, 1.2, 2.12, .08, .08, 'fabricLt');
      for (const s of [-1, 1]) B.frustum(s * X / 2 - 1.15, Y - 1.75, s * X / 2 + 1.15, Y - .35, 2, 2.55, .2, .2, 'linen'); break;
    }
    case 'nightstand': b(-X, -Y, X, Y, 0, 2, 'walnut'); B.cyl(0, 0, .28, 2, 2.08, 'black'); B.cyl(0, 0, .06, 2.08, 2.9, 'black'); break;
    case 'dresser': b(-X, -Y, X, Y, .3, 3, 'walnut'); legs(.3, 'black'); for (const z of [1.2, 2.1]) b(-X + .02, -Y - .02, X - .02, -Y, z - .02, z + .02, 'black', 0); break;
    case 'console': b(-X, -Y, X, Y, .3, 1.9, 'walnut'); legs(.3, 'black'); b(-X + .7, Y - .15, X - .7, Y - .02, 2.6, 5.2, 'black'); break;
    case 'tub': B.frustum(-X, -Y, X, Y, 0, 1.9, -.0, -.0, 'porcelain'); b(-X + .3, -Y + .35, X - .3, Y - .35, 1.9, 1.91, 'water', 0); break;
    case 'vanity': {
      b(-X, -Y, X, Y, .3, 2.8, 'walnut'); b(-X, -Y - .05, X, Y, 2.8, 2.95, 'blackstone'); b(-X + .1, Y - .06, X - .1, Y - .01, 3.7, 6.6, 'mirror', 0);
      for (let i = 0; i < it.n; i++) { const x = it.n > 1 ? (i - .5) * w / 2 : 0; B.cyl(x, -.05, .55, 2.95, 3.12, 'porcelain'); B.cyl(x, .62, .04, 2.95, 3.6, 'steel'); } break;
    }
    case 'shower': b(-X, -Y, X, Y, 0, .12, 'tileDark', 0); b(-X, -Y, -X + .05, Y, .12, 8, 'tileDark', 0); break;
    case 'cabinet': b(-X, -Y, X, Y, 0, 7, 'cabinet'); break;
    case 'toilet': b(-.75, Y - .7, .75, Y, 1, 2.6, 'porcelain'); B.cyl(0, -.25, .72, .9, 1.4, 'porcelain'); b(-.4, -.5, .4, Y - .7, 0, .9, 'porcelain'); break;
    case 'washer': b(-X, -Y, X, Y, 0, 3.2, 'porcelain'); b(-.7, -Y - .03, .7, -Y, .9, 2.3, 'black', 0); break;
    case 'lockers': { const n = 4, s = w / n; for (let i = 0; i <= n; i++) b(-X + i * s - .05, -Y + .2, -X + i * s + .05, Y, 0, 7, 'cedar'); b(-X, -Y, X, Y, 1.4, 1.6, 'cedar'); b(-X, Y - .1, X, Y, 0, 7, 'cedar'); b(-X, -Y + .2, X, Y, 5.6, 5.75, 'cedar'); b(-X, -Y + .2, X, Y, 6.9, 7.05, 'cedar'); break; }
    case 'benchseat': b(-X, -Y, X, Y, 0, 1.5, 'cabinet'); b(-X, -Y, X, Y, 1.5, 1.75, 'fabric'); break;
    case 'hanger': {
      const along = w > d; b(-X, -Y, X, Y, 6.2, 6.32, 'oak'); const n = Math.floor((along ? w : d) / .34); let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 1; i < n; i++) { if (rnd() < .25) continue; const p = (along ? -X : -Y) + i * .34, m = ['bookA', 'fabric', 'linen', 'bookD', 'fabricLt'][rnd() * 5 | 0], z = 2.4 + rnd() * 1.2; along ? b(p, -Y + .15, p + .16, Y - .1, z, 5.9, m, 0) : b(-X + .1, p, X - .15, p + .16, z, 5.9, m, 0); } break;
    }
    case 'box': b(-X, -Y, X, Y, 0, it.h, 'steel'); break;
    case 'tank': B.cyl(0, 0, X, 0, 5, 'porcelain'); break;
    case 'porchbench': b(-X, -Y + .2, X, Y - .15, 1.35, 1.5, 'cedar'); b(-X, Y - .2, X, Y - .05, 1.5, 3, 'cedar'); legs(1.35, 'cedar', .22, .15); break;
    case 'car': {
      const m = it.c; B.frustum(-X, -Y, X, Y, .75, 1.7, -.0, .1, m); B.frustum(-X, -Y + .1, X, Y - .1, 1.7, 2.75, .15, .3, m); B.frustum(-X + .35, -Y + 4.2, X - .35, Y - 2.2, 2.75, 4.7, .5, 1.5, 'carGlass'); b(-X + .95, -Y + 5.8, X - .95, Y - 3.8, 4.7, 4.76, m, 0);
      for (const sx of [-1, 1]) for (const y of [-Y + 3, Y - 3]) B.wheel(sx * (X - .35), y, 1.08, 1.08, .75, 'black');
      for (const s of [-1, 1]) { b(s * 2.1 - .55, -Y - .03, s * 2.1 + .55, -Y + .1, 1.95, 2.3, 'linen', 0); b(s * 2.2 - .45, Y - .1, s * 2.2 + .45, Y + .02, 2.0, 2.35, 'tail', 0); } break;
    }
  }
}
