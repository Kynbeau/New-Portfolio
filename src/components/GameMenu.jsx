import { Fragment, useId, useRef, useState, useSyncExternalStore } from "react";

const accordion = window.matchMedia("(max-width: 760px)");
function subscribe(handler) {
  accordion.addEventListener("change", handler);
  return () => accordion.removeEventListener("change", handler);
}

function Marker({ quest }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      {quest ? (
        <path
          fillRule="evenodd"
          d="M3 1h2v1h7v2h6v9h-7v-2H5v6h3v2H1v-2h2zM5 4v5h8v2h3V6h-6V4z"
        />
      ) : (
        <path
          fillRule="evenodd"
          d="M1 3h7v2h10v3h2v2h-1v3h-1v3h-1v2H1zM3 5v6h1V8h12V7H7V5zM6 10v2H5v3H4v1h11v-2h1v-3h1v-1z"
        />
      )}
    </svg>
  );
}

export default function GameMenu({ items, kind, children }) {
  const mobile = useSyncExternalStore(subscribe, () => accordion.matches);
  const [selected, select] = useState(0);
  const active = !mobile && selected === -1 ? 0 : selected;
  const buttons = useRef([]);
  const id = useId();
  function move(event, index) {
    const count = items.length;
    const target = {
      ArrowDown: (index + 1) % count,
      ArrowUp: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (typeof target !== "number") return;
    event.preventDefault();
    if (!mobile) select(target);
    buttons.current[target].focus();
  }
  return (
    <div className="menu-layout">
      {items.map((item, i) => {
        const open = active === i;
        const buttonId = id + "-item-" + i;
        const panelId = id + "-panel-" + i;
        return (
          <Fragment key={buttonId}>
            <button
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              id={buttonId}
              className="menu-entry"
              aria-expanded={open}
              aria-controls={panelId}
              onPointerEnter={(e) => {
                if (!mobile && e.pointerType === "mouse") select(i);
              }}
              onClick={() => select(mobile && open ? -1 : i)}
              onKeyDown={(e) => move(e, i)}
            >
              <Marker quest={kind === "Quest"} />
              <span>
                <small>
                  {kind} {String(i + 1).padStart(2, "0")}
                  {item.period && "  /  " + item.period}
                </small>
                <strong>{item.title ?? item.role}</strong>
              </span>
              <span className="menu-arrow" aria-hidden="true">
                {mobile ? (open ? "−" : "+") : "▶"}
              </span>
            </button>
            <div
              className="menu-detail hud-frame"
              role="region"
              aria-labelledby={buttonId}
              id={panelId}
              hidden={!open}
            >
              {open && children(item, i)}
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
