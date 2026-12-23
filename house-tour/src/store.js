// 문·조명 상태의 유일한 보관소. 3D, 평면도, 제어판은 모두 여기만 읽고 쓴다.
import { lights, doors } from './plan.js';
const subs = new Set();
export const state = { lights: Object.fromEntries(lights.map(l => [l.id, !!l.on])), doors: Object.fromEntries(doors.map(d => [d.id, d.id === 'd120' || d.id === 'd121'])), auto: true, sun: true };
export const level = Object.fromEntries(lights.map(l => [l.id, l.on ? 1 : 0]).concat([['sun', 1]])); // 0..1 화면에 보이는 값(움직임 포함)
export const open = Object.fromEntries(doors.map(d => [d.id, state.doors[d.id] ? 1 : 0]));
let guard = () => false; export const setGuard = f => guard = f;
export const subscribe = f => (subs.add(f), f());
const emit = () => subs.forEach(f => f());
export function setLight(id, v = !state.lights[id]) { state.lights[id] = v; emit(); }
export function setDoor(id, v = !state.doors[id]) { if (!v && guard(id)) { emit(); return false; } state.doors[id] = v; emit(); return true; }
export function setLights(ids, v) { ids.forEach(i => state.lights[i] = v); emit(); }
export function setDoors(ids, v) { let held = 0; ids.forEach(i => { if (!v && guard(i)) held++; else state.doors[i] = v; }); emit(); return held; }
export function setSun(v = !state.sun) { state.sun = v; emit(); }
export function setAuto(v) { state.auto = v; emit(); }
const dur = Object.fromEntries(doors.map(d => [d.id, d.type === 'garage' ? 2.6 : d.type.startsWith('slide') ? 1.3 : .85]));
const raw = { ...open };
export function tick(dt) { // 상태를 향해 부드럽게 이동. 바뀐 것이 있으면 true
  let ch = false;
  for (const l of lights) { const t = state.lights[l.id] ? 1 : 0, v = level[l.id]; if (v !== t) { const n = v + (t - v) * (1 - Math.exp(-dt * 9)); level[l.id] = Math.abs(n - t) < .004 ? t : n; ch = true; } }
  { const t = state.sun ? 1 : 0, v = level.sun; if (v !== t) { level.sun = t > v ? Math.min(t, v + dt / 1.6) : Math.max(t, v - dt / 1.6); ch = true; } }
  for (const d of doors) { const t = state.doors[d.id] ? 1 : 0, v = raw[d.id]; if (v !== t) { const n = t > v ? Math.min(t, v + dt / dur[d.id]) : Math.max(t, v - dt / dur[d.id]); raw[d.id] = n; open[d.id] = n * n * (3 - 2 * n); ch = true; } }
  return ch;
}
