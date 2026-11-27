interface RisingArrowMotifProps {
  className?: string;
}

/**
 * Subtle geometric rising-bars and upward-arrow accent inspired by the FixMyScore.pro logo.
 * Purely decorative (aria-hidden).
 */
export function RisingArrowMotif({ className = "" }: RisingArrowMotifProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Rising progression bars */}
      <rect x="44" y="170" width="38" height="66" rx="6" fill="currentColor" fillOpacity="0.08" />
      <rect x="96" y="136" width="38" height="100" rx="6" fill="currentColor" fillOpacity="0.11" />
      <rect x="148" y="96" width="38" height="140" rx="6" fill="currentColor" fillOpacity="0.14" />

      {/* Sweeping growth arc and arrow */}
      <path
        d="M28 242C112 228 190 176 254 88"
        stroke="#FF6900"
        strokeOpacity="0.32"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M214 78L274 58L268 120L248 94L214 78Z"
        fill="#FF6900"
        fillOpacity="0.32"
      />
      <path
        d="M52 254C138 244 214 196 276 112"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}
