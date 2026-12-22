export default function ProjectCard({ project, level }) {
  const { title, description, image, web, mobile } = project;
  return (
    <article className="feature">
      {image ? (
        <a href={image}>
          <img src={image} alt={title + " screenshot"} loading="lazy" />
        </a>
      ) : (
        <div className="pulse-art" aria-hidden="true">
          <svg
            viewBox="0 0 120 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M12 32h27v-8h10V9h7v39h8V30h8v-9h7v11h29" />
          </svg>
        </div>
      )}
      <div>
        <small>Level {String(level).padStart(2, "0")}</small>
        <h3>{title}</h3>
        <p>{description}</p>
        {web && (
          <div className="repos">
            <a href={web}>{mobile ? "Web repository" : "GitHub"} ↗</a>
            {mobile && <a href={mobile}>Mobile repository ↗</a>}
          </div>
        )}
      </div>
    </article>
  );
}
