// Each pose is rasterized once on a 64 x 64 grid, then reused as a bitmap.
export const palette = {
  ink: "#090b21",
  black: "#101327",
  hair: "#222654",
  rim: "#5153a2",
  shadow: "#33256c",
  violet: "#6844ba",
  lilac: "#ad89ff",
  teal: "#136e9b",
  cyan: "#36f4ff",
  ice: "#e9ffff",
  gold: "#edaa76",
  cream: "#ffe69f",
  rose: "#ff398c",
  wine: "#93195f",
  lime: "#92ff64",
};
const p = palette;
const cache = new Map();
function pixels(c) {
  function box(color, x, y, w = 1, h = 1) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  // Fill between integer intersections to avoid antialiased edges.
  function poly(color, ...pts) {
    const ys = pts.filter((_, i) => i % 2);
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      const xs = [];
      for (let i = 0, j = pts.length - 2; i < pts.length; j = i, i += 2) {
        const a = pts[i + 1],
          b = pts[j + 1];
        if (a > y !== b > y)
          xs.push(Math.round(pts[i] + ((pts[j] - pts[i]) * (y - a)) / (b - a)));
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k < xs.length; k += 2)
        box(color, xs[k], y, Math.max(1, xs[k + 1] - xs[k]));
    }
  }
  function dots(color, x, y, w, h) {
    for (let j = 0; j < h; j++)
      for (let i = j % 2; i < w; i += 2) box(color, x + i, y + j);
  }
  return { box, poly, dots };
}
function hero(c, pose, f) {
  const { box: b, poly: q, dots: d } = pixels(c);
  const flex = f % 2;
  // Bent knees, split soles and reflective tape
  c.save();
  c.translate(0, flex);
  q(
    p.black,
    21,
    41,
    37,
    42,
    35,
    52,
    30,
    56,
    23,
    54,
    16,
    51,
    10,
    56,
    8,
    52,
    12,
    45,
  );
  q(p.hair, 21, 46, 31, 46, 28, 50, 22, 49, 16, 48, 14, 51, 11, 50, 14, 46);
  q(p.rim, 30, 47, 36, 47, 33, 51, 28, 51);
  b(p.cyan, 10, 51, 5, 2);
  b(p.cyan, 24, 53, 7, 2);
  b(p.ice, 25, 53, 3);
  b(p.ink, 19, 48, 2, 3);
  b(p.lilac, 32, 50, 2);
  c.restore();
  if (pose !== "run") {
    // Closed notebook with hinge, diagonal harness and status LEDs
    q(p.black, 8, 20, 10, 18, 21, 18, 22, 43, 8, 42);
    b(p.rim, 9, 19, 12, 19);
    b(p.hair, 10, 20, 10, 17);
    b(p.lilac, 9, 19, 10);
    b(p.cyan, 9, 20, 1, 9);
    b(p.ice, 12, 23, 5, 2);
    b(p.cyan, 14, 22, 1, 4);
    b(p.rose, 17, 26);
    b(p.ink, 13, 37, 9, 2);
    q(p.ink, 9, 24, 9, 22, 23, 32, 22, 35);
    // Jetpack turbine and angled nozzle
    q(p.ink, 6, 32, 10, 28, 16, 29, 15, 40, 11, 45, 4, 42);
    b(p.teal, 7, 32, 7, 8);
    b(p.cyan, 8, 31, 5, 7);
    b(p.ice, 9, 31, 2, 6);
    b(p.black, 6, 38, 8, 2);
    b(p.lilac, 7, 38, 6);
    b(p.rose, 12, 39);
    q(p.cyan, 6, 40, 13, 42, 11, 45, 4, 43);
    b(p.ice, 6, 42, 4);
  }
  // Hood, zipper and folded sleeve
  q(p.shadow, 18, 28, 34, 26, 43, 32, 40, 47, 35, 49, 17, 46, 20, 38, 16, 34);
  q(p.violet, 19, 28, 36, 30, 42, 34, 37, 44, 26, 45, 21, 40, 23, 36, 17, 33);
  q(p.lilac, 17, 30, 21, 27, 32, 29, 37, 33, 25, 32, 21, 34);
  d(p.shadow, 21, 34, 5, 5);
  b(p.cyan, 18, 32, 2, 2);
  b(p.ink, 36, 34, 2, 12);
  b(p.ice, 36, 34, 1, 6);
  b(p.ink, 19, 44, 18, 2);
  b(p.cyan, 22, 44, 9);
  b(p.rose, 33, 44, 3);
  q(p.ink, 23, 34, 27, 38, 22, 44, 16, 43, 17, 39);
  b(p.violet, 19, 38, 5, 3);
  b(p.lilac, 20, 37, 4);
  b(p.cyan, 18, 41, 4);
  // KA patch
  b(p.ink, 25, 34, 10, 8);
  ["10100110", "11001001", "10001111", "11001001", "10101001"].forEach(
    (row, j) =>
      [...row].forEach((v, i) => {
        if (v === "1") b(p.ice, 26 + i, 35 + j);
      }),
  );
  // Face and swept black hair
  c.save();
  c.translate(0, pose === "charge" ? flex : 0);
  q(p.gold, 27, 16, 50, 14, 51, 23, 48, 29, 42, 31, 31, 29, 27, 24);
  q(p.cream, 32, 18, 49, 16, 50, 23, 47, 28, 37, 29, 33, 26);
  q(
    p.black,
    18,
    24,
    21,
    19,
    16,
    19,
    21,
    14,
    18,
    12,
    25,
    10,
    23,
    6,
    32,
    8,
    36,
    3,
    38,
    7,
    45,
    4,
    44,
    8,
    51,
    7,
    49,
    11,
    55,
    16,
    50,
    16,
    52,
    20,
    45,
    17,
    42,
    20,
    41,
    16,
    34,
    21,
    35,
    17,
    29,
    23,
    27,
    28,
  );
  q(
    p.hair,
    20,
    16,
    29,
    10,
    27,
    9,
    34,
    10,
    36,
    7,
    36,
    10,
    42,
    8,
    39,
    12,
    47,
    10,
    50,
    14,
    42,
    12,
    34,
    15,
    36,
    12,
    26,
    18,
  );
  q(p.teal, 20, 15, 27, 11, 32, 11, 24, 15, 22, 18);
  b(p.cyan, 23, 13, 5);
  b(p.ice, 27, 12, 4);
  b(p.cyan, 32, 11, 3);
  b(p.cyan, 21, 15, 3);
  b(p.rim, 42, 10, 3);
  b(p.rose, 48, 12, 2);
  // Eye shield and headset boom
  b(p.ink, 30, 20, 22, 5);
  b(p.teal, 35, 21, 9, 3);
  b(p.teal, 46, 21, 5, 3);
  b(p.ice, 36, 21, 4);
  b(p.cyan, 40, 21, 2, 3);
  b(p.cyan, 48, 21, 2, 3);
  b(p.ice, 46, 21, 2);
  b(p.gold, 43, 25, 2);
  b(p.ink, 43, 27, 4);
  b(p.rim, 26, 15, 3, 5);
  b(p.ink, 22, 18, 10, 9);
  b(p.violet, 23, 19, 8, 7);
  b(p.cyan, 24, 20, 6, 5);
  b(p.hair, 25, 21, 4, 3);
  b(p.ice, 25, 20, 3);
  b(p.ink, 29, 25, 4, 2);
  b(p.ink, 32, 27, 6);
  b(p.ink, 37, 26, 3, 3);
  b(p.rose, 38, 27);
  c.restore();
  // Arm silhouettes have separate charge, recoil and fist-up frames.
  c.save();
  if (pose === "victory") {
    c.translate(0, -flex * 2);
    q(p.ink, 38, 33, 47, 33, 53, 27, 54, 22, 61, 23, 59, 33, 49, 42, 39, 40);
    q(p.violet, 40, 34, 49, 34, 54, 28, 58, 30, 48, 40, 39, 38);
    b(p.cyan, 53, 26, 6, 2);
    b(p.cream, 54, 21, 6, 4);
    b(p.gold, 55, 24, 4, 2);
    b(p.ice, 55, 21, 4);
  } else {
    const fire = pose === "fire",
      charge = pose === "charge";
    c.translate(fire ? -flex * 2 : 0, charge ? -flex : 0);
    const x = fire ? 55 : charge ? 49 : 44,
      y = fire ? 38 : charge ? 36 : 39 + flex;
    q(
      p.ink,
      39,
      32,
      44,
      32,
      x,
      y - 4,
      x + 5,
      y - 3,
      x + 6,
      y + 3,
      x - 3,
      y + 5,
      38,
      42,
    );
    q(p.violet, 39, 33, 43, 33, x - 2, y - 3, x - 2, y + 3, 39, 40);
    b(p.lilac, 39, 33, 5, 2);
    b(p.cyan, x - 3, y - 3, 2, 7);
    b(p.gold, x, y - 2, 5, 5);
    b(p.cream, x, y - 2, 5, 3);
    if (charge || fire) {
      b(p.ice, x + 4, y - 4, 2, 3);
      b(p.cyan, x + 5, y + 1, 2, 3);
    }
  }
  c.restore();
}

