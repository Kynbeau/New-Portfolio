import { motion } from "framer-motion";
import { useState } from "react";
import { certificates, certificateFileUrl, CONTACT_EMAIL } from "../data/portfolio";

const TECH_SKILLS = [
  "HTML/CSS",
  "JavaScript",
  "PHP",
  "React",
  "Node.js",
  "SQL",
  "Git",
  "Tailwind CSS",
];

const SOFT_SKILLS = [
  "Willing to learn",
  "Problem-solving",
  "Adaptability",
  "Attention to detail",
  "Team collaboration",
];

const services = [
  {
    title: "Web Development",
    desc: "Responsive sites and web apps with modern, maintainable stacks.",
    iconBg: "bg-orange-100 dark:bg-orange-500/20",
    iconColor: "text-orange-600 dark:text-orange-400",
    icon: (
      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
    ),
  },
  {
    title: "App Development",
    desc: "Structured application logic and interfaces people can rely on.",
    iconBg: "bg-slate-200/90 dark:bg-slate-600/40",
    iconColor: "text-slate-700 dark:text-slate-200",
    icon: (
      <path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm0 18H7V5h10v14z" />
    ),
  },
  {
    title: "UI/UX Designing",
    desc: "Layouts, typography, and flows that stay clear and approachable.",
    iconBg: "bg-sky-100/90 dark:bg-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-300",
    icon: (
      <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-1.02-1.15-1.61-2.67-1.61-4.49 0-3.15 2.56-5.71 5.71-5.71 1.82 0 3.34.59 4.49 1.61.27.24.62.39 1.01.39.83 0 1.5-.67 1.5-1.5 0-4.97-4.03-9-9-9zm9.71 8.29l-3-3A.996.996 0 0 0 17 8a.996.996 0 0 0-.71.29l-6.42 6.42-.58-.58a.996.996 0 1 0-1.41 1.41l1.5 1.5c.39.39 1.02.39 1.41 0l7.12-7.12c.39-.39.39-1.02 0-1.41z" />
    ),
  },
  {
    title: "Data Administration",
    desc:
      "Managing databases—security, performance, and access—with solid installs, configuration, backups, and user controls.",
    iconBg: "bg-amber-100 dark:bg-amber-500/20",
    iconColor: "text-amber-700 dark:text-amber-300",
    icon: (
      <path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm6 8c0 1.1-2.69 2.5-6 2.5S6 12.1 6 11V9.08c1.12.59 3.52 1.42 6 1.42s4.88-.83 6-1.42V11zm0 2.5c0 1.1-2.69 2.5-6 2.5S6 14.6 6 13.5V12.02c1.12.72 3.52 1.48 6 1.48s4.88-.76 6-1.48v1.48zm0 2.5c0 1.1-2.69 2.5-6 2.5S6 17.1 6 16v-1.51c1.12.72 3.52 1.48 6 1.48s4.88-.76 6-1.48V16z" />
    ),
  },
];

const ABOUT_SUMMARY =
  "I’m a BSIT student at the University of Mindanao Digos College who likes building digital tools that are simple, useful, and people-centered. I care about communication, steady learning, and systems that solve real problems. I’m comfortable across front-end and back-end and want to grow into a well-rounded developer who ships meaningful work for communities and everyday tasks.";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const sectionTitle = "text-lg font-bold uppercase tracking-wide text-slate-900 dark:text-white";
const rule = "mt-2 h-px max-w-xs bg-gradient-to-r from-orange-400 via-red-400 to-transparent opacity-80";
const body = "leading-relaxed text-slate-600 dark:text-slate-300";

function ContactForm() {
  const [subject, setSubject] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const bodyText = `From: ${fromEmail}\n\n${message}`;
    const url = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = url;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className={`text-sm ${body}`}>
        Hiring or collaborating? Add a subject, your email, and a message. Submit opens your mail app with everything
        filled in—same address as in the sidebar ({CONTACT_EMAIL}).
      </p>
      <div>
        <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
          placeholder="e.g. Internship inquiry"
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-orange-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
        />
      </div>
      <div>
        <label htmlFor="contact-from" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
          Your email
        </label>
        <input
          id="contact-from"
          type="email"
          value={fromEmail}
          onChange={(e) => setFromEmail(e.target.value)}
          required
          placeholder="you@example.com"
          autoComplete="email"
          className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-orange-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
          Message
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          placeholder="Tell me about the role or project…"
          className="w-full resize-y rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-orange-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-2xl bg-black py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-slate-200"
      >
        Open in email app
      </button>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Uses your default mail client. For longer messages or attachments, email directly or connect a service like
        Formspree later.
      </p>
    </form>
  );
}

