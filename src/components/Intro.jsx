import VolumeIcon from "./VolumeIcon";
import {
  hitSound,
  useSound,
  toggleSound,
  useAudioReady,
  armSound,
  chargeSound,
  beamSound,
} from "./sound";
import "./knockout.css";
import BootScreen from "./BootScreen";
import { drawChase } from "./bootChase";
import { intro } from "../introConfig";
import { useEffect, useRef, useState, useCallback } from "react";
import { drawFrame, palette } from "./hudArt";
import { flyingHero } from "./sprites";

const key = "kent:intro:v1";
function shouldPlay() {
  try {
    return sessionStorage.getItem(key) !== "seen";
  } catch {
    return true;
  }
}

const { attack, colors, text, flight, ko } = intro;
const fireAt = attack.chargeStart + attack.chargeMs;
const impactAt = fireAt + 90;
const beamEnd = fireAt + attack.beamMs;
// Animation time stops at impact. Real time continues for the flash and freeze.
const koEnd = impactAt + ko.slamMs + ko.holdMs + ko.fadeMs;
const unlockAt = koEnd + attack.deletedMs;
const doorAt = unlockAt + intro.unlockMs;
const symbolsForSparks = Array.from({ length: 12 }, (_, i) => ({
  "--angle": i * 30 + 13 + "deg",
  "--distance": (i % 2 ? 36 : 27) + "vmin",
}));
const symbols = ["</>", "{ }", "01"];

const enterAt = attack.chargeStart - flight.entryMs;
const exitAt = koEnd + flight.exitDelayMs;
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
  c.font = "600 9px Rajdhani, monospace";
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
  c.shadowBlur = 18;
  const r = Math.round(2 + progress * 5);
  rect(x - r - 1, y - r + 1, 2 * r + 2, 2 * r - 2, palette.lilac);
  rect(x - r, y - r + 2, 2 * r, 2 * r - 4, colors.orb);
  rect(x - r + 2, y - r, 2 * r - 4, 2 * r, colors.orb);
  rect(x - r / 2, y - r / 2, r, r, "white");
  c.restore();
}

function enemyHUD(c, x, hit) {
  c.save();
  c.font = "600 8px Rajdhani, monospace";
  c.fillStyle = hit >= 115 ? palette.cyan : palette.ice;
  c.textAlign = "center";
  c.fillText(hit >= 115 ? "K.O." : "VIRUS.EXE", x, 10);
  c.fillStyle = palette.wine;
  c.fillRect(x - 25, 12, 50, 5);
  c.fillStyle = palette.ink;
  c.fillRect(x - 24.5, 12.5, 49, 4);
  const hp = 10 - Math.min(10, Math.floor(Math.max(0, hit) / 11));
  for (let i = 0; i < 10; i++) {
    c.fillStyle =
      i < hp ? (i === 9 ? palette.cream : palette.rose) : palette.shadow;
    c.fillRect(x - 24 + i * 4.9, 13, 4, 3);
  }
  c.restore();
}

