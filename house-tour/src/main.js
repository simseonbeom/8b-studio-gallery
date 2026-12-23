import * as P from './plan.js'; import { World } from './world.js'; import { PlanView } from './planview.js';
import * as T from './tour.js'; import * as S from './store.js';
const $ = s => document.querySelector(s), h = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const canvas = $('#gl'), world = new World(canvas), PX = 44, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const door = Object.fromEntries(P.doors.map(d => [d.id, d])), light = Object.fromEntries(P.lights.map(l => [l.id, l]));
let cur = 0, target = 0, mode = '3d', look = [0, 0], lookT = [0, 0], blocked = null, cutting = false, plan, dirty = true, ready = false;

// ── 스크롤 ↔ 경로
const size = () => { const w = innerWidth, H = innerHeight; $('#track').style.height = T.length * PX + H + 'px'; world.size(w, H, Math.min(devicePixelRatio, w < 700 ? 1.75 : 2)); dirty = true; if (plan && mode === 'plan') plan.fit(T.sample(cur)); };
const readScroll = () => { if (!cutting && mode === '3d') { const n = Math.max(0, Math.min(T.length, scrollY / PX)); if (Math.abs(n - target) > .3) lookT = [0, 0]; target = n; } };
addEventListener('scroll', readScroll, { passive: true });
S.setGuard(id => T.gates.some(g => P.doors[g.d].id === id && cur > g.u0 + .05 && cur < g.u1 - .05));

const gatesBack = [...T.gates].reverse();
function advance(dt) {
  blocked = null; let goal = target; const dir = Math.sign(target - cur); if (!dir) return;
  for (const g of dir > 0 ? T.gates : gatesBack) { // 가까운 문부터
    const d = P.doors[g.d], edge = dir > 0 ? g.u0 : g.u1, ahead = (edge - cur) * dir; if (ahead < -.001 || (target - edge) * dir <= .2) continue;
    if (S.state.auto && ahead < 10 && !S.state.doors[d.id]) S.setDoor(d.id, true);
    if (S.open[d.id] < .93) { if ((goal - edge) * dir > 0) goal = edge; if (ahead < 1.2 && !S.state.doors[d.id]) blocked = d; break; }
  }
  const diff = goal - cur, max = (26 + Math.abs(diff) * 1.6) * dt; let s = diff * (1 - Math.exp(-dt * (calm ? 12 : 4.2))); s = Math.sign(s) * Math.min(Math.abs(s), max); cur = Math.abs(diff) < .004 ? goal : cur + s;
}
function jump(id) { // 장면 이동은 암전 컷으로 처리(벽을 통과해 날아가지 않음)
  const c = T.chapters.find(c => c.id === id); if (!c || cutting) return; setMode('3d'); closePanel(); cutting = true; $('#cut').classList.add('on');
  setTimeout(() => { cur = target = c.u + .2; scrollTo({ top: target * PX, behavior: 'instant' }); look = [0, 0]; lookT = [0, 0]; for (const g of T.gates) if (cur > g.u0 && cur < g.u1) S.setDoor(P.doors[g.d].id, true); dirty = true; setTimeout(() => { cutting = false; $('#cut').classList.remove('on'); }, 120); }, 380);
}

