// Times in milliseconds. The final 500 ms are reserved for the door transition.
export const intro = {
  durationMs: 5650,
  // Canvas coordinates in the 240 x 90 intro. Entry ends at chargeStart.
  flight: {
    entryMs: 920,
    start: [-32, -32],
    swoop: [28, 57],
    hover: [66, 18],
    exitDelayMs: 185,
    exitMs: 830,
    climb: [162, 22],
    end: [270, -52],
  },
  idle: {
    bobPx: 8, // total vertical travel in CSS pixels
    bobMs: 2500,
    driftPx: 5,
    driftMs: 5800,
  },
  attack: {
    chargeStart: 2700,
    chargeMs: 600,
    beamMs: 460,
    shakeMs: 300,
    deletedMs: 720,
  },
  colors: {
    hair: "#161d38",
    hairLight: "#46cedd",
    flame: "#19ecff",
    orb: "#31f5ff",
    beam: "#00dcff",
    background: "#0c0a1b",
    accent: "#65ffd1",
    danger: "#ff517b",
  },
  text: {
    loading: "LOADING",
    infected: "SYSTEM INFECTED...",
    arrived: "HERO ARRIVED",
    blast: "DELETE BLAST!",
    defeated: "VIRUS DELETED",
    unlocked: "LEVEL 1: PORTFOLIO UNLOCKED",
  },
};
