import { motion } from "framer-motion";

const icons = {
  house: (
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z" />
  ),
  school: (
    <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91v6h2V9L12 3z" />
  ),
  heart: (
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  ),
  camera: (
    <path d="M9 3L7.17 5H4c-1.1 0-2 .9-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7c0-1.1-.9-2-2-2h-3.17L15 3H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-2c1.65 0 3-1.35 3-3s-1.35-3-3-3-3 1.35-3 3 1.35 3 3 3z" />
  ),
  leaf: (
    <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95.37C8.02 17.38 9.5 13.5 12 12c2.5 1.5 3.98 5.38 5.33 10.37l.95-.37 1.89-.66C18.1 16.17 16 10 7 8c0 0 6-4 10-4z" />
  ),
  hotel: (
    <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4zM19 12h-8v-2h8v2z" />
  ),
};

function ProjectCard({
  title,
  subtitle,
  category,
  description,
  highlights,
  tech,
  featured,
  repoUrl,
  repoUrlMobile,
  prototypeUrl,
  bannerImage,
  bannerClass,
  bannerIcon = "house",
  iconColor = "text-white",
}) {
  const isRepo = Boolean(repoUrl);
  const hasProtoLink = Boolean(prototypeUrl);
  const Icon = icons[bannerIcon] || icons.house;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-shadow hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900/80"
    >
      {bannerImage ? (
        <div
          className="relative h-40 w-full bg-slate-200 bg-cover bg-top dark:bg-slate-800"
          style={{ backgroundImage: `url(${bannerImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      ) : (
        <div
          className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${bannerClass} px-4`}
        >
          <svg
            className={`h-16 w-16 opacity-90 ${iconColor}`}
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            {Icon}
          </svg>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold leading-tight text-slate-900 dark:text-white">
          {title}
          {subtitle ? (
            <>
              {" "}
              <span className="font-semibold text-slate-600 dark:text-slate-300">— {subtitle}</span>
            </>
          ) : null}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
            {category}
          </span>
          {featured ? (
            <span className="inline-flex w-fit rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-3 py-1 text-xs font-bold text-white shadow-sm shadow-blue-500/30">
              Featured
            </span>
          ) : null}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{description}</p>

        {highlights?.length ? (
          <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            {highlights.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-blue-500" aria-hidden>•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          {tech.slice(0, 6).map((t) => (
            <span
              key={t}
              className="rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6 space-y-2">
          {isRepo ? (
            <>
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-accent block w-full rounded-2xl py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition hover:brightness-110"
              >
                {repoUrlMobile ? "View Web Repository" : "View Repository"}
              </a>
              {repoUrlMobile ? (
                <a
                  href={repoUrlMobile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-2xl border-2 border-blue-400 bg-white py-3 text-center text-sm font-bold text-blue-700 transition hover:bg-blue-50 dark:border-cyan-500/40 dark:bg-slate-900 dark:text-sky-300 dark:hover:bg-slate-800"
                >
                  View Mobile Repository
                </a>
              ) : null}
            </>
          ) : hasProtoLink ? (
            <a
              href={prototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-accent block w-full rounded-2xl py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-500/30 transition hover:brightness-110"
            >
              View Prototype
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 py-3 text-center text-sm font-semibold text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500"
              title="Prototype link coming soon"
            >
              Prototype Coming Soon
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