function boss(c, f, hit) {
  const { box: b, poly: q, dots: d } = pixels(c);
  const twitch = [0, 2, 0, -2][f];
  for (const mirror of [false, true]) {
    c.save();
    if (mirror) {
      c.translate(64, 0);
      c.scale(-1, 1);
    }
    // Three spear legs and hooked antennae
    for (let i = 0; i < 3; i++) {
      const y = 21 + i * 10,
        tip = y + (i - 1) * 7 + twitch;
      q(p.wine, 20, y, 10, y - 3, 3, tip, 7, y + 4, 14, y + 3, 19, y + 7);
      q(p.rose, 17, y, 10, y - 2, 4, tip, 10, y + 1);
      b(p.lilac, 8, y, 3, 2);
    }
    q(p.violet, 26, 20, 13, 5, 15, 17, 21, 24);
    q(p.rose, 24, 18, 14, 7, 17, 17);
    b(p.ice, 15, 10, 2);
    q(p.wine, 25, 45, 18, 59, 30, 50);
    q(p.rose, 22, 49, 19, 57, 25, 50);
    c.restore();
  }
  q(
    p.wine,
    12,
    29,
    20,
    18,
    27,
    15,
    32,
    7,
    37,
    15,
    44,
    18,
    52,
    29,
    51,
    42,
    40,
    52,
    32,
    57,
    23,
    52,
    13,
    43,
  );
  q(
    p.rose,
    13,
    28,
    23,
    18,
    31,
    16,
    32,
    11,
    34,
    16,
    42,
    19,
    51,
    28,
    45,
    40,
    32,
    50,
    17,
    40,
  );
  q(p.shadow, 16, 26, 26, 19, 32, 23, 38, 19, 48, 26, 45, 42, 32, 51, 18, 42);
  q(
    p.black,
    13,
    24,
    25,
    27,
    32,
    32,
    39,
    27,
    51,
    24,
    47,
    39,
    39,
    42,
    32,
    39,
    25,
    42,
    17,
    39,
  );
  for (const mirror of [false, true]) {
    c.save();
    if (mirror) {
      c.translate(64, 0);
      c.scale(-1, 1);
    }
    const eye = mirror ? p.lime : p.rose;
    q(eye, 16, 28, 29, 33, 28, 37, 22, 37, 19, 35);
    b(p.ice, 22, 32, 3, 3);
    b(eye, 19, 38, 4);
    q(p.lilac, 20, 23, 25, 20, 30, 25);
    d(p.wine, 19, 43, 5, 4);
    q(p.cream, 24, 41, 29, 42, 27, 47);
    q(p.rose, 27, 49, 32, 51, 32, 54);
    c.restore();
  }
  b(p.ice, 31, 17, 2, 3);
  b(p.rose, 31, 27, 2, 3);
  if (hit) {
    c.globalCompositeOperation = "source-atop";
    c.globalAlpha = f ? 0.52 : 0.94;
    b(p.ice, 0, 0, 64, 64);
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
  }
  for (let i = 0; i < 7; i++)
    b(
      i % 2 ? p.cyan : p.rose,
      (i * 17 + f * 7) % 57,
      7 + ((i * 7 + f * 11) % 48),
      3 + (i % 5),
      (i % 2) + 1,
    );
}

