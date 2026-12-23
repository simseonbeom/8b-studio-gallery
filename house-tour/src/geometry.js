// plan.js → 삼각형. 브라우저와 Node(조명 굽기)가 같은 순서로 같은 정점을 만들도록 순수 함수로만 구성.
import * as P from './plan.js';
import { items, decor, buildItem, curtains } from './furniture.js';
const { C1, Z2, C2 } = P, EPS = 1e-4, WOODS = new Set(['oak', 'walnut', 'cedar']);
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

export class Builder {
  constructor() { this.pos = []; this.nrm = []; this.uv = []; this.smp = []; this.quads = []; this.occ = []; this.all = []; this.k = 0; this.tf = null; this.max = 1.7; }
  T(p) { if (!this.tf) return p; const { x, y, z, c, s } = this.tf; return [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c, z + p[2]]; }
  N(n) { if (!this.tf) return n; const { c, s } = this.tf; return [n[0] * c - n[1] * s, n[0] * s + n[1] * c, n[2]]; }
  at(x, y, z, r, fn) { this.tf = { x, y, z, c: Math.cos(r), s: Math.sin(r) }; fn(); this.tf = null; }
  // p: 네 꼭짓점(반시계), n: 법선, uv: 네 좌표(피트 단위)
  quad(p, n, uv, mat) { // n: 한 법선 또는 꼭짓점별 법선 네 개. 감긴 방향이 법선과 반대면 뒤집는다
    const many = Array.isArray(n[0]), mid = many ? [0, 1, 2].map(k => n[0][k] + n[1][k] + n[2][k] + n[3][k]) : n;
    if (dot(cross(sub(p[2], p[0]), sub(p[3], p[1])), mid) < 0) { p = [...p].reverse(); uv = [...uv].reverse(); if (many) n = [...n].reverse(); }
    const w = p.map(v => this.T(v)), c = [0, 1, 2].map(k => (w[0][k] + w[1][k] + w[2][k] + w[3][k]) / 4);
    this.quads.push(mat);
    for (let i = 0; i < 4; i++) {
      const m = this.N(many ? n[i] : n);
      this.pos.push(...w[i]); this.nrm.push(...m); this.uv.push(...uv[i]);
      const d = [0, 1, 2].map(k => c[k] - w[i][k]), l = Math.hypot(...d) || 1, e = Math.min(.05, l * .3);
      this.smp.push(...[0, 1, 2].map(k => w[i][k] + m[k] * .04 + d[k] / l * e));
    }
  }
  // 점 격자 P[i][j] → 매끈한 곡면. out(p) = 바깥 방향, mat(i,j)가 null이면 구멍
  skin(P, mat, out, { uv, loop = 0, flat = 0 } = {}) {
    const I = P.length, J = P[0].length, at = (i, j) => P[loop ? (i % (I - 1) + I - 1) % (I - 1) : Math.max(0, Math.min(I - 1, i))][Math.max(0, Math.min(J - 1, j))], N = [], W = []; let u = 0;
    for (let i = 0; i < I; i++) { N.push([]); W.push([]); if (i) u += Math.hypot(...sub(P[i][J >> 1], P[i - 1][J >> 1])); let v = 0; for (let j = 0; j < J; j++) { let n = cross(sub(at(i + 1, j), at(i - 1, j)), sub(at(i, j + 1), at(i, j - 1))); const o = out(P[i][j]); n = Math.hypot(...n) < 1e-9 ? unit(o) : unit(n); if (dot(n, o) < 0) n = n.map(x => -x); N[i].push(n); if (j) v += Math.hypot(...sub(P[i][j], P[i][j - 1])); W[i].push(uv ? uv(P[i][j]) : [u, v]); } }
    for (let i = 0; i + 1 < I; i++) for (let j = 0; j + 1 < J; j++) { const m = typeof mat === 'function' ? mat(i, j) : mat; if (!m) continue; const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], p = q.map(([a, b]) => P[a][b]); let n = q.map(([a, b]) => N[a][b]); if (flat) { let f = unit(cross(sub(p[2], p[0]), sub(p[3], p[1]))); if (dot(f, n[0]) + dot(f, n[2]) < 0) f = f.map(x => -x); n = f; } this.quad(p, n, q.map(([a, b]) => W[a][b]), m); }
  }
  // 회전체(타원 가능): prof = [[반지름, z]...]
  lathe(cx, cy, prof, mat, n = 20, sx = 1, sy = 1, occ = 1) {
    const zc = (prof[0][1] + prof.at(-1)[1]) / 2, P = []; for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI; P.push(prof.map(([r, z]) => [cx + Math.cos(a) * r * sx, cy + Math.sin(a) * r * sy, z])); }
    const s = prof.map((_, j) => { const a = prof[Math.max(0, j - 1)], b = prof[Math.min(prof.length - 1, j + 1)]; return [b[1] - a[1], -(b[0] - a[0])]; }); // 프로필 진행 방향의 오른쪽 = 바깥
    let k = 0; const it = P.flat(); this.skin(P, mat, () => { const j = k % prof.length, p = it[k++]; const dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy) || 1; return [dx / l * s[j][0], dy / l * s[j][0], s[j][1]]; }, { loop: 1 });
    const R = Math.max(...prof.map(p => p[0])), z0 = Math.min(...prof.map(p => p[1])), z1 = Math.max(...prof.map(p => p[1])); this.all.length; if (occ) this.addOcc([cx - R * sx * .5, cy - R * sy * .5, cx + R * sx * .5, cy + R * sy * .5, z0, z1], R > .3 && occ);
  }
  tube(pts, r, mat, n = 8, cap = 1) { // 점을 잇는 둥근 막대
    const R = i => Array.isArray(r) ? r[i] : r, P = pts.map((p, i) => { const t = unit(sub(pts[Math.min(pts.length - 1, i + 1)], pts[Math.max(0, i - 1)])), a = unit(cross(t, Math.abs(t[2]) > .9 ? [1, 0, 0] : [0, 0, 1])), b = cross(t, a); return Array.from({ length: n + 1 }, (_, k) => { const g = k / n * 2 * Math.PI; return [0, 1, 2].map(x => p[x] + (a[x] * Math.cos(g) + b[x] * Math.sin(g)) * R(i)); }); });
    for (let i = 0; i + 1 < pts.length; i++) { const L = Math.hypot(...sub(pts[i + 1], pts[i])); for (let k = 0; k < n; k++) this.quad([P[i][k], P[i][k + 1], P[i + 1][k + 1], P[i + 1][k]], [[i, k], [i, k + 1], [i + 1, k + 1], [i + 1, k]].map(([a, b]) => unit(sub(P[a][b], pts[a]))), [[0, k * .1], [0, k * .1 + .1], [L, k * .1 + .1], [L, k * .1]], mat); }
    if (cap) for (const [e, o] of [[0, 1], [pts.length - 1, pts.length - 2]]) { const nn = unit(sub(pts[e], pts[o])); for (let k = 0; k < n; k += 2) { const q = [pts[e], P[e][k], P[e][k + 1], P[e][k + 2]]; this.quad(q, nn, [[0, 0], [R(e), 0], [R(e), R(e)], [0, R(e)]], mat); } }
  }
  // 모서리가 둥근 상자. puff = [x,y,z] 면이 부푸는 정도(쿠션)
  rbox(x0, y0, x1, y1, z0, z1, r, mat, { puff, seg = 1, occ = 1, div } = {}) {
    const c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h = [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2]; r = Math.min(r, ...h.map(v => v * .98)); const off = [(this.k = (this.k * 7 + 13) % 101) * .37, this.k * .53 % 4];
    const list = h.map(v => { const m = div ?? (puff ? 3 : Math.max(1, Math.ceil(2 * (v - r) / this.max))), o = []; for (let i = 0; i <= seg; i++) o.push(-v + r * (1 - Math.tan(Math.PI / 4 * (seg - i) / seg))); for (let i = 1; i < m; i++) o.push((-1 + 2 * i / m) * (v - r)); for (let i = seg; i >= 0; i--) o.push(v - r * (1 - Math.tan(Math.PI / 4 * (seg - i) / seg))); return o; });
    for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
      const [u, v] = a === 0 ? [1, 2] : a === 1 ? [0, 2] : [0, 1], A = puff ? puff[a] : 0, sw = WOODS.has(mat) && h[v] > h[u];
      const V = (p, q) => { const o = [0, 0, 0]; o[a] = s * h[a]; o[u] = p; o[v] = q; const inn = o.map((x, k) => Math.max(-(h[k] - r), Math.min(h[k] - r, x))), n = unit(sub(o, inn)), w = inn.map((x, k) => x + n[k] * r); const fu = 1 - (p / h[u]) ** 2, fv = 1 - (q / h[v]) ** 2; if (A) { w[a] += s * A * fu * fv; n[u] += 2 * p / h[u] ** 2 * fv * A; n[v] += 2 * q / h[v] ** 2 * fu * A; } return [w.map((x, k) => x + c[k]), unit(n), sw ? [q + off[0], p + off[1]] : [p + off[0], q + off[1]]]; };
      for (let i = 0; i + 1 < list[u].length; i++) for (let j = 0; j + 1 < list[v].length; j++) { const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([x, y]) => V(list[u][x], list[v][y])); if (a === 2 && s < 0 && z0 < .02) continue; this.quad(q.map(x => x[0]), q.map(x => x[1]), q.map(x => x[2]), mat); }
    }
    const e = r * .32 + .02; this.addOcc([x0 + e, y0 + e, x1 - e, y1 - e, z0 + (z0 > .02 ? e : 0), z1 - e], occ);
  }
  grid(p, n, uv, mat, max = this.max) { // 큰 사각형을 잘게 나눔
    const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), nu = Math.max(1, Math.ceil(Math.max(D(p[0], p[1]), D(p[3], p[2])) / max)), nv = Math.max(1, Math.ceil(Math.max(D(p[1], p[2]), D(p[0], p[3])) / max));
    const L = (q, u, v) => q[0].map((_, k) => (q[0][k] * (1 - u) + q[1][k] * u) * (1 - v) + (q[3][k] * (1 - u) + q[2][k] * u) * v);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => [a / nu, b / nv]); this.quad(c.map(([a, b]) => L(p, a, b)), n, c.map(([a, b]) => L(uv, a, b)), mat); }
  }
  frustum(x0, y0, x1, y1, z0, z1, ix, iy, mat, { occ = 1, max, bottom = 1 } = {}) {
    const wd = WOODS.has(mat), of = wd ? [(this.k = (this.k * 7 + 13) % 101) * .37, this.k * .53 % 4] : [0, 0]; const a = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], b = [[x0 + ix, y0 + iy, z1], [x1 - ix, y0 + iy, z1], [x1 - ix, y1 - iy, z1], [x0 + ix, y1 - iy, z1]], h = z1 - z0;
    const nn = (x, y, z) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; }, sq = (u0, u1, v0, v1) => { const q = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; return !wd ? q : q.map(([a, b]) => Math.abs(v1 - v0) > Math.abs(u1 - u0) ? [b + of[0], a + of[1]] : [a + of[0], b + of[1]]); };
    this.grid([a[0], a[1], b[1], b[0]], nn(0, -h, iy), sq(x0, x1, z0, z1), mat, max); this.grid([a[2], a[3], b[3], b[2]], nn(0, h, iy), sq(-x1, -x0, z0, z1), mat, max);
    this.grid([a[1], a[2], b[2], b[1]], nn(h, 0, ix), sq(y0, y1, z0, z1), mat, max); this.grid([a[3], a[0], b[0], b[3]], nn(-h, 0, ix), sq(-y1, -y0, z0, z1), mat, max);
    this.grid(b, [0, 0, 1], sq(x0, x1, y0, y1), mat, max); if (bottom && z0 > .02) this.grid([a[3], a[2], a[1], a[0]], [0, 0, -1], [[x0, y1], [x1, y1], [x1, y0], [x0, y0]], mat, max);
    this.addOcc([x0 + ix, y0 + iy, x1 - ix, y1 - iy, z0, z1], occ);
  }
  box(r, mat, o) { this.frustum(r[0], r[1], r[2], r[3], r[4], r[5], 0, 0, mat, o); }
  addOcc(r, hard = 1) { const c = [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]].map(([x, y]) => this.T([x, y, r[4]])), z = this.T([0, 0, r[4]])[2], xs = c.map(v => v[0]), ys = c.map(v => v[1]), e = .015; const o = [Math.min(...xs) + e, Math.min(...ys) + e, Math.max(...xs) - e, Math.max(...ys) - e, z + e, z + r[5] - r[4] - e]; if (o[2] <= o[0] || o[3] <= o[1] || o[5] <= o[4]) return; this.all.push(o); if (hard) this.occ.push(o); }
  cyl(cx, cy, r, z0, z1, mat, n = r > .8 ? 20 : r > .2 ? 12 : 6) {
    const pt = (i, z) => { const a = i / n * 2 * Math.PI; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]; };
    for (let i = 0; i < n; i++) { const a = (i + .5) / n * 2 * Math.PI, u = r * 2 * Math.PI / n; const N2 = k => [Math.cos(k / n * 2 * Math.PI), Math.sin(k / n * 2 * Math.PI), 0]; this.quad([pt(i, z0), pt(i + 1, z0), pt(i + 1, z1), pt(i, z1)], [N2(i), N2(i + 1), N2(i + 1), N2(i)], [[i * u, z0], [i * u + u, z0], [i * u + u, z1], [i * u, z1]], mat); }
    for (let i = 0; i < n; i += 2) { const c = [cx, cy, z1], p = [c, pt(i, z1), pt(i + 1, z1), pt(i + 2, z1)]; this.quad(p, [0, 0, 1], p.map(v => [v[0], v[1]]), mat); }
    if (r > .3) this.addOcc([cx - r * .75, cy - r * .75, cx + r * .75, cy + r * .75, z0, z1]);
  }
  wheel(cx, cy, cz, r, w, mat, n = 14) { // X축 원기둥
    const pt = (i, x) => { const a = i / n * 2 * Math.PI; return [x, cy + Math.cos(a) * r, cz + Math.sin(a) * r]; };
    for (let i = 0; i < n; i++) { const a = (i + .5) / n * 2 * Math.PI; this.quad([pt(i, cx + w / 2), pt(i + 1, cx + w / 2), pt(i + 1, cx - w / 2), pt(i, cx - w / 2)], [0, Math.cos(a), Math.sin(a)], [[0, 0], [1, 0], [1, 1], [0, 1]], mat); }
    for (const s of [-1, 1]) for (let i = 0; i < n; i += 2) { const x = cx + s * w / 2, p = [[x, cy, cz], pt(i, x), pt(i + 1, x), pt(i + 2, x)]; if (s < 0) p.reverse(); this.quad(p, [s, 0, 0], p.map(v => [v[1], v[2]]), mat); }
  }
}

