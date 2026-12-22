import { useSyncExternalStore } from "react";

const key = "kent:sfx";
const defaultVolume = 45;
let settings = { enabled: false, volume: defaultVolume };
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (
    typeof saved?.enabled === "boolean" &&
    Number.isInteger(saved.volume) &&
    saved.volume > 0 &&
    saved.volume <= 100
  )
    settings = saved;
} catch {
  /* Storage may be unavailable. */
}

const listeners = new Set();
function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export function useSound() {
  return useSyncExternalStore(subscribe, () => settings);
}
let context;
function notify() {
  listeners.forEach((fn) => fn());
}
export function useAudioReady() {
  return useSyncExternalStore(subscribe, () => context?.state === "running");
}
export function armSound() {
  unlockSound();
  chime();
}
function save(enabled, volume) {
  settings = { enabled, volume };
  try {
    localStorage.setItem(key, JSON.stringify(settings));
  } catch {
    /* In-memory preferences still work. */
  }
  notify();
}
export function toggleSound() {
  save(!settings.enabled, settings.volume);
  if (settings.enabled) chime();
}
export function setVolume(volume) {
  save(volume > 0, volume || settings.volume);
}

// Only resume during a user gesture. Never queue a blocked hit for later.
export function unlockSound(event) {
  if (event?.target?.closest?.(".ko-audio")) return;
  if (!window.AudioContext || !settings.enabled) return;
  if (!context) {
    context = new AudioContext();
    context.onstatechange = notify;
    notify();
  }
  if (context.state === "suspended") context.resume().catch(() => {});
}
// Start Hz, end Hz, peak gain and duration in seconds.
const cues = {
  hover: [1340, 1140, 0.014, 0.044],
  click: [620, 1100, 0.045, 0.095],
  theme: [280, 72, 0.064, 0.33],
  charge: [175, 875, 0.056, 0.68],
  beam: [1400, 100, 0.08, 0.19],
  hit: [360, 48, 0.09, 0.22],
};
function play(kind) {
  if (!window.AudioContext || !settings.enabled) return;
  if (kind === "click" || kind === "theme") unlockSound();
  if (
    !context ||
    (kind !== "click" && kind !== "theme" && context.state !== "running")
  )
    return;
  const [start, end, peak, duration] = cues[kind];
  const note = context.createOscillator();
  const gain = context.createGain();
  const t = context.currentTime;
  note.type = kind === "hit" ? "square" : "sine";
  note.frequency.setValueAtTime(start, t);
  note.frequency.exponentialRampToValueAtTime(
    end,
    t + (kind === "hit" ? 0.13 : duration * 0.8),
  );
  const level = (peak * settings.volume) / 100;
  if (kind === "hit") gain.gain.setValueAtTime(level, t);
  else {
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(level, t + 0.005);
  }
  gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  note.connect(gain).connect(context.destination);
  note.start(t);
  note.stop(t + duration + 0.01);
}
export const tick = () => play("hover");
export const chime = () => play("click");
export const sweep = () => play("theme");
export const chargeSound = () => play("charge");
export const beamSound = () => play("beam");
export const hitSound = () => play("hit");
