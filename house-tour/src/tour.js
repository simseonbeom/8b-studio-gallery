// 스크롤 투어 경로. 점 사이를 잇고 부드럽게 만든 뒤, 지나가는 문마다 '관문'을 계산한다.
import { doors, Z2 } from './plan.js';
const F = Z2, E = 5.4;
// [x, y, 바닥 높이, 바라보는 점, {ch: 장면, dwell: 머무는 길이, eye}]
const N = [
  [22, -66, 0, [51, 6, 10], { ch: 'exterior', dwell: 10, eye: 15 }], [46, -42, 0, [76, 2, 5], { eye: 9 }], [68.6, -17.5, 0, [80, 4, 3.6], { ch: 'drive', dwell: 9, eye: 5.1 }], [56, -23, 0, [44, 2, 6], { eye: 5.4 }], [39, -16, 0, [39, 4, 6.2], { eye: 5.6 }], [39, -6, 0, [39, 12, 5.8]], [39, 3, 0, [40, 16, 6.2]],
  [39.4, 11.4, 0, [42.6, 26, 6.6], { ch: 'foyer', dwell: 7 }], [38, 10, 0, [28, 8, 4.8]], [34.6, 9.05, 0, [26, 7, 4.6]],
  [30.3, 10.3, 0, [23.5, 5, 4.6], { ch: 'study', dwell: 6 }], [30.3, 10.3, 0, [28, 1, 4.6], { dwell: 3 }], [34.6, 9.05, 0, [40, 13, 5.4]], [38.4, 16, 0, [35, 24, 6]], [36.4, 20.3, 0, [24, 20.3, 5.4]],
  [24, 20.3, 0, [14, 20.4, 5.3]], [18, 20.8, 0, [17.6, 27, 5.3]], [17.8, 24.2, 0, [8, 24, 4.6]], [11.5, 24, 0, [2.5, 23, 3.4], { ch: 'bath1', dwell: 6 }], [17.8, 24.2, 0, [17.8, 34, 5.3]], [17.6, 28, 0, [13, 38, 5]],
  [16.4, 32.6, 0, [3, 38.5, 3.8], { ch: 'bed1', dwell: 7 }], [15.6, 41, 0, [16, 48, 5.2]], [16.8, 45.4, 0, [28, 46, 5.3]], [24, 46.6, 0, [31, 46, 5.4]], [32, 51, 0, [32, 42, 6.6], { ch: 'patio', dwell: 5 }], [32, 45.4, 0, [31, 34, 6]],
  [31.5, 40.4, 0, [22.5, 31.6, 6.4]], [39.8, 38.6, 0, [23, 32.6, 6]], [42, 32, 0, [21, 33.4, 7.4]], [41, 25.6, 0, [27, 39.4, 4.4], { ch: 'great', dwell: 8 }], [42, 32, 0, [50, 41, 5]], [43.4, 38, 0, [58, 35.6, 4.6]],
  [54.8, 37.7, 0, [64, 32.3, 3.9], { ch: 'kitchen', dwell: 6 }], [59.5, 37.5, 0, [66, 34, 4.4]], [63.1, 36, 0, [63, 24, 5]], [63, 27, 0, [70, 24.5, 5.2]], [65.4, 25.6, 0, [76, 26, 5.2]],
  [70.6, 26, 0, [79, 24.6, 4.4], { ch: 'mud', dwell: 4 }], [73.3, 26.4, 0, [73.4, 14, 5]], [73.4, 19.4, 0, [82, 8, 4]], [76.4, 17.4, 0, [90, 4, 3.4], { ch: 'garage', dwell: 7 }], [73.4, 19.4, 0, [73.3, 30, 5.3]], [73.2, 26.2, 0, [62, 25.4, 5.3]], [66, 25.6, 0, [56, 24.6, 5.3]],
  [59, 25.2, 0, [55.6, 18, 5.2]], [56, 23.6, 0, [56, 12, 5]], [55.9, 20, 0, [57.5, 10, 4.8]], [55.6, 15.6, 0, [62, 5, 4], { ch: 'dining', dwell: 6 }], [54.8, 15.25, 0, [44, 15.4, 5.4]],
  [47.4, 15.3, 0, [46.4, 5, 8.6], { ch: 'stairs', dwell: 3 }], [46.4, 13.25, 0, [46.4, 4, 9.4]], [46.4, 6.2, F / 2, [47.6, 2, 12.4]], [46.6, 4.4, F / 2, [50.8, 4.6, 12.4]], [50.8, 4.4, F / 2, [50.9, 13, 14.4]], [50.9, 6.2, F / 2, [50.8, 15, 16]], [50.8, 13.25, F, [47, 17.5, 16.4]], [49.4, 15.3, F, [38, 15.8, 16.4]],
  [39.2, 14.6, F, [38, 26, 14.6]], [39, 20.2, F, [29.5, 34, 8.6], { ch: 'loft', dwell: 7 }], [37.8, 13, F, [28, 12.4, 16.2]], [33.6, 12.72, F, [27, 11, 15.6]], [28.4, 12.7, F, [28.6, 3, 13.6], { ch: 'bed2', dwell: 6 }], [33.6, 12.72, F, [46, 14.6, 16.4]], [40, 14.4, F, [52, 15.2, 16.4]],
  [50.2, 15.1, F, [60, 13.4, 16]], [57.1, 14.6, F, [64.4, 5.6, 13.6], { ch: 'bed3', dwell: 6 }], [50.2, 15.1, F, [44, 19, 16.4]], [46.7, 16.6, F, [46.4, 28, 16.4]], [46.4, 21, F, [45.4, 34, 16]],
  [46.4, 26.4, F, [31, 34.4, 12.6], { ch: 'balcony', dwell: 6 }], [47.8, 30.9, F, [58, 31.6, 16.2]], [55.7, 31.5, F, [63.6, 36.4, 13.6], { ch: 'bed4', dwell: 6 }], [49, 31, F, [40, 36, 16]], [45.7, 34.6, F, [21.5, 32.2, 9.2], { ch: 'finale', dwell: 9 }],
];
export const chapters = [
  { id: 'exterior', name: '집 밖', en: 'FRONT ELEVATION · SOUTH', text: '여섯 장의 도면이 한 채의 집으로 서 있습니다. 스크롤하면 현관으로 걸어 들어갑니다.', dim: `102'-0" × 54'-0"` },
  { id: 'drive', name: '차고 앞', en: 'DRIVEWAY', text: '각진 스테인리스 픽업 한 대와 전기 세단 두 대. 차고문은 아래 버튼으로 여닫습니다.' },
  { id: 'foyer', name: '현관 홀', en: 'FOYER', text: '양쪽으로 열리는 현관문 안쪽. 정면은 거실, 오른쪽은 계단으로 이어집니다.', dim: `10'-0" × 20'-1"` },
  { id: 'study', name: '서재', en: 'STUDY', text: '유리 양문 너머, 남쪽 창을 등진 책상과 벽 한 면을 채운 책장.', dim: `12'-11" × 14'-8"` },
  { id: 'bath1', name: '안방 욕실', en: 'PRIMARY BATH', text: '창가의 욕조와 세면대 두 개. 변기실은 문으로 따로 나뉩니다.', dim: `14'-8" × 11'-0"` },
  { id: 'bed1', name: '안방', en: 'PRIMARY BEDROOM', text: '세 방향으로 창이 난 정사각형 방. 테라스로 바로 나가는 문이 있습니다.', dim: `19'-5" × 19'-5"` },
  { id: 'patio', name: '뒤 테라스', en: 'REAR PATIO', text: `폭 12피트 미닫이문이 거실을 향해 가운데부터 열립니다.`, dim: `DOOR 123 · 12'-0"` },
  { id: 'great', name: '거실', en: 'GREAT ROOM', text: '두 층을 튼 거실. 돌 벽난로가 천장까지 이어집니다.', dim: `23'-5" × 18'-5" · 20'-5" CLG` },
  { id: 'kitchen', name: '주방', en: 'KITCHEN', text: '아일랜드를 가운데 두고 싱크, 레인지, 냉장고가 둘러섭니다.', dim: `13'-10" × 18'-5"` },
  { id: 'mud', name: '머드룸', en: 'MUDROOM', text: '차고와 주방 사이의 완충 공간. 세탁실, 창고, 기계실이 이어집니다.', dim: `12'-11" × 7'-5"` },
  { id: 'garage', name: '차고', en: '3-CAR GARAGE', text: '차 세 대가 들어가는 차고. 차고문도 직접 여닫아 보세요.', dim: `33'-5" × 27'-5"` },
  { id: 'dining', name: '식당', en: 'DINING ROOM', text: '보조 주방을 지나면 여덟 자리 식탁이 놓인 식당입니다.', dim: `13'-11" × 16'-8"` },
  { id: 'stairs', name: '계단', en: 'STAIR', text: '중간 참에서 한 번 꺾여 2층으로 오릅니다.', dim: `18R @ 7.55"` },
  { id: 'loft', name: '로프트', en: 'LOFT', text: '난간 너머로 거실이 내려다보이는 2층 가운데 공간.' },
  { id: 'bed2', name: '침실 2', en: 'BEDROOM 2', text: '욕실과 옷장이 딸린 남서쪽 방.' },
  { id: 'bed3', name: '침실 3', en: 'BEDROOM 3', text: '남동쪽 방. 안쪽에 세면 공간을 나눈 욕실이 있습니다.' },
  { id: 'balcony', name: '발코니 복도', en: 'BALCONY', text: '거실 위를 지나는 복도. 끝에 작은 공부 자리가 있습니다.' },
  { id: 'bed4', name: '침실 4', en: 'BEDROOM 4', text: '북동쪽 방. 두 방향으로 창이 있습니다.' },
  { id: 'finale', name: '다시, 거실 위에서', en: 'END OF TOUR', text: '투어는 여기까지입니다. 이제 조명과 문을 마음대로 바꿔 보세요.' },
];

