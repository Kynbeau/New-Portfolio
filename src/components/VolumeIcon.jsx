export default function VolumeIcon({ sound }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      <path d="M2 9h4V7h2V5h2V3h2v18h-2v-2H8v-2H6v-2H2z" />
      {sound ? (
        <path d="M14 8h2v2h1v4h-1v2h-2v-2h1v-4h-1zM17 5h2v2h2v3h1v4h-1v3h-2v2h-2v-2h2v-3h1v-4h-1V7h-2z" />
      ) : (
        <path d="M14 9h2v2h3V9h2v2h-2v2h2v2h-2v-2h-3v2h-2v-2h2v-2h-2z" />
      )}
    </svg>
  );
}
