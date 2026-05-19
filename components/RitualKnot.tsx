export function RitualKnot({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M50 8 L72 30 L72 50 L92 50 L72 70 L72 90 L50 70 L28 90 L28 70 L8 50 L28 50 L28 30 Z"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="miter"
        fill="none"
      />
      <path
        d="M50 22 L62 34 L62 50 L78 50 L62 66 L62 82 L50 70 L38 82 L38 66 L22 50 L38 50 L38 34 Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="miter"
        fill="none"
        opacity="0.85"
      />
      <rect
        x="44"
        y="44"
        width="12"
        height="12"
        transform="rotate(45 50 50)"
        fill="currentColor"
      />
      <rect x="47" y="4" width="6" height="6" transform="rotate(45 50 7)" fill="currentColor" />
      <rect x="47" y="90" width="6" height="6" transform="rotate(45 50 93)" fill="currentColor" />
    </svg>
  );
}
