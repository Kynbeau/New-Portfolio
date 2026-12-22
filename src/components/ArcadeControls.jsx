import VolumeIcon from "./VolumeIcon";
import { useEffect, useRef, useState } from "react";
import { ping, cycleTheme } from "./pixelEffects";
import {
  useSound,
  toggleSound,
  setVolume,
  chime,
  tick,
  sweep,
  unlockSound,
} from "./sound";
import "./interactions.css";
import "./crt.css";

function SessionTime() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    let start = Date.now();
    try {
      const saved = Number(sessionStorage.getItem("kent:started"));
      if (saved > 0 && saved <= start) start = saved;
      else sessionStorage.setItem("kent:started", String(start));
    } catch {
      /* The timer can run without storage. */
    }
    const update = () =>
      setSeconds(Math.max(0, Math.floor((Date.now() - start) / 1000)));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="session-clock" role="timer" aria-label="Session time">
      <span>SESSION TIME</span>
      <b>
        {[Math.floor(seconds / 60), seconds % 60]
          .map((n) => String(n).padStart(2, "0"))
          .join(":")}
      </b>
    </div>
  );
}

export default function ArcadeControls({ dark, onSwitch }) {
  const { enabled: sound, volume } = useSound();
  const [open, setOpen] = useState(false);
  const disclosure = useRef(null);
  const group = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (e) => {
      if (!group.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  const cover = useRef(null);
  const stopWave = useRef(null);
  useEffect(() => {
    function hovered(e) {
      if (e.pointerType !== "mouse") return;
      const item = e.target.closest(".arcade :is(button:enabled,a[href])");
      if (item && !item.contains(e.relatedTarget)) tick();
    }
    function clicked(e) {
      if (
        e.target.closest(
          ".boot,textarea,input,select,[contenteditable=true],.volume-panel",
        )
      )
        return;
      const item = e.target.closest(".arcade :is(button:enabled,a[href])");
      ping(e, item);
      if (item && !item.matches(".sound-switch,.theme-switch")) chime();
    }
    document.addEventListener("pointerover", hovered);
    document.addEventListener("pointerdown", unlockSound);
    document.addEventListener("keydown", unlockSound);
    document.addEventListener("click", clicked, true);
    return () => {
      document.removeEventListener("click", clicked, true);
      document.removeEventListener("pointerover", hovered);
      document.removeEventListener("pointerdown", unlockSound);
      document.removeEventListener("keydown", unlockSound);
      stopWave.current?.();
    };
  }, []);
  function toggleTheme() {
    if (!cover.current.hidden) return;
    sweep();
    stopWave.current = cycleTheme(cover.current, onSwitch);
  }
  return (
    <div className="hud-controls" role="group" aria-label="Arcade controls">
      <SessionTime />
      {window.AudioContext && (
        <div
          className="sound-group"
          ref={group}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && open) {
              setOpen(false);
              disclosure.current.focus();
            }
          }}
        >
          <button
            className="theme sound-switch"
            type="button"
            aria-label="Sound effects"
            aria-pressed={sound}
            title={sound ? "Mute sound" : "Enable sound"}
            onClick={toggleSound}
          >
            <VolumeIcon sound={sound} />
          </button>
          <button
            type="button"
            className="volume-button theme"
            aria-label="Adjust sound volume"
            title="Adjust sound volume"
            aria-expanded={open}
            ref={disclosure}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
              <path d="M2 5h3v2h2v2h2V7h2V5h3v3h-2v2h-2v2H6v-2H4V8H2z" />
            </svg>
          </button>
          {open && (
            <label className="volume-panel">
              <span>SFX VOLUME</span>
              <b>{sound ? volume : 0}%</b>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                aria-label="Sound effects volume"
                value={sound ? volume : 0}
                onChange={(e) => setVolume(e.target.valueAsNumber)}
                onPointerUp={chime}
                onKeyUp={(e) => {
                  if (/^(Arrow|Home|End|Page)/.test(e.key)) chime();
                }}
              />
            </label>
          )}
        </div>
      )}
      <button
        className="theme theme-switch"
        type="button"
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        onClick={toggleTheme}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          shapeRendering="crispEdges"
        >
          <path
            d={
              dark
                ? "M11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM4 4h3v3H4zM17 4h3v3h-3zM4 17h3v3H4zM17 17h3v3h-3zM9 7h6v2h2v6h-2v2H9v-2H7V9h2z"
                : "M9 2h5v2h-3v3H9v6h2v2h3v2h5v-2h3v3h-2v2h-4v2H8v-2H5v-3H3v-3H2V9h2V6h2V4h3z"
            }
          />
        </svg>
      </button>
      <div className="theme-wave" ref={cover} hidden aria-hidden="true" />
    </div>
  );
}