function battle(c, t, elapsedHit) {
  c.clearRect(0, 0, 240, 90);
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  };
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
    drawFrame(
      c,
      "boss",
      step % 4,
      vx - 23 + [0, 1, 0, -1][step % 4],
      vy - 22 + Math.sin(t / 150) * 1.4,
      46,
    );
  } else if (elapsedHit < 126) {
    drawFrame(c, "hit", elapsedHit < 82 ? 0 : 1, vx - 21, vy - 22, 46);
  }
  if (elapsedHit < ko.freezeMs) enemyHUD(c, vx, elapsedHit);
  if (t >= enterAt && t < exitAt + flight.exitMs) {
    const [x, y] = position(t);
    const boost = Math.max(
      0,
      (attack.chargeStart - t) / flight.entryMs,
      (t - exitAt) / flight.exitMs,
    );
    const pose =
      t < attack.chargeStart || t >= exitAt + 220
        ? "idle"
        : t < fireAt
          ? "charge"
          : t < beamEnd
            ? "fire"
            : "victory";
    flyingHero(c, x, y, 2, t, boost, pose);
    if (t >= attack.chargeStart && t < fireAt)
      charge(
        c,
        rect,
        x + 38,
        y + 25,
        (t - attack.chargeStart) / attack.chargeMs,
      );
    if (t >= fireAt && t < beamEnd) {
      const length = Math.min(1, (t - fireAt) / 90) * (vx - x - 27);
      const width = Math.max(
        1,
        Math.round(5 * Math.min(1, (beamEnd - t) / 140)),
      );
      c.save();
      c.shadowColor = colors.beam;
      c.shadowBlur = 19;
      rect(x + 27, vy - width - 1, length, 2 * width + 2, palette.violet);
      rect(x + 27, vy - width, length, 2 * width, palette.cyan);
      rect(x + 27, vy + width, length, 1, palette.rose);
      rect(x + 27, vy - 1, length, 2, "white");
      c.restore();
    }
  }
  if (elapsedHit >= 126 && elapsedHit < 876) {
    const age = elapsedHit - 126;
    for (let i = 0; i < 15 && age < 140; i++)
      rect(
        vx - 20 + ((step * 13 + i * 11) % 38),
        vy - 16 + ((i * 17) % 32),
        3 + (i % 8),
        0.7,
        i % 2 ? palette.rose : palette.ice,
      );
    for (let i = 0; i < 42; i++) {
      const distance = 4 + (i % 14) + age * (0.04 + (i % 7) * 0.015);
      const size = Math.ceil((1 - age / 750) * (2 + (i % 3)));
      rect(
        vx + Math.cos(i * 4) * distance,
        vy + Math.sin(i * 4) * distance + age * age * 0.00006,
        size,
        size,
        i % 3 === 0 ? colors.beam : i % 3 === 1 ? palette.rose : "white",
      );
    }
  }
}

function StillPair() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current.getContext("2d");
    if (!c) return;
    c.clearRect(0, 0, 160, 64);
    drawFrame(c, "idle", 0, 0, 0, 64);
    drawFrame(c, "boss", 0, 96, 0, 64);
  }, []);
  return (
    <canvas
      className="still-pair"
      width="160"
      height="64"
      ref={ref}
      aria-hidden="true"
    />
  );
}
export default function Intro({ children }) {
  const [playing, setPlaying] = useState(shouldPlay);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (!playing) return;
    try {
      sessionStorage.setItem(key, "seen");
    } catch {
      /* Storage is optional. */
    }
    if (reduced) {
      const timeout = setTimeout(() => setPlaying(false), 850);
      return () => clearTimeout(timeout);
    }
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => setReduced(true);
    media.addEventListener("change", settle);
    return () => media.removeEventListener("change", settle);
  }, [playing, reduced]);
  const finish = useCallback(() => setPlaying(false), []);
  return (
    <>
      {playing &&
        (reduced ? (
          <div className="boot final-only" role="status">
            <div>
              <StillPair />
              {text.unlocked}
            </div>
          </div>
        ) : (
          <Battle finish={finish} />
        ))}
      <div inert={playing} className={playing ? "waiting" : undefined}>
        {children}
      </div>
    </>
  );
}

