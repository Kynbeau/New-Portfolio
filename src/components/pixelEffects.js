const motion = matchMedia("(prefers-reduced-motion: reduce)");
const cycleMs = 620;

// The leading edge travels down the viewport. Switch behind the opaque frame.
export function cycleTheme(screen, swap) {
  if (motion.matches) {
    swap();
    return;
  }
  screen.style.setProperty("--cycle-ms", cycleMs + "ms");
  screen.hidden = false;
  const wipe = screen.animate(
    [
      { transform: "translateY(-103%)" },
      { transform: "translateY(0)", offset: 0.57 },
      { transform: "translateY(0)", offset: 0.69 },
      { transform: "translateY(101%)" },
    ],
    { duration: cycleMs, fill: "both" },
  );
  let switched = false;
  function change() {
    if (!switched) {
      switched = true;
      swap();
    }
  }
  const timer = setTimeout(change, cycleMs * 0.62);
  function clear() {
    clearTimeout(timer);
    screen.hidden = true;
    wipe.cancel();
    motion.removeEventListener("change", finish);
  }
  function finish() {
    change();
    clear();
  }
  wipe.onfinish = finish;
  motion.addEventListener("change", finish);
  return clear;
}

function effect(name, x, y) {
  const node = document.createElement("i");
  node.className = name;
  node.setAttribute("aria-hidden", "true");
  node.style.left = x + "px";
  node.style.top = y + "px";
  document.body.append(node);
  return node;
}

export function ping(event, item) {
  if (motion.matches) return;
  const rect = (item || event.target).getBoundingClientRect();
  const x = event.detail ? event.clientX : rect.left + rect.width / 2;
  const y = event.detail ? event.clientY : rect.top + rect.height / 2;
  const ring = effect("hud-ping", x, y);
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement("i");
    spark.style.setProperty("--angle", i * 45 + 12 + "deg");
    ring.append(spark);
  }
  let flash;
  if (item) {
    flash = effect("hud-flash", rect.left - 3, rect.top - 3);
    flash.style.width = rect.width + 6 + "px";
    flash.style.height = rect.height + 6 + "px";
  }
  function clear() {
    ring.remove();
    flash?.remove();
    motion.removeEventListener("change", clear);
  }
  motion.addEventListener("change", clear);
  setTimeout(clear, 380);
}
