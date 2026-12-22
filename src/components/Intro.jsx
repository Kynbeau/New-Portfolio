import { intro } from "../introConfig";
import { useEffect, useRef, useState, useCallback } from "react";
import { hero, sprite, virus } from "./sprites";

const key = "kent:intro:v1";
function shouldPlay() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(key) !== "seen";
  } catch {
    return true;
  }
}

function battle(c, t) {
  c.clearRect(0, 0, 240, 90);
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const mint = intro.colors.accent;
  if (t < 850) {
    for (let i = 0; i < 20; i++)
      rect(51 + i * 7, 42, 5, 8, i < t / 42 ? mint : "#342c55");
    return;
  }
  const step = Math.floor(t / 90);
  const hit = t - 3100;
  if (hit < 0) {
    for (let i = 0; i < 12; i++)
      rect(
        (step * 37 + i * 67) % 240,
        i * 7,
        3 + i * 2,
        1,
        intro.colors.danger + "50",
      );
    sprite(c, virus, 132 + ((step % 3) - 1) * 2, 31 + Math.sin(t / 95) * 2, 2);
  }
  if (t >= 1780) {
    const x = Math.min(96, -32 + (t - 1780) * 0.115);
    hero(
      c,
      x,
      23 + (hit < -200 ? (step % 2) * 2 : 0),
      hit < -200 ? step % 4 : 0,
      2,
    );
    const angle = Math.min(0.72, -1.15 + Math.max(0, hit + 160) * 0.009);
    for (let i = -4; i < 32; i++) {
      rect(
        x + 25 + i * Math.cos(angle),
        49 + i * Math.sin(angle),
        3,
        3,
        i < 0 ? "#ffa352" : i < 4 ? "#ffe28a" : mint,
      );
    }
    if (Math.abs(hit) < 160) {
      for (let i = 0; i < 40; i++) rect(123 + i, 64 - i, 6, 2, "white");
    }
  }
  if (hit >= 0 && hit < 950) {
    for (let i = 0; i < 38; i++) {
      const r = hit * (0.025 + (i % 7) * 0.014);
      rect(
        148 + Math.cos(i * 4) * r,
        43 + Math.sin(i * 4) * r + hit * hit * 0.00005,
        3,
        3,
        i % 2 ? mint : intro.colors.danger,
      );
    }
  }
}

export default function Intro({ children }) {
  const [playing, setPlaying] = useState(shouldPlay);
  const finish = useCallback(() => setPlaying(false), []);
  return (
    <>
      {playing && <Battle finish={finish} />}
      <div inert={playing} className={playing ? "waiting" : undefined}>
        {children}
      </div>
    </>
  );
}

function Battle({ finish }) {
  const canvas = useRef(null);
  const label = useRef(null);
  const screen = useRef(null);
  useEffect(() => {
    try {
      sessionStorage.setItem(key, "seen");
    } catch {
      /* Storage is optional. */
    }
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", finish);
    const start = performance.now();
    const ctx = canvas.current.getContext("2d");
    let frame;
    function tick(now) {
      const t = Math.max(0, now - start) * (5150 / intro.durationMs);
      if (t >= 5150 || motion.matches || !ctx) return finish();
      battle(ctx, t);
      const message =
        t < 850
          ? intro.text.loading
          : t < 1780
            ? intro.text.infected
            : t < 3100
              ? intro.text.arrived
              : t < 3950
                ? intro.text.defeated
                : intro.text.unlocked;
      if (label.current.textContent !== message)
        label.current.textContent = message;
      screen.current.className =
        "boot " +
        (t >= 4650
          ? "unlock"
          : t >= 3100 && t < 3350
            ? "shake"
            : t >= 850 && t < 1780
              ? "glitch"
              : "");
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", finish);
    };
  }, [finish]);
  return (
    <div
      className="boot"
      ref={screen}
      style={{
        "--boot-bg": intro.colors.background,
        "--boot-accent": intro.colors.accent,
        "--boot-danger": intro.colors.danger,
        "--door-ms": (intro.durationMs * 490) / 5150 + "ms",
      }}
    >
      <canvas ref={canvas} width="240" height="90" aria-hidden="true" />
      <p ref={label}>{intro.text.loading}</p>
      <button aria-label="Skip intro" onClick={finish}>
        Skip intro »
      </button>
    </div>
  );
}