function Battle({ finish }) {
  const panel = useRef(null);
  const track = useRef(null);
  const progress = useRef(null);
  const timer = useRef(null);
  const canvas = useRef(null);
  const label = useRef(null);
  const screen = useRef(null);
  const bubble = useRef(null);
  const finishArt = useRef(null);
  const { enabled } = useSound();
  const ready = useAudioReady();
  const needsTap = enabled && !ready;
  useEffect(() => {
    const start = performance.now();
    const ctx = canvas.current.getContext("2d");
    const loader = track.current.getContext("2d");
    const battleStart = intro.loaderMs + intro.goMs;
    ctx?.setTransform(3, 0, 0, 3, 0, 0);
    loader?.setTransform(3, 0, 0, 3, 0, 0);
    let charged = false,
      fired = false;
    let impactPlayed = false;
    let flashes = 0;
    let frame;
    function tick(now) {
      const elapsed = Math.max(0, now - start);
      if (!ctx || !loader) return finish();
      if (elapsed < battleStart) {
        const clock = [
          Math.floor(elapsed / 60000),
          Math.floor(elapsed / 1000) % 60,
          Math.floor(elapsed / 10) % 100,
        ];
        timer.current.textContent = clock
          .map((n) => String(n).padStart(2, "0"))
          .join(":");
        if (elapsed < intro.loaderMs) {
          const p = elapsed / intro.loaderMs;
          drawChase(loader, p);
          progress.current.style.setProperty(
            "--fill",
            Math.min(100, Math.ceil(p * 25) * 4) + "%",
          );
        } else {
          panel.current.classList.add("go");
          if (elapsed >= battleStart - 140)
            panel.current.classList.add("flash");
        }
        frame = requestAnimationFrame(tick);
        return;
      }
      if (!panel.current.hidden) panel.current.hidden = true;
      const clock = elapsed - battleStart;
      const hit = clock - impactAt;
      const t = clock - Math.min(ko.freezeMs, Math.max(0, hit));
      if (t >= doorAt + intro.doorMs) return finish();
      const frozen = hit >= 0 && hit < ko.freezeMs;
      if (!charged && t >= attack.chargeStart) {
        charged = true;
        if (t < fireAt) chargeSound();
      }
      if (!fired && t >= fireAt) {
        fired = true;
        if (t < impactAt) beamSound();
      }
      battle(ctx, t, hit);
      if (hit >= 0 && !impactPlayed) {
        impactPlayed = true;
        if (frozen) hitSound();
      }
      const flashing = frozen && flashes < ko.flashFrames;
      if (flashing) flashes++;
      const showKO = !frozen && t >= impactAt && t < koEnd;
      bubble.current.hidden = !(t >= attack.chargeStart && t < fireAt);
      finishArt.current.hidden = !showKO;
      const message =
        t < enterAt
          ? text.infected
          : t < attack.chargeStart
            ? text.arrived
            : t < koEnd
              ? ""
              : t < unlockAt
                ? text.defeated
                : text.unlocked;
      if (label.current.textContent !== message)
        label.current.textContent = message;
      const root = screen.current;
      root.classList.toggle("glitch", t < enterAt);
      root.classList.toggle("impact-flash", flashing);
      root.classList.toggle("impact-shake", hit >= 0 && hit < ko.shakeMs);
      root.classList.toggle("unlock", t >= doorAt);
      root.classList.toggle("struck", hit >= 0);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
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
        "--door-ms": intro.doorMs + "ms",
        "--shake": ko.shakePx + "px",
        "--slam": ko.slamMs + "ms",
        "--fade": ko.fadeMs + "ms",
        "--hold-end": ko.slamMs + ko.holdMs + "ms",
        "--hero-x": ((flight.hover[0] + 16) / 240) * 100 + "%",
        "--hero-y": (flight.hover[1] / 90) * 100 + "%",
      }}
    >
      <BootScreen panel={panel} track={track} timer={timer} progress={progress}>
        {window.AudioContext && (
          <button
            className="ko-audio"
            type="button"
            aria-pressed={enabled && ready}
            title={enabled && ready ? "Mute intro sound" : "Enable intro sound"}
            onClick={needsTap ? armSound : toggleSound}
            aria-label={needsTap ? "Enable intro audio" : "Intro sound effects"}
          >
            <VolumeIcon sound={enabled && ready} />
          </button>
        )}
      </BootScreen>
      <div className="fight-stage">
        <canvas ref={canvas} width="720" height="270" aria-hidden="true" />
        <div className="battle-shout" ref={bubble} hidden>
          {text.blast}
        </div>
      </div>
      <div className="ko-art" ref={finishArt} hidden>
        <div className="ko-burst" aria-hidden="true">
          {symbolsForSparks.map((style, index) => (
            <i key={index} style={style} />
          ))}
        </div>
        <strong>{text.knockout}</strong>
        {text.perfect && <small>{text.perfect}</small>}
      </div>
      <p ref={label}>{text.infected}</p>
      <button aria-label="Skip intro" onClick={finish}>
        Skip intro »
      </button>
    </div>
  );
}
