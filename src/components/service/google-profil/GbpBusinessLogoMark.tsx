/** Neutrales Handwerks-Symbol für das fiktive Beispielprofil (kein Kundenlogo). */
export function GbpBusinessLogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      role="img"
      aria-label="Beispiel-Unternehmenssymbol Handwerk"
    >
      <circle cx="40" cy="40" r="38" fill="#123A6B" />
      <circle cx="40" cy="40" r="36" fill="#1B4F8C" stroke="#FFFFFF" strokeWidth="3" />
      <path
        d="M26 48 L34 28 L42 38 L50 26 L58 48 Z"
        fill="none"
        stroke="#F5C400"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <rect x="30" y="48" width="20" height="6" rx="1.5" fill="#F5C400" />
      <path
        d="M24 54 H56"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}