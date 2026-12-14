// Original inline SVG illustrations for CineBook (no external images).

export function ClapperboardLogo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="cbLogoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e11d48" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect x="4" y="18" width="40" height="24" rx="5" fill="url(#cbLogoGrad)" />
      <g transform="rotate(-14 6 18)">
        <rect x="4" y="8" width="40" height="9" rx="2.5" fill="#f1f1f4" />
        <path d="M11 8 L17 17 M21 8 L27 17 M31 8 L37 17" stroke="#0b0d17" strokeWidth="3.4" />
      </g>
      <path d="M21 25 L30 30 L21 35 Z" fill="#fff" />
    </svg>
  );
}

export function FilmReel({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="#1b2032" stroke="rgba(255,255,255,.15)" strokeWidth="3" />
      <circle cx="60" cy="60" r="10" fill="#e11d48" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={60 + 30 * Math.cos((a * Math.PI) / 180)} cy={60 + 30 * Math.sin((a * Math.PI) / 180)}
                r="12" fill="#0b0d17" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
      ))}
    </svg>
  );
}

export function TicketArt({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 160 90" aria-hidden="true">
      <defs>
        <linearGradient id="cbTicketGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#e11d48" />
        </linearGradient>
      </defs>
      <path d="M10 8 H150 a6 6 0 0 1 6 6 V34 a11 11 0 0 0 0 22 V76 a6 6 0 0 1 -6 6 H10 a6 6 0 0 1 -6 -6 V56 a11 11 0 0 0 0 -22 V14 a6 6 0 0 1 6 -6 Z"
            fill="url(#cbTicketGrad)" />
      <path d="M112 14 V76" stroke="rgba(255,255,255,.55)" strokeWidth="2" strokeDasharray="4 5" />
      <rect x="24" y="28" width="66" height="8" rx="4" fill="rgba(255,255,255,.85)" />
      <rect x="24" y="44" width="46" height="6" rx="3" fill="rgba(255,255,255,.55)" />
      <rect x="24" y="56" width="56" height="6" rx="3" fill="rgba(255,255,255,.55)" />
      <text x="133" y="52" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800" fontFamily="Inter, sans-serif">A7</text>
    </svg>
  );
}

export function Popcorn({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 140" aria-hidden="true">
      <g fill="#fde68a">
        <circle cx="38" cy="40" r="16" /><circle cx="60" cy="30" r="18" /><circle cx="82" cy="40" r="16" />
        <circle cx="48" cy="22" r="12" /><circle cx="72" cy="20" r="12" />
      </g>
      <g fill="#fbbf24" opacity=".7"><circle cx="52" cy="42" r="8" /><circle cx="74" cy="34" r="7" /></g>
      <path d="M22 48 H98 L88 132 H32 Z" fill="#f1f1f4" />
      <path d="M38 48 L44 132 H54 L52 48 Z M68 48 L66 132 H76 L82 48 Z" fill="#e11d48" />
    </svg>
  );
}

export function EmptyReel({ className }) {
  return (
    <svg className={className} viewBox="0 0 160 120" aria-hidden="true">
      <rect x="10" y="30" width="140" height="70" rx="12" fill="#141826" stroke="rgba(255,255,255,.12)" strokeWidth="2" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={20 + i * 19} y="36" width="10" height="7" rx="2" fill="rgba(255,255,255,.12)" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={20 + i * 19} y="87" width="10" height="7" rx="2" fill="rgba(255,255,255,.12)" />
      ))}
      <circle cx="80" cy="65" r="14" fill="none" stroke="#e11d48" strokeWidth="3" />
      <path d="M75 58 L88 65 L75 72 Z" fill="#e11d48" />
      <circle cx="128" cy="22" r="4" fill="#f59e0b" /><circle cx="24" cy="16" r="3" fill="#e11d48" opacity=".7" />
    </svg>
  );
}

export function CheckBurst() {
  return (
    <svg className="cb-check" viewBox="0 0 80 80" aria-hidden="true">
      <circle className="cb-check-circle" cx="40" cy="40" r="34" fill="none" stroke="#10b981" strokeWidth="5" />
      <path className="cb-check-mark" d="M25 41 L36 52 L56 30" fill="none" stroke="#10b981" strokeWidth="6"
            strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