// 벽에서 개구부를 빼기
function subtract(b, h) {
  if (h[0] >= b[2] - EPS || h[2] <= b[0] + EPS || h[1] >= b[3] - EPS || h[3] <= b[1] + EPS || h[4] >= b[5] - EPS || h[5] <= b[4] + EPS) return [b];
  const out = [], r = [...b];
  for (const [lo, hi] of [[0, 2], [1, 3], [4, 5]]) {
    if (h[lo] > r[lo] + EPS) { const c = [...r]; c[hi] = h[lo]; out.push(c); r[lo] = h[lo]; }
    if (h[hi] < r[hi] - EPS) { const c = [...r]; c[lo] = h[hi]; out.push(c); r[hi] = h[hi]; }
  }
  return out;
}
export const holeOf = (o, e = .3) => o.ax === 'h' ? [o.a, o.c - e, o.b, o.c + e, o.z0, o.z1] : [o.c - e, o.a, o.c + e, o.b, o.z0, o.z1];
export function wallBoxes() { let bs = P.walls.map(w => [...w]); for (const o of [...P.windows, ...P.cased, ...P.doors]) { const h = holeOf(o); bs = bs.flatMap(b => subtract(b, h)); } return bs; }

const inB = (b, p, e = 0) => p[0] > b[0] - e && p[0] < b[2] + e && p[1] > b[1] - e && p[1] < b[3] + e && p[2] > b[4] - e && p[2] < b[5] + e;
const DIRS = [[2, [1, 0, 0]], [0, [-1, 0, 0]], [3, [0, 1, 0]], [1, [0, -1, 0]], [5, [0, 0, 1]], [4, [0, 0, -1]]];

