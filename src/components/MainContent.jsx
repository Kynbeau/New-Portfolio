import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  certificates,
  certificateFileUrl,
  CONTACT_EMAIL,
  education,
  experience,
  profile,
  repoProjects,
  resumeFileUrl,
  skillGroups,
  softSkills,
} from "../data/portfolio";

const services = [
  {
    title: "Full-Stack Web Apps",
    desc: "End-to-end web systems with React, Next.js, Laravel, Node.js, and TailwindCSS—from UI to API and database.",
    iconBg: "bg-sky-100 dark:bg-sky-500/15",
    iconColor: "text-blue-700 dark:text-sky-300",
    icon: (
      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
    ),
  },
  {
    title: "Mobile Development",
    desc: "Cross-platform and native mobile apps with Flutter and Android—built for real workflows outside the classroom.",
    iconBg: "bg-slate-200/90 dark:bg-slate-600/40",
    iconColor: "text-slate-700 dark:text-slate-200",
    icon: (
      <path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm0 18H7V5h10v14z" />
    ),
  },
  {
    title: "Database & Systems",
    desc: "Structured data models, role-based access, and admin tooling—designed for accuracy, reporting, and scale.",
    iconBg: "bg-blue-100 dark:bg-blue-500/15",
    iconColor: "text-blue-700 dark:text-blue-300",
    icon: (
      <path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm6 8c0 1.1-2.69 2.5-6 2.5S6 12.1 6 11V9.08c1.12.59 3.52 1.42 6 1.42s4.88-.83 6-1.42V11zm0 2.5c0 1.1-2.69 2.5-6 2.5S6 14.6 6 13.5V12.02c1.12.72 3.52 1.48 6 1.48s4.88-.76 6-1.48v1.48zm0 2.5c0 1.1-2.69 2.5-6 2.5S6 17.1 6 16v-1.51c1.12.72 3.52 1.48 6 1.48s4.88-.76 6-1.48V16z" />
    ),
  },
  {
    title: "Digital Operations & VA",
    desc: "Data entry, social media management, email template setup, client inquiries, and QA/verification—4+ months professional remote experience with a New Zealand company.",
    iconBg: "bg-sky-100/90 dark:bg-sky-500/20",
    iconColor: "text-sky-600 dark:text-sky-300",
    icon: (
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
    ),
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const sectionTitle = "text-lg font-bold uppercase tracking-wide text-slate-900 dark:text-white";
const rule = "mt-2 h-px max-w-xs bg-gradient-to-r from-blue-600 via-sky-400 to-transparent opacity-80";
const body = "leading-relaxed text-slate-600 dark:text-slate-300";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mrpgpqqq";

function ContactForm() {
  const [subject, setSubject] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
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

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  }

  const smsUrl = `sms:${profile.phone.replace(/\s/g, "")}`;

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center dark:border-white/10 dark:bg-slate-900/60">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Email</p>
          <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white break-all">{CONTACT_EMAIL}</p>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="mt-2 w-full rounded-xl bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-950/60"
          >
            {copied ? "✓ Copied!" : "Copy Email"}
          </button>
        </div>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="rounded-2xl border border-slate-200 bg-white p-4 text-center transition hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900/60 dark:hover:bg-slate-800/60"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Send Email
          </p>
          <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">Mail App</p>
          <p className="mt-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            Open Email Client →
          </p>
        </a>
        <a
          href={smsUrl}
          className="rounded-2xl border border-slate-200 bg-white p-4 text-center transition hover:bg-slate-50 dark:border-white/10 dark:bg-slate-900/60 dark:hover:bg-slate-800/60"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">SMS / Call</p>
          <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{profile.phone}</p>
          <p className="mt-2 rounded-xl bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">
            Send SMS →
          </p>
        </a>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 border-t border-slate-200 pt-5 dark:border-white/10">
        <div>
          <p className={`text-sm ${body}`}>
            Or fill in the form below — your message will be sent <span className="font-semibold">directly to my email inbox</span> and I&apos;ll reply within 24 hours.
          </p>
        </div>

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
          <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            name="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
            placeholder="e.g. Junior developer role, VA position, project inquiry"
            className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-sky-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="contact-from" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Your email
          </label>
          <input
            id="contact-from"
            type="email"
            name="email"
            value={fromEmail}
            onChange={(e) => setFromEmail(e.target.value)}
            required
            placeholder="you@example.com"
            autoComplete="email"
            className="w-full rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-sky-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}
            placeholder="Tell me about the role, responsibilities, expected timeline, or project details..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-white/80 px-3 py-2.5 text-sm text-slate-900 outline-none ring-orange-400/0 transition focus:ring-2 dark:border-white/10 dark:bg-slate-900/80 dark:text-white"
          />
        </div>

        {status === "success" ? (
          <div className="w-full rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-800 dark:border-emerald-800/40 dark:bg-emerald-950/30 dark:text-emerald-200">
            ✅ Message sent successfully! I will get back to you within 24 hours. Thank you!
          </div>
        ) : status === "error" ? (
          <div className="w-full rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm font-semibold text-red-800 dark:border-red-800/40 dark:bg-red-950/30 dark:text-red-200">
            ❌ Something went wrong. Please email me directly at {CONTACT_EMAIL} instead.
          </div>
        ) : null}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full rounded-2xl bg-black py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 disabled:cursor-not-allowed dark:bg-white dark:text-black dark:hover:bg-slate-200"
        >
          {status === "submitting" ? "⏳ Sending..." : "✅ Send Message Directly"}
        </button>
      </form>
    </div>
  );
}

