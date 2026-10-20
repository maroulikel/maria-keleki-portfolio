// One-off helper: moves the right-hand phone in the Workable screens up so both phones sit level.
// The grid behind the old phone position is rebuilt from the grid just outside it, so it stays continuous.
// Reads site/assets/workable-{1,3,4}.png (never modified), writes site/img/workable/workable-{1,3,4}.png.
//   node scripts/align-workable-phones.mjs
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';

const site = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const W = 2026, H = 1260, SHIFT = 84;
// rebuilt background rectangle (covers the old and the new phone position)
const RX0 = 1040, RX1 = 1455, RY0 = 205, RY1 = 1090;
// phone cut-out (with its side buttons): crop box and rounded-rect mask
const PX = 1043, PY = 300, PW = 406, PH = 768, HW = 201, HH = 382, RAD = 48;

mkdirSync(join(site, 'img', 'workable'), { recursive: true });

function decode(file) {
  return execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1 << 28 });
}
function encode(buf, file) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', W + 'x' + H, '-i', '-', '-frames:v', '1', file], { input: buf, maxBuffer: 1 << 28 });
}

for (const n of [1, 3, 4]) {
  const src = decode(join(site, 'assets', `workable-${n}.png`));
  const out = Buffer.from(src);
  const at = (x, y, c) => src[(y * W + x) * 3 + c];
  const base = [at(40, 40, 0), at(40, 40, 1), at(40, 40, 2)];
  // the value closest to the plain background among a few samples, so a crossing line does not leak in
  const calm = (list, c) => list.reduce((best, v) => (Math.abs(v - base[c]) < Math.abs(best - base[c]) ? v : best), list[0]);

  // horizontal grid lines: deviation per row, from just left and just right of the rectangle
  const devL = [], devR = [];
  for (let y = RY0; y <= RY1; y++) {
    devL[y] = [0, 1, 2].map((c) => calm(Array.from({ length: 9 }, (_, i) => at(RX0 - 2 - i, y, c)), c) - base[c]);
    devR[y] = [0, 1, 2].map((c) => calm(Array.from({ length: 9 }, (_, i) => at(RX1 + 2 + i, y, c)), c) - base[c]);
  }
  // vertical grid lines: deviation per column, from just above and just below
  const devT = [], devB = [];
  for (let x = RX0; x <= RX1; x++) {
    devT[x] = [0, 1, 2].map((c) => calm(Array.from({ length: 9 }, (_, i) => at(x, RY0 - 2 - i, c)), c) - base[c]);
    devB[x] = [0, 1, 2].map((c) => calm(Array.from({ length: 9 }, (_, i) => at(x, RY1 + 2 + i, c)), c) - base[c]);
  }
  const bgAt = (x, y, c) => {
    const tx = (x - RX0) / (RX1 - RX0), ty = (y - RY0) / (RY1 - RY0);
    const h = devL[y][c] * (1 - tx) + devR[y][c] * tx;
    const v = devT[x][c] * (1 - ty) + devB[x][c] * ty;
    return base[c] + (Math.abs(h) >= Math.abs(v) ? h : v);
  };
  // 1) rebuild the background rectangle
  for (let y = RY0; y <= RY1; y++) for (let x = RX0; x <= RX1; x++) for (let c = 0; c < 3; c++) out[(y * W + x) * 3 + c] = Math.round(bgAt(x, y, c));
  // 2) put the phone back, higher, through a soft rounded mask
  for (let j = 0; j < PH; j++) for (let i = 0; i < PW; i++) {
    const dx = Math.max(Math.abs(i - (PW / 2 - 0.5 + 0.5)) - (HW - RAD), 0), dy = Math.max(Math.abs(j - PH / 2) - (HH - RAD), 0);
    const a = Math.min(1, Math.max(0, 0.5 - (Math.hypot(dx, dy) - RAD)));
    if (a <= 0) continue;
    const x = PX + i, y = PY + j - SHIFT;
    for (let c = 0; c < 3; c++) {
      const o = (y * W + x) * 3 + c;
      out[o] = Math.round(out[o] * (1 - a) + at(PX + i, PY + j, c) * a);
    }
  }
  encode(out, join(site, 'img', 'workable', `workable-${n}.png`));
  console.log('wrote workable-' + n + '.png');
}