// ── 조작
const act = o => { if (o.door) { const id = o.door.id ?? o.door; if (!S.setDoor(id)) toast(`지금 ${door[id].name} 앞을 지나는 중이라 닫을 수 없어요`); else toast(`${door[id].name} ${S.state.doors[id] ? '열림' : '닫힘'}`); } else { const id = o.light.id ?? o.light; S.setLight(id); toast(`${light[id].name} 조명 ${S.state.lights[id] ? '켜짐' : '꺼짐'}`); } };
let tt; const toast = m => { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1800); };
const ndc = e => [e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2]; let dn = null, hov = 0;
canvas.addEventListener('pointerdown', e => { dn = { x: e.clientX, y: e.clientY, l: [...lookT], m: 0 }; });
addEventListener('pointermove', e => {
  if (dn) { const dx = e.clientX - dn.x, dy = e.clientY - dn.y; dn.m = Math.max(dn.m, Math.hypot(dx, dy)); if (dn.m > 5) { const k = 2.1 / innerWidth * (innerWidth < 700 ? 1 : 1.3); lookT = [Math.max(-2.2, Math.min(2.2, dn.l[0] + dx * k)), e.pointerType === 'mouse' ? Math.max(-.8, Math.min(.8, dn.l[1] + dy * k)) : dn.l[1]]; $('#tip').hidden = true; } return; }
  if (e.pointerType !== 'mouse' || e.target !== canvas || !ready) { $('#tip').hidden = true; return; } const now = performance.now(); if (now - hov < 50) return; hov = now;
  const o = world.pick(...ndc(e)), t = $('#tip'); canvas.style.cursor = o ? 'pointer' : 'grab'; t.hidden = !o; if (o) { t.textContent = o.door ? `${o.door.name} · ${S.state.doors[o.door.id] ? '닫기' : '열기'}` : `${o.light.name} 조명 · ${S.state.lights[o.light.id] ? '끄기' : '켜기'}`; t.style.transform = `translate(${Math.min(innerWidth - 190, e.clientX + 16)}px,${e.clientY + 18}px)`; }
});
addEventListener('pointerup', e => { if (dn && dn.m <= 6 && e.target === canvas && ready) { const o = world.pick(...ndc(e)); if (o) act(o); } dn = null; }); addEventListener('pointercancel', () => dn = null);
function setMode(m) { if (m === mode) return; mode = m; document.body.classList.toggle('plan', m === 'plan'); $('#tip').hidden = true; $('#plan').inert = m !== 'plan'; if (m === 'plan') { const s = T.sample(cur); plan.marker(s); setFloor(plan.mf); plan.fit(s); plan.update(); } else { scrollTo({ top: target * PX, behavior: 'instant' }); dirty = true; } document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m)); }
function setFloor(f) { plan.setFloor(f); plan.marker(T.sample(cur)); document.querySelectorAll('[data-floor]').forEach(b => b.setAttribute('aria-pressed', b.dataset.floor == f)); }

// ── 제어판
const panel = $('#panel'), lists = {}; const closePanel = () => { panel.classList.remove('on'); panel.inert = true; $('#open').setAttribute('aria-expanded', false); };
const openPanel = t => { panel.inert = false; panel.classList.add('on'); $('#open').setAttribute('aria-expanded', true); if (t) tab(t); };
const tab = t => { for (const k of ['lights', 'doors', 'go']) { $('#tab-' + k).setAttribute('aria-selected', k === t); $('#p-' + k).hidden = k !== t; } };
const syncs = []; const sw = (name, sub, get, set) => { const b = h('button', 'sw'); b.type = 'button'; b.setAttribute('role', 'switch'); const l = h('span', 'n', name); if (sub) l.append(h('small', '', sub)); b.append(l, h('i')); b.onclick = set; syncs.push(() => b.setAttribute('aria-checked', get())); return b; };
function buildPanel() {
  const sec = (box, title, all, items) => { const hd = h('div', 'sec'); hd.append(h('h3', '', title), ...all); box.append(hd, ...items); }; const btn = (t, f) => { const b = h('button', 'mini', t); b.type = 'button'; b.onclick = f; return b; };
  const doorsAll = v => ids => { const held = S.setDoors(ids, v); if (held) toast('지금 지나는 문은 열린 채로 두었어요'); };
  $('#l-lights').append(sw('햇빛', '끄면 저녁이 됩니다', () => S.state.sun, () => { S.setSun(); toast(S.state.sun ? '낮으로 바꿨어요' : '저녁으로 바꿨어요'); }));
  for (const f of [1, 2]) {
    const L = P.lights.filter(l => l.f === f), D = P.doors.filter(d => d.f === f), li = L.map(l => l.id), di = D.map(d => d.id);
    sec($('#l-lights'), f + '층', [btn('켜기', () => S.setLights(li, true)), btn('끄기', () => S.setLights(li, false))], L.map(l => sw(l.name, l.ext ? '바깥' : '', () => S.state.lights[l.id], () => S.setLight(l.id))));
    sec($('#l-doors'), f + '층', [btn('열기', () => doorsAll(true)(di)), btn('닫기', () => doorsAll(false)(di))], D.map(d => sw(d.name, f === 1 ? 'No. ' + d.n : '', () => S.state.doors[d.id], () => { if (!S.setDoor(d.id)) toast('지금 이 문을 지나는 중이라 닫을 수 없어요'); })));
  }
  const all = { lon: () => S.setLights(P.lights.map(l => l.id), true), loff: () => S.setLights(P.lights.map(l => l.id), false), don: () => doorsAll(true)(P.doors.map(d => d.id)), doff: () => doorsAll(false)(P.doors.map(d => d.id)) }; for (const k in all) document.querySelectorAll(`[data-all=${k}]`).forEach(b => b.onclick = all[k]);
  $('#auto').append(sw('지나갈 때 문 자동으로 열기', '끄면 닫힌 문 앞에서 멈춥니다', () => S.state.auto, () => S.setAuto(!S.state.auto)));
  T.chapters.forEach((c, i) => { const b = h('button', 'go'); b.type = 'button'; b.append(h('b', '', String(i + 1).padStart(2, '0')), h('span', '', c.name), h('small', '', c.en)); b.onclick = () => jump(c.id); $('#p-go').append(b); const r = h('button'); r.type = 'button'; r.setAttribute('aria-label', c.name); r.append(h('span', '', c.name)); r.style.top = c.u / T.length * 100 + '%'; r.onclick = () => jump(c.id); $('#rail').append(r); c.r = r; });
}

