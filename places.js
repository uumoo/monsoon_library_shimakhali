// The town as plain numbers: where things stand, what is solid, how high the ground is. No drawing here.
// x runs west to east, z runs north to south, y is up. One unit is about a metre.
export const WATER = -0.45;
export const POND = { x: 22, z: 14, r: 8.5 }, ISLAND = { x: 12, z: 62, r: 11 };
export const P = {
  library: [0, -21], rahela: [2.4, -14.2], kadam: [-9, -10], stall: [12, 1.5], kashem: [12, 0.2], sir: [25, -11.4], sirHouse: [26, -17], jackfruit: [34, -9], goat: [30.5, -5.5],
  garage: [-20, 3.5], bina: [-20, 1.2], school: [-28, -20], rafi: [-17.5, -12], banyan: [-39, -2], bamboo: [39, 4], boat: [3.4, 30.6], nitai: [1, 29.6], yard: [-24, 17], wheel: [-17.6, 13.2], dig: [-33, 9], dog: [-33.8, 10.2], box: [14, 64], otter: [8, 58.5],
  uzzal: [-4.1, 19.7], dipali: [-4, 23.5], moin: [4.1, 19.1], pushpita: [4, 23], tonu: [12.9, 16.4], tithe: [9.6, -9], anupama: [29.4, -10.3], ura: [-25.6, -13.4], urvi: [-24.5, -14.1],
};
export const VILLAGERS = ["uzzal", "dipali", "moin", "pushpita", "tonu", "tithe", "anupama", "ura", "urvi"];
export const LILIES = [[15.4, 11.6], [17.2, 13.2], [19.4, 12.4], [21.2, 14], [23.2, 15.6], [22, 17.6]];
export const LAMPS = [[36, 1.5], [41, 2], [42, 6.5], [36.5, 7]];
export const STALLS = [[-4.5, 18], [-4.5, 21.4], [4.5, 17.4], [4.5, 20.8]], BRIDGE = { x: 33, z0: 14, end: 46 };
export const PATHS = [[[33, -3], [33, 14], 1.3], [[-48, -3.5], [48, -3.5], 2.6], [[0, -13], [0, 27], 1.9], [[14, -3], [15.5, 7], 1.2], [[26, -11], [26, -3], 1.2], [[-28, -13], [-28, -3], 1.4], [[-24, -3], [-24, 11], 1.1], [[-24, 11], [-17, 13], 1.1], [[36, -3], [39, 4], 1.1], [[-24, 9], [-33, 9], 1]];