const H = .1, yawOf = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
function build() {
  const P = N.map(([x, y, f, l, o = {}]) => { const z = o.eye ?? f + E, h = Math.hypot(l[0] - x, l[1] - y); return { x, y, z, yaw: yawOf([x, y], l), pit: Math.atan2(l[2] - z, h), o }; });
  for (let i = 1; i < P.length; i++) { while (P[i].yaw - P[i - 1].yaw > Math.PI) P[i].yaw -= 2 * Math.PI; while (P[i].yaw - P[i - 1].yaw < -Math.PI) P[i].yaw += 2 * Math.PI; }
  const raw = [], anchors = {}; let u = 0;
  const push = p => { raw.push([p.x, p.y, p.z, p.yaw, p.pit]); u += H; };
  P.forEach((p, i) => {
    const s0 = u; for (let k = 0; k < (p.o.dwell ?? 0) / H; k++) push(p);
    if (p.o.ch) anchors[p.o.ch] = [s0, u];
    const n = P[i + 1]; if (!n) return; const d = Math.hypot(n.x - p.x, n.y - p.y, n.z - p.z), c = Math.max(d, Math.abs(n.yaw - p.yaw) * 4.2, .5), m = Math.ceil(c / H);
    for (let k = 0; k < m; k++) { const t = k / m, e = t * t * (3 - 2 * t); push({ x: p.x + (n.x - p.x) * t, y: p.y + (n.y - p.y) * t, z: p.z + (n.z - p.z) * t, yaw: p.yaw + (n.yaw - p.yaw) * e, pit: p.pit + (n.pit - p.pit) * e }); }
  });
  push(P.at(-1));
  const smooth = (sg, ks) => { const r = Math.ceil(sg * 2.6 / H), w = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-(((i - r) * H / sg) ** 2) / 2)); return raw.map((_, i) => { const o = ks.map(() => 0); let s = 0; for (let j = -r; j <= r; j++) { const q = raw[Math.max(0, Math.min(raw.length - 1, i + j))], v = w[j + r]; s += v; ks.forEach((k, a) => o[a] += q[k] * v); } return o.map(v => v / s); }); };
  const a = smooth(.75, [0, 1, 2]), b = smooth(1.9, [3, 4]);
  return { S: a.map((v, i) => [...v, ...b[i]]), anchors };
}
const { S, anchors } = build();
export const samples = S, length = (S.length - 1) * H, step = H;
chapters.forEach(c => { [c.u, c.u1] = anchors[c.id]; });
export function sample(u) { const t = Math.max(0, Math.min(S.length - 1.001, u / H)), i = Math.floor(t), f = t - i, a = S[i], b = S[Math.min(S.length - 1, i + 1)]; return a.map((v, k) => v + (b[k] - v) * f); }