function classify(n, p, z) { // 면이 향한 공간으로 재질 결정
  const r = P.roomAt(...p);
  if (r) return n[2] > 0 ? r.floor : n[2] < 0 ? 'ceil' : r.floor === 'tile' && r.id !== 'mud' ? 'wallTile' : r.id === 'garage' ? 'wallGar' : 'wall';
  if (P.inFootprint(...p)) return n[2] > 0 ? ([C1, 9.09, C2, 10.5, 20.9].some(k => Math.abs(z - k) < .02) ? null : z < .02 ? 'wood' : 'trim') : 'trim';
  if (z < 0) return 'concrete'; if (n[2] > 0) return Math.abs(z - 10.5) < .02 || z > 20 || Math.abs(z - C1) < .02 || Math.abs(z - 9.09) < .02 ? null : 'trim'; if (n[2] < 0) return 'trim';
  if (n[1] < 0 && p[2] < 3 && p[1] < 9 && !(p[0] > 34 && p[0] < 52.9)) return 'stone';
  if (n[1] < 0 && p[1] < 1 && ((p[0] > 20 && p[0] < 34) || (p[0] > 52.9 && p[0] < 68))) return 'batten';
  return 'siding';
}

function solids(B, boxes) {
  const cutsZ = [3, C1, Z2, 9.09];
  boxes.forEach((b, bi) => {
    for (const [side, n] of DIRS) {
      const ax = side === 0 || side === 2 ? 0 : side === 1 || side === 3 ? 1 : 2, u = ax === 0 ? 1 : 0, v = ax === 2 ? 1 : 2;
      const lo = [b[0], b[1], b[4]], hi = [b[2], b[3], b[5]], pl = b[side];
      const us = new Set([lo[u], hi[u]]), vs = new Set([lo[v], hi[v]]);
      const add = (S, k, x) => { if (x > lo[k] + EPS && x < hi[k] - EPS) S.add(+x.toFixed(4)); };
      const near = boxes.filter((o, i) => { if (i === bi) return false; const ol = [o[0], o[1], o[4]], oh = [o[2], o[3], o[5]]; return ol[ax] < pl + .1 && oh[ax] > pl - .1 && ol[u] < hi[u] + .05 && oh[u] > lo[u] - .05 && ol[v] < hi[v] + .05 && oh[v] > lo[v] - .05; });
      for (const o of near) { const ol = [o[0], o[1], o[4]], oh = [o[2], o[3], o[5]]; add(us, u, ol[u]); add(us, u, oh[u]); add(vs, v, ol[v]); add(vs, v, oh[v]); }
      for (const r of P.rooms) for (const c of r.rects) { const rl = [c[0], c[1], r.z0], rh = [c[2], c[3], r.z1]; if (rl[ax] < pl + .2 && rh[ax] > pl - .2) { add(us, u, rl[u]); add(us, u, rh[u]); add(vs, v, rl[v]); add(vs, v, rh[v]); } }
      if (v === 2) cutsZ.forEach(z => add(vs, 2, z));
      const U = [...us].sort((a, c) => a - c), V = [...vs].sort((a, c) => a - c);
      for (let i = 0; i + 1 < U.length; i++) for (let j = 0; j + 1 < V.length; j++) {
        const c = [0, 0, 0]; c[ax] = pl + n[ax] * .02; c[u] = (U[i] + U[i + 1]) / 2; c[v] = (V[j] + V[j + 1]) / 2;
        if (near.some(o => inB(o, c))) continue; if (ax === 2 && side === 4 && pl < -.5) continue;
        const p = [...c]; p[ax] = pl + n[ax] * .12; const mat = classify(n, p, ax === 2 ? pl : c[2]); if (!mat) continue;
        const mk = (a, d) => { const o = [0, 0, 0]; o[ax] = pl; o[u] = a; o[v] = d; return o; };
        let q = [mk(U[i], V[j]), mk(U[i + 1], V[j]), mk(U[i + 1], V[j + 1]), mk(U[i], V[j + 1])];
        const zf = v === 2 && mat.startsWith('wall') ? P.roomAt(...p)?.z0 ?? 0 : 0; let uv = q.map(o => [o[u], o[v] - zf]);
        const flip = (ax === 0 && n[0] < 0) || (ax === 1 && n[1] > 0) || (ax === 2 && n[2] < 0); if (flip) { q = [q[1], q[0], q[3], q[2]]; uv = [uv[1], uv[0], uv[3], uv[2]]; }
        B.grid(q, n, uv, mat, ['siding', 'batten', 'stone', 'concrete'].includes(mat) && p[2] < 0 ? 5 : ['siding', 'batten', 'stone'].includes(mat) ? 2.2 : n[2] > 0 ? .72 : 1.05);
      }
    }
  });
}