function frame(pose, f) {
  const key = pose + f;
  if (cache.has(key)) return cache.get(key);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const c = canvas.getContext("2d");
  const enemy = pose === "boss" || pose === "hit";
  if (enemy) boss(c, f, pose === "hit");
  else hero(c, pose, f);
  // One-pixel silhouette, offset channels and scanlines baked into each frame.
  const mask = document.createElement("canvas");
  mask.width = mask.height = 64;
  const m = mask.getContext("2d");
  m.drawImage(canvas, 0, 0);
  m.globalCompositeOperation = "source-in";
  c.globalCompositeOperation = "destination-over";
  for (const [color, dx, dy] of [
    [p.ink, -1, 0],
    [p.ink, 1, 0],
    [p.ink, 0, 1],
    [p.ink, 0, -1],
    [p.cyan, 2, 0],
    [p.rose, -2, 0],
  ]) {
    m.fillStyle = color;
    m.fillRect(0, 0, 64, 64);
    c.globalAlpha = Math.abs(dx) === 2 ? 0.45 : 1;
    c.drawImage(mask, dx, dy);
  }
  c.globalCompositeOperation = "source-atop";
  c.globalAlpha = 0.12;
  c.fillStyle = p.ink;
  for (let y = 1; y < 64; y += 3) c.fillRect(0, y, 64, 1);
  c.globalAlpha = 1;
  c.globalCompositeOperation = "destination-over";
  if (pose === "run") {
    c.clearRect(0, 47, 64, 17);
  } else if (!enemy) {
    const { poly: q } = pixels(c);
    const end = [55, 60, 57, 62][f];
    c.shadowBlur = 6;
    c.shadowColor = p.cyan;
    q(p.cyan, 5, 43, 12, 45, 3, end, 4, 51, 1, 54);
    c.globalCompositeOperation = "source-over";
    q(p.ice, 6, 44, 10, 45, 5, 53);
  } else {
    c.globalCompositeOperation = "source-atop";
    for (const [x, color] of [
      [23, p.rose],
      [41, p.lime],
    ]) {
      const glow = c.createRadialGradient(x, 33, 1, x, 33, 10);
      glow.addColorStop(0, color + "88");
      glow.addColorStop(1, color + "00");
      c.fillStyle = glow;
      c.fillRect(x - 10, 23, 20, 20);
    }
  }
  cache.set(key, canvas);
  return canvas;
}
export function drawFrame(c, pose, f, x, y, size) {
  c.save();
  c.imageSmoothingEnabled = false;
  c.drawImage(frame(pose, f), Math.round(x), Math.round(y), size, size);
  c.restore();
}
