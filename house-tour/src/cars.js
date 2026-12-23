// 자동차. 로컬 좌표: 앞 = -Y, 바닥 z = 0, 단위 피트. 레퍼런스: 각진 스테인리스 픽업(사이버트럭)과 흰색 전기 세단(모델 3).
const lerp = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t), MIR = [1, -1];
const key = (T, y) => { let i = 0; while (i < T.length - 2 && y > T[i + 1][0]) i++; const [a, b] = [T[i], T[i + 1]], p = T[i - 1] ?? a, q = T[i + 2] ?? b, h = b[0] - a[0], t = Math.max(0, Math.min(1, (y - a[0]) / h)), m0 = (b[1] - p[1]) / (b[0] - p[0]) * h, m1 = (q[1] - a[1]) / (q[0] - a[0]) * h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[1] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * b[1] + (t3 - t2) * m1; };

function tyre(B, x, y, r, w, n = 32) { // 둥근 어깨를 가진 타이어, x = 바깥 면
  const s = Math.sign(x), prof = [[r * .66, 0], [r * .8, -.03], [r * .93, 0], [r * .985, .07], [r, .16], [r, w - .16], [r * .93, w], [r * .5, w]], P = [];
  for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI; P.push(prof.map(([q, d]) => [x - s * d, y + Math.cos(a) * q, r + Math.sin(a) * q])); }
  const c = [x - s * w / 2, y, r]; B.skin(P, 'tyre', p => { const d = [p[0] - c[0], p[1] - c[1], p[2] - c[2]], l = Math.hypot(d[1], d[2]); return l > r * .97 ? [0, d[1], d[2]] : [d[0] * 3, d[1], d[2]]; }, { loop: 1 });
}
function disc(B, x, y, z, rs, mat, n = 32, dome = .05) { // 휠 커버
  const s = Math.sign(x), P = []; for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI; P.push(rs.map(q => [x + s * dome * (1 - (q / rs[0]) ** 2), y + Math.cos(a) * q, z + Math.sin(a) * q])); } B.skin(P, mat, p => [s, 0, 0], { loop: 1 });
}

