type SedanProps = {
  className?: string;
  body?: string;
  roof?: string;
  mirror?: boolean;
  hideWheels?: boolean;
};

export function Sedan({
  className = "",
  body = "#1e3a5f",
  roof = "#152338",
  mirror = false,
  hideWheels = false,
}: SedanProps) {
  const transform = mirror ? "scale(-1,1) translate(-360,0)" : undefined;

  return (
    <svg
      viewBox="0 0 360 130"
      className={className}
      role="img"
      aria-label="Otomobil"
    >
      <g transform={transform}>
        {!hideWheels && (
          <>
            <ellipse cx="95" cy="118" rx="38" ry="6" fill="#020617" opacity="0.3" />
            <ellipse cx="265" cy="118" rx="38" ry="6" fill="#020617" opacity="0.3" />
          </>
        )}

        {/* Chassis sill */}
        <path
          d={
            hideWheels
              ? "M50 96h260v10H50z"
              : "M48 92h264l6 14H42z"
          }
          fill="#0b1220"
        />

        {/* Body — clear hood / cabin / trunk proportions */}
        <path
          d="M44 94
             L56 78
             L96 74
             L118 74
             L138 48
             L210 46
             L248 72
             L300 74
             L328 78
             L338 94
             L338 104
             L48 104
             Z"
          fill={body}
        />

        {/* Roof panel */}
        <path
          d="M140 74 L152 50 L208 48 L240 72 Z"
          fill={roof}
        />

        {/* Glass */}
        <path d="M148 72 L158 52 L186 50 L186 72 Z" fill="#7dd3fc" opacity="0.88" />
        <path d="M190 72 L190 50 L220 52 L234 72 Z" fill="#38bdf8" opacity="0.8" />
        <path d="M186 50v22" stroke="#0f172a" strokeWidth="2" opacity="0.3" />
        <path
          d="M154 58 L180 54 L218 56"
          stroke="#e0f2fe"
          strokeWidth="1.4"
          fill="none"
          opacity="0.5"
        />

        {/* Belt / chrome line */}
        <path d="M60 86 H320" stroke="#f8fafc" strokeWidth="1.6" opacity="0.22" />
        <path d="M188 74v28" stroke="#020617" strokeWidth="1.8" opacity="0.28" />
        <rect x="198" y="88" width="14" height="4" rx="1.5" fill="#94a3b8" />

        {/* Lights */}
        <path d="M318 82c8 2 14 8 16 14v6h-22c1-8 2-14 6-20z" fill="#0f172a" />
        <ellipse cx="330" cy="92" rx="8" ry="5" fill="#fde68a" />
        <ellipse cx="330" cy="92" rx="3.5" ry="2" fill="#fffbeb" />
        <path d="M46 84c-4 4-6 10-6 16h14c1-7 2-12-8-16z" fill="#ef4444" />
        <rect x="52" y="98" width="14" height="3" rx="1" fill="#fb8500" opacity="0.85" />

        {/* Mirror */}
        <path d="M134 76h-12l-2 5h10z" fill="#1e293b" />

        {!hideWheels && (
          <>
            <g transform="translate(95 106)">
              <circle r="22" fill="#020617" />
              <circle r="17" fill="#111827" />
              <circle r="11" fill="#334155" />
              <circle r="4" fill="#cbd5e1" />
              <circle r="20" fill="none" stroke="#1f2937" strokeWidth="3" />
              <g className="rim-spin">
                <path d="M0-12 0 12M-12 0h24" stroke="#e2e8f0" strokeWidth="2.2" />
                <path d="M-8-8 8 8M8-8-8 8" stroke="#94a3b8" strokeWidth="1.4" />
              </g>
            </g>
            <g transform="translate(265 106)">
              <circle r="22" fill="#020617" />
              <circle r="17" fill="#111827" />
              <circle r="11" fill="#334155" />
              <circle r="4" fill="#cbd5e1" />
              <circle r="20" fill="none" stroke="#1f2937" strokeWidth="3" />
              <g className="rim-spin">
                <path d="M0-12 0 12M-12 0h24" stroke="#e2e8f0" strokeWidth="2.2" />
                <path d="M-8-8 8 8M8-8-8 8" stroke="#94a3b8" strokeWidth="1.4" />
              </g>
            </g>
          </>
        )}
      </g>
    </svg>
  );
}
