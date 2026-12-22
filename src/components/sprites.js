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

export const virus = [
  "..rr........rr..",
  "..prr......rrp..",
  "....rrrrrrrr....",
  "rr.rrpppprrrr.rr",
  ".rrrprrrrrrrdrr.",
  "..rkkkrrrrkkkd..",
  "..rrkwkrrkwkrd..",
  "rrdrkkkrrkkkrdrr",
  "..drrrrrrrrrdd..",
  "..rddrkkkkrddr..",
  ".rr.dddddddd.rr.",
  "rr..rr....rr..rr",
  "....r......r....",
];

// The head leads the torso, with both boots tucked behind the thruster.
const flightPose = [
  "......kk..kk....",
  "....kJHHkkHHkk..",
  "...kJHHHHHHHHkk.",
  "..kkHHHHHHHHHHkk",
  "...kHkkHkkHkkk..",
  "...kkHkfkkfffk..",
  "...kCkkfwwkkwkk.",
  "..kkCksfkkmkmmk.",
  ".kkvkkkssffsfk..",
  "kCCkbvvvvvvkk...",
  "kCtkvbvvbbbk....",
  "kCtkbvbkbvmk....",
  "kttkbbkvvvvksk..",
  ".kkkbbbksskkkk..",
  "...ktttkkkk.....",
  "..khhhhhhkk.....",
  "kmhkkkhhhk......",
  "kkk.kmmkk.......",
  "....kkk.........",
];
const patch = [
  "kkkkkkkkk",
  "kwkwkkwkk",
  "kwkwkwkwk",
  "kwwkkwwwk",
  "kwkwkwkwk",
  "kwkwkwkwk",
];

export function flyingHero(c, x, y, scale, ms, boost = 0) {
  const tick = Math.floor(ms / 80);
  const length = scale * (3 + boost * 2) + ((tick * 7) % 5);
  c.save();
  c.translate(Math.round(x), Math.round(y));
  c.fillStyle = intro.colors.flame;
  c.shadowColor = intro.colors.flame;
  c.shadowBlur = scale * 2;
  const nozzle = 13 * scale;
  // A stepped exhaust cone points away from the direction of travel.
  for (let i = 0; i < length; i++) {
    const width = Math.ceil((1 - i / length) * scale * 1.8);
    const dx = Math.round(scale - i * (0.65 + boost));
    c.fillStyle = intro.colors.flame;
    c.fillRect(dx, nozzle + i, width, 1);
    if (i < length * 0.6) {
      c.fillStyle = "#edffff";
      c.fillRect(dx + 1, nozzle + i, 1, 1);
    }
  }
  c.shadowBlur = 0;
  c.fillStyle = intro.colors.flame;
  for (let i = 0; i < 8; i++) {
    const age = (ms / (430 + 29 * i) + i * 0.381) % 1;
    const sparkX =
      scale - (3 + boost * 4 + age * (5 + (i % 4) + boost * 8)) * scale;
    const sparkY = nozzle + (2 + age * (3 + ((i * 5) % 7))) * scale;
    c.globalAlpha = 1 - age;
    const size = age < 0.4 ? 2 : 1;
    c.fillRect(Math.round(sparkX), Math.round(sparkY), size, size);
  }
  c.globalAlpha = 1;
  sprite(c, flightPose, 0, 0, scale);
  sprite(c, patch, 7 * scale, 10 * scale);
  c.restore();
}
