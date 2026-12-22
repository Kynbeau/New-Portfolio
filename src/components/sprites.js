import { drawFrame, palette } from "./hudArt";
import { intro } from "../introConfig";
const colors = {
  H: intro.colors.hair,
  J: intro.colors.hairLight,
  C: intro.colors.flame,
  k: "#100e29",
  h: "#28203e",
  j: "#493269",
  s: "#faad74",
  f: "#ffda9c",
  b: "#5443bd",
  v: "#957aff",
  w: "#fffcea",
  m: "#54ffda",
  t: "#0daba4",
  r: intro.colors.danger,
  p: "#ff91af",
  d: "#891656",
  y: "#ffbf48",
};

export function sprite(ctx, rows, x, y, scale = 1) {
  rows.forEach((row, i) =>
    [...row].forEach((pixel, j) => {
      if (!colors[pixel]) return;
      ctx.fillStyle = colors[pixel];
      ctx.fillRect(
        Math.round(x) + j * scale,
        Math.round(y) + i * scale,
        scale,
        scale,
      );
    }),
  );
}

export function flyingHero(c, x, y, scale, ms, boost = 0, pose = "idle") {
  const size = scale * 20;
  const left = x - scale * 2;
  const tick = Math.floor(ms / (pose === "fire" ? 55 : 130));
  const frame = tick % (pose === "idle" ? 4 : 2);
  c.save();
  c.fillStyle = palette.cyan;
  for (let i = 0; i < 8; i++) {
    const age = (ms / (430 + 29 * i) + i * 0.381) % 1;
    c.globalAlpha = 1 - age;
    const dx = left + scale * (2 - age * (4 + (i % 4) + boost * 10));
    const dy = y + scale * (14 + age * (4 + (i % 6)));
    c.fillRect(Math.round(dx), Math.round(dy), age < 0.4 ? 1.5 : 1, 1);
  }
  c.restore();
  drawFrame(c, pose, frame, left, y, size);
}
