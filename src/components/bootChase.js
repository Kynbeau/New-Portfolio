import { drawFrame } from "./hudArt";
import { sprite } from "./sprites";

// Keep the four running strides under the shared upper body.
const legs = [
  ["..khhk.khhk....", ".kmkk...kmmk...", "kkk.....kkkk..."],
  ["...khhkhhk.....", "....kkhmkk.....", "....kmmk......."],
  ["...khhkhhk.....", "..khhk..kmk....", ".kmmk...kkk...."],
  ["....khhhk......", "...khkmkk......", "...kmmk........"],
];
const laptop = [
  "kkwwwwwwwwkk",
  "kwbbbbbbbbwk",
  "kwbbbCCbbbwk",
  "kwbbCbbCbbwk",
  "kwbbbCCbbbwk",
  "kwbbbbbbbbwk",
  "ttwwwwwwwwtt",
  "kkkkkkkkkkkk",
];
export function drawChase(c, p) {
  c.clearRect(0, 0, 256, 42);
  const step = Math.floor(p * 27);
  const snatch = 0.42;
  const chase = Math.max(0, (p - snatch) / (1 - snatch));
  const dive = Math.min(1, p / snatch);
  const x = 4 + 79 * dive + 115 * chase ** 1.35;
  const y = 28 - (step % 2);
  const vx = 182 - 82 * dive + 139 * chase;
  const vy = 3 + 13 * dive ** 2 - 11 * Math.sin(chase * Math.PI * 0.86);
  for (let i = 0; i < 4; i++) {
    c.fillStyle = i % 2 ? "#5dfed6" : "#9083ff";
    c.fillRect(
      Math.round(x - 2 - ((step * 3 + i * 7) % 17)),
      41 - (i % 3),
      3,
      1,
    );
  }
  drawFrame(c, "run", step % 2, x - 1, y - 2, 18);
  sprite(c, legs[step % 4], x, y + 11);
  drawFrame(c, "boss", step % 4, vx - 1, vy - 2, 18);
  sprite(c, laptop, p < snatch ? x + 13 : vx - 4, p < snatch ? y + 3 : vy + 13);
  if (Math.abs(p - snatch) < 0.06) {
    const spread = Math.abs(p - snatch) * 130 + 7;
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? "#fffbd9" : "#ffe05b";
      c.fillRect(
        Math.round(102 + spread * Math.cos((i * Math.PI) / 4)),
        Math.round(30 + spread * Math.sin((i * Math.PI) / 4)),
        2,
        2,
      );
    }
  }
}
