// Horizontal speeds in scene pixels per second. The viewport is 320 × 180.
export const speeds = {
  stars: 1.1,
  clouds: 4,
  far: 9,
  mid: 21,
  near: 47,
  pass: 92,
};
const lunar = {
  radius: { desktop: 30, mobile: 27, tablet: 19 },
  glowWidth: 24,
  glowOpacity: 0.86,
  pulseMs: 8400,
  light: "#fff9d0",
  pale: "#fff1b0",
  gold: "#ffe197",
  shade: "#ffcb83",
  rim: "#e9a557",
  glow: "#ffeb99",
  peach: "#ffab81",
  cloud: "#ffc5c8",
};
const colors = {
  sky: ["#111137", "#35216b", "#7240a2", "#de66ae", "#ffad85"],
  walls: ["#844590", "#452974", "#211942"],
  shade: ["#723e89", "#322259", "#151531"],
  windows: ["#9575dc", "#f988bf", "#ffd18d", "#68ebff", "#6764a7"],
  cyan: "#66faff",
  pink: "#ff5ba9",
  ice: "#e1ffff",
  ink: "#0c0c24",
};
const tau = 2 * Math.PI;
const { cyan, pink, ice, ink } = colors;
function layer(width = 320, height = 180) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext("2d");
}
function box(c, color, x, y, w = 1, h = 1) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function skyArt(rand) {
  const c = layer();
  const sky = c.createLinearGradient(0, 0, 0, 148);
  colors.sky.forEach((v, i) => sky.addColorStop(i / 4, v));
  box(c, sky, 0, 0, 320, 180);
  for (let y = 0; y < 146; y += 2)
    for (let x = y % 4; x < 320; x += 4)
      if (rand(6) < 2) box(c, rand(2) ? "#efdfff12" : "#1c12461c", x, y);
  return c.canvas;
}
function skyline(rand, index) {
  const c = layer(512, 128);
  const windows = [];
  const wall = colors.walls[index],
    shade = colors.shade[index];
  // Quantized blocks tile exactly. Leave the top few rows free for antennae.
  for (let x = 0; x < 512;) {
    const w = Math.min(512 - x, 8 * (1 + index + rand(3)));
    const y = 30 + index * 18 + rand(34);
    const side = Math.floor(w * 0.28);
    box(c, wall, x, y, w - 1, 128 - y);
    box(c, shade, x + w - side, y, side, 128 - y);
    box(c, "#ff9ec976", x, y, w - 1, 1);
    box(c, "#ff9ec944", x, y, 1, 128 - y);
    box(c, wall, x + 2, y - 3, w - 5, 3);
    if (rand(3) === 0) {
      box(c, shade, x + 4, y - 12, 1, 10);
      box(c, pink, x + 4, y - 13, 1, 2);
    }
    if (index && rand(3) === 0) {
      box(c, rand(2) ? cyan : pink, x + w - side, y + 1, 1, 10 + rand(14));
    }
    const strip = rand(3) === 0;
    for (let row = y + 4; row < 128; row += index === 2 ? 6 : 4) {
      if (strip && index) {
        box(c, shade, x + 2, row, w - 4, 2);
        if (rand(2))
          box(
            c,
            colors.windows[rand(5)],
            x + 2,
            row,
            Math.min(w - 4, 4 + rand(12)),
            1,
          );
        continue;
      }
      for (let col = x + 2; col < x + w - 3; col += index === 2 ? 5 : 4) {
        if (!rand(3)) continue;
        const color = index ? colors.windows[rand(5)] : "#ffbecc63";
        box(c, color, col, row, 2, index === 2 ? 3 : 1);
        if (index && rand(22) === 0) windows.push([col, row, rand(2800)]);
      }
    }
    x += w;
  }
  return { image: c.canvas, windows };
}
// Spacing must divide the 896px rooftop tile evenly (896, 448, 224).
const poleSpacing = 896;
const wireSag = [23, 26]; // drop in scene pixels at midspan

