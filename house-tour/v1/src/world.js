// 3D 장면
import * as THREE from '../../vendor/three.module.js';
import { buildHouse, buildDoor, holeOf } from './geometry.js';
import { Rays } from './ray.js'; import { makeMaterials } from './textures.js';
import * as P from './plan.js'; import { level, open } from './store.js';
const WARM = [[1, .95, .88], [1, .8, .57], [1, .47, .17]], AMB = [.026, .032, .046], SKY = [.15, .185, .27], GAIN = .36;

export class World {
  constructor(canvas) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.15;
    this.scene = new THREE.Scene(); const bg = new THREE.Color('#1a1f2a'); this.scene.background = bg; this.scene.fog = new THREE.Fog(bg, 85, 170);
    this.cam = new THREE.PerspectiveCamera(60, 1, .12, 400); this.root = new THREE.Group(); this.root.rotation.x = -Math.PI / 2; this.scene.add(this.root); this.scene.updateMatrixWorld(true);
  }
  async load(progress) {
    const res = await fetch('data/light.bin.gz'); if (!res.ok) throw new Error('조명 데이터를 불러오지 못했습니다'); const len = +res.headers.get('content-length') || 3.6e6, rd = res.body.getReader(), parts = []; let got = 0;
    for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; progress(Math.min(.8, got / len * .8)); }
    { const raw = await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); parts.splice(0, parts.length, new Uint8Array(raw)); got = raw.byteLength; }
    const buf = await new Blob(parts).arrayBuffer(), hl = new DataView(buf).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl;
    const tot = h.counts.reduce((a, b) => a + b, 0); this.ao = new Uint8Array(buf, o, h.n); o += h.n + (4 - h.n % 4) % 4; this.eI = new Uint32Array(buf, o, tot); o += tot * 4; const V = new Uint16Array(buf, o, tot); o += tot * 2; this.eD = new Uint8Array(buf, o, tot); this.eV = new Float32Array(tot); for (let i = 0; i < tot; i++) { const v = V[i] / 6000; this.eV[i] = v * v; } this.head = h; this.col = new Float32Array(h.n * 3);
    await new Promise(r => setTimeout(r)); const mats = this.mats = makeMaterials(Math.min(8, this.r.capabilities.getMaxAnisotropy()));
    const { B, solid } = buildHouse(); this.rays = new Rays(solid); this.nStatic = B.pos.length / 3; this.house = this.mesh(B, new Float32Array(this.col.buffer, 0, this.nStatic * 3)); this.root.add(this.house); progress(.9); await new Promise(r => setTimeout(r));
    this.glassMat = new THREE.MeshBasicMaterial({ color: '#9cc4e6', transparent: true, opacity: .075, depthWrite: false, side: THREE.DoubleSide });
    let off = this.nStatic; this.leaves = []; this.doorMeshes = [];
    for (const d of P.doors) for (const lf of buildDoor(d)) {
      const n = lf.B.pos.length / 3, m = this.mesh(lf.B, new Float32Array(n * 3)); m.userData.door = d; m.rotation.order = 'ZXY';
      for (const [x0, x1, z0, z1] of lf.glass) { const g = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), this.glassMat); g.rotation.x = Math.PI / 2; g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.userData.door = d; m.add(g); }
      this.root.add(m); this.leaves.push({ d, lf, m, c: off, o: off + n, n }); off += 2 * n; this.doorMeshes.push(m);
    }
    if (off !== h.n) throw new Error(`조명 데이터가 형상과 맞지 않습니다 (${off} ≠ ${h.n}). npm run bake 필요`);
    for (const w of P.windows) { const H = w.ax === 'h', g = new THREE.Mesh(new THREE.PlaneGeometry(w.b - w.a, w.z1 - w.z0), this.glassMat); g.rotation.set(Math.PI / 2, H ? 0 : Math.PI / 2, 0); g.position.set(H ? (w.a + w.b) / 2 : w.c, H ? w.c : (w.a + w.b) / 2, (w.z0 + w.z1) / 2); this.root.add(g); }
    for (const [x, y0, y1, z] of [[6.08, 16.61, 20.7, 0], [64.45, 23.05, 28.18, P.Z2]]) { const g = new THREE.Mesh(new THREE.PlaneGeometry(y1 - y0 - 2, 7), this.glassMat); g.rotation.set(Math.PI / 2, Math.PI / 2, 0); g.position.set(x, y1 - (y1 - y0 - 2) / 2, z + 3.6); this.root.add(g); }
    this.fixtures(); this.relight(); progress(1);
  }
  mesh(B, col) {
    const g = new THREE.BufferGeometry(), idx = [], mats = [], by = {}; B.quads.forEach((m, i) => (by[m] ??= []).push(i));
    for (const m in by) { const s = idx.length; for (const i of by[m]) { const a = i * 4; idx.push(a, a + 1, a + 2, a, a + 2, a + 3); } g.addGroup(s, idx.length - s, mats.length); if (!this.mats[m]) throw new Error('재질 없음 ' + m); mats.push(this.mats[m]); }
    g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(B.pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.uv, 2)); const c = new THREE.BufferAttribute(col, 3); c.setUsage(THREE.DynamicDrawUsage); g.setAttribute('color', c); g.computeBoundingSphere(); return new THREE.Mesh(g, mats);
  }
  // 켜진 조명 × 열린 문으로 정점 색을 다시 합산
  relight() {
    const { col, ao, eI, eV, eD, head } = this, n = head.n, F = new Float32Array(256).fill(1); P.doors.forEach((d, i) => F[i] = d.trans + (1 - d.trans) * open[d.id]);
    for (let i = 0, j = 0; i < n; i++, j += 3) { const a = ao[i] / 255; col[j] = a * AMB[0]; col[j + 1] = a * AMB[1]; col[j + 2] = a * AMB[2]; }
    let o = 0; head.counts.forEach((cnt, k) => {
      const l = k && P.lights[k - 1], lv = k ? level[l.id] * GAIN : 1, c = k ? WARM[l.warm] : SKY; if (lv > 0) { const r = c[0] * lv, g = c[1] * lv, b = c[2] * lv; for (let i = o, e = o + cnt; i < e; i++) { const v = eV[i] * F[eD[i]], j = eI[i] * 3; col[j] += v * r; col[j + 1] += v * g; col[j + 2] += v * b; } } o += cnt;
    });
    this.house.geometry.attributes.color.needsUpdate = true;
    for (const L of this.leaves) { const t = open[L.d.id], a = L.m.geometry.attributes.color.array, c = L.c * 3, q = L.o * 3; for (let i = 0; i < L.n * 3; i++) a[i] = col[c + i] * (1 - t) + col[q + i] * t; L.m.geometry.attributes.color.needsUpdate = true; const p = L.lf.pose(t); L.m.position.set(p.x, p.y, p.z); L.m.rotation.set(p.tilt, 0, p.rot); }
    for (const f of this.fx) { const v = level[f.l.id]; if (f.l.kind === 'fire') { f.mat.toneMapped = false; f.mat.color.setRGB(v, .33 * v, .03 * v); } else f.mat.color.setRGB(.10 + f.c[0] * 2.6 * v, .10 + f.c[1] * 2.6 * v, .11 + f.c[2] * 2.6 * v); f.glow.opacity = .5 * v; f.sprites.forEach(s => s.visible = v > .01); }
  }
  fixtures() {
    const gl = document.createElement('canvas'); gl.width = gl.height = 128; const g = gl.getContext('2d'), rg = g.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, 'rgba(255,255,255,.9)'); rg.addColorStop(.18, 'rgba(255,255,255,.35)'); rg.addColorStop(.5, 'rgba(255,255,255,.08)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, 128, 128); const tex = new THREE.CanvasTexture(gl);
    const dark = new THREE.MeshBasicMaterial({ color: '#17181b' }), brass = new THREE.MeshBasicMaterial({ color: '#6b563a' }); this.fx = []; this.hits = []; this.flames = [];
    const cyl = (a, b, h, n = 20) => { const c = new THREE.CylinderGeometry(a, b, h, n); c.rotateX(Math.PI / 2); return c; };
    for (const l of P.lights) {
      const c = WARM[l.warm], mat = new THREE.MeshBasicMaterial(), glow = new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(...c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false, fog: false }), sprites = [];
      const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); this.root.add(o); return o; }, spr = (x, y, z, s) => { const o = new THREE.Sprite(glow); o.position.set(x, y, z); o.scale.setScalar(s); this.root.add(o); sprites.push(o); };
      for (const [x, y, z] of l.pts) {
        const top = l.f === 2 || l.id === 'great' || l.id === 'stairs' ? P.C2 : P.C1; let hit = .75;
        const cord = h => add(cyl(.025, .025, top - z - h), dark, x, y, (top + z + h) / 2);
        if (l.kind === 'fire') { for (let i = 0; i < 7; i++) { const cn = new THREE.ConeGeometry(.17, 1, 7); cn.rotateX(Math.PI / 2); cn.translate(0, 0, .5); const f = add(cn, mat, 21.95 + (i % 2) * .25, 31.55 + i * .33, .8); f.userData.k = i; this.flames.push(f); } spr(22.4, 32.55, 1.5, 4); hit = 1.4; }
        else if (l.kind === 'sconce') { add(new THREE.BoxGeometry(.3, .26, .75), mat, x, y, z); add(new THREE.BoxGeometry(.38, .34, .08), dark, x, y, z + .42); add(new THREE.BoxGeometry(.38, .34, .08), dark, x, y, z - .42); spr(x, y - .25, z, 3.4); }
        else if (l.kind === 'tube') { add(new THREE.BoxGeometry(.45, 6, .1), mat, x, y, z + .08); hit = 1.6; }
        else if (top - z < .6 || l.kind === 'down') { add(cyl(.3, .3, .05), mat, x, y, z + .04); add(cyl(.38, .38, .04), brass, x, y, z + .07); if (l.id === 'rear') add(cyl(.38, .38, .3), dark, x, y, z + .24); }
        else if (l.kind === 'chandelier') { const big = l.id === 'great', R = big ? 2.1 : 1, n = big ? 12 : 6; for (const [rr, dz] of big ? [[R, 0], [R * .6, 1.1]] : [[R, 0]]) { const t = new THREE.TorusGeometry(rr, .045, 8, 48); add(t, dark, x, y, z + dz); const m = Math.round(n * rr / R); for (let i = 0; i < m; i++) { const a = i / m * 2 * Math.PI; add(cyl(.07, .07, .34, 10), mat, x + Math.cos(a) * rr, y + Math.sin(a) * rr, z + dz + .2); } } cord(0); for (let i = 0; i < 3; i++) { const b = add(cyl(.02, .02, R * 2), dark, x, y, z); b.rotation.set(0, Math.PI / 2, i * Math.PI / 3); b.rotation.order = 'ZXY'; } spr(x, y, z + .3, big ? 9 : 5); hit = R + .3; }
        else if (l.kind === 'lamp' && z - P.floorZ(l.f) < 4) { add(cyl(.3, .5, .75), mat, x, y, z + .05); spr(x, y, z, 2.6); }
        else if (l.kind === 'lamp') { add(cyl(.95, .95, .4, 32), mat, x, y, z); add(cyl(.99, .99, .05, 32), brass, x, y, z + .22); cord(.2); hit = 1.1; spr(x, y, z, 4); }
        else if (l.kind === 'lantern') { add(new THREE.BoxGeometry(.5, .5, .95), mat, x, y, z); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) add(new THREE.BoxGeometry(.07, .07, 1.25), dark, x + a * .42, y + b * .42, z); for (const s of [-1, 1]) add(new THREE.BoxGeometry(.95, .95, .07), dark, x, y, z + s * .62); cord(.6); spr(x, y, z, 4.5); }
        else { add(cyl(.12, .46, .42), dark, x, y, z + .3); add(new THREE.SphereGeometry(.24, 16, 12), mat, x, y, z + .05); cord(.5); spr(x, y, z, 2.8); }
        this.hits.push({ l, p: [x, y, z], r: hit });
      }
      this.fx.push({ l, c, mat, glow, sprites });
    }
  }
  size(w, h, dpr) { this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; const hf = 58 * Math.PI / 180; this.cam.fov = Math.min(80, Math.max(58, 2 * Math.atan(Math.tan(hf / 2) / (w / h)) * 180 / Math.PI)); this.cam.updateProjectionMatrix(); }
  view([x, y, z, yaw, pit], dy, dp) { const a = yaw + dy, b = Math.max(-1.2, Math.min(1.2, pit + dp)); this.cam.position.set(x, z, -y); this.cam.lookAt(x + Math.cos(a) * Math.cos(b), z + Math.sin(b), -(y + Math.sin(a) * Math.cos(b))); }
  render(t) { if (level.fire > .01) for (const f of this.flames) { const k = f.userData.k; f.scale.set(1, 1, level.fire * (.75 + .5 * Math.abs(Math.sin(t * 5.1 + k * 2.3)) + .25 * Math.sin(t * 11 + k)) * (1.25 - Math.abs(k - 3) * .18)); } this.flames.forEach(f => f.visible = level.fire > .01); this.r.render(this.scene, this.cam); }
  pick(nx, ny) { // 화면 좌표(-1..1) → 문/조명. 벽 뒤는 제외
    const rc = this.rc ??= new THREE.Raycaster(); rc.setFromCamera({ x: nx, y: ny }, this.cam); const o3 = rc.ray.origin, d3 = rc.ray.direction, o = [o3.x, -o3.z, o3.y], d = [d3.x, -d3.z, d3.y]; let best = this.rays.hit(o, d, 90) + .12, out = null;
    const h = rc.intersectObjects(this.doorMeshes, true)[0]; if (h && h.distance < best) { best = h.distance; out = { door: h.object.userData.door }; }
    for (const s of this.hits) { const v = s.p.map((c, i) => c - o[i]), t = v[0] * d[0] + v[1] * d[1] + v[2] * d[2]; if (t < .2 || t - s.r * .6 > best) continue; const m = Math.hypot(...v.map((c, i) => c - d[i] * t)); if (m < s.r * (1 + t * .012) && t - s.r < best) { best = t - s.r; out = { light: s.l }; } }
    return out;
  }
}