// ── 화면 표시: 장면 글, 현재 방의 빠른 스위치
const adj = {}; for (const d of P.doors) for (const s of [-1, 1]) { const m = (d.a + d.b) / 2, c = d.c + s * .8, r = P.roomAt(...(d.ax === 'h' ? [m, c] : [c, m]), d.z0 + 3); if (r && !adj[r.id]?.includes(d)) (adj[r.id] ??= []).push(d); }
let lastRoom, lastCh; const quick = [];
function hud() {
  const s = T.sample(cur), r = P.roomAt(s[0], s[1], s[2]), id = r?.id ?? 'out';
  if (id !== lastRoom) {
    lastRoom = id; const box = $('#quick'); box.replaceChildren(); quick.length = 0; const mk = (k, o, n) => { const b = h('button', 'q ' + k); b.type = 'button'; b.setAttribute('role', 'switch'); b.append(h('i'), h('span', '', n)); b.onclick = () => act(o); box.append(b); quick.push([b, k, o]); };
    $('#where').textContent = r ? r.name : '집 밖'; const ls = r ? P.lights.filter(l => l.room === id) : P.lights.filter(l => s[1] < 20 ? ['porch', 'gext'].includes(l.id) : l.id === 'rear'); const ds = r ? adj[id] ?? [] : P.doors.filter(d => s[1] < 20 ? [101, 120, 121].includes(d.n) : [110, 115, 123].includes(d.n));
    ls.forEach(l => mk('l', { light: l.id }, ls.length > 1 || !r ? l.name : '조명')); ds.forEach(d => mk('d', { door: d.id }, d.name)); syncQuick();
  }
  let c = T.chapters.findLast(c => cur >= c.u - 5) ?? T.chapters[0]; const vis = cur > c.u - 5 && cur < c.u1 + 5; const key = vis ? c.id : '';
  if (key !== lastCh) { lastCh = key; const e = $('#cap'); e.classList.toggle('on', vis); if (vis) { $('#cap h2').textContent = c.name; $('#cap .en').textContent = c.en; $('#cap p').textContent = c.text; $('#cap .dim').textContent = c.dim ?? ''; } T.chapters.forEach(k => k.r?.toggleAttribute('data-on', k === c)); $('#end').hidden = c.id !== 'finale'; }
  $('#bar').style.transform = `scaleX(${cur / T.length})`; $('#hint').classList.toggle('off', cur > 4);
  $('#gate').classList.toggle('on', !!blocked && mode === '3d'); if (blocked) { $('#gate span').textContent = `${blocked.name}이 닫혀 있습니다`.replace(/([가-힣)])이 /, (m, k) => { const u = k.charCodeAt(0) - 0xAC00; return u >= 0 && u % 28 === 0 ? k + '가 ' : m; }); $('#gate').dataset.id = blocked.id; }
}
const syncQuick = () => quick.forEach(([b, k, o]) => b.setAttribute('aria-checked', k === 'l' ? S.state.lights[o.light] : S.state.doors[o.door]));
$('#gate button').onclick = () => S.setDoor($('#gate').dataset.id, true);

