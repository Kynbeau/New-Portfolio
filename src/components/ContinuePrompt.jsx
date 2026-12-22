import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ContinuePrompt({ children }) {
  const [mode, setMode] = useState("ask");
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const options = useRef(null);
  const yes = useRef(null);
  const no = useRef(null);
  useEffect(() => {
    if (mode === "yes") {
      options.current.querySelector("a")?.focus({ preventScroll: true });
      options.current.scrollIntoView({ block: "nearest" });
    }
    if (mode !== "bye") return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(
      () => {
        if (pathname !== "/") navigate("/");
        else setMode("ask");
        window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
        document.querySelector(".brand")?.focus({ preventScroll: true });
      },
      reduced ? 650 : 1250,
    );
    return () => clearTimeout(timer);
  }, [mode, navigate, pathname]);
  function choose(e) {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      (e.target === yes.current ? no : yes).current.focus();
    }
  }
  return (
    <section className="continue-panel hud-frame" aria-label="Contact">
      <div className="prompt-wrap">
        <p role="status">
          {mode === "bye" ? (
            <span className="wave-bye">See you soon!</span>
          ) : (
            "CONTINUE?"
          )}
        </p>
        <div className="choices" hidden={mode === "bye"} onKeyDown={choose}>
          <button
            ref={yes}
            type="button"
            onClick={() => setMode("yes")}
            aria-expanded={mode === "yes"}
            aria-controls="contact-options"
          >
            YES
          </button>
          <button ref={no} type="button" onClick={() => setMode("bye")}>
            NO
          </button>
        </div>
      </div>
      <div
        id="contact-options"
        ref={options}
        hidden={mode !== "yes"}
        className="space-y-6"
      >
        {children}
      </div>
    </section>
  );
}
