import { useEffect, useRef } from "react";
import { skillGroups } from "../data/portfolio";
import { flyingHero } from "./sprites";

export default function PlayerStats({ maxXP }) {
  const portrait = useRef(null);
  const average =
    skillGroups.reduce((total, group) => total + group.xp, 0) /
    skillGroups.length;
  const stars = Math.round(average);
  useEffect(() => {
    const ctx = portrait.current.getContext("2d");
    ctx.clearRect(0, 0, 48, 48);
    flyingHero(ctx, 6, 3, 2, 180);
  }, []);
  return (
    <aside className="player-panel hud-frame" aria-labelledby="player-title">
      <div className="player-header">
        <canvas
          ref={portrait}
          width="48"
          height="48"
          role="img"
          aria-label="Kent’s pixel hero wearing a cyan jetpack"
        />
        <div>
          <h3 id="player-title">Player Stats</h3>
          <div className="xp-stars" aria-hidden="true">
            {"★".repeat(stars)}
            <span>{"☆".repeat(maxXP - stars)}</span>
          </div>
          <p>
            LEVEL · Avg XP {Number(average.toFixed(2))}/{maxXP}
          </p>
        </div>
      </div>
      <dl>
        {skillGroups.map(({ title, xp, code }) => (
          <div key={title}>
            <dt>
              <b>{code}</b>
              {title}
            </dt>
            <dd>
              {xp}
              <span>/{maxXP}</span>
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
