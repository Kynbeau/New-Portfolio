// All artwork uses a 24 × 24 pixel grid.
const badges = {
  database: [
    "Database badge",
    "#59ecff",
    "#1884bf",
    "M8 8h8v2H8zM8 11h8v2H8zM8 14h8v2H8z",
  ],
  code: [
    "Code badge",
    "#60ffca",
    "#149886",
    "M8 9h2v2H8v2h2v2H8v-2H6v-2h2zM14 9h2v2h2v2h-2v2h-2v-2h2v-2h-2zM12 8h1v4h-1v4h-1v-4h1z",
  ],
  home: [
    "House badge",
    "#7eeeff",
    "#426bd5",
    "M11 7h2v2h2v2h2v2h-2v3h-2v-3h-2v3H9v-3H7v-2h2V9h2z",
  ],
  globe: [
    "Globe badge",
    "#7affcc",
    "#118da5",
    "M10 7h4v1h2v2h1v4h-1v2h-2v1h-4v-1H8v-2H7v-4h1V8h2zM10 9H9v2h1zM11 9v2h2V9zM14 9v2h1V9zM9 12v2h1v-2zM11 12v3h2v-3zM14 12v2h1v-2z",
  ],
  cap: ["Graduation cap", "#bcabff", "#7756cd"],
  gold: ["Gold medal", "#ffda68", "#db812d"],
  silver: ["Silver medal", "#dbedff", "#8099cc"],
  trophy: ["Honors trophy", "#ffe37d", "#e99231"],
};

export default function AchievementIcon({ icon }) {
  const [label, light, shadow, glyph] = badges[icon] ?? badges.trophy;
  const medal = icon === "silver" || icon === "gold";
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
    >
      {medal ? (
        <>
          <path
            fill="#7374ef"
            d="M4 1h6v3h1v3h2V4h1V1h6v4h-2v3h-2v3H8V8H6V5H4z"
          />
          <path fill="#4ef3ec" d="M5 1h2v3h1v2H6V4H5zM17 1h2v3h-1v2h-2V4h1z" />
          <path
            fill={shadow}
            d="M8 8h8v2h3v3h1v6h-2v2h-2v2H8v-2H6v-2H4v-6h1v-3h3z"
          />
          <path
            fill={light}
            d="M8 7h8v2h2v2h2v6h-2v2h-2v2H8v-2H6v-2H4v-6h2V9h2z"
          />
          <path fill={shadow} d="M9 9h6v2h2v6h-2v2H9v-2H7v-6h2z" />
          <path
            fill="#fffce4"
            d={
              icon === "gold"
                ? "M11 11h2v5h1v1h-4v-1h1v-3h-1v-1h1z"
                : "M10 11h4v4h-3v1h3v1h-4v-3h3v-2h-3z"
            }
          />
        </>
      ) : icon === "cap" ? (
        <>
          <path fill={shadow} d="M5 10h14v8h-3v2H8v-2H5z" />
          <path
            fill={light}
            d="M10 4h4v2h4v2h4v3h-4v2h-4v2h-4v-2H6v-2H2V8h4V6h4z"
          />
          <path fill="#ffdc65" d="M11 9h10v7h1v4h-4v-4h1v-5h-8z" />
        </>
      ) : glyph ? (
        <>
          <path
            fill={shadow}
            d="M8 2h8v2h4v2h2v10h-2v3h-3v2h-3v2h-4v-2H7v-2H4v-3H2V6h2V4h4z"
          />
          <path
            fill={light}
            d="M8 1h8v2h4v2h2v9h-2v3h-3v2h-3v2h-4v-2H7v-2H4v-3H2V5h2V3h4z"
          />
          <path fill="#142441" d="M9 4h6v1h4v9h-2v2h-3v2h-4v-2H7v-2H5V5h4z" />
          <path fill={light} fillRule="evenodd" d={glyph} />
        </>
      ) : (
        <>
          <path
            fill={shadow}
            fillRule="evenodd"
            d="M1 5h22v6h-2v2h-5v2h-2v4h4v3H6v-3h4v-4H8v-2H3v-2H1zM3 7v3h4V7zM17 7v3h4V7z"
          />
          <path
            fill={light}
            d="M5 2h14v3h-1v6h-2v2h-2v2h-4v-2H8v-2H6V5H5zM7 18h10v2H7z"
          />
          <path fill="#fffce4" d="M7 3h2v6H7z" />
        </>
      )}
    </svg>
  );
}
