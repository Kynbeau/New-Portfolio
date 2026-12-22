import { intro } from "../introConfig";
import { useEffect, useRef, useState, useCallback } from "react";
import { flyingHero, sprite, virus } from "./sprites";

const key = "kent:intro:v1";
function shouldPlay() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return sessionStorage.getItem(key) !== "seen";
  } catch {
    return true;
  }
}

const { attack, colors, text, flight } = intro;
const fireAt = attack.chargeStart + attack.chargeMs;
const impactAt = fireAt + 90;
const deletedAt = fireAt + attack.beamMs;
const symbols = ["</>", "{ }", "01"];

const enterAt = attack.chargeStart - flight.entryMs;
const exitAt = deletedAt + flight.exitDelayMs;
function curve(start, control, end, u) {
  return start.map(
    (v, i) => v * (1 - u) ** 2 + 2 * (1 - u) * u * control[i] + u * u * end[i],
  );
}
function position(t) {
  if (t < attack.chargeStart) {
    const p = (t - enterAt) / flight.entryMs;
    return curve(flight.start, flight.swoop, flight.hover, 1 - (1 - p) ** 2);
  }
  const [x, y] = flight.hover;
  const bob = (ms) =>
    1.4 * Math.sin(((ms - attack.chargeStart) * Math.PI) / 850);
  if (t < exitAt) return [x, y + bob(t)];
  const p = (t - exitAt) / flight.exitMs;
  return curve([x, y + bob(exitAt)], flight.climb, flight.end, p * p);
}

function charge(c, rect, x, y, progress) {
  c.save();
  c.font = "bold 9px Pixel, monospace";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = colors.orb;
  symbols.forEach((symbol, i) => {
    const angle = (i * 2 * Math.PI) / 3 + progress * 4.8;
    const radius = 27 * (1 - progress) + 5;
    c.globalAlpha = Math.min(1, (1 - progress) * 4);
    c.fillText(
      symbol,
      Math.round(x + 9 * (1 - progress) + Math.cos(angle) * radius * 0.54),
      Math.round(y + Math.sin(angle) * radius),
    );
  });
  c.globalAlpha = 1;
  c.shadowColor = colors.orb;
  c.shadowBlur = 7;
  const r = Math.round(2 + progress * 5);
  rect(x - r, y - r + 2, 2 * r, 2 * r - 4, colors.orb);
  rect(x - r + 2, y - r, 2 * r - 4, 2 * r, colors.orb);
  rect(x - r / 2, y - r / 2, r, r, "white");
  c.restore();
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
  const hit = t - impactAt;
  const vx = 148,
    vy = 43;
  if (hit < 0) {
    for (let i = 0; i < 12; i++)
      rect(
        (step * 37 + i * 67) % 240,
        i * 7,
        3 + i * 2,
        1,
        colors.danger + "50",
      );
    sprite(
      c,
      virus,
      vx - 16 + ((step % 3) - 1) * 2,
      vy - 12 + Math.sin(t / 95) * 2,
      2,
    );
  } else if (hit < 170) {
    // Coarsen the same sprite into blocks, then flash before it breaks up.
    const block = hit < 85 ? 2 : 3;
    for (let i = 0; i < virus.length; i += block) {
      for (let j = 0; j < virus[i].length; j += block) {
        if (virus[i][j] === ".") continue;
        rect(
          vx - 16 + j * 2,
          vy - 12 + i * 2,
          block * 2 - 1,
          block * 2 - 1,
          hit > 105 ? "white" : colors.danger,
        );
      }
    }
  }

  if (t >= enterAt && t < exitAt + flight.exitMs) {
    const [x, y] = position(t);
    const boost = Math.max(
      0,
      (attack.chargeStart - t) / flight.entryMs,
      (t - exitAt) / flight.exitMs,
    );
    flyingHero(c, x, y, 2, t, boost);
    if (t >= attack.chargeStart && t < fireAt)
      charge(
        c,
        rect,
        x + 38,
        y + 25,
        (t - attack.chargeStart) / attack.chargeMs,
      );
    if (t >= fireAt && t < deletedAt) {
      const length = Math.min(1, (t - fireAt) / 90) * (vx - x - 27);
      const width = Math.max(
        1,
        Math.round(5 * Math.min(1, (deletedAt - t) / 140)),
      );
      c.save();
      c.shadowColor = colors.beam;
      c.shadowBlur = 6;
      rect(x + 27, vy - width, length, 2 * width, colors.beam);
      rect(x + 27, vy - 1, length, 2, "white");
      c.restore();
    }
  }
  if (hit >= 170 && hit < 920) {
    const age = hit - 170;
    for (let i = 0; i < 42; i++) {
      const distance = age * (0.04 + (i % 7) * 0.015);
      const size = Math.ceil((1 - age / 750) * (2 + (i % 3)));
      rect(
        vx + Math.cos(i * 4) * distance,
        vy + Math.sin(i * 4) * distance + age * age * 0.00006,
        size,
        size,
        i % 3 === 0 ? colors.beam : i % 3 === 1 ? colors.danger : "white",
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
      const t = Math.max(0, now - start);
      if (t >= intro.durationMs || motion.matches || !ctx) return finish();
      battle(ctx, t);
      const message =
        t < 850
          ? text.loading
          : t < 1780
            ? text.infected
            : t < fireAt
              ? text.arrived
              : t < deletedAt
                ? text.blast
                : t < deletedAt + attack.deletedMs
                  ? text.defeated
                  : text.unlocked;
      if (label.current.textContent !== message)
        label.current.textContent = message;
      screen.current.className =
        "boot " +
        (t >= intro.durationMs - 500
          ? "unlock"
          : t >= impactAt && t < impactAt + attack.shakeMs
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
        "--door-ms": "490ms",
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