function windowTrim(B, o, isDoor) { // 창틀·문틀·창살
  const H = o.ax === 'h', T = .27, ext = isDoor ? o.ext : true, t = isDoor ? o.th / 2 : T, w = .28;
  const bx = (a0, a1, c0, c1, z0, z1, m) => B.box(H ? [a0, o.c + c0, a1, o.c + c1, z0, z1] : [o.c + c0, a0, o.c + c1, a1, z0, z1], m, { occ: 0, max: 2.2 });
  for (const s of [-1, 1]) {
    const c0 = s > 0 ? t : -t - .06, c1 = s > 0 ? t + .06 : -t;
    bx(o.a - w, o.a, c0, c1, isDoor ? o.z0 : o.z0 - w, o.z1 + w, 'trim'); bx(o.b, o.b + w, c0, c1, isDoor ? o.z0 : o.z0 - w, o.z1 + w, 'trim'); bx(o.a, o.b, c0, c1, o.z1, o.z1 + w, 'trim');
    if (!isDoor) bx(o.a - w * 1.2, o.b + w * 1.2, s > 0 ? t : -t - .16, s > 0 ? t + .16 : -t, o.z0 - .2, o.z0, 'trim');
  }
  if (isDoor) return;
  const f = .13, D = .1, n = o.n, cw = (o.b - o.a) / n; // 검은 새시
  bx(o.a, o.b, -D, D, o.z0, o.z0 + f, 'frame'); bx(o.a, o.b, -D, D, o.z1 - f, o.z1, 'frame');
  for (let i = 0; i <= n; i++) { const x = o.a + i * cw; bx(Math.max(o.a, x - f * .8), Math.min(o.b, x + f * .8), -D, D, o.z0, o.z1, 'frame'); }
  if (o.tag !== 'C') { const zm = o.z0 + (o.z1 - o.z0) * .52; bx(o.a, o.b, -.06, .06, zm - .05, zm + .05, 'frame'); if (o.tag !== 'G') for (let i = 0; i < n; i++) for (const k of [1 / 3, 2 / 3]) { const x = o.a + (i + k) * cw; bx(x - .03, x + .03, -.05, .05, zm, o.z1, 'frame'); } }
}

