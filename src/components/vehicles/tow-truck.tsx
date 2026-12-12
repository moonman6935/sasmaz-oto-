import { Sedan } from "@/components/vehicles/sedan";

type TowTruckProps = {
  className?: string;
  showPayload?: boolean;
  beaconOn?: boolean;
  rolling?: boolean;
  /** When true, truck faces right (cabin leads east) while badge text stays readable */
  faceRight?: boolean;
};

export function TowTruck({
  className = "",
  showPayload = true,
  beaconOn = true,
  rolling = true,
  faceRight = false,
}: TowTruckProps) {
  return (
    <svg
      viewBox="0 0 640 240"
      className={className}
      role="img"
      aria-label="Şaşmaz Oto platform çekici"
    >
      <g transform={faceRight ? "scale(-1,1) translate(-640,0)" : undefined}>
      <defs>
        <linearGradient id="cabPaint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b4a5c" />
          <stop offset="45%" stopColor="#243041" />
          <stop offset="100%" stopColor="#121a26" />
        </linearGradient>
        <linearGradient id="bedPaint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b7c8f" />
          <stop offset="100%" stopColor="#2f3b4a" />
        </linearGradient>
        <linearGradient id="amber" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd166" />
          <stop offset="100%" stopColor="#fb8500" />
        </linearGradient>
        <pattern id="diamond" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M6 0 12 6 6 12 0 6Z" fill="none" stroke="#94a3b8" strokeWidth="0.6" opacity="0.35" />
        </pattern>
        <clipPath id="bedClip">
          <rect x="236" y="88" width="270" height="58" rx="4" />
        </clipPath>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="330" cy="214" rx="250" ry="14" fill="#020617" opacity="0.32" />

      {/* Chassis */}
      <rect x="140" y="148" width="400" height="16" rx="3" fill="#0b1220" />
      <rect x="150" y="154" width="380" height="4" fill="#334155" opacity="0.55" />
      <path d="M540 150h48v12h-40z" fill="#1e293b" />
      <circle cx="584" cy="156" r="5" fill="#64748b" />

      {/* Flatbed deck */}
      <path
        d="M236 118h268c12 0 22 8 24 18l2 22H220l4-22c2-10 10-18 22-18z"
        fill="url(#bedPaint)"
      />
      <rect x="240" y="122" width="252" height="28" fill="url(#diamond)" opacity="0.9" />
      <rect x="240" y="118" width="252" height="5" rx="1" fill="#94a3b8" opacity="0.45" />
      {/* Side rails */}
      <rect x="238" y="112" width="8" height="42" rx="2" fill="#1e293b" />
      <rect x="488" y="112" width="8" height="42" rx="2" fill="#1e293b" />
      {/* Winch / boom */}
      <rect x="250" y="98" width="64" height="16" rx="3" fill="#1e293b" />
      <rect x="262" y="88" width="12" height="14" rx="2" fill="#475569" />
      <path d="M274 90h84l10 12H286z" fill="#64748b" />
      <circle cx="358" cy="94" r="5" fill="#cbd5e1" />
      <path d="M358 94h70" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />

      {/* Cabin body */}
      <path
        d="M96 92
           C104 64 124 48 156 44
           H214
           C236 46 252 58 260 78
           L268 118
           H88
           L96 92Z"
        fill="url(#cabPaint)"
      />
      {/* Bumper */}
      <rect x="78" y="142" width="70" height="12" rx="3" fill="#0f172a" />
      <rect x="84" y="146" width="18" height="4" rx="1" fill="#64748b" />
      {/* Grille */}
      <rect x="88" y="118" width="40" height="24" rx="3" fill="#0b1220" />
      <g stroke="#64748b" strokeWidth="2">
        <path d="M94 124h28M94 130h28M94 136h28" />
      </g>
      {/* Headlights */}
      <ellipse cx="92" cy="128" rx="8" ry="6" fill="#fde68a" />
      <ellipse cx="92" cy="128" rx="3.5" ry="2.5" fill="#fffbeb" />
      <rect x="118" y="138" width="14" height="5" rx="1" fill="#fb8500" opacity="0.85" />

      {/* Windshield */}
      <path
        d="M150 78
           C162 58 184 50 208 52
           C224 54 236 64 242 78
           L150 78Z"
        fill="#38bdf8"
        opacity="0.75"
      />
      <path
        d="M156 70 C180 58 210 56 236 66"
        stroke="#e0f2fe"
        strokeWidth="1.6"
        fill="none"
        opacity="0.5"
      />
      {/* Door */}
      <path d="M176 82v58" stroke="#0b1220" strokeWidth="2.2" opacity="0.35" />
      <rect x="188" y="108" width="12" height="4" rx="1.5" fill="#94a3b8" />
      {/* Mirror */}
      <rect x="236" y="86" width="18" height="8" rx="2" fill="#1e293b" />
      <rect x="250" y="88" width="8" height="4" rx="1" fill="#64748b" />

      {/* Livery */}
      <path d="M130 116h70" stroke="url(#amber)" strokeWidth="6" strokeLinecap="round" />
      <rect x="404" y="124" width="92" height="30" rx="5" fill="url(#amber)" />
      <text
        x="450"
        y="145"
        textAnchor="middle"
        fill="#0c1420"
        fontSize="16"
        fontWeight="800"
        fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
        letterSpacing="1.6"
        transform={
          faceRight ? "translate(450 0) scale(-1 1) translate(-450 0)" : undefined
        }
      >
        ŞAŞMAZ
      </text>

      {/* Beacons */}
      <g className={beaconOn ? "beacon-group" : undefined}>
        <rect x="156" y="56" width="36" height="10" rx="2" fill="#0f172a" />
        <circle cx="166" cy="52" r="7" fill="#ffb703" className="beacon-bulb" />
        <circle cx="182" cy="52" r="7" fill="#fb8500" className="beacon-bulb delay" />
      </g>

      {/* Tail lamps */}
      <circle cx="528" cy="136" r="4" fill="#ef4444" className="tail-lamp" />
      <circle cx="516" cy="136" r="4" fill="#ef4444" className="tail-lamp" />

      {/* Fenders */}
      <path d="M150 148c0-22 16-36 38-36h40c12 0 20 10 20 22v14H150z" fill="#1e293b" />
      <path d="M400 148c0-20 14-32 32-32h48c12 0 20 10 20 22v10H400z" fill="#1e293b" />

      {/* Payload car clipped to bed so wheels don't show */}
      {showPayload && (
        <g clipPath="url(#bedClip)">
          <g transform="translate(248 78) scale(0.68)">
            <Sedan body="#1d4ed8" roof="#1e3a8a" hideWheels />
          </g>
        </g>
      )}

      {/* Dual rear + front wheels */}
      {[176, 420, 486].map((cx) => (
        <g key={cx} transform={`translate(${cx} 176)`}>
          <circle r="30" fill="#020617" />
          <circle r="24" fill="#111827" />
          <circle r="15" fill="#334155" />
          <circle r="5.5" fill="#e2e8f0" />
          <circle r="28" fill="none" stroke="#1f2937" strokeWidth="4" />
          <g className={rolling ? "rim-spin" : undefined}>
            <path d="M0-16v32M-16 0h32" stroke="#f1f5f9" strokeWidth="2.6" />
            <path d="M-11-11 11 11M11-11-11 11" stroke="#94a3b8" strokeWidth="1.6" />
          </g>
        </g>
      ))}

      {rolling && (
        <g className="road-dust" opacity="0.5">
          <circle cx="530" cy="198" r="5" fill="#94a3b8" />
          <circle cx="548" cy="192" r="3.5" fill="#cbd5e1" />
          <circle cx="564" cy="200" r="3" fill="#94a3b8" />
        </g>
      )}
      </g>
    </svg>
  );
}