function drawPowerLines(c) {
  const width = c.canvas.width;
  const wrap = (x) => (x + width) % width;
  const arms = [40, 46, 54];
  for (let center = 670 % poleSpacing; center < width; center += poleSpacing) {
    box(c, ink, center - 2, 32, 4, 90);
    for (const y of arms) {
      box(c, ink, center - 12, y, 24, 2);
      for (const dx of [-10, -6, 6, 10]) {
        box(c, ink, center + dx, y - 3, 1, 3);
        box(c, "#a998cb", center + dx, y - 4);
      }
    }
    // Wrap the span at the tile seam, keeping the curve continuous across it.
    for (let i = 0; i < wireSag.length; i++) {
      const anchorY = arms[i + 1] - 3;
      const span = poleSpacing - 20;
      let previous = anchorY;
      for (let dx = 0; dx <= span; dx++) {
        const t = dx / span;
        const y = anchorY + Math.round(4 * wireSag[i] * t * (1 - t));
        const x = wrap(center + 10 + dx);
        box(c, ink, x, Math.min(previous, y), 1, 1 + Math.abs(y - previous));
        previous = y;
      }
    }
  }
}

function rooftop() {
  const c = layer(896, 122);
  const rect = (...args) => box(c, ...args);
  drawPowerLines(c);
  // Antenna beacon, lattice supports and dishes
  for (let y = 19; y < 101; y++) {
    const dx = Math.floor((y - 19) / 9);
    rect(ink, 79 - dx, y, 2);
    rect(ink, 80 + dx, y, 2);
    rect("#473167", 80 + Math.round(dx * Math.sin(y * 0.29)), y);
  }
  rect(ink, 80, 5, 1, 22);
  rect(pink, 79, 4, 3, 2);
  rect(ice, 80, 4);
  for (const y of [28, 39, 61]) rect(ink, 72, y, 17, 2);
  rect(ink, 69, 86, 23, 36);
  rect(pink, 70, 86, 12);
  // Neon directional billboard on an open truss
  for (const x of [356, 396]) rect(ink, x, 78, 3, 44);
  rect(ink, 349, 55, 56, 26);
  rect("#633874", 351, 57, 52, 22);
  rect("#181338", 352, 58, 50, 20);
  rect(pink, 353, 58, 24);
  rect(cyan, 377, 77, 24);
  for (let i = 0; i < 3; i++)
    for (let j = -6; j <= 6; j++)
      rect([pink, "#ba8dff", cyan][i], 371 + i * 11 - Math.abs(j), 67 + j, 5);
  for (let j = 60; j < 78; j += 3) rect("#120d353d", 352, j, 50);
  for (let x = 0; x < 896; x += 112) {
    const y = 92 + (((x / 112) * 13) % 19);
    rect(ink, x, y, 112, 122 - y);
    rect("#965287", x, y, 111);
    rect("#35234e", x, y + 2, 112, 2);
    for (let i = 0; i < 6; i++) rect("#292046", x + 5 + i * 17, y + 8, 12, 4);
    rect(ink, x + 26, y - 7, 20, 7);
    for (let i = 0; i < 4; i++) rect("#39254e", x + 29 + i * 4, y - 5, 2, 4);
    if (x % 224 === 0) {
      rect(ink, x + 58, y - 10, 53, 1);
      for (let i = 0; i < 5; i++) rect(ink, x + 58 + i * 12, y - 10, 1, 10);
    }
  }
  return c.canvas;
}

export function buildScene(mobile) {
  let seed = 702;
  const rand = (n) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  const sky = skyArt(rand);
  const stars = layer(320, 94);
  for (let i = 0; i < 100; i++) {
    const x = rand(320),
      y = rand(90);
    box(stars, "#ffefffa0", x, y);
    if (i % 14 === 0) {
      box(stars, ice, x - 1, y, 3);
      box(stars, ice, x, y - 2, 1, 5);
    }
  }
  const clouds = mobile ? stars : layer(320, 100);
  for (let i = 0; i < 12; i++) {
    const x = rand(264),
      y = 32 + rand(51);
    for (let j = 0; j < 6; j++)
      box(clouds, "#ff9bc52c", x + rand(17), y + rand(5) * 2, 10 + rand(29), 2);
  }
  return {
    sky,
    stars: stars.canvas,
    clouds: mobile ? null : clouds.canvas,
    cities: [
      mobile ? null : skyline(rand, 0),
      skyline(rand, 1),
      skyline(rand, 2),
    ],
    roof: rooftop(),
  };
}

