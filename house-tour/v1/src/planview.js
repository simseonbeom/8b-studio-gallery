// 평면도: 3D와 같은 plan.js, 같은 store를 SVG로 그림
import * as P from './plan.js'; import { items } from './furniture.js'; import { wallBoxes, rails } from './geometry.js'; import { samples } from './tour.js';
import { level, open, state, setLight, setDoor } from './store.js';
const NS = 'http://www.w3.org/2000/svg', Y = y => 48 - y, f2 = v => +v.toFixed(3);
const el = (p, n, a = {}, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; p?.append(e); return e; };
const R = (p, [x0, y0, x1, y1], c, o = {}) => el(p, 'rect', { x: f2(x0), y: f2(Y(y1)), width: f2(x1 - x0), height: f2(y1 - y0), class: c, ...o });
const ln = (p, x0, y0, x1, y1, c) => el(p, 'line', { x1: f2(x0), y1: f2(Y(y0)), x2: f2(x1), y2: f2(Y(y1)), class: c });
const tx = (p, x, y, s, c, t) => el(p, 'text', { x: f2(x), y: f2(Y(y)), 'font-size': s, class: c }, t);
const ft = v => { const i = Math.round(v * 12); return `${Math.floor(i / 12)}'-${i % 12}"`; };

function furn(g, it) {
  const { w, d } = it, X = w / 2, Y1 = d / 2, G = el(g, 'g', { transform: `translate(${f2(it.x)} ${f2(Y(it.y))}) rotate(${f2(-it.r * 180 / Math.PI)})`, class: 'fu' });
  const r = (x0, y0, x1, y1, rx = 0) => el(G, 'rect', { x: f2(x0), y: f2(-y1), width: f2(x1 - x0), height: f2(y1 - y0), rx }), c = (x, y, q) => el(G, 'circle', { cx: f2(x), cy: f2(-y), r: q }), l = (a, b, e, h) => el(G, 'line', { x1: a, y1: -b, x2: e, y2: -h });
  switch (it.t) {
    case 'round': c(0, 0, X); break; case 'stool': case 'tank': c(0, 0, X); break;
    case 'bed': r(-X, -Y1, X, Y1, .2); l(-X, Y1 - 2.4, X, Y1 - 2.4); for (const s of [-1, 1]) r(s * X / 2 - 1.1, Y1 - 1.8, s * X / 2 + 1.1, Y1 - .5, .3); break;
    case 'nightstand': r(-X, -Y1, X, Y1); c(0, 0, .4); break;
    case 'sofa': case 'armchair': { const a = it.t === 'sofa' ? .6 : .5; r(-X, -Y1, X, Y1, .3); r(-X + a, -Y1, X - a, Y1 - .8, .1); if (it.t === 'sofa') for (const s of [-1, 1]) l(s * (X - a) / 3, -Y1, s * (X - a) / 3, Y1 - .8); break; }
    case 'chair': r(-X, -Y1, X, Y1, .2); l(-X, Y1 - .25, X, Y1 - .25); break;
    case 'tub': r(-X, -Y1, X, Y1); r(-X + .3, -Y1 + .35, X - .3, Y1 - .35, .9); break;
    case 'toilet': r(-.75, Y1 - .7, .75, Y1); el(G, 'ellipse', { cx: 0, cy: .2, rx: .62, ry: .9 }); break;
    case 'vanity': r(-X, -Y1, X, Y1); for (let i = 0; i < it.n; i++) c(it.n > 1 ? (i - .5) * w / 2 : 0, 0, .5); break;
    case 'range': r(-X, -Y1, X, Y1); for (const a of [-.45, .45]) for (const b of [-.95, 0, .95]) c(a, b, .3); break;
    case 'island': r(-X, -Y1, X, Y1); r(.35, -.6, 1.5, .6, .1); break;
    case 'washer': r(-X, -Y1, X, Y1); c(0, 0, .8); break;
    case 'shower': r(-X, -Y1, X, Y1); for (let k = -X + 1; k < X; k++) l(k, -Y1, k, Y1); for (let k = -Y1 + 1; k < Y1; k++) l(-X, k, X, k); break;
    case 'car': r(-X, -Y1, X, Y1, 1.1); r(-X + .5, -Y1 + 4.6, X - .5, Y1 - 2.4, .8); l(-X + .4, -Y1 + 3.2, X - .4, -Y1 + 3.2); break;
    case 'lockers': r(-X, -Y1, X, Y1); for (let i = 1; i < 4; i++) l(-X + i * w / 4, -Y1, -X + i * w / 4, Y1); break;
    case 'bookcase': r(-X, -Y1, X, Y1); for (let i = 1; i < Math.round(d / 3); i++) { const y = -Y1 + i * d / Math.round(d / 3); l(-X, y, X, y); } break;
    default: r(-X, -Y1, X, Y1);
  }
}

