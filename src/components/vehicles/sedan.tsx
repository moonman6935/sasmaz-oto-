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

        {/* Lower rocker / sill */}
        <path d="M48 92h264l6 14H42z" fill="#0b1220" />

        {/* Main body side */}
        <path
          d="M40 90
             C48 78 58 72 78 70
             L110 70
             C130 48 160 36 198 36
             C236 36 268 48 288 70
             L312 70
             C330 72 340 80 344 92
             L344 102
             C344 108 338 112 330 112
             H52
             C44 112 38 106 40 98
             Z"
          fill={body}
        />

        {/* Hood highlight */}
        <path
          d="M78 70 C96 62 120 58 148 58 L168 58 C150 66 128 70 110 70 Z"
          fill="#ffffff"
          opacity="0.08"
        />

        {/* Roof */}
        <path
          d="M128 70
             C148 46 176 34 206 34
             C234 34 258 44 274 66
             L274 70
             Z"
          fill={roof}
        />

        {/* Windows */}
        <path
          d="M136 68 C152 50 176 42 202 42 C220 42 236 48 248 60 L248 68 Z"
          fill="#7dd3fc"
          opacity="0.85"
        />
        <path d="M188 44v24" stroke="#0f172a" strokeWidth="2" opacity="0.25" />
        <path
          d="M136 50 C160 44 190 42 220 46"
          stroke="#e0f2fe"
          strokeWidth="1.5"
          fill="none"
          opacity="0.45"
        />

        {/* Character line */}
        <path
          d="M70 84 H320"
          stroke="#f8fafc"
          strokeWidth="1.5"
          opacity="0.2"
        />
        <path
          d="M70 88 H320"
          stroke="#020617"
          strokeWidth="1"
          opacity="0.25"
        />

        {/* Door seam + handle */}
        <path d="M188 70v38" stroke="#020617" strokeWidth="1.8" opacity="0.3" />
        <rect x="200" y="86" width="14" height="4" rx="1.5" fill="#94a3b8" />

        {/* Headlight + grille area */}
        <path d="M312 78c10 2 18 8 22 14v8h-28c0-8 2-16 6-22z" fill="#0f172a" />
        <ellipse cx="328" cy="90" rx="9" ry="6" fill="#fde68a" />
        <ellipse cx="328" cy="90" rx="4" ry="2.5" fill="#fffbeb" />

        {/* Taillight */}
        <path d="M42 82c-4 4-6 10-6 16h16c0-8 0-14-10-16z" fill="#ef4444" />
        <rect x="48" y="98" width="16" height="3" rx="1" fill="#fb8500" opacity="0.8" />

        {/* Side mirror */}
        <path d="M128 72h-14l-2 5h12z" fill="#1e293b" />
        <rect x="112" y="74" width="8" height="4" rx="1" fill="#64748b" />

        {/* Wheels */}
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
