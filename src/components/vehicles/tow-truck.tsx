"use client";

import { useId } from "react";
import { Sedan } from "@/components/vehicles/sedan";

type TowTruckProps = {
  className?: string;
  showPayload?: boolean;
  beaconOn?: boolean;
  rolling?: boolean;
  faceRight?: boolean;
};

export function TowTruck({
  className = "",
  showPayload = true,
  beaconOn = true,
  rolling = true,
  faceRight = false,
}: TowTruckProps) {
  const uid = useId().replace(/:/g, "");
  const cab = `cab-${uid}`;
  const bed = `bed-${uid}`;
  const amber = `amber-${uid}`;
  const plate = `plate-${uid}`;

  return (
    <svg
      viewBox="0 0 680 250"
      className={className}
      role="img"
      aria-label="Şaşmaz Oto platform çekici"
    >
      <g transform={faceRight ? "scale(-1,1) translate(-680,0)" : undefined}>
        <defs>
          <linearGradient id={cab} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4b5c70" />
            <stop offset="40%" stopColor="#2a3648" />
            <stop offset="100%" stopColor="#141c28" />
          </linearGradient>
          <linearGradient id={bed} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7b8b9c" />
            <stop offset="100%" stopColor="#3a4656" />
          </linearGradient>
          <linearGradient id={amber} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe08a" />
            <stop offset="100%" stopColor="#fb8500" />
          </linearGradient>
          <pattern id={plate} width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M5 0 10 5 5 10 0 5Z" fill="none" stroke="#cbd5e1" strokeWidth="0.7" opacity="0.4" />
          </pattern>
        </defs>

        <ellipse cx="340" cy="226" rx="260" ry="12" fill="#020617" opacity="0.35" />

        {/* Frame */}
        <rect x="120" y="158" width="430" height="18" rx="2" fill="#0b1220" />
        <rect x="130" y="164" width="410" height="5" fill="#475569" opacity="0.5" />
        <rect x="548" y="160" width="40" height="12" rx="2" fill="#1e293b" />

        {/* Flatbed platform */}
        <rect x="250" y="118" width="300" height="44" rx="3" fill={`url(#${bed})`} />
        <rect x="254" y="122" width="292" height="28" fill={`url(#${plate})`} />
        <rect x="250" y="112" width="300" height="8" rx="2" fill="#94a3b8" />
        <rect x="248" y="112" width="8" height="50" rx="2" fill="#1e293b" />
        <rect x="542" y="112" width="8" height="50" rx="2" fill="#1e293b" />
        {/* Hydraulic / winch */}
        <rect x="262" y="96" width="56" height="18" rx="3" fill="#1e293b" />
        <rect x="274" y="84" width="14" height="16" rx="2" fill="#64748b" />
        <path d="M288 88h90l8 12H300z" fill="#94a3b8" />

        {/* Cabin — boxy commercial profile */}
        <rect x="92" y="70" width="158" height="96" rx="6" fill={`url(#${cab})`} />
        {/* Roof cut */}
        <path d="M100 70h110c12 0 22 8 28 20H100z" fill="#1e293b" opacity="0.35" />
        {/* Windshield */}
        <path d="M150 78h78c8 6 12 14 14 24H150z" fill="#7dd3fc" opacity="0.82" />
        <path d="M156 86h68" stroke="#e0f2fe" strokeWidth="2" opacity="0.45" />
        {/* Side window */}
        <rect x="158" y="108" width="50" height="22" rx="3" fill="#38bdf8" opacity="0.55" />
        {/* Door lines */}
        <path d="M150 100v60" stroke="#0b1220" strokeWidth="2.5" opacity="0.4" />
        <rect x="168" y="128" width="14" height="5" rx="1.5" fill="#cbd5e1" />
        {/* Grille / nose */}
        <rect x="78" y="118" width="28" height="48" rx="4" fill="#0b1220" />
        <g stroke="#64748b" strokeWidth="2.2">
          <path d="M84 128h16M84 136h16M84 144h16M84 152h16" />
        </g>
        <ellipse cx="86" cy="128" rx="7" ry="8" fill="#fde68a" />
        <ellipse cx="86" cy="128" rx="3" ry="3.5" fill="#fffbeb" />
        {/* Bumper */}
        <rect x="70" y="160" width="90" height="12" rx="3" fill="#111827" />
        <rect x="78" y="164" width="22" height="4" rx="1" fill="#64748b" />
        {/* Mirror */}
        <rect x="236" y="96" width="20" height="10" rx="2" fill="#1e293b" />
        <rect x="252" y="98" width="8" height="5" rx="1" fill="#94a3b8" />
        {/* Brand on cabin — above fender, system font for SVG reliability */}
        <rect x="112" y="100" width="104" height="26" rx="4" fill={`url(#${amber})`} />
        <text
          x="164"
          y="119"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#0c1420"
          fontSize="17"
          fontWeight="800"
          fontFamily="Arial Black, Impact, sans-serif"
          letterSpacing="1.2"
          transform={
            faceRight ? "translate(164 0) scale(-1 1) translate(-164 0)" : undefined
          }
        >
          ŞAŞMAZ
        </text>

        {/* Payload sits on deck, drawn after cab so cabin stays readable */}
        {showPayload && (
          <g transform="translate(292 42) scale(0.52)">
            <Sedan body="#1d4ed8" roof="#172554" hideWheels />
          </g>
        )}

        {/* Bed side badge repeat */}
        <rect x="470" y="128" width="72" height="22" rx="4" fill={`url(#${amber})`} />
        <text
          x="506"
          y="144"
          textAnchor="middle"
          fill="#0c1420"
          fontSize="12"
          fontWeight="800"
          fontFamily="Barlow Condensed, Arial Narrow, sans-serif"
          letterSpacing="1"
          transform={
            faceRight ? "translate(506 0) scale(-1 1) translate(-506 0)" : undefined
          }
        >
          7/24
        </text>

        {/* Beacons on cab roof */}
        <g className={beaconOn ? "beacon-group" : undefined}>
          <rect x="130" y="58" width="48" height="12" rx="2" fill="#0f172a" />
          <circle cx="144" cy="54" r="8" fill="#ffb703" className="beacon-bulb" />
          <circle cx="164" cy="54" r="8" fill="#fb8500" className="beacon-bulb delay" />
        </g>

        <circle cx="560" cy="140" r="5" fill="#ef4444" className="tail-lamp" />
        <circle cx="546" cy="140" r="5" fill="#ef4444" className="tail-lamp" />

        {/* Fenders */}
        <path d="M130 166c0-24 18-40 42-40h44c14 0 22 12 22 26v14H130z" fill="#1e293b" />
        <path d="M420 166c0-22 16-36 36-36h56c14 0 22 12 22 26v10H420z" fill="#1e293b" />

        {/* Wheels */}
        {[160, 448, 520].map((cx) => (
          <g key={cx} transform={`translate(${cx} 186)`}>
            <circle r="32" fill="#020617" />
            <circle r="26" fill="#0f172a" />
            <circle r="16" fill="#334155" />
            <circle r="6" fill="#e2e8f0" />
            <circle r="30" fill="none" stroke="#1e293b" strokeWidth="5" />
            <g className={rolling ? "rim-spin" : undefined}>
              <path d="M0-18v36M-18 0h36" stroke="#f8fafc" strokeWidth="2.8" />
              <path d="M-12-12 12 12M12-12-12 12" stroke="#94a3b8" strokeWidth="1.8" />
            </g>
          </g>
        ))}

        {rolling && (
          <g className="road-dust" opacity="0.55">
            <circle cx="560" cy="210" r="5" fill="#94a3b8" />
            <circle cx="578" cy="204" r="3.5" fill="#cbd5e1" />
            <circle cx="594" cy="212" r="3" fill="#94a3b8" />
          </g>
        )}
      </g>
    </svg>
  );
}
