import type { RefObject } from "react";
const { sin, cos } = Math,
  tau = Math.PI * 2;
type Particle = {
  x: number;
  y: number;
  z: number;
  t: number;
  u: number;
  light: number;
  weight: number;
  rough: boolean;
  col: number;
  sz: number;
};
type Knot = ReturnType<typeof makeKnot>;
export type RendererProps = {
  knot: Knot;
  dark: boolean;
  playing: boolean;
  clock: RefObject<number>;
  pointer: RefObject<{ x: number; y: number }>;
};
// Sample a tube in the moving normal frame of a trefoil. A fixed seed keeps
// particles in place when switching renderers, screen sizes and themes.
export function makeKnot() {
  let seed = 32543;
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const particles: Particle[] = [],
    dust: number[][] = [];
  function point(
    t: number,
    u: number,
    offset: number,
    weight: number,
    rough: boolean,
  ) {
    const s = sin(t),
      c = cos(t),
      s2 = sin(2 * t),
      c2 = cos(2 * t),
      s3 = sin(3 * t),
      c3 = cos(3 * t);
    const dx = c + 4 * c2,
      dy = -s + 4 * s2,
      dz = -3.68 * c3,
      d = Math.hypot(dx, dy),
      len = Math.hypot(d, dz);
    const angle = u + 1.8 * s3 + t * 2;
    const radius =
      (0.72 + 0.14 * sin(3 * t + 0.5) + 0.052 * cos(5 * u + t * 6)) *
      (1 + offset);
    const a = cos(angle) * radius,
      b = sin(angle) * radius;
    const nx = -dy / d,
      ny = dx / d;
    let x = s + 2 * s2 + a * nx - (b * ny * dz) / len,
      y = c - 2 * c2 + a * ny + (b * nx * dz) / len,
      z = -1.23 * s3 + (b * d) / len;
    const light = 0.6 + 0.4 * cos(3 * u + 2 * t);
    const tone = 0.55 + 0.3 * cos(t * 2 + 0.6) + 0.15 * sin(u + t * 4);
    const col = tone > 0.78 ? 0 : tone > 0.52 ? 1 : tone > 0.26 ? 2 : 3;
    particles.push({
      x,
      y,
      z,
      t,
      u,
      light,
      weight,
      rough,
      col,
      sz: 0.54 + rand() * 0.58,
    });
  }
  for (let j = 0; j < 102; j++) {
    const u = (tau * j) / 102;
    for (let i = 0; i < 430; i++) {
      const t = (tau * (i + 0.37 * rand() + j * 0.32)) / 430;
      point(t, u, (rand() - 0.5) * 0.027, 0.45 + rand() * 0.55, false);
    }
  }
  for (let i = 0; i < 8200; i++)
    point(
      rand() * tau,
      rand() * tau,
      (rand() - 0.29) ** 3 * 4.3,
      0.18 + rand() * 0.7,
      true,
    );
  for (let i = 0; i < 1100; i++)
    dust.push([rand() - 0.5, rand() - 0.5, rand(), rand() * 6]);
  particles.sort((a, b) => a.col - b.col);
  return { particles, dust };
}
const palettes = [
  ["#f6efff", "#d3baff", "#9983ff", "#7297ff"],
  ["#5c1aba", "#6c32ed", "#504bea", "#1a54d1"],
];
export function paint(
  ctx: CanvasRenderingContext2D,
  { particles, dust }: Knot,
  dark: boolean,
  time: number,
  { x: mx, y: my }: { x: number; y: number },
) {
  const w = ctx.canvas.clientWidth,
    h = ctx.canvas.clientHeight;
  if (!w || !h) return;
  const scale = Math.min(w / 8.1, h / 8.45),
    colors = palettes[dark ? 0 : 1];
  const angle = -0.34 + 0.1 * sin(time * 0.4) + mx * 0.18,
    ax = 0.19 + 0.14 * sin(time * 0.32) + my * 0.35,
    ay = -0.18 + 0.18 * sin(time * 0.28) + mx * 0.3;
  const ca = cos(angle),
    sa = sin(angle),
    cx = cos(ax),
    sx = sin(ax),
    cy = cos(ay),
    sy = sin(ay);
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w * 0.504, h * 0.501);
  ctx.fillStyle = dark ? "#bca0ff" : "#6530d3";
  for (const [x, y, v, b] of dust) {
    const f = (1 - 4 * x * x) * (1 - 4 * y * y);
    ctx.globalAlpha = Math.max(0, f * (0.3 + 0.24 * sin(time + b)) * v);
    const size = (1 + v) * scale * 0.011;
    ctx.fillRect(
      x * w + 4 * sin(time * 0.2 + b),
      y * h + 5 * cos(time * 0.23 + b),
      size,
      size,
    );
  }
  ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
  let prev = -1;
  for (let i = 0; i < particles.length; i += 2) {
    const p = particles[i];
    const v = p.x * cy + p.z * sy,
      z = p.z * cy - p.x * sy,
      q = p.y * cx - z * sx,
      depth = z * cx + p.y * sx;
    const k = scale * (1 + depth * 0.042);
    const x = (v * ca - q * sa) * k,
      y = (q * ca + v * sa) * k;
    const pulse = 0.81 + 0.19 * cos(7 * p.t + 3 * p.u - time * 1.36);
    const glow = (0.36 + 0.64 * p.light) * p.weight * pulse;
    const intensity = 0.6 + 0.19 * depth;
    const size = Math.max(
      0.75,
      scale * 0.026 * p.sz * (1.05 + depth * 0.12) * (p.rough ? 1.22 : 1),
    );
    if (prev !== p.col) {
      prev = p.col;
      ctx.fillStyle = colors[prev];
    }
    ctx.globalAlpha = Math.min(0.99, glow * intensity * (dark ? 1.54 : 1.55));
    ctx.fillRect(x, y, size, size);
  }
  ctx.restore();
}
