// 상자 BVH + 문 평면. 조명 굽기, 클릭 판정, 투어 충돌 검사가 함께 사용.
import { doors } from './plan.js';
export class Rays {
  constructor(boxes) {
    this.b = boxes; const idx = boxes.map((_, i) => i), nodes = [];
    const build = ids => {
      const n = { lo: [1e9, 1e9, 1e9], hi: [-1e9, -1e9, -1e9] }; nodes.push(n); const me = nodes.length - 1;
      for (const i of ids) { const b = boxes[i]; [b[0], b[1], b[4]].forEach((v, k) => n.lo[k] = Math.min(n.lo[k], v)); [b[2], b[3], b[5]].forEach((v, k) => n.hi[k] = Math.max(n.hi[k], v)); }
      if (ids.length <= 3) { n.ids = ids; n.skip = nodes.length; return me; }
      const e = n.hi.map((v, k) => v - n.lo[k]), k = e.indexOf(Math.max(...e)), c = i => k === 2 ? boxes[i][4] + boxes[i][5] : boxes[i][k] + boxes[i][k + 2];
      ids.sort((a, b) => c(a) - c(b)); const m = ids.length >> 1; build(ids.slice(0, m)); build(ids.slice(m)); n.skip = nodes.length; return me;
    };
    build(idx); this.n = nodes.length; this.bb = new Float64Array(this.n * 6); this.skip = new Int32Array(this.n); this.ids = nodes.map(n => n.ids || null);
    nodes.forEach((n, i) => { this.bb.set([...n.lo, ...n.hi], i * 6); this.skip[i] = n.skip; });
    this.doors = doors.map(d => ({ h: d.ax === 'h', c: d.c + (d.type === 'swing' ? d.swing * d.th / 2 : 0), a: d.a, b: d.b, z0: d.z0, z1: d.z1 }));
  }
  // 가장 가까운 상자까지의 t (없으면 max). any=true면 첫 충돌에서 0 반환
  hit(o, d, max, any) {
    const ix = 1 / (d[0] || 1e-12), iy = 1 / (d[1] || 1e-12), iz = 1 / (d[2] || 1e-12), bb = this.bb; let i = 0, best = max; this.id = -1;
    while (i < this.n) {
      const j = i * 6; let a = (bb[j] - o[0]) * ix, b = (bb[j + 3] - o[0]) * ix, t0 = Math.min(a, b), t1 = Math.max(a, b);
      a = (bb[j + 1] - o[1]) * iy; b = (bb[j + 4] - o[1]) * iy; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
      a = (bb[j + 2] - o[2]) * iz; b = (bb[j + 5] - o[2]) * iz; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
      if (t1 < Math.max(t0, 0) || t0 > best) { i = this.skip[i]; continue; }
      const ids = this.ids[i];
      if (ids) for (const k of ids) {
        const c = this.b[k]; let p = (c[0] - o[0]) * ix, q = (c[2] - o[0]) * ix, s0 = Math.min(p, q), s1 = Math.max(p, q);
        p = (c[1] - o[1]) * iy; q = (c[3] - o[1]) * iy; s0 = Math.max(s0, Math.min(p, q)); s1 = Math.min(s1, Math.max(p, q));
        p = (c[4] - o[2]) * iz; q = (c[5] - o[2]) * iz; s0 = Math.max(s0, Math.min(p, q)); s1 = Math.min(s1, Math.max(p, q));
        if (s1 >= Math.max(s0, 0) && s0 < best) { if (any) return 0; best = Math.max(s0, 0); this.id = k; }
      }
      i++;
    }
    return best;
  }
  // 지나는 문: -1 없음, -2 둘 이상, 그 외 문 번호. this.dt = 그 거리
  door(o, d, max) {
    let r = -1; this.dt = max;
    for (let i = 0; i < this.doors.length; i++) {
      const D = this.doors[i], n = D.h ? d[1] : d[0]; if (Math.abs(n) < 1e-9) continue;
      const t = (D.c - (D.h ? o[1] : o[0])) / n; if (t <= 0 || t >= max) continue;
      const u = D.h ? o[0] + d[0] * t : o[1] + d[1] * t; if (u < D.a || u > D.b) continue;
      const z = o[2] + d[2] * t; if (z < D.z0 || z > D.z1) continue;
      if (r >= 0) { this.dt = Math.min(this.dt, t); return -2; } r = i; this.dt = t;
    }
    return r;
  }
}
