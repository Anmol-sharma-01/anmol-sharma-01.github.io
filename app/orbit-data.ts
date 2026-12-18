// Orthographic scene coordinates, with the visible surface facing +Z.
export type Cloud = { xyz: Float32Array; style: Float32Array };
export type Steering = {
  x: number;
  y: number;
  angle: number;
  dragging: boolean;
  time: number;
};
export type Scene = {
  cloud: Cloud;
  globe: boolean;
  light: boolean;
  paused: boolean;
  steering: Steering;
};
const rad = Math.PI / 180;
function sphere(lat: number, lon: number) {
  const a = lat * rad,
    b = lon * rad;
  return [Math.sin(b) * Math.cos(a), Math.sin(a), Math.cos(b) * Math.cos(a)];
}
export async function earth() {
  const response = await fetch('/land.txt');
  if (!response.ok) throw Error('Map unavailable');
  const mask = atob(await response.text());
  const xyz: number[] = [],
    style: number[] = [];
  // Resample near the poles to keep spacing between the dots consistent.
  for (let j = 6; j < 180; j++) {
    const lat = j - 89.5,
      n = Math.round(310 * Math.cos(lat * rad));
    for (let i = 0; i < n; i++) {
      const lon = ((i + 0.5) * 360) / n;
      const k = j * 360 + Math.floor(lon);
      if (mask.charCodeAt(k >> 3) & (1 << (k % 8))) {
        xyz.push(...sphere(lat, lon - 180).map((v) => v * 0.78));
        style.push(0.92, 2.25, 0);
      }
    }
  }
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 180; j++) {
      xyz.push(...sphere(j - 90, i * 30).map((v) => v * 0.78));
      style.push(0.37, 1, 0);
      if (i % 2 === 0) {
        xyz.push(...sphere(i * 15 - 60, 2 * j).map((v) => v * 0.78));
        style.push(0.37, 1, 0);
      }
    }
  // Illustrative connections from southern Ontario, with no live network data.
  const start = sphere(43.45, -80.5);
  const cities = [
    [51, -0.1],
    [37, -122],
    [48, 2],
    [-23, -46],
    [36, 140],
    [28, 77],
    [6, 3],
    [-33, 151],
    [52, 13],
  ];
  cities.forEach(([lat, lon], idx) => {
    const end = sphere(lat, lon),
      angle = Math.acos(start.reduce((s, v, i) => s + v * end[i], 0));
    for (let i = 0; i <= 130; i++) {
      const t = i / 130,
        reach =
          (0.785 + (0.11 + (idx % 3) * 0.04) * Math.sin(Math.PI * t)) /
          Math.sin(angle);
      xyz.push(
        ...start.map(
          (v, n) =>
            (v * Math.sin((1 - t) * angle) + end[n] * Math.sin(t * angle)) *
            reach,
        ),
      );
      style.push(0.8, i === 130 || i === 0 ? 6 : 1.45, 1 + t + idx * 0.27);
    }
  });
  return { xyz: new Float32Array(xyz), style: new Float32Array(style) };
}

// Sample the existing print as a height map for a curved cloud of luminous ridges.
export async function ridges() {
  const image = new Image();
  image.src = '/images/ridges.webp';
  await image.decode();
  const c = document.createElement('canvas'),
    w = (c.width = 580),
    h = (c.height = 494);
  const ctx = c.getContext('2d')!;
  ctx.drawImage(image, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const xyz: number[] = [],
    style: number[] = [];
  for (let i = 0; i < w * h; i++) {
    const ink = pixels[i * 4 + 3] / 255;
    if (ink < 0.09) continue;
    const x = ((i % w) / w - 0.5) * 2.23,
      y = (0.5 - Math.floor(i / w) / h) * 1.9;
    const r =
      (x * 0.92 - y * 0.39) ** 2 * 2.65 + (x * 0.39 + y * 0.92) ** 2 * 1.35;
    const z = 0.45 * Math.sqrt(Math.max(0, 1 - r)) - 0.29 + ink * 0.032;
    xyz.push(x, y, z);
    style.push(Math.pow(ink, 0.78), 1.74, 0);
  }
  return { xyz: new Float32Array(xyz), style: new Float32Array(style) };
}
export function rotation(s: Steering, globe: boolean) {
  return globe
    ? [0.32 + s.y * 0.35, 1.02 + s.angle + s.time * 0.095]
    : [
        s.y * 0.24 + Math.sin(s.time * 0.74) * 0.045,
        s.x * 0.36 + Math.sin(s.time * 0.63) * 0.12,
      ];
}
