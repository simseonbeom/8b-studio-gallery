// 햇빛 방향(집 좌표, 해를 향하는 단위벡터). A = 앞쪽(남서), B = 뒤쪽(북서, 늦은 오후). 투어가 지나는 방에 따라 해가 옮겨 간다.
const dir = (az, el) => [Math.cos(az) * Math.cos(el), Math.sin(az) * Math.cos(el), Math.sin(el)], D = Math.PI / 180;
export const SUNS = [dir(-118 * D, 27 * D), dir(142 * D, 25 * D)];
export const sideB = new Set(['foyer', 'bed1', 'bath1', 'vest', 'great', 'breakfast', 'kitchen', 'balcony', 'bed4', 'clo4', 'bath4', 'mech2', 'laundry']);
// 바닥 그늘 지도: [x0, y0, 가로칸, 세로칸, 칸/피트]
export const CONTACT = [-1, -7, 832, 448, 8];
