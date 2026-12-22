import "./boot-screen.css";

export default function BootScreen({
  panel,
  track,
  timer,
  progress,
  children,
}) {
  return (
    <>
      <div className="startup" ref={panel}>
        <div className="load-stage">
          <div className="boot-title">
            KEN.DEV <em>MODE</em>
          </div>
          <canvas ref={track} width="768" height="126" aria-hidden="true" />
          <div className="load-frame">
            <div ref={progress} />
          </div>
        </div>
        <div className="go-stage" aria-hidden="true">
          <div className="go-sparks">
            {Array.from({ length: 45 }, (_, i) => (
              <i key={i} style={{ "--beat": -((i * 73) % 530) + "ms" }} />
            ))}
          </div>
          <strong className="boot-title">GO!</strong>
          <span>△ SELECT</span>
          <span>□ MENU</span>
          <span>○ CANCEL</span>
          <span>× ENTER</span>
        </div>
      </div>
      <div className="boot-hud">
        <span>
          PLAYER 1 <b>000000000</b>
        </span>
        <span>WORLD 1-1</span>
        <div className="boot-clock">
          {children}
          <span>
            TIME <b ref={timer}>00:00:00</b>
          </span>
        </div>
      </div>
    </>
  );
}
