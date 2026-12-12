export function TowTruck({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 170"
      className={className}
      role="img"
      aria-label="Hareket eden Şaşmaz Oto çekicisi"
    >
      <g className="truck-body">
        <rect x="168" y="78" width="150" height="42" rx="6" fill="#1d2a3a" />
        <path d="M178 78h78l28 30H178z" fill="#243447" />
        <rect x="186" y="86" width="42" height="22" rx="3" fill="#7ec8e3" opacity="0.85" />
        <rect x="236" y="88" width="18" height="16" rx="2" fill="#5b6b7c" />
        <rect x="312" y="92" width="58" height="28" rx="4" fill="#fb8500" />
        <text
          x="341"
          y="111"
          textAnchor="middle"
          fill="#0c1420"
          fontSize="11"
          fontWeight="700"
          fontFamily="Barlow Condensed, sans-serif"
        >
          ŞAŞMAZ
        </text>
        <rect x="120" y="108" width="55" height="10" rx="2" fill="#ffb703" />
        <path d="M120 113h-48l10-18h28z" fill="#edf2f4" />
        <rect x="78" y="98" width="36" height="18" rx="3" fill="#8d99ae" />
        <circle cx="95" cy="88" r="7" fill="#ffb703" className="beacon" />
        <circle cx="300" cy="84" r="5" fill="#ff4d4d" className="brake-light" />
        <rect x="318" y="118" width="48" height="6" rx="2" fill="#0c1420" />
      </g>
      <g className="wheel" transform="translate(150 128)">
        <circle r="18" fill="#111827" />
        <circle r="10" fill="#4b5563" />
        <circle r="3" fill="#9ca3af" />
        <g className="spokes">
          <rect x="-1.5" y="-10" width="3" height="20" fill="#d1d5db" />
          <rect x="-10" y="-1.5" width="20" height="3" fill="#d1d5db" />
        </g>
      </g>
      <g className="wheel" transform="translate(270 128)">
        <circle r="18" fill="#111827" />
        <circle r="10" fill="#4b5563" />
        <circle r="3" fill="#9ca3af" />
        <g className="spokes">
          <rect x="-1.5" y="-10" width="3" height="20" fill="#d1d5db" />
          <rect x="-10" y="-1.5" width="20" height="3" fill="#d1d5db" />
        </g>
      </g>
      <g className="car-payload" transform="translate(42 78)">
        <rect x="0" y="18" width="72" height="24" rx="5" fill="#334155" />
        <path d="M12 18h34l12 14H8z" fill="#475569" />
        <rect x="18" y="22" width="22" height="10" rx="2" fill="#94a3b8" opacity="0.7" />
        <circle cx="18" cy="44" r="7" fill="#111827" />
        <circle cx="54" cy="44" r="7" fill="#111827" />
      </g>
      <g className="dust">
        <circle cx="330" cy="140" r="3" fill="#94a3b8" opacity="0.35" />
        <circle cx="348" cy="136" r="2" fill="#94a3b8" opacity="0.25" />
        <circle cx="360" cy="142" r="2.5" fill="#94a3b8" opacity="0.2" />
      </g>
    </svg>
  );
}
