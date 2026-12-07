export function FloralCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 180"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <path
        d="M20 150c30-10 40-48 28-78 18 8 42 6 58-10-8 28-2 58 22 78"
        stroke="#075B45"
        strokeWidth="1.4"
        opacity="0.55"
      />
      <path
        d="M36 132c8-22 6-40-6-54"
        stroke="#075B45"
        strokeWidth="1.2"
        opacity="0.45"
      />
      <ellipse cx="48" cy="70" rx="16" ry="9" transform="rotate(-30 48 70)" fill="#075B45" opacity="0.18" />
      <ellipse cx="70" cy="52" rx="18" ry="8" transform="rotate(-12 70 52)" fill="#075B45" opacity="0.16" />
      <ellipse cx="92" cy="46" rx="14" ry="7" transform="rotate(18 92 46)" fill="#075B45" opacity="0.14" />
      <circle cx="58" cy="88" r="14" fill="#F7F4EE" stroke="#C6A15B" strokeWidth="1.4" />
      <circle cx="58" cy="88" r="5" fill="#C6A15B" opacity="0.85" />
      <path d="M44 96c10 8 22 8 32-2" stroke="#C77A52" strokeWidth="1.2" opacity="0.7" />
    </svg>
  );
}

export function GoldRings({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 72 40" className={className} fill="none">
      <circle cx="28" cy="20" r="13" stroke="#C6A15B" strokeWidth="2.4" />
      <circle cx="44" cy="20" r="13" stroke="#C6A15B" strokeWidth="2.4" />
      <circle cx="46" cy="16" r="2" fill="#F8F7F1" stroke="#C6A15B" strokeWidth="1" />
    </svg>
  );
}
