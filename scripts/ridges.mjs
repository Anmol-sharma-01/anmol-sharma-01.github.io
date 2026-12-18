import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
let seed = 95;
const rand = () =>
  (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
let paths = '',
  grains = '',
  stars = '';
function draw(points, level) {
  const mapped = points.map(([x, y]) => [
    x +
      6 * Math.sin(y / 45) +
      3 * Math.sin((y + x) / 29) +
      2 * Math.sin(x / 20),
    y + 3 * Math.sin(x / 24) + 3 * Math.sin((x - y) / 37),
  ]);
  let p = mapped[0],
    path = '',
    gap = 0;
  for (const [x, y] of mapped) {
    if (Math.hypot(x - p[0], y - p[1]) < 2.65) continue;
    p = [x, y];
    const r = Math.hypot(x / 191, (y + 2) / 236);
    let opacity = Math.max(0, Math.min(1, (1.055 - r) * 7.8));
    if (rand() < 0.012) gap = 2 + Math.floor(rand() * 8);
    if (r > 0.82 && rand() < (r - 0.82) * 0.85) gap = 1;
    if (gap > 0) {
      gap--;
      opacity = 0;
    }
    if (r < 1.06 && rand() < 0.12 + 0.68 * r ** 4) {
      const t = rand() ** 2 * 145;
      stars +=
        '<circle cx="' +
        (x + t * (rand() - 0.52)).toFixed(1) +
        '" cy="' +
        (y + t * (rand() - 0.4)).toFixed(1) +
        '" r="' +
        (rand() * 1.38 + 0.32).toFixed(1) +
        '" opacity="' +
        (0.31 + rand() * 0.65).toFixed(2) +
        '"/>';
    }
    if (!opacity) {
      path += ' ';
      continue;
    }
    const X = x.toFixed(1),
      Y = y.toFixed(1);
    path += (!path || path.endsWith(' ') ? 'M' : 'L') + X + ' ' + Y;
    const radius = (1.12 + rand() * 0.72) * (0.75 + 0.25 * opacity);
    grains +=
      '<circle cx="' +
      X +
      '" cy="' +
      Y +
      '" r="' +
      radius.toFixed(1) +
      '" opacity="' +
      (opacity * (0.65 + rand() * 0.35)).toFixed(2) +
      '"/>';
  }
  paths +=
    '<path d="' +
    path.trim() +
    '" stroke-width="' +
    (2.3 + rand() * 1.6).toFixed(1) +
    '" opacity="' +
    (0.35 + rand() * 0.45).toFixed(2) +
    '"/>';
}
function contour(guide) {
  const pts = [guide[0]];
  for (let k = 1; k < guide.length; k += 3)
    for (let n = 1; n <= 200; n++) {
      const t = n / 200,
        s = 1 - t;
      pts.push(
        [0, 1].map(
          (i) =>
            s ** 3 * guide[k - 1][i] +
            3 * s * s * t * guide[k][i] +
            3 * s * t * t * guide[k + 1][i] +
            t ** 3 * guide[k + 2][i],
        ),
      );
    }
  draw(pts);
}
function blend(a, b, t) {
  return a.map(([x, y], i) => [
    x * (1 - t) + b[i][0] * t,
    y * (1 - t) + b[i][1] * t,
  ]);
}
// Ulnar loop, delta and outer mantle
const loop = [
  [123, 232],
  [99, 165],
  [-30, 79],
  [-26, -27],
  [-24, -51],
  [-12, -54],
  [-12, -28],
  [-12, 69],
  [110, 160],
  [138, 229],
];
const ridge = [
  [-75, 233],
  [-52, 160],
  [-140, 124],
  [-140, -32],
  [-140, -224],
  [115, -241],
  [115, -40],
  [115, 60],
  [183, 96],
  [215, 135],
];
const outer = [
  [-193, 203],
  [-165, 96],
  [-225, 85],
  [-220, -39],
  [-211, -323],
  [207, -348],
  [211, -46],
  [212, 28],
  [236, 63],
  [267, 95],
];
for (let i = 0; i < 17; i++) contour(blend(loop, ridge, i / 17));
for (let i = 0; i <= 10; i++) contour(blend(ridge, outer, i / 10));
let svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -290 680 580" width="680" height="580"><defs><linearGradient id="ink" x1="12%" y1="10%" x2="88%" y2="75%"><stop stop-color="#68f6ff"/><stop offset=".35" stop-color="#50bbff"/><stop offset=".67" stop-color="#906bff"/><stop offset="1" stop-color="#da8dff"/></linearGradient><radialGradient id="fade"><stop offset=".78" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><mask id="fall"><ellipse rx="214" ry="254" fill="url(#fade)"/></mask></defs><g transform="rotate(32) scale(.87 1.05)"><g fill="none" stroke="url(#ink)" stroke-linecap="round" stroke-linejoin="round" mask="url(#fall)">' +
  paths +
  '</g><g fill="url(#ink)">' +
  grains +
  stars +
  '</g></g></svg>';
const src = Buffer.from(svg);
const layer = () => sharp(src, { density: 180 });
const glow = await layer().blur(7).png().toBuffer();
await layer()
  .composite([{ input: glow, blend: 'dest-over' }])
  .webp({ quality: 93, alphaQuality: 94 })
  .toFile('public/images/ridges.webp');
// Serve pre-encoded display sizes without rebuilding geometry on the visitor's device.
for (const width of [640, 1020]) {
  await sharp('public/images/ridges.webp')
    .resize(width)
    .webp({ quality: 85, alphaQuality: 78, effort: 6 })
    .toFile('public/images/print-' + width + '.webp');
}
