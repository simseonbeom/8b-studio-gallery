// 3D 장면: 미리 계산한 빛 + 실시간 햇빛 그림자 + 방별 반사 + 바닥 반사 + 카메라 노출
import * as THREE from '../vendor/three.module.js';
import { wallBoxes, buildDoor } from './geometry.js';
import { Rays } from './ray.js'; import { Surfaces, REFL } from './surface.js'; import { Garden } from './garden.js'; import { SUNS, sideB, CONTACT } from './light.js';
import * as P from './plan.js'; import { level, open } from './store.js';
const WARM = [[1, .95, .88], [1, .84, .66], [1, .47, .17]], GAIN = .3, V3 = THREE.Vector3;
const DAY = { sun: [1, .8, .57], sunI: 6.2, sky: [1.42, 1.52, 1.68], amb: .02 }, EVE = { sky: [.05, .062, .1], amb: .006 };

export class World {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); r.toneMapping = THREE.AgXToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.autoClear = true;
    this.phone = matchMedia('(pointer:coarse)').matches || innerWidth < 700; this.scene = new THREE.Scene(); this.scene.background = null;
    this.cam = new THREE.PerspectiveCamera(60, 1, .12, 800); this.root = new THREE.Group(); this.root.rotation.x = -Math.PI / 2; this.scene.add(this.root); this.scene.updateMatrixWorld(true);
    const s = this.sun = new THREE.DirectionalLight('#fff', 1); s.castShadow = true; s.shadow.mapSize.setScalar(this.phone ? 2048 : 4096); Object.assign(s.shadow.camera, { left: -66, right: 66, top: 50, bottom: -50, near: 10, far: 330 }); s.shadow.bias = -.0004; s.shadow.normalBias = .05; s.shadow.radius = 2.2; s.target.position.set(50, 6, -21); this.scene.add(s, s.target);
    this.side = 0; this.sideT = 0; this.scale = 1; this.slow = 0; this.wp = 0;
  }
  async load(progress) {
    const res = await fetch('data/house.bin.gz'); if (!res.ok) throw new Error('집 데이터를 불러오지 못했습니다'); const len = +res.headers.get('content-length') || 9.2e6, rd = res.body.getReader(), parts = []; let got = 0;
    for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; progress(Math.min(.8, got / len * .8)); }
    { const raw = await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); parts.splice(0, parts.length, new Uint8Array(raw)); got = raw.byteLength; }
    const buf = await new Blob(parts).arrayBuffer(), hl = new DataView(buf).getUint32(0, true), h = this.head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))), get = (T, k) => new T(buf, 4 + hl + h.parts[k][0], h.parts[k][1]);
    this.ao = get(Uint8Array, 'ao'); this.eI = get(Uint32Array, 'eI'); this.eD = get(Uint8Array, 'eD'); const ev = get(Uint16Array, 'eV'); this.eV = new Float32Array(ev.length); for (let i = 0; i < ev.length; i++) { const v = ev[i] / 9000; this.eV[i] = v * v; } this.col = new Float32Array(h.n * 3); await new Promise(r => setTimeout(r));
    const con = new THREE.DataTexture(get(Uint8Array, 'contact'), CONTACT[2], CONTACT[3] * 2, THREE.RedFormat); con.minFilter = con.magFilter = THREE.LinearFilter; con.needsUpdate = true; const S = this.surf = new Surfaces(this.r, con);
    this.rays = new Rays([...wallBoxes(), ...P.slabs]); this.nStatic = h.nStatic;
    const g = new THREE.BufferGeometry(); g.setIndex(new THREE.BufferAttribute(get(Uint32Array, 'ix'), 1)); g.setAttribute('position', new THREE.BufferAttribute(get(Float32Array, 'pos'), 3)); g.setAttribute('uv', new THREE.BufferAttribute(get(Float32Array, 'uv'), 2)); g.setAttribute('normal', new THREE.BufferAttribute(get(Int8Array, 'nr'), 4, true)); const lit = new THREE.BufferAttribute(new Float32Array(this.col.buffer, 0, h.nStatic * 3), 3); lit.setUsage(THREE.DynamicDrawUsage); g.setAttribute('lit', lit); h.groups.forEach(([, a, c], i) => g.addGroup(a, c, i)); g.computeBoundingSphere();
    this.house = new THREE.Mesh(g, h.groups.map(([m]) => S.get(m))); this.house.castShadow = this.house.receiveShadow = true; this.root.add(this.house); progress(.9); await new Promise(r => setTimeout(r));
    this.glassMat = S.glass(); let off = h.nStatic; this.leaves = []; this.doorMeshes = []; const glass = (g, d) => { const m = new THREE.Mesh(g, this.glassMat); m.renderOrder = 2; if (d) m.userData.door = d; return m; };
    for (const d of P.doors) for (const lf of buildDoor(d)) {
      const n = lf.B.pos.length / 3, m = this.mesh(lf.B, new Float32Array(n * 3)); m.userData.door = d; m.rotation.order = 'ZXY';
      for (const [x0, x1, z0, z1] of lf.glass) { const g = glass(new THREE.PlaneGeometry(x1 - x0, z1 - z0), d); g.rotation.x = Math.PI / 2; g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); m.add(g); }
      this.root.add(m); this.leaves.push({ d, lf, m, c: off, o: off + n, n }); off += 2 * n; this.doorMeshes.push(m);
    }
    if (off !== h.n) throw new Error(`집 데이터가 형상과 맞지 않습니다 (${off} ≠ ${h.n}). npm run bake 필요`);
    for (const w of P.windows) { const H = w.ax === 'h', g = glass(new THREE.PlaneGeometry(w.b - w.a, w.z1 - w.z0)); g.rotation.set(Math.PI / 2, H ? 0 : Math.PI / 2, 0); g.position.set(H ? (w.a + w.b) / 2 : w.c, H ? w.c : (w.a + w.b) / 2, (w.z0 + w.z1) / 2); this.root.add(g); }
    for (const [x, y0, y1, z] of [[6.08, 16.61, 20.7, 0], [64.45, 23.05, 28.18, P.Z2]]) { const g = glass(new THREE.PlaneGeometry(y1 - y0 - 2, 7)); g.rotation.set(Math.PI / 2, Math.PI / 2, 0); g.position.set(x, y1 - (y1 - y0 - 2) / 2, z + 3.6); this.root.add(g); }
    this.garden = new Garden(this.root, S, this.phone); this.farGround(h); this.scene.add(this.garden.sky); this.fixtures(); this.passes(); this.relight(); progress(1);
  }
  farGround(h) { // 집 둘레 땅과 같은 재질을 지평선까지 잇는다
    const gi = this.gi = h.groups.findIndex(g => g[0] === 'ground'), p = this.house.geometry.attributes.position, ix = this.house.geometry.index.array, [, a, c] = h.groups[gi]; this.rim = [...new Set(ix.subarray(a, a + c))].filter(i => p.getZ(i) > -.61 && (p.getX(i) < -59 || p.getX(i) > 164 || p.getY(i) < -74 || p.getY(i) > 109));
    const g = new THREE.BufferGeometry(), P2 = [], U = [], I = [], O = 700, box = [-60, -75, 165, 110]; for (const [x0, y0, x1, y1] of [[-O, -O, O, box[1]], [-O, box[3], O, O], [-O, box[1], box[0], box[3]], [box[2], box[1], O, box[3]]]) { const s = P2.length / 3; for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) { P2.push(x, y, -.6); U.push(x, y); } I.push(s, s + 1, s + 2, s, s + 2, s + 3); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(U.flatMap((_, i) => i % 2 ? [] : [0, 0, 1]), 3)); g.setAttribute('lit', new THREE.Float32BufferAttribute(new Float32Array(P2.length), 3)); g.setIndex(I); this.far = new THREE.Mesh(g, this.surf.get('ground')); this.far.frustumCulled = false; this.root.add(this.far);
  }
  mesh(B, lit) { // 문짝처럼 실행 중에 만드는 형상
    const g = new THREE.BufferGeometry(), idx = [], mats = [], by = {}; B.quads.forEach((m, i) => (by[m] ??= []).push(i));
    for (const m in by) { const s = idx.length; for (const i of by[m]) { const a = i * 4; idx.push(a, a + 1, a + 2, a, a + 2, a + 3); } g.addGroup(s, idx.length - s, mats.length); mats.push(this.surf.get(m)); }
    g.setIndex(idx); for (const [k, v, n] of [['position', B.pos, 3], ['uv', B.uv, 2], ['normal', B.nrm, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n)); const c = new THREE.BufferAttribute(lit, 3); c.setUsage(THREE.DynamicDrawUsage); g.setAttribute('lit', c); const o = new THREE.Mesh(g, mats); o.castShadow = o.receiveShadow = true; return o;
  }
  // 해, 하늘, 켜진 조명 × 열린 문으로 정점의 빛을 다시 합산
  relight() {
    const { col, ao, eI, eV, eD, head } = this, n = head.n, F = new Float32Array(256).fill(1), day = level.sun, sd = this.side, mix = (a, b) => a.map((v, i) => b[i] + (v - b[i]) * day); P.doors.forEach((d, i) => F[i] = d.trans + (1 - d.trans) * open[d.id]);
    const sky = mix(DAY.sky, EVE.sky), am = EVE.amb + (DAY.amb - EVE.amb) * day, sc = DAY.sun.map(v => v * DAY.sunI * day);
    for (let i = 0, j = 0; i < n; i++, j += 3) { const a = ao[i] / 255 * am; col[j] = a; col[j + 1] = a; col[j + 2] = a * 1.1; }
    let o = 0; head.counts.forEach((cnt, k) => {
      const l = k > 2 && P.lights[k - 3], w = k === 1 ? 1 - sd : k === 2 ? sd : 1, lv = l ? level[l.id] * GAIN * (1 - .35 * day) : w, c = l ? WARM[l.warm] : k ? sc : sky, r = c[0] * lv, g = c[1] * lv, b = c[2] * lv; if (r + g + b > 1e-5) for (let i = o, e = o + cnt; i < e; i++) { const v = eV[i] * F[eD[i]], j = eI[i] * 3; col[j] += v * r; col[j + 1] += v * g; col[j + 2] += v * b; } o += cnt;
    });
    this.house.geometry.attributes.lit.needsUpdate = true;
    for (const L of this.leaves) { const t = open[L.d.id], a = L.m.geometry.attributes.lit.array, c = L.c * 3, q = L.o * 3; for (let i = 0; i < L.n * 3; i++) a[i] = col[c + i] * (1 - t) + col[q + i] * t; L.m.geometry.attributes.lit.needsUpdate = true; const p = L.lf.pose(t); L.m.position.set(p.x, p.y, p.z); L.m.rotation.set(p.tilt, 0, p.rot); }
    for (const f of this.fx) { const v = level[f.l.id]; if (f.l.kind === 'fire') this.fire.uniforms.uL.value = v; else f.mat.color.setRGB(.5 * sky[0] * .3 + f.c[0] * 7 * v, .5 * sky[1] * .3 + f.c[1] * 7 * v, .5 * sky[2] * .3 + f.c[2] * 7 * v); f.glow.opacity = (.42 - .3 * day) * v; f.sprites.forEach(s => s.visible = v > .01); }
    const d = SUNS[0].map((v, i) => v + (SUNS[1][i] - v) * sd), hl = Math.hypot(...d); this.dir = new V3(d[0] / hl, d[2] / hl, -d[1] / hl); this.sun.position.copy(this.sun.target.position).addScaledVector(this.dir, 165); this.sun.color.setRGB(...DAY.sun); this.sun.intensity = DAY.sunI * Math.PI * day; this.sun.visible = day > .003; this.r.shadowMap.needsUpdate = true;
    { const m = [0, 0, 0]; for (const i of this.rim) for (let k = 0; k < 3; k++) m[k] += col[i * 3 + k] / this.rim.length; const l = this.far.geometry.attributes.lit; for (let i = 0; i < l.count; i++) l.setXYZ(i, ...m); l.needsUpdate = true; }
    this.garden.set(this.dir, new THREE.Color(...sc), new THREE.Color(...sky), day); this.garden.bake(this.r, this.house, this.gi); this.wait = 2; this.moved = true;
  }
  fixtures() {
    const gl = document.createElement('canvas'); gl.width = gl.height = 128; const g = gl.getContext('2d'), rg = g.createRadialGradient(64, 64, 0, 64, 64, 64); rg.addColorStop(0, 'rgba(255,255,255,.9)'); rg.addColorStop(.18, 'rgba(255,255,255,.35)'); rg.addColorStop(.5, 'rgba(255,255,255,.08)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, 128, 128); const tex = new THREE.CanvasTexture(gl);
    const dark = this.surf.get('black', true), brass = this.surf.get('brass', true), rattan = this.surf.get('rattan', true), shade = this.surf.get('ceramic', true); this.fx = []; this.hits = [];
    const cyl = (a, b, h, n = 20) => { const c = new THREE.CylinderGeometry(a, b, h, n); c.rotateX(Math.PI / 2); return c; };
    for (const l of P.lights) {
      const c = WARM[l.warm], mat = new THREE.MeshBasicMaterial(), glow = new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(...c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false, fog: false }), sprites = [];
      const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); this.root.add(o); return o; }, lathe = (pts, n = 28) => { const c = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), n); c.rotateX(Math.PI / 2); return c; }, spr = (x, y, z, s) => { const o = new THREE.Sprite(glow); o.position.set(x, y, z); o.scale.setScalar(s); this.root.add(o); sprites.push(o); };
      for (const [x, y, z] of l.pts) {
        const top = l.f === 2 || l.id === 'great' || l.id === 'stairs' ? P.C2 : P.C1; let hit = .75;
        const cord = h => add(cyl(.025, .025, top - z - h), dark, x, y, (top + z + h) / 2);
        if (l.kind === 'fire') { this.fire = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uL: { value: 1 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform float uT,uL;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 u=vUv;float x=(u.x-.5)*2.;float w=n(vec2(u.x*5.,u.y*3.-uT*2.3))*.6+n(vec2(u.x*11.,u.y*7.-uT*4.1))*.4;x+=(w-.5)*.55*u.y;float hh=(.42+.5*n(vec2(u.x*4.+uT*.35,uT*.9)))*(1.-x*x*.75)*max(.05,uL);float f=smoothstep(hh,hh*.25,u.y+(w-.5)*.34)*smoothstep(1.,.72,abs(x))*smoothstep(0.,.06,u.y);vec3 c=mix(vec3(1.7,.22,.02),vec3(4.2,1.9,.45),smoothstep(.15,.85,f));gl_FragColor=vec4(c*f*uL,1.);}` }); for (const [dx, w, h] of [[21.85, 2.3, 1.75], [22.1, 1.9, 1.35]]) { const g = new THREE.PlaneGeometry(w, h); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 2); add(g, this.fire, dx, 32.55, .78 + h / 2).renderOrder = 1; } spr(22.6, 32.55, 1.4, 3.4); hit = 1.4; }
        else if (l.kind === 'sconce') { add(new THREE.BoxGeometry(.3, .26, .75), mat, x, y, z); add(new THREE.BoxGeometry(.38, .34, .08), dark, x, y, z + .42); add(new THREE.BoxGeometry(.38, .34, .08), dark, x, y, z - .42); spr(x, y - .25, z, 3.4); }
        else if (l.kind === 'tube') { add(new THREE.BoxGeometry(.45, 6, .1), mat, x, y, z + .08); hit = 1.6; }
        else if (top - z < .6 || l.kind === 'down') { const h = l.id === 'rear' ? .35 : top - z; add(cyl(.17, .17, .46, 24), dark, x, y, top - .23 - (l.id === 'rear' ? 1 : 0)); add(cyl(.125, .125, .02, 20), mat, x, y, top - .465 - (l.id === 'rear' ? 1 : 0)); }
        else if (l.kind === 'chandelier') { const big = l.id === 'great', R = big ? 2.1 : 1, n = big ? 12 : 6; for (const [rr, dz] of big ? [[R, 0], [R * .6, 1.1]] : [[R, 0]]) { const t = new THREE.TorusGeometry(rr, .05, 10, 72); add(t, dark, x, y, z + dz); const m = Math.round(n * rr / R); for (let i = 0; i < m; i++) { const a = i / m * 2 * Math.PI; add(cyl(.07, .07, .34, 10), mat, x + Math.cos(a) * rr, y + Math.sin(a) * rr, z + dz + .2); } } cord(0); for (let i = 0; i < 3; i++) { const b = add(cyl(.02, .02, R * 2), dark, x, y, z); b.rotation.set(0, Math.PI / 2, i * Math.PI / 3); b.rotation.order = 'ZXY'; } spr(x, y, z + .3, big ? 9 : 5); hit = R + .3; }
        else if (l.kind === 'lamp' && z - P.floorZ(l.f) < 4) { add(cyl(.36, .5, .78, 28), mat, x, y, z + .05); spr(x, y, z, 2.6); }
        else if (l.kind === 'lamp') { add(cyl(.95, .95, .4, 32), mat, x, y, z); add(cyl(.99, .99, .05, 32), brass, x, y, z + .22); cord(.2); hit = 1.1; spr(x, y, z, 4); }
        else if (l.kind === 'lantern') { add(new THREE.BoxGeometry(.5, .5, .95), mat, x, y, z); for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) add(new THREE.BoxGeometry(.07, .07, 1.25), dark, x + a * .42, y + b * .42, z); for (const s of [-1, 1]) add(new THREE.BoxGeometry(.95, .95, .07), dark, x, y, z + s * .62); cord(.6); spr(x, y, z, 4.5); }
        else if (['dining', 'breakfast', 'study'].includes(l.id)) { const R = l.id === 'breakfast' ? 1.15 : .85; add(lathe([[.1, .62], [.34, .55], [R * .8, .25], [R, -.1], [R * .97, -.16]], 36), rattan, x, y, z + .1); add(new THREE.SphereGeometry(.2, 20, 14), mat, x, y, z + .08); add(cyl(.05, .1, .14), dark, x, y, z + .74); cord(.7); spr(x, y, z, 2.4); }
        else { add(lathe([[.06, .62], [.09, .5], [.2, .4], [.42, .02], [.43, 0], [.4, .02], [.18, .36]]), dark, x, y, z + .02); add(new THREE.SphereGeometry(.15, 18, 12), mat, x, y, z + .12); cord(.6); spr(x, y, z, 2.2); }
        this.hits.push({ l, p: [x, y, z], r: hit });
      }
      this.fx.push({ l, c, mat, glow, sprites });
    }
  }
  // ── 렌더 단계
  passes() {
    const cube = () => { const t = new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); return { t, cam: new THREE.CubeCamera(.15, 800, t), room: null }; }; this.pA = cube(); this.pB = cube(); this.face = -1; this.wait = 0;
    const rt = (s, m) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: s, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.main = rt(4); this.refl = rt(0); this.rcam = new THREE.PerspectiveCamera();
    this.post = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { tS: { value: this.main.texture }, uE: { value: new THREE.Vector4(1, .6, .3, 5) }, uT: { value: 0 }, uA: { value: 1 }, uW: { value: new V3(.965, 1, 1.05) } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D tS;uniform vec4 uE;uniform float uT,uA;uniform vec3 uW;
vec3 bl(vec2 u,float l){vec2 p=exp2(l)/vec2(textureSize(tS,0));vec3 s=textureLod(tS,u,l).rgb*.28;for(int i=0;i<6;i++){float a=float(i)*1.0472+l;s+=textureLod(tS,u+vec2(cos(a),sin(a))*p*1.1,l).rgb*.12;}return s;}
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 sq(vec2 u,float e){vec3 c=textureLod(tS,u,0.).rgb*e;return c/(1.+dot(c,vec3(.25,.6,.15)));}
// 밝기를 눌러 놓고 가장자리를 따라 섞는다(밝은 창과 어두운 창틀 경계의 계단 제거)
vec3 aa(vec2 u,float e){vec2 p=1./vec2(textureSize(tS,0));vec3 W=vec3(.25,.6,.15),m=sq(u,e);float a=dot(sq(u+vec2(-.5,-.5)*p,e),W),b=dot(sq(u+vec2(.5,-.5)*p,e),W),c=dot(sq(u+vec2(-.5,.5)*p,e),W),d=dot(sq(u+vec2(.5,.5)*p,e),W),l=dot(m,W),lo=min(l,min(min(a,b),min(c,d))),hi=max(l,max(max(a,b),max(c,d)));if(hi-lo>.035){vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008)),-8.,8.)*p;vec3 r=.5*(sq(u-g/6.,e)+sq(u+g/6.,e)),s=r*.5+.25*(sq(u-g*.5,e)+sq(u+g*.5,e));float k=dot(s,W);vec3 q=k<lo||k>hi?r:s,n=textureLod(tS,u,1.5).rgb;/* 잎과 풀은 문지르지 않는다 */float lf=smoothstep(1.03,1.16,n.g/max(n.r,1e-4))*smoothstep(1.1,1.5,n.g/max(n.b,1e-4));m=mix(q,m,lf*.9);}return m/(1.-min(dot(m,W),.995))/e;}
void main(){vec3 c;vec3 m=vec3(0.);float mw=0.;for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec2 q=(vec2(x,y)+.5)/4.;float w=1.-.55*length(q-.5);m+=min(textureLod(tS,q,6.5).rgb,vec3(1.4))*w;mw+=w;}float av=dot(m/mw,vec3(.25,.6,.15))+1e-4;
 float ex=clamp(uE.x*pow(.3/av,uE.y),uE.z,uE.w);c=aa(vUv,ex);vec3 b=(bl(vUv,2.5)+bl(vUv,4.)+bl(vUv,5.2)+bl(vUv,6.4))*.25;c=mix(c,b,.055);c+=max(vec3(0.),min(b,vec3(4.))-1.3/ex)*.12;
 vec2 v=(vUv-.5)*vec2(min(uA,1.3),1.);c*=ex*(1.-.34*dot(v,v)*1.6);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 vec3 k=gl_FragColor.rgb;k*=uW;k=pow(max(k,0.),vec3(1.18))*1.2;float g=dot(k,vec3(.25,.6,.15));k=mix(vec3(g),k,1.16);gl_FragColor.rgb=clamp(k,0.,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(h(gl_FragCoord.xy+fract(uT)*61.)-.5)*.014;}` }); this.ps = new THREE.Scene(); this.ps.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.post)); this.pc = new THREE.Camera(); this.fit();
  }
  size(w, h, dpr) { this.w = w; this.h = h; this.dpr = Math.min(dpr, this.phone ? 1.6 : 1.75); this.fit(); this.cam.aspect = w / h; const hf = 58 * Math.PI / 180; this.cam.fov = Math.min(80, Math.max(58, 2 * Math.atan(Math.tan(hf / 2) / (w / h)) * 180 / Math.PI)); this.cam.updateProjectionMatrix(); this.moved = true; }
  fit() { const d = this.dpr * this.scale; this.r.setPixelRatio(d); this.r.setSize(this.w, this.h, false); if (this.main) { const W = Math.round(this.w * d), H = Math.round(this.h * d); this.main.setSize(W, H); this.refl.setSize(W >> 1, H >> 1); this.post.uniforms.uA.value = this.w / this.h; } this.moved = true; }
  view([x, y, z, yaw, pit], dy, dp) { const a = yaw + dy, b = Math.max(-1.2, Math.min(1.2, pit + dp)), k = [x, y, z, a, b]; if (!this.last || k.some((v, i) => Math.abs(v - this.last[i]) > 1e-5)) this.moved = true; this.last = k; this.cam.position.set(x, z, -y); this.cam.lookAt(x + Math.cos(a) * Math.cos(b), z + Math.sin(b), -(y + Math.sin(a) * Math.cos(b))); this.cam.updateMatrixWorld(); }
  // 카메라가 있는 방의 큐브맵을 한 프레임에 한 면씩 그린 뒤 부드럽게 교체
  probes(dt, room) {
    const u = this.surf.u, id = room?.id ?? (this.last[1] < 20 ? 'front' : 'back'); if (this.face < 0 && this.mixK >= 1 && (this.pA.room !== id || this.wait > 0)) { if (this.pA.room === id && --this.wait > 0) return; this.wait = 0; this.face = 0; this.pB.room = id;
      let c, lo = new V3(), hi = new V3(); if (room) { const rc = room.rects.reduce((a, b) => (a[2] - a[0]) * (a[3] - a[1]) > (b[2] - b[0]) * (b[3] - b[1]) ? a : b); c = [(rc[0] + rc[2]) / 2, (rc[1] + rc[3]) / 2, room.z0 + 5]; if (room.id === 'garage') c = [78, 17.5, 5]; if (room.id === 'kitchen') c = [56, 37.6, 5]; if (room.id === 'stairs') c = [48.6, 4.4, 10]; if (room.id === 'great') c = [33, 33, 5.4]; lo.set(rc[0], room.z0, -rc[3]); hi.set(rc[2], room.z1, -rc[1]); } else c = id === 'front' ? [77, -20, 6] : [42, 62, 8]; this.pB.cam.position.set(c[0], c[2], -c[1]); this.pB.box = [this.pB.cam.position.clone(), lo, hi]; }
    if (this.face >= 0) { const all = this.pA.room === null; do { this.shot(this.pB, this.face++); } while (all && this.face < 6); if (this.face === 6) { this.face = -1; u.uPB.value = this.pB.t.texture; [u.uBc.value, u.uB0.value, u.uB1.value] = this.pB.box; this.mixK = all ? 1 : 0; if (all) this.swap(); } this.moved = true; return; }
    if (this.mixK < 1) { this.mixK = Math.min(1, this.mixK + dt * 3.2); u.uPK.value = this.mixK; if (this.mixK === 1) this.swap(); this.moved = true; }
  }
  swap() { const u = this.surf.u; [this.pA, this.pB] = [this.pB, this.pA]; u.uPA.value = u.uPB.value = this.pA.t.texture; [u.uAc.value, u.uA0.value, u.uA1.value] = this.pA.box; [u.uBc.value, u.uB0.value, u.uB1.value] = this.pA.box; u.uPK.value = 0; }
  shot(p, f) { this.garden.probe(true); const r = this.r, u = this.surf.u, on = u.uROn.value, t = u.uRT.value; u.uROn.value = 0; u.uRT.value = this.surf.blank; if (p.cam.coordinateSystem !== r.coordinateSystem) { p.cam.coordinateSystem = r.coordinateSystem; p.cam.updateCoordinateSystem(); } p.cam.updateMatrixWorld(true); p.t.texture.generateMipmaps = f === 5; r.setRenderTarget(p.t, f); r.render(this.scene, p.cam.children[f]); this.garden.probe(false); r.setRenderTarget(null); u.uROn.value = on; u.uRT.value = t; }
  mirror(h) { // 바닥면에 비친 장면
    const c = this.cam, v = this.rcam, u = this.surf.u, d = new V3(); c.getWorldDirection(d); v.position.set(c.position.x, 2 * h - c.position.y, c.position.z); const up = new V3(0, 1, 0).applyQuaternion(c.quaternion); v.up.set(up.x, -up.y, up.z); v.lookAt(v.position.x + d.x, v.position.y - d.y, v.position.z + d.z); v.updateMatrixWorld(); v.projectionMatrix.copy(c.projectionMatrix); v.projectionMatrixInverse.copy(c.projectionMatrixInverse);
    u.uRM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(new V3(0, 1, 0), new V3(0, h + .01, 0)).applyMatrix4(v.matrixWorldInverse), q = new THREE.Vector4(), n = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), e = v.projectionMatrix.elements; q.set((Math.sign(n.x) + e[8]) / e[0], (Math.sign(n.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); n.multiplyScalar(2 / n.dot(q)); e[2] = n.x; e[6] = n.y; e[10] = n.z + 1; e[14] = n.w;
    this.garden.mirror(true); u.uROn.value = 0; u.uRT.value = this.surf.blank; this.r.setRenderTarget(this.refl); this.r.render(this.scene, v); this.garden.mirror(false); this.r.setRenderTarget(null); u.uRT.value = this.refl.texture; u.uRH.value = h; u.uROn.value = 1;
  }
  render(t, dt = .016, raw = dt) {
    const [x, y, z] = this.last, room = P.roomAt(x, y, z); if (room) this.sideT = sideB.has(room.id) ? 1 : 0; else this.sideT = y > 20 ? 1 : 0;
    if (this.side !== this.sideT) { const s = this.sk = Math.min(1, (this.sk ?? 0) + dt / (this.first ? 1.6 : .001)); if (this.sf === undefined) this.sf = this.side; const e = s * s * (3 - 2 * s); this.side = this.sf + (this.sideT - this.sf) * e; if (s === 1) { this.side = this.sideT; this.sf = this.sk = undefined; } this.relight(); } else { this.sf = this.sk = undefined; }
    this.first = 1; this.mixK ??= 1; const fire = level.fire > .01; if (fire && this.fire) this.fire.uniforms.uT.value = t; const g = this.glassMat.uniforms.uTint; g.value = room ? .3 * level.sun : .12;
    if (this.garden) this.probes(dt, room); if (!this.moved && !(fire && room && (room.id === 'great' || room.id === 'balcony' || room.id === 'breakfast' || room.id === 'loft'))) return; this.moved = false;
    const outE = room ? 0 : 1, pe = this.post.uniforms.uE.value, sunL = level.sun; pe.set(room ? 1.5 : 1.12, room ? .3 + .5 * sunL : .3 + .4 * sunL, sunL > .5 ? .22 : .6, room ? 7 * sunL + (1 - sunL) * 2.6 : 2.6); this.post.uniforms.uT.value = t;
    this.garden.half = Math.min(1.5, Math.atan(Math.hypot(this.cam.aspect, 1) * Math.tan(this.cam.fov * Math.PI / 360)) + .1); this.garden.follow(this.last, this.last[3], room);
    if (room && !this.lite) this.mirror(z > 9.6 && room.f === 2 || (room.id === 'stairs' && z > 14) ? P.Z2 : 0); else this.surf.u.uROn.value = 0;
    this.r.setRenderTarget(this.main); this.r.render(this.scene, this.cam); this.r.setRenderTarget(null); this.r.render(this.ps, this.pc);
    // 느린 기기에서는 해상도를 낮춘다
    if (raw > .03 && raw < .2) this.slow++; else this.slow = Math.max(0, this.slow - (raw < .2 ? .5 : 9)); if (this.slow > 60 && this.scale > .55 && document.visibilityState === 'visible') { this.scale -= .15; this.slow = 0; this.fit(); }
  }
  pick(nx, ny) { // 화면 좌표(-1..1) → 문/조명. 벽 뒤는 제외
    const rc = this.rc ??= new THREE.Raycaster(); rc.setFromCamera({ x: nx, y: ny }, this.cam); const o3 = rc.ray.origin, d3 = rc.ray.direction, o = [o3.x, -o3.z, o3.y], d = [d3.x, -d3.z, d3.y]; let best = this.rays.hit(o, d, 90) + .12, out = null;
    const h = rc.intersectObjects(this.doorMeshes, true)[0]; if (h && h.distance < best) { best = h.distance; out = { door: h.object.userData.door }; }
    for (const s of this.hits) { const v = s.p.map((c, i) => c - o[i]), t = v[0] * d[0] + v[1] * d[1] + v[2] * d[2]; if (t < .2 || t - s.r * .6 > best) continue; const m = Math.hypot(...v.map((c, i) => c - d[i] * t)); if (m < s.r * (1 + t * .012) && t - s.r < best) { best = t - s.r; out = { light: s.l }; } }
    return out;
  }
}