export class PlanView {
  constructor(svg, onPick) {
    this.svg = svg; this.f = 1; this.onPick = onPick; this.floors = {}; this.dl = []; this.ll = [];
    const defs = el(svg, 'defs'), pat = el(defs, 'pattern', { id: 'gr', width: 10, height: 10, patternUnits: 'userSpaceOnUse' }); el(pat, 'path', { d: 'M10 0H0V10', class: 'grid' }); const rg = el(defs, 'radialGradient', { id: 'glow' }); el(rg, 'stop', { offset: 0, 'stop-color': '#ffcf87', 'stop-opacity': .75 }); el(rg, 'stop', { offset: 1, 'stop-color': '#ffcf87', 'stop-opacity': 0 });
    el(svg, 'rect', { x: -100, y: -100, width: 320, height: 280, fill: 'url(#gr)' }); this.floor(1); this.floor(2);
    this.me = el(svg, 'g', { class: 'me' }); el(this.me, 'path', { d: 'M0 0L5.2 -2.7A5.9 5.9 0 0 1 5.2 2.7Z', class: 'cone' }); el(this.me, 'circle', { r: .75 }); this.setFloor(1); this.gestures(); this.update();
  }
  floor(f) {
    const g = this.floors[f] = el(this.svg, 'g'), lay = n => el(g, 'g', { class: n }), rooms = lay('rooms'), site = lay('site'), glow = lay('glow'), fu = lay('furn'), wl = lay('walls'), wn = lay('wins'), route = lay('route'), dr = lay('doors'), dim = lay('dims'), lb = lay('labels'), li = lay('lights');
    if (f === 1) { for (const r of [[34, -5, 53, 2], [36, -12, 42, -5], [20.54, 42, 44, 56], [44, 42, 68, 54], [70, -12.6, 88, -6], [88, -12.6, 99.5, -2], [94.5, 22, 99.5, 25.5]]) R(site, r, ''); for (const x of [34.9, 43.1, 52.1]) R(site, [x - .88, -4.95, x + .88, -3.2], 'post'); for (const x of [44.8, 56, 67.2]) R(site, [x - .42, 53, x + .42, 53.85], 'post'); tx(site, 48, -2.4, 1, 'sm', 'PORCH'); tx(site, 32, 50.6, 1, 'sm', 'PATIO'); tx(site, 56, 48.4, 1, 'sm', 'COVERED PORCH'); }
    for (const r of P.rooms.filter(r => r.f === f)) {
      const G = el(rooms, 'g', { class: 'room', 'data-room': r.id }), L = P.lights.filter(l => l.room === r.id && l.kind !== 'fire'); const rs = r.rects.map(c => R(G, c, 'base')), hi = r.rects.map(c => R(G, c, 'lit'));
      L.forEach(l => { G.setAttribute('data-light', l.id); this.ll.push({ l, hi }); });
    }
    if (f === 2) { R(rooms, [20.54, 23.02, 44, 41.46], 'void'); R(rooms, [23.54, 41.46, 40.46, 43.46], 'void'); ln(rooms, 20.54, 23.02, 44, 41.46, 'x'); ln(rooms, 20.54, 41.46, 44, 23.02, 'x'); tx(lb, 32.3, 34.4, 1.15, 'nm', '거실 위 트인 공간'); tx(lb, 32.3, 33, .8, 'sm', 'OPEN TO GREAT ROOM BELOW'); for (const r of rails) ln(wn, ...r, 'rail'); R(fu, [20.54, 29.2, 22.85, 35.9], 'fu'); }
    const sx = [44.37, 48.42, 48.79, 52.99]; for (let i = 0; i <= 8; i++) { const y = 6.25 + i * .875; if (f === 2 || i >= 3) ln(wn, sx[0], y, sx[1], y, 'stair'); if (f === 2) ln(wn, sx[2], y, sx[3], y, 'stair'); } if (f === 1) { el(wn, 'path', { d: `M44.37 ${Y(8)}L46 ${Y(8.3)}L46.3 ${Y(7.6)}L46.6 ${Y(9)}L46.9 ${Y(8.5)}L48.42 ${Y(8.9)}`, class: 'stair' }); }
    items.filter(i => i.f === f).forEach(i => furn(fu, i));
    const zc = P.floorZ(f) + 4.5, bs = wallBoxes().filter(b => b[4] < zc && b[5] > zc && (f === 1 || b[0] >= 19.9 && b[2] <= 68.1 && b[3] <= 44.1)); bs.forEach(b => R(wl, b, 'o')); bs.forEach(b => R(wl, b, 'i'));
    for (const w of P.windows.filter(w => w.f === f)) { const h = w.ax === 'h', r = h ? [w.a, w.c - .27, w.b, w.c + .27] : [w.c - .27, w.a, w.c + .27, w.b]; R(wn, r, 'win'); h ? ln(wn, w.a, w.c, w.b, w.c, 'win') : ln(wn, w.c, w.a, w.c, w.b, 'win'); for (let i = 1; i < w.n; i++) { const p = w.a + (w.b - w.a) * i / w.n; h ? ln(wn, p, w.c - .27, p, w.c + .27, 'win') : ln(wn, w.c - .27, p, w.c + .27, p, 'win'); } }
    for (const d of P.doors.filter(d => d.f === f)) {
      const h = d.ax === 'h', G = el(dr, 'g', { class: 'door', 'data-door': d.id, tabindex: 0, role: 'switch' }), m = (d.a + d.b) / 2, pad = d.type === 'swing' ? 1.3 : 1.1; R(G, h ? [d.a - .2, d.c - pad, d.b + .2, d.c + pad] : [d.c - pad, d.a - .2, d.c + pad, d.b + .2], 'hit');
      const ls = P.leaves(d), arcs = ls.filter(l => l.sw).map(l => el(G, 'path', { class: 'arc' })), segs = d.type === 'garage' ? [el(G, 'line', { class: 'leaf gar' })] : ls.map(() => el(G, 'line', { class: 'leaf' }));
      const s = d.swing || 1, off = d.type === 'swing' ? -s * 1.25 : -1.3 * (d.type === 'bypass' ? (d.n === 103 ? 1 : -1) : d.type === 'garage' ? 1 : s); const [cx, cy] = h ? [m, d.c + off] : [d.c + off, m]; /* 2층 문 번호는 영상에서 읽을 수 없어 표시하지 않음 */ if (f === 1) el(G, 'ellipse', { cx, cy: Y(cy), rx: 1.15, ry: .68, class: 'tag' }); if (f === 1) tx(G, cx, cy - .3, .85, 'tagt', d.n); el(G, 'title', {}, d.name); this.dl.push({ d, G, ls, arcs, segs });
    }
    for (const l of P.lights.filter(l => l.f === f || (l.id === 'stairs' && f === 1))) {
      const G = el(li, 'g', { class: 'bulb', 'data-light': l.id }), xs = l.pts.map(([x, y]) => { const e = l.ext ? el(glow, 'circle', { cx: x, cy: Y(y), r: 7, fill: 'url(#glow)' }) : null; el(G, 'circle', { cx: x, cy: Y(y), r: 1.1, class: 'hit' }); el(G, 'circle', { cx: x, cy: Y(y), r: .33 }); el(G, 'path', { d: `M${x - .55} ${Y(y)}h1.1M${x} ${Y(y) - .55}v1.1` }); return e; }); el(G, 'title', {}, l.name + ' 조명'); this.ll.push({ l, G, xs });
    }
    for (const r of P.rooms.filter(r => r.f === f)) { const [x, y] = r.at, s = r.small ? .82 : 1.25; tx(lb, x, y, s, 'nm', r.name); if (!r.small) { tx(lb, x, y - 1.15, .78, 'sm', r.en); if (r.dim) tx(lb, x, y - 2.15, .78, 'dm', r.dim); } }
    // 치수선
    const chain = (pts, at, h) => { const D = 1.1; pts.forEach((p, i) => { h ? ln(dim, p, at - .5, p, at + .5) : ln(dim, at - .5, p, at + .5, p); if (!i) return; const q = pts[i - 1], m = (p + q) / 2; h ? ln(dim, q, at, p, at) : ln(dim, at, q, at, p); if (Math.abs(p - q) < 1.9) return; const t = tx(dim, h ? m : at - .35, h ? at + .35 : m, .8, '', ft(Math.abs(p - q))); if (!h) t.setAttribute('transform', `rotate(-90 ${f2(at - .35)} ${f2(Y(m))})`); }); };
    if (f === 1) { chain([0, 5.5, 14.5, 20.54, 23, 26, 38, 41, 45.5, 53.5, 57.5, 63.5, 68, 78.5, 84.5, 88, 95.5, 98.5, 102], 58.5, 1); chain([0, 102], 61, 1); chain([0, 20, 34, 53, 68, 88, 102], -15, 1); chain([10, 21, 26, 30, 33, 42.5, 45.5, 48], -3, 0); chain([-6, -2, 22, 38, 42, 48], 106, 0); }
    else { chain([20, 23, 26, 38, 41, 46.5, 49.5, 55.5, 64.5, 68], 46.5, 1); chain([20, 68], 49, 1); chain([20, 34, 53, 68], -3, 1); chain([0, 42], 17, 0); chain([0, 37, 40, 42], 71, 0); }
    let dpath = '', pen = false; samples.forEach((s, i) => { if (i % 6) return; const on = (s[2] > P.Z2 + 2 ? 2 : 1) === f && !(f === 1 && s[2] > 7 && s[1] > -5) && s[1] > -14; dpath += on ? `${pen ? 'L' : 'M'}${f2(s[0])} ${f2(Y(s[1]))}` : ''; pen = on; }); el(route, 'path', { d: dpath });
    tx(lb, f === 1 ? 51 : 44, f === 1 ? -18.5 : -7, 1.5, 'ttl', f === 1 ? '1층 평면도 · FIRST FLOOR PLAN' : '2층 평면도 · SECOND FLOOR PLAN');
  }
  setFloor(f) { this.f = f; for (const k in this.floors) this.floors[k].style.display = k == f ? '' : 'none'; }
  update() {
    for (const { l, hi, G, xs } of this.ll) { const v = level[l.id]; hi?.forEach(e => e.style.opacity = v); if (G) G.style.setProperty('--v', v); xs?.forEach(e => e && (e.style.opacity = v)); }
    for (const { d, G, ls, arcs, segs } of this.dl) {
      const t = open[d.id]; G.setAttribute('aria-checked', state.doors[d.id]); G.setAttribute('aria-label', d.name);
      const S = (s, a, b) => { s.setAttribute('x1', f2(a[0])); s.setAttribute('y1', f2(Y(a[1]))); s.setAttribute('x2', f2(b[0])); s.setAttribute('y2', f2(Y(b[1]))); };
      if (d.type === 'garage') { const y = d.c + d.swing * 7.6 * t; S(segs[0], [d.a, y], [d.b, y]); G.classList.toggle('up', t > .5); continue; }
      let k = 0; ls.forEach((l, i) => { const p = l.pose(t), e = [p.x + Math.cos(p.rot) * l.w, p.y + Math.sin(p.rot) * l.w]; S(segs[i], [p.x, p.y], e); if (l.sw) { const c = l.pose(0), c1 = [c.x + Math.cos(c.rot) * l.w, c.y + Math.sin(c.rot) * l.w]; arcs[k++].setAttribute('d', t < .02 ? '' : `M${f2(c1[0])} ${f2(Y(c1[1]))}A${l.w} ${l.w} 0 0 ${l.sw > 0 ? 0 : 1} ${f2(e[0])} ${f2(Y(e[1]))}`); } });
    }
  }
  marker(s) { const f = s[2] > P.Z2 + 2 && s[1] > 0 ? 2 : 1; this.mf = f; this.me.style.display = f === this.f ? '' : 'none'; this.me.setAttribute('transform', `translate(${f2(s[0])} ${f2(Y(s[1]))}) rotate(${f2(-s[3] * 180 / Math.PI)})`); }
  fit(focus) { // 화면에 맞춤. 좁은 화면에서는 현재 위치 주변을 크게
    const b = this.svg.getBoundingClientRect(), a = b.width / b.height, box = this.f === 1 ? [-7, -20.5, 116, 94] : [12, -8, 64, 66]; let [x, y, w, h] = box; if (w / h < a) { const n = h * a; x -= (n - w) / 2; w = n; } else { const n = w / a; y -= (n - h) / 2; h = n; }
    if (focus && b.width < 700) { w = this.f === 1 ? 46 : 52; h = w / a; const s = focus, cx = Math.max(22, Math.min(80, s[0])); x = this.f === 1 ? cx - w / 2 : 18; y = (this.f === 1 ? Math.max(4, Math.min(38, Y(s[1]))) : 27) - h / 2; } this.vb = [x, y, w, h]; this.apply();
  }
  apply() { this.svg.setAttribute('viewBox', this.vb.map(f2).join(' ')); }
  zoom(k, px, py) { const b = this.svg.getBoundingClientRect(), v = this.vb, u = (px ?? b.width / 2) / b.width, w = (py ?? b.height / 2) / b.height, nw = Math.max(14, Math.min(190, v[2] * k)); k = nw / v[2]; v[0] += v[2] * u * (1 - k); v[1] += v[3] * w * (1 - k); v[2] *= k; v[3] *= k; this.apply(); }
  gestures() {
    const s = this.svg, pts = new Map(); let moved = 0, start = null;
    s.addEventListener('pointerdown', e => { pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) { moved = 0; start = e.target; } });
    s.addEventListener('pointermove', e => { const o = pts.get(e.pointerId); if (!o) return; const b = s.getBoundingClientRect(), dx = e.clientX - o[0], dy = e.clientY - o[1]; moved += Math.abs(dx) + Math.abs(dy); if (moved > 6 && !s.hasPointerCapture(e.pointerId)) s.setPointerCapture(e.pointerId);
      if (pts.size === 1) { this.vb[0] -= dx / b.width * this.vb[2]; this.vb[1] -= dy / b.height * this.vb[3]; this.apply(); } else { const q = [...pts.entries()].find(([k]) => k !== e.pointerId)[1], d0 = Math.hypot(o[0] - q[0], o[1] - q[1]), d1 = Math.hypot(e.clientX - q[0], e.clientY - q[1]); if (d1 > 1) this.zoom(d0 / d1, (e.clientX + q[0]) / 2 - b.left, (e.clientY + q[1]) / 2 - b.top); } pts.set(e.pointerId, [e.clientX, e.clientY]); });
    const up = e => { if (pts.delete(e.pointerId) && !pts.size && e.type === 'pointerup' && moved <= 6) this.tap(start); }; s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    s.addEventListener('wheel', e => { e.preventDefault(); const b = s.getBoundingClientRect(); this.zoom(Math.exp(e.deltaY * .0016), e.clientX - b.left, e.clientY - b.top); }, { passive: false });
    s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.tap(e.target); } });
  }
  tap(t) { const d = t.closest('[data-door]'), l = t.closest('[data-light]'); if (d) this.onPick({ door: d.dataset.door }); else if (l) this.onPick({ light: l.dataset.light }); }
}
