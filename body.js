// Walking, jumping and bumping into things.
import { SOLIDS, GATE, EDGE, WATER, ground } from "./places.js";
export const KIND = { girl: { r: 0.32, tall: 1.5, step: 0.42, speed: 4.6, jump: 5.2 }, cat: { r: 0.2, tall: 0.45, step: 0.38, speed: 5.4, jump: 7.6 } };
const G = 15;
export const makeBody = (kind, x, z) => ({ kind, x, z, y: Math.max(ground(x, z), -0.4), vy: 0, turn: Math.PI, pace: 0, air: false });
const list = (kind, gateShut) => { const a = SOLIDS.filter(s => !s.cat || kind === "cat"); return gateShut ? [...a, GATE] : a; };
const sets = {}; const solids = (kind, shut) => (sets[kind + shut] ||= list(kind, shut));
const over = (s, x, z, r) => x + r > s.x0 && x - r < s.x1 && z + r > s.z0 && z - r < s.z1;
export function floor(kind, x, z, y, shut) { const k = KIND[kind]; let g = ground(x, z); for (const s of solids(kind, shut)) if (over(s, x, z, k.r * 0.6) && s.y1 <= y + k.step + 0.01) g = Math.max(g, s.y1); return g; }
export function free(kind, x, z, y, shut) {
  const k = KIND[kind]; if (x < EDGE.x0 || x > EDGE.x1 || z < EDGE.z0 || z > EDGE.z1) return false; let dry = ground(x, z) > WATER - 0.12;
  for (const s of solids(kind, shut)) if (over(s, x, z, k.r)) { if (y + k.step < s.y1 && y + k.tall > s.y0) return false; if (s.over && over(s, x, z, 0) && s.y1 >= WATER - 0.05) dry = true; }
  return dry || y > WATER + 0.55;
}
/* One moment of movement. wx and wz are the wanted direction, up to length 1. */
export function move(b, wx, wz, jump, dt, shut = true) {
  const k = KIND[b.kind], len = Math.hypot(wx, wz); if (len > 1) { wx /= len; wz /= len; } const v = k.speed * Math.min(1, len); b.pace += (v - b.pace) * Math.min(1, dt * 12);
  if (len > 0.05) { const to = Math.atan2(wx, wz); let d = to - b.turn; d = Math.atan2(Math.sin(d), Math.cos(d)); b.turn += d * Math.min(1, dt * 12); const n = Math.max(1, Math.ceil((v * dt) / 0.12)), sx = (wx * k.speed * dt) / n, sz = (wz * k.speed * dt) / n; for (let i = 0; i < n; i++) { if (free(b.kind, b.x + sx, b.z, b.y, shut)) b.x += sx; if (free(b.kind, b.x, b.z + sz, b.y, shut)) b.z += sz; } }
  const g = floor(b.kind, b.x, b.z, b.y, shut); let hop = false; if (jump && !b.air) { b.vy = k.jump; b.air = true; hop = true; } b.vy -= G * dt; let y = b.y + b.vy * dt;
  if (b.vy > 0) for (const s of solids(b.kind, shut)) if (over(s, b.x, b.z, k.r * 0.8) && b.y + k.tall <= s.y0 + 0.02 && y + k.tall > s.y0) { y = s.y0 - k.tall; b.vy = 0; }
  if (y <= g || (!b.air && y - g < 0.3 && b.vy <= 0)) { if (y < g && g - y > 0.02 && !b.air) y = Math.min(g, b.y + dt * 6 + 0.001 > g ? g : b.y + dt * 6); else y = g; b.vy = 0; b.air = false; } else if (y - g > 0.05) b.air = true;
  if (g < WATER - 0.1 && y < WATER + 0.1) { b.wet = true; } else if (!b.air) { b.wet = false; b.safe = [b.x, b.z, y]; } if (b.wet && b.safe) { [b.x, b.z, y] = b.safe; b.vy = 0; b.air = false; b.wet = false; b.splash = true; }
  b.y = y; return hop;
}