document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => ready && setMode(b.dataset.mode)); document.querySelectorAll('[data-floor]').forEach(b => b.onclick = () => { setFloor(+b.dataset.floor); plan.fit(T.sample(cur)); });
$('#open').onclick = () => panel.classList.contains('on') ? closePanel() : openPanel(); $('#close').onclick = closePanel; for (const k of ['lights', 'doors', 'go']) $('#tab-' + k).onclick = () => tab(k);
$('#zin').onclick = () => plan.zoom(.75); $('#zout').onclick = () => plan.zoom(1.33); $('#zfit').onclick = () => plan.fit(); $('#e-plan').onclick = () => setMode('plan'); $('#e-ctl').onclick = () => openPanel('lights'); $('#e-top').onclick = () => jump('exterior');
// 다른 버전으로 갈 때 보고 있던 장면과 화면 모드를 주소에 실어 보낸다
$('#ver').onclick = e => { const a = e.currentTarget, c = T.chapters.findLast(c => cur >= c.u - 5) ?? T.chapters[0]; a.hash = c.id + (mode === 'plan' ? ',plan' : ''); };
addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); }); addEventListener('resize', size);

let prev = 0; function frame(t) {
  requestAnimationFrame(frame); const raw = (t - prev) / 1000 || .016, dt = Math.min(.05, raw); prev = t; const ch = S.tick(dt); if (ch || dirty) { world.relight(); plan.update(); dirty = false; }
  if (!cutting) advance(dt); const k = 1 - Math.exp(-dt * 8); look = look.map((v, i) => v + (lookT[i] - v) * k);
  if (mode === '3d') { const s = T.sample(cur); world.view(s, look[0], look[1]); world.render(t / 1000, dt, raw); } else plan.marker(T.sample(cur)); hud();
}
(async () => {
  try {
    history.scrollRestoration = 'manual'; size(); await world.load(p => $('#load i').style.transform = `scaleX(${p})`); plan = new PlanView($('#svg'), act); buildPanel(); S.subscribe(() => { syncs.forEach(f => f()); syncQuick(); const on = P.lights.filter(l => S.state.lights[l.id]).length, op = P.doors.filter(d => S.state.doors[d.id]).length; $('#c-l').textContent = `${on}/${P.lights.length} 켜짐`; $('#c-d').textContent = `${op}/${P.doors.length} 열림`; });
    document.body.classList.add('ready'); const [from, as] = location.hash.slice(1).split(','), at = from && (T.chapters.find(c => c.id === from) ?? T.chapters[0]);
    if (at) { scrollTo({ top: (at.u + .2) * PX, behavior: 'instant' }); history.replaceState(null, '', location.pathname); }
    readScroll(); cur = target; for (const g of T.gates) if (cur > g.u0 && cur < g.u1) S.setDoor(P.doors[g.d].id, true); ready = true; if (as === 'plan') setMode('plan'); requestAnimationFrame(frame); window.__tour = { S, T, P, get cur() { return cur; }, get mode() { return mode; }, get blocked() { return blocked?.id; }, world, plan };
  } catch (e) { console.error(e); $('#load p').textContent = '집을 불러오지 못했습니다. ' + e.message; }
})();
