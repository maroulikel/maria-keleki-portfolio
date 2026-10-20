// One-off helper: rebuilds the three Workable screen images with both phones level.
// The background and its grid are generated from scratch (same 64.5px grid and soft fade as the Dion mockups),
// and the two phones are cut out of the originals and placed on it, the right one moved up to match the left one.
// Reads site/assets/workable-{1,3,4}.png (never modified), writes site/img/workable/workable-{1,3,4}.png.
//   node scripts/align-workable-phones.mjs
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';

const site = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const W = 2026, H = 1260, SHIFT = 84, PERIOD = 64.5;
// phone cut-outs (phone plus side buttons): [source x, source y, destination x, destination y]
const PW = 406, PH = 768, BODY = 185.5, HH = 382, RAD = 58;
const PHONES = [[573, 215, 573, 215], [1043, 300, 1043, 300 - SHIFT]];
// where the grid lines sit in the originals, and how the grid fades out from the middle
const GRID = { x0: 369.5, y0: 303.5, cx: 1013, cy: 645, rx: 800, ry: 560, t: 0.3 };
// light screens: dark lines on #ededed; teal screen: pale lines on the brand green
const THEMES = {
  1: { bg: [0, 117, 106], line: [255, 255, 255], alpha: 0.13 },
  3: { bg: [237, 237, 237], line: [0, 0, 0], alpha: 0.07 },
  4: { bg: [237, 237, 237], line: [0, 0, 0], alpha: 0.07 }
};

mkdirSync(join(site, 'img', 'workable'), { recursive: true });
const decode = (file) => execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1 << 28 });
const encode = (buf, file) => execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', W + 'x' + H, '-i', '-', '-frames:v', '1', file], { input: buf, maxBuffer: 1 << 28 });

// 1px line coverage of a pixel centre at distance from the nearest line centre
const lineCover = (v, start) => {
  const m = (((v + 0.5 - start) % PERIOD) + PERIOD) % PERIOD;
  const d = Math.min(m, PERIOD - m);
  return Math.max(0, 1 - d);
};

for (const n of [1, 3, 4]) {
  const src = decode(join(site, 'assets', `workable-${n}.png`));
  const th = THEMES[n];
  const out = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) {
    const cy = lineCover(y, GRID.y0);
    for (let x = 0; x < W; x++) {
      const d = Math.hypot((x - GRID.cx) / GRID.rx, (y - GRID.cy) / GRID.ry);
      const fade = Math.min(1, Math.max(0, (1 - d) / (1 - GRID.t)));
      const a = th.alpha * fade * Math.max(cy, lineCover(x, GRID.x0));
      for (let c = 0; c < 3; c++) out[(y * W + x) * 3 + c] = Math.round(th.bg[c] * (1 - a) + th.line[c] * a);
    }
  }
  for (const [sx, sy, dx, dy] of PHONES) {
    for (let j = 0; j < PH; j++) for (let i = 0; i < PW; i++) {
      const ax = Math.abs(i - PW / 2);
      const mx = Math.max(Math.min(ax, BODY) - (BODY - RAD), 0), my = Math.max(Math.abs(j - PH / 2) - (HH - RAD), 0);
      let a = Math.min(1, Math.max(0, 0.5 - (Math.hypot(mx, my) - RAD)));
      if (ax > BODY && a > 0) {
        // beside the phone body: keep only the darker side buttons, never the old grid lines
        const o = ((sy + j) * W + sx + i) * 3;
        const lum = 0.3 * src[o] + 0.59 * src[o + 1] + 0.11 * src[o + 2];
        const bgLum = 0.3 * th.bg[0] + 0.59 * th.bg[1] + 0.11 * th.bg[2];
        a = lum < bgLum - 25 && ax < BODY + 14 ? 1 : 0;
      }
      if (a <= 0) continue;
      for (let c = 0; c < 3; c++) {
        const o = ((dy + j) * W + dx + i) * 3 + c;
        out[o] = Math.round(out[o] * (1 - a) + src[((sy + j) * W + sx + i) * 3 + c] * a);
      }
    }
  }
  encode(out, join(site, 'img', 'workable', `workable-${n}.png`));
  console.log('wrote workable-' + n + '.png');
}
