import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "Home", icon: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z", end: true },
  {
    to: "/skills",
    label: "Skills",
    icon: "M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z",
    end: true,
  },
  {
    to: "/projects",
    label: "Projects",
    icon: "M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z",
    end: false,
  },
  {
    to: "/certificates",
    label: "Certificates",
    icon: "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11zm-2-8H8v-2h8v2zm0-4H8V8h8v2zm-2 6H8v-2h6v2z",
    end: true,
  },
  {
    to: "/experience",
    label: "Experience",
    icon: "M20 6h-4V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zM10 4h4v2h-4V4zm10 15H4V8h16v11z",
    end: true,
  },
  {
    to: "/contact",
    label: "Contact",
    icon: "M20 4H4c-1.1 0-2 .9-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
    end: true,
  },
];

function linkClass(isActive) {
  return `flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition sm:px-3 sm:text-sm ${
    isActive
      ? "gradient-accent text-white shadow-md shadow-orange-500/30"
      : "text-slate-500 hover:bg-white/50 dark:text-slate-400 dark:hover:bg-white/5"
  }`;
}

function PortfolioNav() {
  return (
    <nav
      className="mb-5 flex flex-wrap items-center justify-end gap-1.5 sm:gap-2 md:gap-2.5"
      aria-label="Primary"
    >
      {items.map(({ to, label, icon, end }) => (
        <NavLink key={to} to={to} end={end} className={({ isActive }) => linkClass(isActive)}>
          <svg className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d={icon} />
          </svg>
          <span className="whitespace-nowrap">{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default PortfolioNav;
