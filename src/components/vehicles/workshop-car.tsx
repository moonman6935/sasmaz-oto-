export function WorkshopCar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 380 150"
      className={className}
      role="img"
      aria-label="Tamirdeki otomobil"
    >
      <defs>
        <linearGradient id="wsBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb703" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>

      <ellipse cx="190" cy="138" rx="130" ry="8" fill="#020617" opacity="0.28" />

      <path d="M44 100h292l8 16H36z" fill="#0b1220" />

      <path
        d="M36 98
           C46 84 58 78 82 76
           L118 76
           C140 52 172 40 210 40
           C250 40 282 52 302 76
           L328 76
           C348 78 360 88 364 100
           L364 110
           C364 116 358 120 350 120
           H48
           C40 120 34 114 36 106
           Z"
        fill="url(#wsBody)"
      />

      <path
        d="M136 76
           C156 52 184 40 216 40
           C246 40 272 50 288 72
           L288 76Z"
        fill="#9a3412"
        opacity="0.55"
      />

      <path
        d="M144 74 C160 56 186 48 214 48 C236 48 254 56 268 70 L268 74Z"
        fill="#7dd3fc"
        opacity="0.85"
      />
      <path d="M200 50v24" stroke="#7c2d12" strokeWidth="2" opacity="0.3" />
      <path
        d="M150 58 C180 50 220 50 250 60"
        stroke="#e0f2fe"
        strokeWidth="1.5"
        fill="none"
        opacity="0.45"
      />

      <path d="M70 92h250" stroke="#ffedd5" strokeWidth="2" opacity="0.25" />
      <path d="M200 76v40" stroke="#7c2d12" strokeWidth="1.8" opacity="0.3" />
      <rect x="212" y="94" width="14" height="4" rx="1.5" fill="#fed7aa" />

      <ellipse cx="48" cy="96" rx="9" ry="6" fill="#ef4444" />
      <ellipse cx="340" cy="94" rx="10" ry="6" fill="#fde68a" />
      <ellipse cx="340" cy="94" rx="4" ry="2.5" fill="#fffbeb" />

      {/* Open hood */}
      <path d="M250 70l56-18 8 10-58 22z" fill="#ea580c" />
      <rect x="298" y="46" width="7" height="18" rx="1" fill="#334155" />
      <path d="M270 62h30" stroke="#9a3412" strokeWidth="2" opacity="0.4" />

      <g transform="translate(108 118)">
        <circle r="24" fill="#020617" />
        <circle r="18" fill="#111827" />
        <circle r="11" fill="#334155" />
        <circle r="4" fill="#cbd5e1" />
        <g className="rim-spin">
          <path d="M0-13v26M-13 0h26" stroke="#e2e8f0" strokeWidth="2.2" />
        </g>
      </g>
      <g transform="translate(278 118)">
        <circle r="24" fill="#020617" />
        <circle r="18" fill="#111827" />
        <circle r="11" fill="#334155" />
        <circle r="4" fill="#cbd5e1" />
        <g className="rim-spin">
          <path d="M0-13v26M-13 0h26" stroke="#e2e8f0" strokeWidth="2.2" />
        </g>
      </g>
    </svg>
  );
}