function stairs(B) {
  const rise = Z2 / 18, run = 7 / 8, x0 = 44.37, x1 = 48.42, x2 = 48.79, x3 = 52.99;
  for (let i = 0; i < 8; i++) { const y = 13.25 - i * run, z = (i + 1) * rise; B.box([x0, y - run, x1, y, i ? 0 : 0, z - .1], 'trim', { occ: 1, max: 2 }); B.box([x0, y - run, x1, y + .08, z - .1, z], 'oak', { occ: 0, max: 1.4 }); }
  B.box([x0, 2.54, x3, 6.25, 9 * rise - .9, 9 * rise - .02], 'trim', { max: 1.5 }); B.box([x0, 2.54, x3, 6.27, 9 * rise - .02, 9 * rise], 'oak', { occ: 0, max: 1.2 });
  for (let i = 0; i < 8; i++) { const y = 6.25 + i * run, z = (10 + i) * rise; B.box([x2, y, x3, y + run, z - 1.1, z - .1], 'trim', { max: 2 }); B.box([x2, y - .08, x3, y + run, z - .1, z], 'oak', { occ: 0, max: 1.4 }); }
  B.box([48.32, 6.15, 48.89, 13.3, Z2 + 3, Z2 + 3.12], 'walnut', { occ: 0 });
}
export const rails = [[34, 22.85, 44.05, 22.85], [44.05, 22.85, 44.05, 41.46], [44.18, 2.54, 44.18, 13.35], [44.18, 13.35, 48.42, 13.35]];
function railing(B) {
  for (const [xa, ya, xb, yb] of rails) {
    const h = Math.abs(xb - xa) > .01, L = h ? xb - xa : yb - ya, bx = (s, e, t, z0, z1, m) => B.box(h ? [xa + s, ya - t, xa + e, ya + t, z0, z1] : [xa - t, ya + s, xa + t, ya + e, z0, z1], m, { occ: 0, max: 3, bottom: 0 });
    bx(0, L, .11, Z2 + 3, Z2 + 3.16, 'walnut'); bx(0, L, .05, Z2 + .25, Z2 + .33, 'frame');
    const n = Math.round(L / .42); for (let i = 1; i < n; i++) bx(i * L / n - .028, i * L / n + .028, .028, Z2 + .33, Z2 + 3, 'frame');
    for (let i = 0, k = Math.max(1, Math.round(L / 5)); i <= k; i++) { const p = Math.min(L - .13, Math.max(.13, i * L / k)); bx(p - .1, p + .1, .1, Z2, Z2 + 3.24, 'walnut'); }
  }
  // 1층 계단 난간
  const beam = (x0, x1, ya, za, yb, zb, t) => { const s = Math.sign(yb - ya), l = Math.hypot(yb - ya, zb - za), n = [0, -(zb - za) * s / l * s, Math.abs(yb - ya) / l]; if (s < 0) n[1] = (zb - za) / l; const c = (x, u, h) => [x, u ? yb : ya, (u ? zb : za) + h], uv = [[0, 0], [l, 0], [l, t], [0, t]];
    B.grid([c(x0, 0, t), c(x0, 1, t), c(x1, 1, t), c(x1, 0, t)][s < 0 ? 'slice' : 'reverse'](), n, uv, 'walnut'); B.grid([c(x0, 0, 0), c(x0, 1, 0), c(x1, 1, 0), c(x1, 0, 0)][s < 0 ? 'reverse' : 'slice'](), n.map(v => -v), uv, 'walnut');
    for (const [x, k] of [[x0, -1], [x1, 1]]) B.grid([c(x, 0, 0), c(x, 1, 0), c(x, 1, t), c(x, 0, t)][k * s < 0 ? 'reverse' : 'slice'](), [k, 0, 0], uv, 'walnut'); };
  const rise = Z2 / 18; beam(48.16, 48.3, 13.1, rise + 2.85, 6.4, 9 * rise + 2.85, .17); beam(48.91, 49.05, 6.4, 10 * rise + 2.85, 13.1, 18 * rise + 2.85, .17);
}

