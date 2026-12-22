import { useEffect, useRef } from "react";
import { intro } from "../introConfig";
import { flyingHero, sprite } from "./sprites";

// Paint the seeded artwork once. Only composite the cached layers during flight.
function makeLayer() {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 180;
  return canvas.getContext("2d");
}

function buildScene() {
  const skyLayer = makeLayer(),
    clouds = makeLayer(),
    foreground = makeLayer();
  const cities = [makeLayer(), makeLayer(), makeLayer()];
  const stars = [];
  let c = skyLayer;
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
      stars.push([x, y]);
      box(x - 1, y, 3, 1, "#fff6da");
      box(x, y - 2, 1, 5, "#fff6da");
    }
  }
  for (let i = -32; i <= 32; i++) {
    const w = Math.round(Math.sqrt(32 ** 2 - i * i));
    if (i < 9 || i % 5)
      box(216 - w, 63 + i, 2 * w, 1, i < 9 ? "#fff1b0" : "#ffc985");
  }
  c = clouds;
  for (let i = 0; i < 15; i++) {
    const x = rand(320),
      y = 39 + rand(66);
    for (let j = 0; j < 6; j++)
      box(x + rand(30), y + rand(5) * 2, 8 + rand(28), 2, "#ff9bc540");
  }
  for (let layer = 0; layer < 3; layer++) {
    c = cities[layer];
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
  c = foreground;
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
  return { skyLayer, clouds, cities, foreground, stars };
}

function drawBubble(c, x, y) {
  c.save();
  c.translate(x - 220, y - 91);
  const ink = "#100f26";
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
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

  c.restore();
}

function render(c, scene, time, offset, ratio, mobile) {
  const { idle } = intro;
  const cycle = (period) => Math.sin((2 * Math.PI * time) / period);
  c.drawImage(scene.skyLayer.canvas, 0, 0);
  c.fillStyle = "#fff6da";
  scene.stars.forEach(([x, y], i) => {
    c.globalAlpha = 0.3 + 0.3 * Math.sin(i * 4 + time / 740);
    c.fillRect(x - 2, y, 5, 1);
    c.fillRect(x, y - 3, 1, 7);
  });
  c.globalAlpha = 1;
  c.drawImage(scene.clouds.canvas, Math.round(10 * cycle(47000)), 0);
  scene.cities.forEach((layer, i) => {
    const dx = Math.round(offset * [1, -2, 3][i]);
    c.drawImage(layer.canvas, dx, 0);
    // Extend the last column at the edge as the layer moves left.
    if (dx < 0)
      c.drawImage(layer.canvas, 319, 0, 1, 180, 320 + dx, 0, -dx, 180);
  });
  c.drawImage(scene.foreground.canvas, 0, 0);
  const scale = mobile ? 2 : 3;
  const x = mobile ? 187 : 178;
  const y = mobile ? 84 : 66;
  // Offset the entire pixel grid in single backing pixels, including the bubble.
  const density = c.canvas.width / 320;
  const shift = (px) => Math.round((px * density) / ratio) / density;
  c.save();
  c.translate(
    shift(idle.driftPx * cycle(idle.driftMs)),
    shift(0.5 * idle.bobPx * cycle(idle.bobMs)),
  );
  flyingHero(c, x, y, scale, time);
  drawBubble(c, x + scale * 16, y - 3);
  c.restore();
}

export default function Skyline() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const c = canvas.getContext("2d");
    const scene = buildScene();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const small = matchMedia("(max-width: 600px)");
    let frame = 0,
      previous = 0,
      time = 0,
      ratio = 1,
      visible = false;
    let offset = 0,
      target = 0;
    function paint() {
      render(
        c,
        scene,
        reduced.matches ? 0 : time,
        reduced.matches ? 0 : offset,
        ratio,
        small.matches,
      );
    }
    function animate(now) {
      frame = requestAnimationFrame(animate);
      if (now - previous < 32) return;
      const delta = previous ? Math.min(80, now - previous) : 0;
      previous = now;
      time += delta;
      offset += (target - offset) * (1 - Math.exp(-delta / 220));
      paint();
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!visible || document.hidden) return;
      paint();
      if (!reduced.matches) frame = requestAnimationFrame(animate);
    }
    function resize() {
      ratio = canvas.clientWidth / 320 || 1;
      const density = Math.min(3, Math.ceil(ratio));
      if (canvas.width !== 320 * density) {
        canvas.width = 320 * density;
        canvas.height = 180 * density;
        c.setTransform(density, 0, 0, density, 0, 0);
        c.imageSmoothingEnabled = false;
      }
      if (visible) paint();
    }
    function pointer(event) {
      if (visible && !reduced.matches && event.pointerType === "mouse")
        target = (2 * event.clientX) / window.innerWidth - 1;
    }
    function scroll() {
      if (visible && !reduced.matches) target = Math.sin(window.scrollY / 220);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    resize();
    paint();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", pointer);
    window.addEventListener("scroll", scroll, { passive: true });
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", pointer);
      window.removeEventListener("scroll", scroll);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <canvas ref={ref} width="320" height="180" aria-hidden="true" />;
}