export function HomeSection() {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      className="flex flex-col gap-6 lg:gap-7"
    >
      <motion.section variants={fadeUp} className="space-y-3">
        <div>
          <h2 className={sectionTitle}>About me</h2>
          <div className={rule} />
        </div>
        <p className={`max-w-2xl text-sm md:text-base ${body}`}>{ABOUT_SUMMARY}</p>
      </motion.section>

      <motion.section variants={fadeUp} className="space-y-4">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">What I do!</h3>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {services.map((s) => (
            <motion.div
              key={s.title}
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className="rounded-2xl border border-slate-200/80 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5"
            >
              <div className={`mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl ${s.iconBg}`}>
                <svg className={`h-5 w-5 ${s.iconColor}`} fill="currentColor" viewBox="0 0 24 24">
                  {s.icon}
                </svg>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white md:text-base">{s.title}</h4>
              <p className={`mt-1.5 text-xs md:text-sm ${body}`}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <motion.div variants={fadeUp} initial="hidden" animate="show" className="space-y-6">
      <div>
        <h2 className={sectionTitle}>Skills</h2>
        <div className={rule} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Technical</h3>
          <p className={`text-sm ${body}`}>Languages, frameworks, and tools I use in projects and coursework.</p>
          <ul className="flex flex-wrap gap-2">
            {TECH_SKILLS.map((t) => (
              <li
                key={t}
                className="rounded-lg border border-slate-200/90 bg-white/60 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Soft skills</h3>
          <p className={`text-sm ${body}`}>How I work with people, problems, and new environments.</p>
          <ul className="flex flex-wrap gap-2">
            {SOFT_SKILLS.map((t) => (
              <li
                key={t}
                className="rounded-lg border border-slate-200/90 bg-white/60 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export function CertificatesSection() {
  return (
    <motion.div variants={fadeUp} initial="hidden" animate="show" className="space-y-6">
      <div>
        <h2 className={sectionTitle}>Certificates</h2>
        <div className={rule} />
      </div>
      <p className={`text-sm ${body}`}>
        The first two are <span className="font-medium text-slate-800 dark:text-slate-100">ITS</span> examinations
        (₱850 each) that I passed. Tap a row to open the PDF.
      </p>
      <ul className="space-y-2">
        {certificates.map((c) => (
          <li key={c.filename}>
            <a
              href={certificateFileUrl(c.filename)}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-sm transition hover:bg-white/60 dark:hover:bg-white/5 ${
                c.featured
                  ? "border-orange-300/80 bg-orange-50/50 dark:border-orange-500/30 dark:bg-orange-950/20"
                  : "border-slate-200/80 bg-white/50 dark:border-white/10 dark:bg-white/5"
              }`}
            >
              <span className="font-medium text-slate-800 dark:text-slate-100">{c.title}</span>
              <span className="flex flex-wrap items-center gap-2">
                {c.note ? (
                  <span className="rounded-full bg-white/80 px-2 py-0.5 text-xs text-orange-700 dark:bg-orange-900/40 dark:text-orange-200">
                    {c.note}
                  </span>
                ) : null}
                <span className="text-slate-500 dark:text-slate-400">PDF</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function ExperienceSection() {
  return (
    <motion.div variants={fadeUp} initial="hidden" animate="show" className="space-y-8">
      <div>
        <h2 className={sectionTitle}>Experience</h2>
        <div className={rule} />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Academic</h3>
        <div className={`mt-3 space-y-3 border-l-2 border-sky-400/60 pl-4 text-sm ${body}`}>
          <p className="font-medium text-slate-800 dark:text-slate-100">
            University of Mindanao Digos College — BSIT (2022–Present)
          </p>
          <p className="text-slate-500 dark:text-slate-400">Academic · 2022–Present</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-4">
            <li>Developed multiple school projects with real system workflows.</li>
            <li>Worked in teams using basic SDLC practices.</li>
            <li>Built web applications with PHP, MySQL, HTML, CSS, and JavaScript.</li>
            <li>Participated in debugging, testing, and documentation tasks.</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Work</h3>
        <div className={`mt-3 space-y-3 border-l-2 border-orange-400/60 pl-4 text-sm ${body}`}>
          <p className="font-medium text-slate-800 dark:text-slate-100">Bing Listing Assistant</p>
          <p className="text-slate-500 dark:text-slate-400">Freelance / Online work · 2020</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-4">
            <li>Managed business information submissions for Bing Places.</li>
            <li>Updated and organized store details such as names, addresses, and categories.</li>
            <li>Ensured accuracy and completeness of listings before submission.</li>
            <li>Learned basic online workflow, data entry, and client communication.</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export function ContactSection() {
  return (
    <motion.div variants={fadeUp} initial="hidden" animate="show" className="space-y-5">
      <div>
        <h2 className={sectionTitle}>Contact</h2>
        <div className={rule} />
      </div>
      <ContactForm />
    </motion.div>
  );
}