// 지붕: 8:12 물매
function roofs(B) {
  const S = 8 / 12, OH = 1, nz = 1 / Math.hypot(1, S), ny = S * nz;
  const up = (p, n, uv, m = 'roof') => { B.grid(p, n, uv, m, 3.2); };
  const tri = (p, n, m) => { const q = [p[0], p[1], p[2], p[2]]; B.grid(q, n, q.map(v => [Math.abs(n[0]) > .5 ? v[1] : v[0], v[2]]), m, 2.5); };
  const board = (a, b, n, t = .7) => { // 박공 처마널
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; const o = [[...a], [...b], [b[0], b[1], b[2] - t], [a[0], a[1], a[2] - t]]; const uv = [[0, t], [Math.hypot(...d), t], [Math.hypot(...d), 0], [0, 0]];
    B.grid([...o].reverse(), n, [...uv].reverse(), 'trim', 3); B.grid(o, n.map(v => -v), uv, 'trim', 3);
  };
  // along: 'x' 용마루가 동서, 'y' 남북
  const gable = (r, z, along, ends, mat, o = {}) => {
    const [x0, y0, x1, y1] = r, half = (along === 'x' ? y1 - y0 : x1 - x0) / 2, rz = z + half * S + .15, e = OH, ez = z - e * S + .15;
    if (along === 'x') {
      const ym = (y0 + y1) / 2, a = x0 - (ends[0] ? .6 : 0), b = x1 + (ends[1] ? .6 : 0), L = half + e;
      const cy = o.cut ? y0 + o.cut : y0 - e, cz = ez + (cy - y0 + e) * S; // cut: 앞 박공이 처마를 대신하는 만큼 안쪽에서 시작
      up([[a, cy, cz], [b, cy, cz], [b, ym, rz], [a, ym, rz]], [0, -ny, nz], [[a, 0], [b, 0], [b, L / nz], [a, L / nz]]);
      const N = (p, q, yo, yi) => { const zo = ez + (y1 + e - yo) * S, zi = ez + (y1 + e - yi) * S, u = y => (y1 + e - y) / nz; up([[q, yo, zo], [p, yo, zo], [p, yi, zi], [q, yi, zi]], [0, ny, nz], [[q, u(yo)], [p, u(yo)], [p, u(yi)], [q, u(yi)]]); };
      const nc = o.nc ? [[a, o.nc[0]], [o.nc[1], b]] : [[a, b]]; // nc: 북쪽 처마를 비우는 구간(방이 튀어나온 곳)
      if (o.nc) { for (const [p, q] of nc) N(p, q, y1 + e, y1); N(a, b, y1, ym); } else N(a, b, y1 + e, ym);
      board([a, cy, cz], [b, cy, cz], [0, -1, 0], .5); for (const [p, q] of nc) board([p, y1 + e, ez], [q, y1 + e, ez], [0, 1, 0], .5);
      for (const [x, k, s] of [[x0, 0, -1], [x1, 1, 1]]) if (ends[k]) { tri(s > 0 ? [[x, y0, z], [x, y1, z], [x, ym, rz - .15]] : [[x, y1, z], [x, y0, z], [x, ym, rz - .15]], [s, 0, 0], mat); const xb = x + s * .6; board([xb, y0 - e, ez], [xb, ym, rz], [s, 0, 0]); board([xb, y1 + e, ez], [xb, ym, rz], [s, 0, 0]); }
    } else {
      const xm = (x0 + x1) / 2, a = y0 - (ends[0] ? .6 : 0), b = y1 + (ends[1] ? .6 : 0), L = half + e;
      // w, e: 서쪽·동쪽 처마를 두는 y 구간(나머지는 방 위라서 벽선에서 끊음)
      const v1 = e / nz, V = L / nz, ze = ez + e * S, [wa, wb] = o.w ?? [a, b], [ea, eb] = o.e ?? [a, b];
      up([[x0 - e, wb, ez], [x0 - e, wa, ez], [x0, wa, ze], [x0, wb, ze]], [-ny, 0, nz], [[wb, 0], [wa, 0], [wa, v1], [wb, v1]]); up([[x0, b, ze], [x0, a, ze], [xm, a, rz], [xm, b, rz]], [-ny, 0, nz], [[b, v1], [a, v1], [a, V], [b, V]]);
      up([[x1 + e, ea, ez], [x1 + e, eb, ez], [x1, eb, ze], [x1, ea, ze]], [ny, 0, nz], [[ea, 0], [eb, 0], [eb, v1], [ea, v1]]); up([[x1, a, ze], [x1, b, ze], [xm, b, rz], [xm, a, rz]], [ny, 0, nz], [[a, v1], [b, v1], [b, V], [a, V]]);
      for (const [y, k, s] of [[y0, 0, -1], [y1, 1, 1]]) if (ends[k]) {
        tri(s < 0 ? [[x0, y, z], [x1, y, z], [xm, y, rz - .15]] : [[x1, y, z], [x0, y, z], [xm, y, rz - .15]], [0, s, 0], mat); const yb = y + s * .6; board([x0 - e, yb, ez], [xm, yb, rz], [0, s, 0]); board([x1 + e, yb, ez], [xm, yb, rz], [0, s, 0]);
        if (o.vent !== 0) { const zz = z + half * S * .42; B.box([xm - 1, y + (s < 0 ? -.12 : 0), xm + 1, y + (s < 0 ? 0 : .12), zz - .95, zz + .95], 'trim', { occ: 0 }); for (let i = 0; i < 6; i++) B.box([xm - .82, y + (s < 0 ? -.16 : .1), xm + .82, y + (s < 0 ? -.1 : .16), zz - .78 + i * .27, zz - .64 + i * .27], 'frame', { occ: 0 }); }
      }
    }
  };
  gable([20, 0, 68, 42], C2, 'x', [1, 1], 'siding', { cut: 1, nc: [23, 41] });
  gable([20, 0, 34, 9], C2, 'y', [1, 0], 'batten', { e: [-.6, 2] }); gable([53, 0, 68, 9], C2, 'y', [1, 0], 'batten', { w: [-.6, 2] }); gable([23, 34, 41, 44], C2, 'y', [0, 1], 'siding', { vent: 0, w: [42, 44.6], e: [42, 44.6] });
  gable([68, -6, 88, 38], C1, 'x', [0, 1], 'siding', { cut: 1.5 }); gable([68, -6.02, 88, 5], C1, 'y', [1, 0], 'shake', { w: [-6.62, 0], e: [-6.62, -2] }); gable([88, -2, 102, 22], 9.09, 'x', [0, 1], 'siding');
  // 서쪽 날개: 모임지붕
  { const z = C1 - S * OH + .15, x0 = -OH, y0 = 10 - OH, y1 = 48 + OH, ym = 29, h = (y1 - y0) / 2, X = 20.54, a = [x0 + h, ym, z + h * S], xr = Math.max(X, a[0]);
    const cx = Math.min(X, a[0]), top = [cx, ym, z + (cx - x0) * S];
    up([[x0, y1, z], [x0, y0, z], top, top], [-ny, 0, nz], [[y1, 0], [y0, 0], [ym, h / nz], [ym, h / nz]]);
    const y2 = y0 + OH, z2 = z + OH * S, v2 = OH / nz; // 드레스룸 돌출부 위에는 처마를 두지 않음
    up([[x0, y0, z], [3, y0, z], [3, y2, z2], [x0 + OH, y2, z2]], [0, -ny, nz], [[x0, 0], [3, 0], [3, v2], [x0 + OH, v2]]); up([[17, y0, z], [X, y0, z], [X, y2, z2], [17, y2, z2]], [0, -ny, nz], [[17, 0], [X, 0], [X, v2], [17, v2]]);
    up([[x0 + OH, y2, z2], [X, y2, z2], [X, ym, top[2]], top], [0, -ny, nz], [[x0 + OH, v2], [X, v2], [X, h / nz], [cx, h / nz]]);
    up([[X, y1, z], [x0, y1, z], top, [X, ym, top[2]]], [0, ny, nz], [[X, 0], [x0, 0], [cx, h / nz], [X, h / nz]]);
    board([x0, y0, z], [3, y0, z], [0, -1, 0], .5); board([17, y0, z], [X, y0, z], [0, -1, 0], .5); board([x0, y1, z], [X, y1, z], [0, 1, 0], .5); board([x0, y0, z], [x0, y1, z], [-1, 0, 0], .5); }
  gable([4, 8, 16, 16], C1, 'y', [1, 0], 'shake', { vent: 0, w: [7.4, 10], e: [7.4, 10] });
  // 현관 포치, 뒤 포치 (외쪽지붕)
  const shed = (x0, x1, yo, zo, yi, zi, s) => { const l = Math.hypot(yi - yo, zi - zo), n = [0, s * (zi - zo) / l, Math.abs(yi - yo) / l]; up(s < 0 ? [[x0, yo, zo], [x1, yo, zo], [x1, yi, zi], [x0, yi, zi]] : [[x1, yo, zo], [x0, yo, zo], [x0, yi, zi], [x1, yi, zi]], n, s < 0 ? [[x0, 0], [x1, 0], [x1, l], [x0, l]] : [[x1, 0], [x0, 0], [x0, l], [x1, l]]); board([x0, yo, zo], [x1, yo, zo], [0, s, 0], .55); };
  shed(33, 54, -6, 9.7, 2, 12.2, -1); gable([34.9, -6.1, 43.1, 1], 9.4, 'y', [1, 0], 'shake', { vent: 0 }); shed(43.4, 68.6, 55, 9.7, 42, 13.2, 1);
  B.box([20, 31, 22.6, 34.2, C2 + 2, 37.6], 'stone', { occ: 0, max: 3 }); B.box([19.7, 30.7, 22.9, 34.5, 37.6, 38], 'concrete', { occ: 0 }); B.box([20.9, 32.2, 21.7, 33, 38, 39.2], 'concrete', { occ: 0 });
}