// 관문: 경로가 문을 지나는 구간 [u0,u1]. 문이 열리기 전엔 이 구간에 들어갈 수 없고, 안에 있는 동안엔 닫을 수 없다.
export const gates = [];
doors.forEach((d, di) => {
  const h = d.ax === 'h', across = s => (h ? s[1] : s[0]) - d.c, along = s => h ? s[0] : s[1], leaf = (d.hinge === 'ab' ? (d.b - d.a) / 2 : d.b - d.a);
  const inside = s => { const v = across(s), sd = Math.sign(v); const m = d.type === 'swing' && sd === d.swing ? leaf + d.th / 2 + .45 : .95; return Math.abs(v) < m && along(s) > d.a - 1.6 && along(s) < d.b + 1.6 && s[2] > d.z0 && s[2] < d.z1 + 3; };
  for (let i = 1; i < S.length; i++) if (across(S[i - 1]) * across(S[i]) <= 0 && across(S[i - 1]) !== across(S[i]) && along(S[i]) > d.a && along(S[i]) < d.b && S[i][2] > d.z0 && S[i][2] < d.z1) {
    let a = i, b = i; while (a > 0 && inside(S[a - 1])) a--; while (b < S.length - 1 && inside(S[b + 1])) b++; gates.push({ d: di, u: i * H, u0: (a - 1) * H, u1: (b + 1) * H });
  }
});
gates.sort((a, b) => a.u - b.u);