function ExperienceBlock({ entry, accentClass }) {
  return (
    <article className={`space-y-3 border-l-2 pl-4 text-sm ${accentClass} ${body}`}>
      <div>
        <p className="font-semibold text-slate-900 dark:text-white">{entry.role}</p>
        <p className="mt-0.5 font-medium text-slate-800 dark:text-slate-100">
          {entry.company}
          {entry.location ? ` · ${entry.location}` : ""}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {entry.period}
          {entry.type ? ` · ${entry.type}` : ""}
        </p>
      </div>
      <ul className="list-disc space-y-1.5 pl-4">
        {entry.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}

export function HomeSection() {
  const featured = repoProjects.filter((p) => p.featured);

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      className="flex flex-col gap-6 lg:gap-7"
    >
      <motion.section
        variants={fadeUp}
        className="relative overflow-hidden rounded-2xl border border-sky-200/70 bg-gradient-to-br from-sky-50/90 via-white/80 to-blue-50/70 p-5 dark:border-sky-500/20 dark:from-slate-900/60 dark:via-slate-900/40 dark:to-blue-950/30 md:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            {profile.openToWork ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-300/80 bg-sky-50 px-3 py-1 text-xs font-semibold text-blue-800 dark:border-sky-500/30 dark:bg-sky-950/40 dark:text-sky-200">
                <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" aria-hidden />
                Open to work · Graduated {profile.graduation}
              </span>
            ) : null}
            <h2 className="text-xl font-bold leading-tight text-slate-900 dark:text-white md:text-2xl">
              I build full-stack systems that ship—from web dashboards to mobile field apps.
            </h2>
            <p className={`text-sm md:text-base ${body}`}>{profile.summary}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {profile.highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/70 bg-white/70 px-3 py-2.5 dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {item.label}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            to="/projects"
            className="gradient-accent rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:brightness-110"
          >
            View projects
          </Link>
          <a
            href={resumeFileUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            Open resume
          </a>
          <Link
            to="/contact"
            className="rounded-xl border border-slate-200 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            Contact me
          </Link>
        </div>
      </motion.section>

      <motion.section variants={fadeUp} className="space-y-4">
        <div>
          <h2 className={sectionTitle}>Featured work</h2>
          <div className={rule} />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {featured.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-slate-200/80 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-blue-600 dark:text-sky-300">
                {project.category}
              </p>
              <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                {project.title}
                {project.subtitle ? (
                  <span className="font-semibold text-slate-600 dark:text-slate-300"> — {project.subtitle}</span>
                ) : null}
              </h3>
              <p className={`mt-2 text-sm ${body}`}>{project.description}</p>
              {project.highlights ? (
                <ul className={`mt-3 space-y-1 text-xs ${body}`}>
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-sky-500" aria-hidden>
                        •
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={fadeUp} className="space-y-3">
        <div>
          <h2 className={sectionTitle}>What I bring</h2>
          <div className={rule} />
        </div>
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
        <p className={`mt-3 max-w-2xl text-sm ${body}`}>
          Aligned with my resume—focused on stacks I have used to build complete, production-style systems.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-slate-200/80 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5"
          >
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{group.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-slate-200/90 bg-white/60 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white/50 p-4 dark:border-white/10 dark:bg-white/5">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Soft skills</h3>
        <p className={`mt-1 text-sm ${body}`}>How I approach problems, details, and new technical work.</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {softSkills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-slate-200/90 bg-white/60 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              {skill}
            </li>
          ))}
        </ul>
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
                  ? "border-sky-300/80 bg-sky-50/50 dark:border-sky-500/30 dark:bg-sky-950/20"
                  : "border-slate-200/80 bg-white/50 dark:border-white/10 dark:bg-white/5"
              }`}
            >
              <span className="font-medium text-slate-800 dark:text-slate-100">{c.title}</span>
              <span className="flex flex-wrap items-center gap-2">
                {c.note ? (
                  <span className="rounded-full bg-white/80 px-2 py-0.5 text-xs text-blue-700 dark:bg-blue-900/40 dark:text-sky-200">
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
        <p className={`mt-3 max-w-2xl text-sm ${body}`}>
          Professional experience plus the education path behind my IT background.
        </p>
      </div>

      <div className="space-y-6">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Work</h3>
        <div className="space-y-6">
          {experience.map((entry, index) => (
            <ExperienceBlock
              key={entry.id}
              entry={entry}
              accentClass={index === 0 ? "border-blue-500/70" : "border-sky-400/60"}
            />
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Education</h3>
        <div className="space-y-5">
          {education.map((entry) => (
            <article
              key={entry.id}
              className={`space-y-1 border-l-2 border-sky-400/60 pl-4 text-sm ${body}`}
            >
              <p className="font-semibold text-slate-900 dark:text-white">{entry.degree}</p>
              <p className="font-medium text-slate-800 dark:text-slate-100">{entry.school}</p>
              <p className="text-slate-500 dark:text-slate-400">
                {entry.location} · {entry.period}
              </p>
              {entry.note ? <p className="text-xs font-medium text-sky-700 dark:text-sky-300">{entry.note}</p> : null}
            </article>
          ))}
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
        <p className={`mt-3 text-sm ${body}`}>
          Actively looking for Junior Developer, Virtual Assistant, Data Entry, SMM, and related roles. I reply quickly — reach out anytime.
        </p>
      </div>
      <ContactForm />
    </motion.div>
  );
}