export function truck(B, m = 'steelCar') {
  const L = 18.6, Y0 = -L / 2, tri = (p, mt, o) => B.quad([p[0], p[1], p[2], p[2]], fn(p, o), p.concat([p[2]]).map(v => [v[1], v[2]]), mt);
  const fn = (p, o) => { const a = [0, 1, 2].map(k => p[1][k] - p[0][k]), b = [0, 1, 2].map(k => p[2][k] - p[0][k]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const l = Math.hypot(...n) || 1; n = n.map(v => v / l); return n[0] * o[0] + n[1] * o[1] + n[2] * o[2] < 0 ? n.map(v => -v) : n; };
  const q4 = (p, mt, o, max = 1.2) => B.grid(p, fn(p, o), p.map(v => Math.abs(o[0]) > .5 ? [v[1], v[2]] : [v[0], v[1] + v[2]]), mt, max);
  // 윤곽: 띠선(가장 넓은 모서리)과 지붕선. y는 앞에서부터
  const belt = y => y < 8.4 ? lerp([3.12, 1.35, 3.42], [3.34, 8.4, 3.68], (y - 1.35) / 7.05) : lerp([3.34, 8.4, 3.68], [3.28, 18.3, 4.02], (y - 8.4) / 9.9);
  const roof = y => y < 4.5 ? lerp([3.12, 1.35, 3.42], [2.78, 4.5, 4.22], (y - 1.35) / 3.15) : y < 8.4 ? lerp([2.78, 4.5, 4.22], [2.2, 8.4, 6.0], (y - 4.5) / 3.9) : lerp([2.2, 8.4, 6.0], [2.72, 18.3, 5.0], (y - 8.4) / 9.9);
  const V = (p, s = 1) => [p[0] * s, p[1] + Y0, p[2]], up = (y, k, o = 0) => { const p = lerp(belt(y), roof(y), k); return [p[0] + o, p[1], p[2] + o * .45]; };
  const WH = [3.15, 15.25], R = 1.46, low = y => { let z = 1.78; for (const w of WH) { const d = Math.abs(y - w); if (d < 1.98) z = Math.max(z, d < 1.12 ? 3.22 : 3.22 - (d - 1.12) / .86 * 1.44); } return z; };
  for (const s of MIR) {
    const O = [s, 0, .15], ys = [1.35, 2.03, 3.15, 4.27, 5.13, 6.2, 7.3, 8.4, 9.6, 10.8, 12, 13.27, 14.13, 15.25, 16.37, 17.23, 18.3];
    for (let i = 0; i + 1 < ys.length; i++) { const [a, b] = [ys[i], ys[i + 1]], lo = y => { const z = low(y + (y === a ? .001 : -.001)), p = belt(y); return [p[0] - (p[2] - z) * .09, y, z]; };
      q4([V(lo(a), s), V(lo(b), s), V(belt(b), s), V(belt(a), s)], m, O); if (i) q4([V(belt(a), s), V(belt(b), s), V(roof(b), s), V(roof(a), s)], m, [s, 0, .4]); else tri([V(belt(a), s), V(belt(b), s), V(roof(b), s)], m, [s, 0, .4]); }
    // 옆유리: 앞이 뾰족하고 뒤로 갈수록 낮아지는 한 장
    const W = [[5.25, .3, .42], [6.2, .16, .8], [7.4, .11, .88], [8.4, .09, .91], [9.6, .12, .9], [11, .18, .88], [12.2, .26, .84], [12.9, .34, .5]];
    for (let i = 0; i + 1 < W.length; i++) { const [a, b] = [W[i], W[i + 1]]; q4([V(up(a[0], a[1], .02), s), V(up(b[0], b[1], .02), s), V(up(b[0], b[2], .02), s), V(up(a[0], a[2], .02), s)], 'carGlass', [s, 0, .4], .8); }
    const pil = (y, w) => q4([V(up(y, .08, .03), s), V(up(y + w, .08, .03), s), V(up(y + w, .92, .03), s), V(up(y, .92, .03), s)], 'carTrim', [s, 0, .4]); pil(9.15, .12);
    // 문 이음선, 매립 손잡이
    const seam = (y, z0) => { const p = belt(y), a = [p[0] + .012 - (p[2] - z0) * .09, y, z0]; q4([V(a, s), V([a[0], y + .035, z0], s), V([p[0] + .012, y + .035, p[2]], s), V([p[0] + .012, y, p[2]], s)], 'carTrim', O); }; seam(5.3, 1.85); seam(9.2, 1.85); seam(13.05, 1.85);
    for (const y of [8.15, 12]) { const g = z => belt(y)[0] - (belt(y)[2] - z) * .09 + .014; q4([V([g(3.3), y, 3.3], s), V([g(3.3), y + .75, 3.3], s), V([g(3.42), y + .75, 3.42], s), V([g(3.42), y, 3.42], s)], 'carTrim', O); }
    // 휠아치: 사다리꼴 검은 띠(두께 있음)
    for (const w of WH) {
      const xo = y => belt(y)[0] - .02, A = (k, e) => { const p = [[-1.98, 1.62], [-1.12, 3.22], [1.12, 3.22], [1.98, 1.62]][k], n = [[-.42, .05], [-.24, .36], [.24, .36], [.42, .05]][k]; return [w + p[0] + n[0] * e, p[1] + n[1] * e]; };
      for (let k = 0; k < 3; k++) { const x = xo(w) + .16, [a, b, c, d] = [A(k, 0), A(k + 1, 0), A(k + 1, 1), A(k, 1)]; q4([V([x, ...a], s), V([x, ...b], s), V([x - .05, ...c], s), V([x - .05, ...d], s)], 'carTrim', [s, 0, 0]); q4([V([x - .05, ...d], s), V([x - .05, ...c], s), V([x - .4, ...c], s), V([x - .4, ...d], s)], 'carTrim', [0, k ? (k > 1 ? 1 : 0) : -1, k === 1 ? 1 : .4]); q4([V([x, ...a], s), V([x, ...b], s), V([x - 1.15, ...b], s), V([x - 1.15, ...a], s)], 'black', [0, k ? (k > 1 ? -1 : 0) : 1, k === 1 ? -1 : -.3]); }
      const x = s * 3.36; tyre(B, x, w + Y0, R, 1.0, 40); disc(B, x + s * .0, w + Y0, R, [1.0, .55, .001], 'carTrim', 28, .06);
      for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * Math.PI, P = (rr, da) => [x + s * .055, w + Y0 + Math.cos(a + da) * rr, R + Math.sin(a + da) * rr], p = [P(.3, -.12), P(.97, -.3), P(.97, .2), P(.36, .22)]; B.quad(p, [s, 0, 0], p.map(v => [v[1], v[2]]), 'hub'); }
    }
    q4([V([3.1, 5.1, 1.35], s), V([3.1, 13.3, 1.35], s), V([3.22, 13.3, 1.8], s), V([3.22, 5.1, 1.8], s)], 'carTrim', [s, 0, -.2]); // 사이드 스텝
    // 앞 모서리: 전조등 줄과 앞 옆판
    const n1 = [2.15, .12, 3.24], n2 = [3.12, 1.35, 3.42], b1 = [2.2, .42, 2.3], b2 = [3.12, 1.38, 2.2];
    q4([V(n1, s), V(n2, s), V(b2, s), V(b1, s)], m, [s * .6, -1, 0]); tri([V(n1, s), V(n2, s), V(roof(4.5), s)], m, [0, 0, 1]);
    q4([V([2.15, .09, 3.16], s), V([3.1, 1.3, 3.24], s), V([3.12, 1.32, 3.41], s), V([2.15, .1, 3.24], s)], 'headlight', [s * .6, -1, 0]);
    q4([V([2.2, .38, 2.24], s), V([3.14, 1.4, 2.14], s), V([3.0, 1.75, 1.35], s), V([2.1, .6, 1.4], s)], 'carTrim', [s * .6, -1, -.1]);
    q4([V([2.22, .36, 2.31], s), V([2.95, 1.16, 2.24], s), V([2.95, 1.16, 2.3], s), V([2.22, .36, 2.37], s)], 'amber', [s * .6, -1, 0]);
    B.box([s * 1.72 - .2, Y0 + .5, s * 1.72 + .2, Y0 + .7, 1.78, 1.95], 'headlight', { occ: 0 });
    B.rbox(Math.min(s * 3.0, s * 3.75), Y0 + 5.55, Math.max(s * 3.0, s * 3.75), Y0 + 5.85, 4.2, 4.62, .06, 'carTrim', { occ: 0 });
    q4([V([3.28, 18.3, 4.02], s), V([3.12, 18.1, 2.3], s), V([3.1, 17.24, 1.8], s), V([3.2, 17.24, 3.2], s)], m, [s, 0, 0]);
  }
  const W4 = (a, b, mt, o, mx) => q4([V(a, -1), V(a), V(b), V(b, -1)], mt, o, mx);
  W4([2.2, .42, 2.3], [2.15, .12, 3.18], m, [0, -1, 0]); W4([2.15, .1, 3.16], [2.15, .1, 3.23], 'headlight', [0, -1, .2]); W4([2.15, .12, 3.24], [2.78, 4.5, 4.22], m, [0, -.2, 1]); W4([2.1, .6, 1.4], [2.2, .38, 2.26], 'carTrim', [0, -1, 0]);
  W4([2.78, 4.5, 4.22], [2.2, 8.4, 6], m, [0, -.5, 1]); W4([2.66, 4.58, 4.275], [2.1, 8.3, 5.975], 'carGlass', [0, -.5, 1], .9); W4([1.95, 8.16, 5.935], [1.93, 8.26, 5.98], 'headlight', [0, -.5, 1]);
  W4([2.2, 8.4, 6], [2.38, 11.8, 5.655], 'carGlass', [0, .1, 1], .9); W4([2.38, 11.8, 5.655], [2.72, 18.3, 5], 'carTrim', [0, .1, 1]);
  for (let i = 0; i < 18; i++) { const y = 12 + i * .345, z = 5.655 - (y - 11.8) * .1008; W4([2.1, y, z + .012], [2.1, y + .03, z + .009], 'black', [0, 0, 1], 5); }
  W4([2.72, 18.3, 5], [3.28, 18.3, 4.02], m, [0, 1, 0]); W4([3.28, 18.3, 4.02], [3.12, 18.1, 2.3], m, [0, 1, 0]); W4([2.7, 18.32, 4.85], [2.78, 18.32, 4.72], 'tail', [0, 1, 0]); W4([3.1, 18.35, 2.35], [3.0, 18.2, 1.45], 'carTrim', [0, 1, 0]);
  B.box([-2.3, Y0 + .7, 2.3, Y0 + 18, 1.1, 1.7], 'black'); B.box([-2.35, Y0 + 5.1, 2.35, Y0 + 13.2, 1.7, 3.1], 'black'); B.addOcc([-2.9, Y0 + .6, 2.9, Y0 + 18.2, 1.8, 4]); B.addOcc([-2.4, Y0 + 6, 2.4, Y0 + 15, 4, 5.4]);
}

