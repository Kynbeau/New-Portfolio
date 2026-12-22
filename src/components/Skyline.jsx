import { useEffect, useRef } from "react";
import { hero, sprite } from "./sprites";

function draw(c) {
  let seed = 702;
  const rand = (n) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  const sky = c.createLinearGradient(0, 0, 0, 149);
  ["#151338", "#39266d", "#7746af", "#e674ae", "#ffae80"].forEach((color, i) =>
    sky.addColorStop(i / 4, color),
  );
  box(0, 0, 320, 180, sky);
  for (let i = 0; i < 120; i++) {
    const x = rand(320),
      y = rand(100);
    box(x, y, 1, 1, "#ffeafa99");
    if (i % 11 === 0) {
      box(x - 1, y, 3, 1, "#fff6da");
      box(x, y - 2, 1, 5, "#fff6da");
    }
  }
  for (let i = -32; i <= 32; i++) {
    const w = Math.round(Math.sqrt(32 ** 2 - i * i));
    if (i < 9 || i % 5)
      box(216 - w, 63 + i, 2 * w, 1, i < 9 ? "#fff1b0" : "#ffc985");
  }
  for (let i = 0; i < 15; i++) {
    const x = rand(320),
      y = 39 + rand(66);
    for (let j = 0; j < 6; j++)
      box(x + rand(30), y + rand(5) * 2, 8 + rand(28), 2, "#ff9bc540");
  }
  for (let layer = 0; layer < 3; layer++) {
    for (let x = -4; x < 320;) {
      const w = 8 + rand(12) + layer * 3;
      const y = 96 + layer * 15 + rand(35) - (x > 263 ? 26 : 0);
      const wall = ["#84458c", "#472d75", "#211d49"][layer];
      box(x, y, w, 180 - y, wall);
      box(x + 3, y - 3, w - 7, 4, wall);
      box(x, y, 1, 180 - y, "#eb79aa77");
      if (rand(3) === 1) {
        box(x + 5, y - 14, 1, 13, wall);
        box(x + 5, y - 14, 1, 1, "#ff897c");
      }
      for (let j = y + 3; j < 180; j += 4)
        for (let k = x + 2; k < x + w - 2; k += 4)
          if (rand(3))
            box(
              k,
              j,
              2,
              2,
              layer === 0
                ? "#ffaca85e"
                : ["#6952ae", "#fb97ab", "#ffc383", "#67d9fe", "#55467c"][
                    rand(5)
                  ],
            );
      x += w + rand(3);
    }
  }
  const ink = "#100f26";
  for (let i = 0; i < 24; i++) {
    box(296 + i, 64 + Math.floor(14 * Math.sin(i / 38)), 1, 1, ink);
    box(296 + i, 64 + Math.floor(22 * Math.sin(i / 38)), 1, 1, ink);
  }
  box(296, 45, 4, 113, ink);
  for (const y of [54, 63, 70]) box(287, y, 22, 2, ink);
  for (let x = 150; x < 320; x += 23) box(x, 132, 2, 18, ink);
  box(150, 131, 170, 2, ink);
  box(150, 130, 170, 1, "#ff9db9");
  box(121, 149, 199, 31, ink);
  box(121, 149, 199, 2, "#cc83b7");
  box(121, 151, 199, 4, "#483562");
  for (let i = 0; i < 55; i++)
    box(123 + rand(196), 156 + rand(8) * 3, rand(11), 2, "#231b40");
  hero(c, 180, 92, 0, 3);
  sprite(
    c,
    [
      "...........kk",
      "k..k.......kk",
      "kkkk.......kk",
      "kyky.......kk",
      "kkkkk.....kk.",
      "khhhkk....kk.",
      "khhhkkk..kk..",
      "kkkkkkkkkk...",
    ],
    223,
    133,
    2,
  );
  // Floating code bubble.
  box(220, 91, 28, 18, ink);
  box(222, 93, 24, 14, "#fff2dd");
  box(224, 107, 5, 4, "#fff2dd");
  box(224, 111, 2, 2, "#fff2dd");
  sprite(
    c,
    ["..k...k.k..", ".k....k..k.", "k....k....k", ".k..k....k.", "..k.k...k.."],
    223,
    95,
    2,
  );
}

export default function Skyline() {
  const ref = useRef(null);
  useEffect(() => draw(ref.current.getContext("2d")), []);
  return <canvas ref={ref} width="320" height="180" aria-hidden="true" />;
}
