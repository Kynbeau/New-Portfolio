// All times in ms. The intro duration is the sum of the successive cues.
export const intro = {
  loaderMs: 1600,
  goMs: 540,
  unlockMs: 580,
  doorMs: 450,
  ko: {
    flashFrames: 3,
    freezeMs: 190,
    shakeMs: 180,
    shakePx: 5,
    slamMs: 210,
    holdMs: 700,
    fadeMs: 140,
  },
  // Canvas coordinates in the 240 x 90 intro. Entry ends at chargeStart.
  flight: {
    entryMs: 560,
    start: [-32, -32],
    swoop: [28, 57],
    hover: [66, 18],
    exitDelayMs: 75,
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
    chargeStart: 1070,
    chargeMs: 800,
    beamMs: 460,
    deletedMs: 550,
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
    infected: "SYSTEM INFECTED...",
    arrived: "HERO ARRIVED",
    blast: "DELETE BLAST!",
    knockout: "K.O.!",
    perfect: "PERFECT!",
    defeated: "VIRUS DELETED",
    unlocked: "LEVEL 1: PORTFOLIO UNLOCKED",
  },
};