export function sedan(B, m = 'carWhite') {
  const L = 15.4, Y0 = -L / 2, WH = [2.82, 12.25], R = 1.09, AR = 1.27;
  const W = [[0, 1.9], [.12, 2.28], [.4, 2.58], [1, 2.8], [2.2, 2.96], [4, 3.02], [7.5, 3.03], [11, 3.02], [13, 2.96], [14.4, 2.75], [15, 2.5], [15.3, 2.2], [15.4, 1.95]];
  const TOP = [[0, 1.86], [.12, 2.05], [.4, 2.25], [1, 2.45], [2.2, 2.72], [4.1, 3.04], [5.1, 3.55], [6.4, 4.3], [7.4, 4.66], [8.5, 4.75], [9.8, 4.66], [11.4, 4.28], [12.8, 3.82], [14.2, 3.52], [15, 3.42], [15.3, 3.28], [15.4, 3.1]];
  const EDGE = [[0, 1.8], [.12, 1.96], [.4, 2.14], [1, 2.32], [2.2, 2.6], [4.1, 2.88], [7.5, 3.02], [11, 3.14], [12.8, 3.22], [14.2, 3.26], [15, 3.2], [15.3, 3.08], [15.4, 2.92]]; // 어깨선(유리 아래)
  const RAIL = [[4.1, 0], [5.1, .36], [6.4, 1.06], [7.4, 1.38], [8.5, 1.45], [9.8, 1.35], [11.4, .92], [12.8, .38], [14.2, 0]]; // 지붕 모서리가 어깨선 위로 올라간 높이
  const BOT = [[0, .82], [.4, .72], [1.2, .66], [7.5, .62], [14, .72], [15, .95], [15.4, 1.2]];
  const arch = y => { for (const w of WH) { const d = Math.abs(y - w); if (d < AR) return 1.02 + Math.sqrt(AR * AR - d * d); } return 0; };
  const ys = []; const seg = (a, b, n) => { for (let i = 0; i < n; i++) ys.push(a + (b - a) * i / n); }; const ar = w => { for (let i = 0; i <= 14; i++) ys.push(w - Math.cos(i / 14 * Math.PI) * AR); };
  ys.push(0, .05, .12, .24, .4, .65); seg(.95, WH[0] - AR - .02, 3); ys.push(WH[0] - AR - .001); ar(WH[0]); ys.push(WH[0] + AR + .001); seg(WH[0] + AR + .08, WH[1] - AR - .02, 24); ys.push(WH[1] - AR - .001); ar(WH[1]); ys.push(WH[1] + AR + .001); seg(WH[1] + AR + .1, 14.75, 5); ys.push(14.75, 15, 15.18, 15.3, 15.37, 15.4);
  // 단면: 아래(0) → 옆면 → 어깨(4) → 지붕 모서리(5) → 가운데(7)
  const cp = y => { const w = key(W, y), e = key(EDGE, y), t = key(TOP, y), r = y < 4.1 || y > 14.2 ? 0 : Math.max(0, key(RAIL, y)), b = Math.max(key(BOT, y), arch(y)), g = r / 1.45, low = z => Math.max(z, b), cr = .055 * Math.sin(Math.min(1, y / L) * Math.PI);
    return [[w - .16, b], [w - .03, low(b + (e - b) * .22)], [w, low(b + (e - b) * .55)], [w - .05 - cr, low(b + (e - b) * .84)], [w - .17, e], [w - .17 - (r ? .3 + .62 * g : w * .22), e + (r || (t - e) * .62)], [(w - .17) * (r ? .42 : .38), e + (t - e) * (r ? .955 : .9)], [0, t]]; };
  const N = 4, crom = (P, s) => { const i = Math.min(P.length - 2, Math.floor(s)), t = s - i, a = P[i], b = P[i + 1], p = P[i - 1] ?? a, q = P[i + 2] ?? [-b[0], b[1]], T = i === 4 || i === 3 ? .35 : 1; return [0, 1].map(k => { let m0 = (b[k] - p[k]) / 2, m1 = (q[k] - a[k]) / 2; if (i === 4) { m0 = (b[k] - a[k]); } if (i === 3) { m1 = (b[k] - a[k]); } if (i === 6 && k) m1 = 0; const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[k] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * b[k] + (t3 - t2) * m1; }); };
  const S = (y, s, side, o = 0) => { const C = cp(y), [x, z] = crom(C, s); if (!o) return [x * side, y + Y0, z]; const [x2, z2] = crom(C, Math.min(7, s + .05)), [x3, z3] = crom(C, Math.max(0, s - .05)), nx = z2 - z3, nz = -(x2 - x3), l = Math.hypot(nx, nz) || 1; return [(x + nx / l * o) * side, y + Y0, z + nz / l * o]; };
  const out = p => { const y = p[1] - Y0; return [p[0] * 1.2, y < .4 ? -3 * (1 - y / .4) : y > 15 ? 3 * (y - 15) / .4 : 0, (p[2] - (y > 4 && y < 14 ? 2.6 : 1.9)) * 1.2]; };
  const J = 7 * N, glassA = y => .06 + .5 * Math.max(0, 1 - (y - 4.3) / 1.4) ** 2;
  for (const s of MIR) {
    B.skin(ys.map(y => Array.from({ length: J + 1 }, (_, j) => S(y, j / N, s))), (i, j) => m, out);
    // 유리: 차체 곡면을 그대로 따라가며 살짝 띄운 면
    const patch = (y0, y1, f0, f1, mat, n = 14, k = 4, o = .012) => { const P = []; for (let i = 0; i <= n; i++) { const t = i / n, y = y0 + (y1 - y0) * t, a = f0(t, y), b = f1(t, y); P.push(Array.from({ length: k + 1 }, (_, j) => S(y, a + (b - a) * j / k, s, o))); } B.skin(P, mat, out); };
    const e2 = t => Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2));
    patch(5.0, 12.65, t => 4.07, t => 4.07 + .84 * Math.min(1, e2(t) * 1.35), 'carGlass', 30); // 옆유리
    patch(4.72, 7.05, () => 5.12, () => 7, 'carGlass', 12, 8); patch(10.1, 13.35, t => 5.2 + .9 * t ** 4, () => 7, 'carGlass', 12, 8); // 앞·뒤 유리
    for (const [y, a, b, c] of [[8.05, 4, 4.98, .11], [10.95, 4, 4.95, .1]]) patch(y, y + c, () => a, () => b, m, 2, 5, .02); // 기둥
    for (const [y, a] of [[5.05, .5], [8.1, .35], [10.98, 1.35]]) patch(y, y + .03, () => a, () => 4, 'carSeam', 1, 14, .006); patch(4.5, 4.53, () => 4, () => 7, 'carSeam', 1, 10, .006); patch(13.55, 13.58, () => 4.2, () => 7, 'carSeam', 1, 10, .006);
    for (const y of [7.2, 10.1]) patch(y, y + .72, () => 3.42, () => 3.55, 'carSeam', 3, 1, .008); // 손잡이
    patch(.34, 2.05, (t) => 3.72 + .42 * t, (t) => 3.78 + 1.15 * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** .7 * (1 - .55 * t) + .42 * t, 'lens', 14, 5, .014); // 전조등
    patch(.44, 1.5, t => 3.9 + .34 * t, t => 4.02 + .32 * t, 'headlight', 6, 1, .02);
    patch(14.05, 15.12, t => 3.45 - .1 * t, t => 3.75 + .55 * t, 'tail', 8, 3, .014); // 후미등
    // 바퀴와 휠하우스
    for (const w of WH) {
      const x = s * 2.96; tyre(B, x, w + Y0, R, .74, 36); disc(B, x + s * .02, w + Y0, R, [.8, .62, .3, .001], 'wheelCap', 36, .045);
      const P = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI, y = w - Math.cos(a) * AR, z = 1.02 + Math.sin(a) * AR; P.push([[s * (key(W, y) - .15), y + Y0, z], [s * 1.9, y + Y0, z]]); } B.skin(P, 'black', p => [0, w + Y0 - p[1], 1 - p[2]]);
    }
    // 사이드미러
    B.rbox(Math.min(s * 2.86, s * 3.42), Y0 + 5.5, Math.max(s * 2.86, s * 3.42), Y0 + 5.92, 3.12, 3.46, .13, m, { occ: 0, seg: 3 }); B.box([Math.min(s * 2.94, s * 3.36), Y0 + 5.915, Math.max(s * 2.94, s * 3.36), Y0 + 5.93, 3.18, 3.41], 'mirror', { occ: 0 });
  }
  // 앞·뒤 마감면
  for (const [y, d] of [[0, -1], [L, 1]]) { const P = Array.from({ length: J + 1 }, (_, j) => { const a = S(y, j / N, 1), r = []; for (let k = 0; k <= 6; k++) { const u = 1 - k / 3; r.push([a[0] * u, a[1] + d * .05 * (1 - u * u), a[2]]); } return r; }); B.skin(P, m, () => [0, d, 0]); }
  const slot = (x0, x1, z0, z1, y, mat) => { const b = u => Y0 - .062 + .05 * (u / 1.9) ** 2 + y; for (let i = 0; i < 6; i++) { const a = x0 + (x1 - x0) * i / 6, c = x0 + (x1 - x0) * (i + 1) / 6, t = u => { const v = Math.abs((u - (x0 + x1) / 2) / (x1 - x0) * 2); return (z1 - z0) * .5 * (1 - v ** 6 * .75); }, m0 = (z0 + z1) / 2; B.quad([[a, b(a), m0 - t(a)], [c, b(c), m0 - t(c)], [c, b(c), m0 + t(c)], [a, b(a), m0 + t(a)]], [0, -1, 0], [[a, 0], [c, 0], [c, .1], [a, .1]], mat); } };
  slot(-1.35, 1.35, .95, 1.17, 0, 'black'); B.box([-.55, -Y0 + .045, .55, -Y0 + .06, 2.0, 2.45], 'carSeam', { occ: 0 });
  for (const s of MIR) { const P = [[2.02, .1, 1.5], [2.45, .32, 1.52], [2.46, .33, 1.44], [2.03, .1, 1.42]].map(([x, y, z]) => [s * (x + .03), Y0 + y - .05, z]); B.quad(P, [s * .4, -1, 0], P.map(v => [v[0], v[2]]), 'black'); }
  B.box([-2.6, Y0 + .7, 2.6, -Y0 - .7, .55, .95], 'black'); B.box([-1.95, Y0 + 1, 1.95, -Y0 - 1.2, .95, 2.2], 'black'); B.addOcc([-2.75, Y0 + .3, 2.75, -Y0 - .3, .7, 2.9]); B.addOcc([-2, Y0 + 6, 2, Y0 + 11.6, 2.9, 4.4]);
}
