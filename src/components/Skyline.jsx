import { useEffect, useRef } from "react";
import { intro } from "../introConfig";
import { flyingHero, sprite } from "./sprites";

import { buildScene, drawFlight } from "./cityFlight";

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
  drawFlight(c, scene, time, offset, mobile);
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

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const small = matchMedia("(max-width: 600px)");
    const tablet = matchMedia("(min-width: 601px) and (max-width: 900px)");
    let mobile = small.matches;
    let scene = buildScene(mobile);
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
        mobile,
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
      if (mobile !== small.matches) {
        mobile = small.matches;
        scene = buildScene(mobile);
      }
      scene.tablet = tablet.matches;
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
        target = (2 * event.clientY) / window.innerHeight - 1;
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
    document.fonts.ready.then(() => {
      if (visible) paint();
    });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", pointer);
    window.addEventListener("scroll", scroll, { passive: true });
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      visible = false;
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
