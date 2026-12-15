/**
 * Decorative pieces for the scholar's-studio look: a cinnabar name seal and a
 * faint ink-wash landscape. Both are purely visual and hidden from assistive tech.
 */

export function Seal({
  text = "嘉乐",
  className = "",
}: {
  text?: string;
  className?: string;
}) {
  return (
    <span className={`seal ${className}`} aria-hidden="true" lang="zh">
      {text.split("").map((character) => (
        <span key={character}>{character}</span>
      ))}
    </span>
  );
}

export function InkMountains({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`ink-mountains ${className}`}
      viewBox="0 0 1200 320"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="ink-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a241f" stopOpacity="0.16" />
          <stop offset="1" stopColor="#2a241f" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ink-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a241f" stopOpacity="0.3" />
          <stop offset="0.75" stopColor="#2a241f" stopOpacity="0.04" />
          <stop offset="1" stopColor="#2a241f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ink-far)"
        d="M0 210 C90 170 140 120 210 132 C270 142 300 96 360 70 C420 46 452 112 510 128 C580 148 610 90 680 84 C760 78 790 150 860 140 C930 130 960 60 1040 54 C1110 50 1150 110 1200 120 L1200 320 L0 320 Z"
      />
      <path
        fill="url(#ink-near)"
        d="M0 260 C70 236 120 190 190 200 C250 208 280 170 330 150 C380 132 420 200 470 214 C520 228 560 196 600 190 C650 182 700 236 760 240 C820 244 850 200 900 180 C950 162 1000 214 1060 226 C1120 238 1160 220 1200 214 L1200 320 L0 320 Z"
      />
      <g
        stroke="#2a241f"
        strokeOpacity="0.22"
        strokeLinecap="round"
        fill="none"
      >
        <path d="M948 96 q6 -14 0 -30 M948 80 q-10 -6 -18 -2 M948 86 q10 -8 18 -4" />
        <path d="M972 110 q5 -12 0 -26 M972 96 q-8 -5 -15 -1" />
      </g>
    </svg>
  );
}