// Cache the detailed surface separately so only the light around it pulses.
function paintMoon(r) {
  const extent = r + lunar.glowWidth;
  const glow = layer(extent * 2, extent * 2);
  const bloom = glow.createRadialGradient(
    extent,
    extent,
    r - 1,
    extent,
    extent,
    extent,
  );
  bloom.addColorStop(0, lunar.glow + "b3");
  bloom.addColorStop(0.22, lunar.peach + "65");
  bloom.addColorStop(0.6, lunar.peach + "21");
  bloom.addColorStop(1, lunar.peach + "00");
  box(glow, bloom, 0, 0, extent * 2, extent * 2);
  for (const spread of [3, 7, 13]) {
    const radius = r + spread;
    for (let y = -radius; y < radius; y++) {
      const w = Math.round(Math.sqrt(radius * radius - (y + 0.5) ** 2));
      box(glow, lunar.glow + "0d", extent - w, extent + y, 2 * w);
    }
  }
  // Two samples per sky pixel. Coordinates below are fractions of the radius.
  const size = 2 * r;
  const surface = layer(2 * size, 2 * size);
  const seas = [
    [-0.54, -0.25, 0.29, 0.18],
    [-0.32, -0.14, 0.19, 0.2],
    [-0.6, 0.05, 0.15, 0.23],
    [0.2, -0.57, 0.18, 0.11],
    [0.39, -0.45, 0.21, 0.16],
    [0.55, -0.24, 0.11, 0.24],
    [0.14, 0.28, 0.24, 0.1],
  ];
  const craters = [
    [-0.49, -0.42, 0.145],
    [-0.23, -0.58, 0.056],
    [-0.65, 0.15, 0.085],
    [-0.18, 0.12, 0.1],
    [0.32, -0.27, 0.105],
    [0.66, 0.06, 0.082],
    [0.43, 0.17, 0.04],
    [0.1, -0.73, 0.046],
    [-0.31, 0.29, 0.04],
  ];
  for (let y = -size; y < size; y++) {
    const v = (y + 0.5) / size;
    // The gaps widen toward the horizon.
    if (
      (v > 0.4 && v < 0.435) ||
      (v > 0.56 && v < 0.61) ||
      (v > 0.72 && v < 0.79) ||
      (v > 0.88 && v < 0.96)
    )
      continue;
    for (let x = -size; x < size; x++) {
      const u = (x + 0.5) / size;
      const distance = u * u + v * v;
      if (distance > 1) continue;
      const checker = (x + y) & 1 ? 1 : -1;
      const shade = (u + 0.32) ** 2 + (v + 0.27) ** 2;
      const noise =
        0.13 * Math.sin(x * 0.75 + y * 0.37) + 0.12 * Math.cos(y * 0.82);
      let tone = shade < 0.58 ? lunar.light : lunar.pale;
      if (shade > 1.1 + checker * 0.055) tone = lunar.gold;
      if (shade > 1.62 + checker * 0.08 || v > 0.56) tone = lunar.shade;
      if (v < 0.4) {
        for (const [cx, cy, w, h] of seas) {
          if (((u - cx) / w) ** 2 + ((v - cy) / h) ** 2 < 1 + noise) {
            tone = shade < 0.58 ? lunar.pale : lunar.gold;
            break;
          }
        }
        for (const [cx, cy, w] of craters) {
          const dx = (u - cx) / w,
            dy = (v - cy) / (w * 0.85);
          if (dx * dx + dy * dy > 1) continue;
          tone =
            dx + dy < -0.54
              ? lunar.shade
              : dx + dy > 0.62
                ? lunar.light
                : lunar.gold;
        }
      }
      if (u + v > 0.68 && distance > (1 - 1 / size) ** 2) tone = lunar.rim;
      box(surface, tone, x + size, y + size);
    }
  }
  return { r, extent, glow: glow.canvas, disc: surface.canvas };
}

