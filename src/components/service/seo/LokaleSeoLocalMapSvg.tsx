export function LokaleSeoLocalMapSvg({
  className,
  detailed = false,
}: {
  className?: string;
  detailed?: boolean;
}) {
  const h = detailed ? 200 : 160;
  const w = 400;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      role="img"
      aria-hidden
    >
      <defs>
        <linearGradient id="seoMapBase" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E9EEF4" />
          <stop offset="100%" stopColor="#DDE5EE" />
        </linearGradient>
        <linearGradient id="seoMapPark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E2EDE2" />
          <stop offset="100%" stopColor="#D0E4D0" />
        </linearGradient>
        <filter id="seoMapPinShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="1.2" floodOpacity="0.25" />
        </filter>
      </defs>

      <rect width={w} height={h} fill="url(#seoMapBase)" />

      <rect x="24" y="18" width="88" height="56" rx="6" fill="url(#seoMapPark)" />
      <rect x="280" y="22" width="96" height="48" rx="6" fill="url(#seoMapPark)" opacity="0.92" />
      <ellipse cx="68" cy="46" rx="28" ry="18" fill="#C8DCC8" opacity="0.5" />

      <path
        d="M0 118h152l36-24 44 10 48-32 120 48v58H0Z"
        fill="#F8FAFC"
        stroke="#C5D0DC"
        strokeWidth="1.2"
      />

      <path
        d="M0 76h88M312 88h88"
        stroke="#FFFFFF"
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M0 76h88M312 88h88"
        stroke="#B8C5D4"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M120 0v200M248 0v200"
        stroke="#FFFFFF"
        strokeWidth="7"
        opacity="0.9"
      />
      <path
        d="M120 0v200M248 0v200"
        stroke="#C5D0DC"
        strokeWidth="2"
      />

      <path
        d="M0 138h400M0 98h400"
        stroke="#FFFFFF"
        strokeWidth="5"
        opacity="0.85"
      />
      <path
        d="M0 138h400M0 98h400"
        stroke="#D1DAE6"
        strokeWidth="1.5"
      />

      {detailed ? (
        <>
          <rect x="152" y="102" width="22" height="16" rx="2" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.8" />
          <rect x="182" y="94" width="28" height="22" rx="2" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.8" />
          <rect x="218" y="108" width="20" height="14" rx="2" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.8" />
          <rect x="268" y="100" width="26" height="18" rx="2" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.8" />
          <rect x="308" y="112" width="24" height="16" rx="2" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="0.8" />
        </>
      ) : null}

      <g filter="url(#seoMapPinShadow)">
        <path
          d="M178 72c0-10 8-18 18-18s18 8 18 18c0 13-18 32-18 32s-18-19-18-32z"
          fill="#1B4F8C"
        />
        <circle cx="196" cy="72" r="6" fill="#FACC15" />
      </g>
      <g filter="url(#seoMapPinShadow)" opacity="0.75">
        <path
          d="M142 124c0-7 5-12 12-12s12 5 12 12c0 8-12 20-12 20s-12-12-12-20z"
          fill="#1B4F8C"
        />
        <circle cx="154" cy="124" r="4" fill="#FFFFFF" opacity="0.9" />
      </g>
      <g filter="url(#seoMapPinShadow)" opacity="0.65">
        <path
          d="M248 118c0-7 5-12 12-12s12 5 12 12c0 8-12 20-12 20s-12-12-12-20z"
          fill="#1B4F8C"
        />
        <circle cx="260" cy="118" r="4" fill="#FFFFFF" opacity="0.9" />
      </g>
    </svg>
  );
}