const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
export function pathNear(x, z) { let best = 9; for (const [[ax, az], [bx, bz], w] of PATHS) { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t) - w); } return best; }
export function ground(x, z) {
  let y = 0.14 * (Math.sin(x * 0.31 + z * 0.17) + Math.sin(z * 0.27 - x * 0.12)) * smooth(0, 4, pathNear(x, z));
  y -= 2.2 * smooth(26.5, 33, z + Math.sin(x * 0.22) * 0.9) ; const i = Math.hypot(x - ISLAND.x, z - ISLAND.z); if (z > 40) y = Math.max(y, -2.2 + 2.7 * smooth(ISLAND.r + 3, ISLAND.r - 4, i));
  const p = Math.hypot(x - POND.x, z - POND.z); return y - 1.5 * smooth(POND.r, POND.r - 2.6, p);
}
// Solid boxes: middle x and z, width, depth, bottom, top. "cat" boxes hold only the cat.
const box = (x, z, w, d, y0, y1, o = {}) => ({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, y0, y1, ...o });
export const SOLIDS = [
  box(5.7, -11.7, 1.2, 1.5, 0, 1.1),
  box(0, -21, 15, 8, -1, 4.6), box(0, -15.6, 15, 2.9, -1, 0.35), box(-6.8, -14.5, 0.4, 0.4, 0, 4), box(6.8, -14.5, 0.4, 0.4, 0, 4), box(-2.6, -14.5, 0.4, 0.4, 0, 4), box(2.6, -14.5, 0.4, 0.4, 0, 4), box(0, -15.7, 15, 2.8, 3.7, 4),
  box(8.6, -19.5, 1.5, 1.5, 0, 1.3), box(9.05, -21.5, 3.1, 2.5, 0, 2.7),                                          // crates and shed: the cat's way up
  box(12, 2.4, 4.6, 2, 0, 1.05), box(12, 4, 4.8, 0.3, 0, 2.6), box(12, 2.6, 5.6, 4, 2.6, 2.8), box(7.8, 0.6, 2.4, 0.6, 0, 0.5), box(16.4, 0.4, 0.6, 2.4, 0, 0.5),
  box(26, -17, 11, 7, -1, 3.8), box(20, -10, 0.4, 7, 0, 1.45), box(22, -13.3, 2.2, 0.3, 0, 1.45), box(34, -9, 1, 1, 0, 5),
  box(-20, 6.6, 11, 4.4, 0, 3.6), box(-25.6, 3.6, 0.5, 3, 0, 3), box(-14.4, 3.6, 0.5, 3, 0, 3), box(-20, 4, 11, 3, 3.1, 3.4), box(-17, 0.6, 1.3, 2.4, 0, 1.5), box(-23.4, 1.2, 1.3, 2.4, 0, 1.5),
  box(-28, -20, 17, 7, -1, 4), box(-9, -10, 0.8, 0.8, 0, 6), box(-16, -13.4, 0.7, 0.7, 0, 5), box(-39, -2, 2.6, 2.6, 0, 6.4), box(-36.4, -0.6, 1.5, 1.5, 0, 1.4), box(-37.2, -3.8, 1.7, 1.7, 0, 2.9), box(-39.4, -4.8, 2.2, 1.6, 3.9, 4.4),
  // the pump yard: walls all round, with a drain under the east side that only a cat can use
  box(-24, 13.2, 8, 0.4, 0, 2.6), box(-24, 21, 8, 0.4, 0, 2.6), box(-28, 17, 0.4, 8, 0, 2.6), box(-20, 14.6, 0.4, 3, 0, 2.6), box(-20, 19.2, 0.4, 3.8, 0, 2.6), box(-20, 16.7, 0.4, 1.4, 0.9, 2.6), box(-26.4, 19.6, 1.4, 1.4, 0, 1.3),
  box(-17.6, 14.1, 0.9, 0.5, 0, 3.4),
  box(1, 28.8, 3.4, 7.6, -2, 0.16, { over: true }), box(3.9, 30.6, 1.8, 5.6, -1, -0.1, { over: true }), box(5.4, 60.6, 1.8, 5, -1, -0.1, { over: true }), box(14.8, 65.2, 1, 0.8, 0, 0.9),
  ...LILIES.map(([x, z]) => box(x, z, 1.35, 1.35, -1, WATER + 0.12, { cat: true, over: true })),
  ...STALLS.map(([x, z]) => box(x, z, 2, 2.4, 0, 0.9)), ...STALLS.map(([x, z]) => box(x, z, 2.6, 3, 2.3, 2.75)), box(-2.75, 14.6, 0.24, 0.24, 0, 3.7), box(2.75, 14.6, 0.24, 0.24, 0, 3.7), box(0, 14.6, 5.6, 0.4, 3, 4.5),
  ...Array.from({ length: 12 }, (_, i) => box(33, 14.5 + i, 3.7, 1.02, -1, (i + 1) * 0.27, { over: true })), box(33, 48, 3.9, 44, 2.7, 3.24, { over: true }), box(31.2, 48, 0.16, 44, 3.2, 4.2), box(34.8, 48, 0.16, 44, 3.2, 4.2), box(33, 46, 3.6, 0.3, 3.2, 4.4 + 2),
  box(-6, 5, 5.4, 4, 0, 3.2), box(6.8, 9.6, 4.6, 5, 0, 3.4), box(-7.4, 13.5, 5, 5.4, 0, 3.4),
];
export const GATE = box(-20, 16.7, 0.4, 1.4, 0, 0.9);
export const EDGE = { x0: -47, x1: 47, z0: -31, z1: 74 };
export const MAP = [["library", 0, -21, "Library", "পাঠাগার"], ["stall", 12, 2, "Tea stall", "চায়ের দোকান"], ["sir", 26, -17, "Uttam Sir", "উত্তম স্যার"], ["garage", -20, 5, "Rickshaw garage", "রিকশার গ্যারেজ"], ["school", -28, -20, "Shimakhali High School", "সীমাখালী স্কুল"], ["pond", 22, 14, "Pond", "পুকুর"], ["banyan", -39, -2, "Banyan", "বটগাছ"], ["bamboo", 39, 4, "Bamboo", "বাঁশঝাড়"], ["ghat", 1, 29, "Chitra ghat", "চিত্রার ঘাট"], ["bazar", 0, 18.5, "Shimakhali Bazar", "সীমাখালী বাজার"], ["bridge", 33, 21, "Chitra bridge", "চিত্রা সেতু"], ["yard", -24, 17, "Pump yard", "পাম্পঘর"]];
