/** Stilisierte Mini-Karte ohne Maps-API. */
export function GbpStylizedMap({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 128"
      role="img"
      aria-label="Stilisierte Beispielkarte mit Standortmarkierung"
    >
      <defs>
        <linearGradient id="gbp-map-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D8E4F0" />
          <stop offset="100%" stopColor="#C5D6E8" />
        </linearGradient>
        <linearGradient id="gbp-map-park" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B8D4B0" />
          <stop offset="100%" stopColor="#9FC49A" />
        </linearGradient>
      </defs>
      <rect width="320" height="128" fill="url(#gbp-map-sky)" rx="0" />
      <rect x="0" y="72" width="320" height="56" fill="#E8ECF1" />
      <path
        d="M0 88 H320 M0 104 H320 M48 72 V128 M120 72 V128 M200 72 V128 M272 72 V128"
        stroke="#D0D7E0"
        strokeWidth="1.5"
      />
      <rect x="228" y="12" width="72" height="48" rx="6" fill="url(#gbp-map-park)" opacity="0.9" />
      <path
        d="M56 64 L156 24 L248 56 L296 40 L296 72 L24 72 L56 64Z"
        fill="#F4F1EA"
        stroke="#E0D8CC"
        strokeWidth="1"
      />
      <path d="M88 40 L200 28 L240 52" stroke="#F8F6F2" strokeWidth="8" strokeLinecap="round" />
      <path d="M24 96 L120 88 L200 92 L296 84" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
      <path d="M24 96 L120 88 L200 92 L296 84" stroke="#C5CED8" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="168" cy="78" r="18" fill="#1B4F8C" opacity="0.12" />
      <circle cx="168" cy="78" r="6" fill="#1B4F8C" />
      <circle cx="168" cy="78" r="2.5" fill="#FFFFFF" />
      <path
        d="M168 62 C158 62 152 70 152 78 C152 88 168 98 168 98 C168 98 184 88 184 78 C184 70 178 62 168 62Z"
        fill="#E53935"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <circle cx="168" cy="76" r="3" fill="#FFFFFF" />
    </svg>
  );
}