function outside(B) {
  const bx = (r, m, o) => B.box(r, m, { max: 2.2, ...o });
  bx([34, -5, 53, 1.98, -.6, -.06], 'paver'); bx([36, -30, 42, -5, -.6, -.4], 'paver', { max: 3 }); bx([36, -6.2, 42, -5, -.6, -.23], 'paver');
  bx([20.56, 44.02, 44, 56, -.6, -.06], 'paver'); bx([20.56, 42.02, 22.98, 44.02, -.6, -.06], 'paver'); bx([41.02, 42.02, 44, 44.02, -.6, -.06], 'paver'); bx([44, 42.02, 68, 54, -.6, -.06], 'paver');
  bx([70, -30, 88, -6.02, -.6, -.35], 'concrete', { max: 3 }); bx([88, -30, 99.5, -2.02, -.6, -.35], 'concrete', { max: 3 }); bx([94.5, 22.02, 99.5, 25.5, -.6, -.06], 'concrete');
  bx([33.2, -5.8, 53.8, 0, 9.15, 9.4], 'trim'); bx([34.02, 0, 52.98, 1.98, 9.15, 9.4], 'trim'); bx([43.6, 42.02, 68.4, 54.8, 9.15, 9.4], 'trim'); // 포치 천장
  for (const x of [34.9, 43.1, 52.1]) { bx([x - .88, -4.95, x + .88, -3.2, -.06, 3], 'stone'); bx([x - .95, -5.02, x + .95, -3.13, 3, 3.2], 'concrete'); B.frustum(x - .62, -4.7, x + .62, -3.45, 3.2, 9.15, .12, .12, 'trim'); }
  for (const x of [44.8, 56, 67.2]) bx([x - .42, 53, x + .42, 53.85, -.06, 9.15], 'trim');
  for (const y of [26.8, 33.4]) bx([89.6, y - 1, 91.8, y + 1, -.4, 2.4], 'steel');
  // 땅 (건물 밑은 뺌)
  let g = [[-60, -75, 165, 110, -1.2, -.6]]; const cx = [-60, -30, -8, 0, 20, 45, 68, 88, 102, 112, 135, 165], cy = [-75, -45, -18, -6, 10, 28, 48, 60, 80, 110];
  for (let i = 0; i + 1 < cx.length; i++) for (let j = 0; j + 1 < cy.length; j++) { const [x0, x1, y0, y1] = [cx[i], cx[i + 1], cy[j], cy[j + 1]], nr = x0 >= -8 && x1 <= 112 && y0 >= -18 && y1 <= 60; if (x0 >= 20 && x1 <= 88 && y0 >= -6 && y1 <= 28 && false) continue; B.grid([[x0, y0, -.6], [x1, y0, -.6], [x1, y1, -.6], [x0, y1, -.6]], [0, 0, 1], [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], 'ground', nr ? 2.4 : 10); }
}

