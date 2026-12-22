import { NavLink, Link, useLocation } from "react-router-dom";

const items = [
  {
    to: "/skills",
    label: "Stats",
    end: true,
  },
  {
    to: "/projects",
    label: "Levels",
    end: false,
  },
  {
    to: "/certificates",
    label: "Certifications",
    end: true,
  },
  {
    to: "/experience",
    label: "Quest log",
    end: true,
  },
  {
    to: "/contact",
    label: "Contact",
    end: true,
  },
];

export default function PortfolioNav() {
  const { pathname, hash } = useLocation();
  return (
    <nav aria-label="Primary">
      <Link
        to="/"
        aria-current={pathname === "/" && !hash ? "page" : undefined}
      >
        Home
      </Link>
      <Link
        to="/#about"
        aria-current={hash === "#about" ? "location" : undefined}
      >
        About
      </Link>
      {items.map(({ to, label, end }) => (
        <NavLink key={to} to={to} end={end}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
