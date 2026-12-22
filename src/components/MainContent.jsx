import GameMenu from "./GameMenu";
import PlayerStats from "./PlayerStats";
import ContinuePrompt from "./ContinuePrompt";
import "./game-menu.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar, { Resume } from "./Sidebar";
import ProjectCard from "./ProjectCard";
import AchievementIcon from "./AchievementIcon";
import Skyline from "./Skyline";
import {
  CONTACT_EMAIL,
  profile,
  experience,
  projects,
  achievements,
  skillGroups,
} from "../data/portfolio";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mrpgpqqq";

function ContactForm() {
  const [subject, setSubject] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [honeypot, setHoneypot] = useState(""); // anti-spam

  async function handleSubmit(e) {
    e.preventDefault();

    if (honeypot) return; // spambot detected
    if (status === "submitting") return;

    setStatus("submitting");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          subject: subject || "New inquiry from portfolio",
          email: fromEmail,
          message: message,
        }),
      });
      if (res.ok) {
        setStatus("success");
        setSubject("");
        setFromEmail("");
        setMessage("");
        setTimeout(() => setStatus("idle"), 8000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 8000);
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 8000);
    }
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 border-t border-slate-200 pt-5 dark:border-white/10"
      >
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required

            className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-sky-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
          />
        </div>
        <div>
          <label
            htmlFor="contact-from"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Your email
          </label>
          <input
            id="contact-from"
            type="email"
            name="email"
            value={fromEmail}
            onChange={(e) => setFromEmail(e.target.value)}
            required

            autoComplete="email"
            className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-sky-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
          />
        </div>
        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}

            className="w-full resize-y rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-orange-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
          />
        </div>

        {status === "success" ? (
          <div className="w-full rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-800 dark:border-emerald-800/40 dark:bg-emerald-950/30 dark:text-emerald-200">
            Message sent.
          </div>
        ) : status === "error" ? (
          <div className="w-full rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm font-semibold text-red-800 dark:border-red-800/40 dark:bg-red-950/30 dark:text-red-200">
            ❌ Something went wrong. Please email me directly at {CONTACT_EMAIL}{" "}
            instead.
          </div>
        ) : null}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-2xl bg-black py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed dark:bg-white dark:text-black dark:hover:bg-slate-200"
        >
          {status === "submitting" ? "⏳ Sending..." : "Send message"}
        </button>
      </form>
    </div>
  );
}

function Roles() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={"roles" + (paused ? " paused" : "")}>
      <div className="titles">
        <span>Full-Stack Developer</span>
        <span>AI-Assisted Developer &amp; Prompt Engineer</span>
        <span>Problem Solver</span>
      </div>
      <button
        type="button"
        aria-label={paused ? "Resume rotating roles" : "Pause rotating roles"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}

export function HomeSection() {
  return (
    <div className="flex flex-col gap-7">
      <section className="level">
        <Skyline />
        <div className="bio">
          <h1>
            Kent Andrey F. <span>Aguhob</span>
          </h1>

          <p className="headline">{profile.headline}</p>
          <div className="actions">
            <Link to="/projects">▶ View projects</Link>
            <Resume />
          </div>
        </div>
      </section>
      <section className="about hud-frame" id="about" tabIndex={-1}>
        <img src="/profile.jpg" alt={profile.name} width="160" height="160" />
        <div>
          <h2>About</h2>
          <Roles />
          <p>{profile.summary}</p>
          <Sidebar />
        </div>
      </section>
      <section>
        <div className="section-row">
          <h2>Featured work</h2>
          <Link to="/projects">All projects →</Link>
        </div>
        <ProjectCard project={projects[0]} level={1} />
      </section>
      <ContactSection />
    </div>
  );
}
export function SkillsSection() {
  const maxXP = 8;
  return (
    <div className="space-y-6">
      <h2>Stats</h2>
      <p className="stat-key">
        Each bar is my self-rated XP level (out of 8) for that skill area.
      </p>
      <div className="stats-layout">
        <div className="stats-grid hud-frame">
          {skillGroups.map(({ title, skills, xp }) => (
            <section className="skill-card" key={title}>
              <header>
                <h3>{title}</h3>
                <strong aria-hidden="true">{xp} XP</strong>
              </header>
              <div
                className="meter"
                role="meter"
                aria-label={`${title}: ${xp} out of ${maxXP} XP`}
                aria-valuemin={0}
                aria-valuemax={maxXP}
                aria-valuenow={xp}
              >
                {Array.from({ length: maxXP }, (_, i) => (
                  <i key={i}>
                    {i < xp && <b style={{ animationDelay: i * 85 + "ms" }} />}
                  </i>
                ))}
              </div>
              <ul>
                {skills.map((skill, i) => (
                  <li key={skill} style={{ animationDelay: i * 55 + "ms" }}>
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <PlayerStats maxXP={maxXP} />
      </div>
    </div>
  );
}

export function AchievementsSection() {
  return (
    <section aria-labelledby="achievements-heading">
      <h2 id="achievements-heading">Achievements</h2>
      <div className="achievement-grid hud-frame">
        {achievements.map(({ title, description, icon, file }, index) => (
          <article
            key={title}
            className="achievement"
            style={{ "--delay": (index % 4) * 65 + "ms" }}
          >
            <div className="award-icon">
              <AchievementIcon icon={icon} />
            </div>
            <div className="award-copy">
              <div className="award-status">
                <span className="award-tag">UNLOCKED</span>
                <span className="award-toast" aria-hidden="true">
                  ACHIEVEMENT UNLOCKED
                </span>
                {file && (
                  <a href={file} aria-label={"Open PDF for " + title}>
                    PDF ↗
                  </a>
                )}
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="game-section">
      <h2>Quest Log</h2>
      <GameMenu items={experience} kind="Quest">
        {(entry, i) => (
          <article className="quest-info">
            <small>
              Quest {String(i + 1).padStart(2, "0")} · {entry.period}
            </small>
            <h3>{entry.role}</h3>
            <strong>{entry.company}</strong>
            <ul>
              {entry.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </article>
        )}
      </GameMenu>
    </section>
  );
}
export function ContactSection() {
  return (
    <section className="game-section">
      <h2>Contact</h2>
      <ContinuePrompt>
        <Sidebar />
        <ContactForm />
      </ContinuePrompt>
    </section>
  );
}