export function buildHouse() {
  const B = new Builder(), boxes = [...wallBoxes(), ...P.slabs];
  solids(B, boxes); const solid = boxes;
  for (const o of P.windows) windowTrim(B, o, false); for (const d of P.doors) windowTrim(B, d, true);
  stairs(B); railing(B); B.max = 1.6;
  for (const it of [...items, ...decor]) B.at(it.x, it.y, P.floorZ(it.f), it.r, () => buildItem(B, it)); curtains(B);
  B.box([87.6, 21.4, 88.4, 22.3, 8.8, 10.4], 'wallGar'); // 차고 두 칸의 천장 높이가 달라 생기는 벽 틈
  B.max = 1.7; outside(B); const inner = B.quads.length; roofs(B);
  return { B, solid, inner };
}
// 같은 면에서 겹치는 정점을 합쳐 인덱스로 만든다(조명 굽기에서 한 번만 실행)
export function weld(B) {
  const map = new Map(), pick = [], idx = new Uint32Array(B.pos.length / 3), f = v => Math.round(v * 2000);
  for (let i = 0; i < idx.length; i++) { const a = i * 3, k = `${B.quads[i >> 2]},${f(B.pos[a])},${f(B.pos[a + 1])},${f(B.pos[a + 2])},${B.nrm.slice(a, a + 3).map(v => Math.round(v * 60))},${f(B.uv[i * 2])},${f(B.uv[i * 2 + 1])}`; let j = map.get(k); if (j === undefined) { j = pick.length; map.set(k, j); pick.push(i); } idx[i] = j; }
  return { idx, pick };
}

// 문짝(로컬 좌표). 유리는 따로 반환
export function buildDoor(d) {
  return P.leaves(d).map((lf, li) => {
    const B = new Builder(), glass = [], t = .075, { w, h } = lf, m = d.look; B.max = 1.4;
    const bx = (x0, x1, z0, z1, mat, e = t) => B.box([x0, -e, x1, e, z0, z1], mat, { max: 1.4, occ: 0 });
    const lights = (x0, x1, z0, z1, nx, nz, mat) => { glass.push([x0, x1, z0, z1]); for (let i = 1; i < nx; i++) { const x = x0 + (x1 - x0) * i / nx; bx(x - .035, x + .035, z0, z1, mat, .05); } for (let i = 1; i < nz; i++) { const z = z0 + (z1 - z0) * i / nz; bx(x0, x1, z - .035, z + .035, mat, .05); } };
    const frame = (mat, s, top, bot) => { bx(0, s, 0, h, mat); bx(w - s, w, 0, h, mat); bx(s, w - s, h - top, h, mat); bx(s, w - s, 0, bot, mat); };
    if (m === 'cedar') { bx(.02, w - .02, .01, h - .01, 'cedar'); const n = Math.round(w / 2); if (li === 3) for (let i = 0; i < n; i++) for (const s of [-1, 1]) B.box([(i + .12) * w / n, s > 0 ? t : -t - .02, (i + .88) * w / n, s > 0 ? t + .02 : -t, .45, h - .35], 'carGlass', { occ: 0 }); }
    else if (m === 'glass') { frame('frame', .22, .22, .3); lights(.22, w - .22, .3, h - .22, 1, 1, 'frame'); }
    else if (m === 'french') { frame(d.ext ? 'frame' : 'white', .38, .38, .8); lights(.38, w - .38, .8, h - .38, 2, 4, d.ext ? 'frame' : 'white'); }
    else if (m === 'entry') { frame('cedar', .45, .45, 2.6); lights(.45, w - .45, 2.6, h - .45, 2, 3, 'cedar'); bx(.75, w - .75, .6, 2.2, 'cedar', t + .04); }
    else { bx(0, w, 0, h, 'white', .06); const p = .32; for (const [a, b] of [[.45, h * .44], [h * .5, h - .4]]) { for (const s of [-1, 1]) { const y0 = s > 0 ? .06 : -.085, y1 = s > 0 ? .085 : -.06; B.box([p, y0, w - p, y1, a, b], 'white', { occ: 0 }); } } }
    if (d.type === 'swing') { const hx = w - .24; for (const s of [-1, 1]) { const y = s * (t + .02); m === 'entry' ? B.box([hx - .04, Math.min(y, y + s * .2), hx + .04, Math.max(y, y + s * .2), 2.6, 4.4], 'black', { occ: 0 }) : B.box([hx - .32, Math.min(y, y + s * .14), hx + .05, Math.max(y, y + s * .14), 3.05, 3.14], 'black', { occ: 0 }); } }
    if (m === 'cedar' && li === 0) B.box([w / 2 - .3, -t - .1, w / 2 + .3, t + .1, 1, 1.12], 'black', { occ: 0 });
    return { ...lf, B, glass };
  });
}
export function poseMat(p) { const c = Math.cos(p.rot), s = Math.sin(p.rot), a = Math.cos(p.tilt), b = Math.sin(p.tilt); return { pt: v => { const y = v[1] * a - v[2] * b, z = v[1] * b + v[2] * a; return [p.x + v[0] * c - y * s, p.y + v[0] * s + y * c, p.z + z]; }, dir: v => { const y = v[1] * a - v[2] * b, z = v[1] * b + v[2] * a; return [v[0] * c - y * s, v[0] * s + y * c, z]; } }; }