function moon(c, scene, time, offset, mobile) {
  const { tablet } = scene;
  const x = tablet ? 266 : mobile ? 210 : 214,
    y = (tablet ? 94 : mobile ? 71 : 55) + offset;
  const r = tablet
    ? lunar.radius.tablet
    : mobile
      ? lunar.radius.mobile
      : lunar.radius.desktop;
  if (scene.moon?.r !== r) scene.moon = paintMoon(r);
  const { extent, glow, disc } = scene.moon;
  c.save();
  c.translate(x, y);
  c.globalAlpha =
    lunar.glowOpacity * (0.93 + 0.07 * Math.sin((tau * time) / lunar.pulseMs));
  c.drawImage(glow, -extent, -extent);
  c.globalAlpha = 1;
  c.drawImage(disc, -r, -r, 2 * r, 2 * r);
  for (let i = 0; i < (mobile ? 4 : 7); i++) {
    const a = i * 2.4 + time / 120000;
    const radius = r + 8 + ((i * 7) % 13);
    const sx = Math.round(radius * Math.cos(a)),
      sy = Math.round(radius * Math.sin(a));
    c.globalAlpha = 0.58 + 0.36 * Math.sin(i + time / 1160);
    box(c, lunar.light, sx, sy);
    if (i % 3 === 0) {
      box(c, lunar.light, sx - 1, sy, 3);
      box(c, lunar.light, sx, sy - 2, 1, 5);
    }
  }
  const pass = ((time % 18000) - 3200) / 9000;
  if (pass > 0 && pass < 1) {
    const left = Math.round((r + 20) * (1 - 2 * pass)) - 19;
    const top = Math.round(r * 0.21);
    c.globalAlpha = 0.67 * Math.min(1, pass * 6, (1 - pass) * 6);
    box(c, lunar.cloud, left, top, 38, 1);
    box(c, lunar.cloud, left + 7, top - 1, 23, 1);
    box(c, lunar.cloud, left + 15, top - 2, 9, 1);
    box(c, lunar.light, left + 10, top - 2, 12, 0.5);
    box(c, lunar.cloud, left + 23, top + 2, 11, 0.5);
  }
  c.restore();
}

export function drawFlight(c, scene, time, offset, mobile) {
  const density = c.canvas.width / 320;
  const snap = (n) => Math.round(n * density) / density;
  const seconds = (time / 1000) * (mobile ? 0.76 : 1);
  function tile(image, speed, y, windows) {
    const dx = snap((seconds * speed) % image.width);
    y = snap(y);
    for (let x = -dx; x < 320; x += image.width) {
      c.drawImage(image, x, y);
      if (windows)
        for (const [col, row, delay] of windows) {
          if ((time + delay) % 3100 < 220) box(c, ink, x + col, y + row, 2, 3);
        }
    }
  }
  c.drawImage(scene.sky, 0, 0);
  tile(scene.stars, speeds.stars, 0);
  if (scene.clouds) tile(scene.clouds, speeds.clouds, offset);
  moon(c, scene, time, snap(offset * 0.7), mobile);
  const rates = [speeds.far, speeds.mid, speeds.near];
  scene.cities.forEach((city, i) => {
    if (city)
      tile(
        city.image,
        rates[i],
        (scene.tablet ? 94 : 59) + offset * (1 + i),
        mobile ? null : city.windows,
      );
  });
  tile(scene.roof, speeds.pass, 65 + offset * 4);
  if (time && !mobile)
    for (let i = 0; i < 5; i++) {
      const x = 320 - ((seconds * (105 + i * 8) + i * 83) % 365);
      box(
        c,
        i % 2 ? "#83ffff75" : "#ffe9f378",
        snap(x),
        83 + ((i * 29) % 67),
        7 + 3 * i,
        0.5,
      );
    }
}
