/**
 * Custom cohesive storybook SVG decorations used across chapters.
 */

export function CloudSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 70" fill="none" className={className} aria-hidden="true">
      <path
        d="M36 56h104c16 0 26-8 26-19 0-10-8-18-19-19-4-11-15-18-29-18-10 0-19 4-25 11-4-3-9-4-15-4-13 0-23 9-25 21C16 29 8 36 8 44c0 8 11 12 28 12Z"
        fill="white"
        fillOpacity="0.88"
      />
    </svg>
  );
}

export function StarSparkle({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5l2.3 7.1 7.2 2.4-7.2 2.4-2.3 7.1-2.3-7.1-7.2-2.4 7.2-2.4L12 1.5z" />
    </svg>
  );
}

export function FlowerCluster({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 72" fill="none" className={className} aria-hidden="true">
      {/* Stems */}
      <path d="M26 70c2-18-2-30-6-42" stroke="#769682" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M58 70c0-20 4-36 8-48" stroke="#769682" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M90 70c-2-15 2-26 6-36" stroke="#769682" strokeWidth="2.5" strokeLinecap="round" />
      {/* Leaves */}
      <ellipse cx="18" cy="52" rx="8" ry="4" transform="rotate(-28 18 52)" fill="#99b6a3" />
      <ellipse cx="66" cy="50" rx="9" ry="4" transform="rotate(24 66 50)" fill="#99b6a3" />
      <ellipse cx="83" cy="55" rx="7" ry="3.5" transform="rotate(-22 83 55)" fill="#b5cbbd" />
      {/* Pink Flower */}
      <g transform="translate(20, 26)">
        <circle cx="-6" cy="0" r="6" fill="#f7d6df" />
        <circle cx="6" cy="0" r="6" fill="#f7d6df" />
        <circle cx="0" cy="-6" r="6" fill="#eeb3c3" />
        <circle cx="0" cy="6" r="6" fill="#eeb3c3" />
        <circle cx="0" cy="0" r="4" fill="#f6d87e" />
      </g>
      {/* Lavender Flower */}
      <g transform="translate(66, 20)">
        <circle cx="-7" cy="0" r="6.5" fill="#dfd6f0" />
        <circle cx="7" cy="0" r="6.5" fill="#dfd6f0" />
        <circle cx="0" cy="-7" r="6.5" fill="#c5b4e2" />
        <circle cx="0" cy="7" r="6.5" fill="#c5b4e2" />
        <circle cx="0" cy="0" r="4.5" fill="#fff3c4" />
      </g>
      {/* Cream Daisy */}
      <g transform="translate(96, 32)">
        <circle cx="-5" cy="0" r="5" fill="#fffdf9" />
        <circle cx="5" cy="0" r="5" fill="#fffdf9" />
        <circle cx="0" cy="-5" r="5" fill="#fffdf9" />
        <circle cx="0" cy="5" r="5" fill="#fffdf9" />
        <circle cx="0" cy="0" r="3.5" fill="#e08aa3" />
      </g>
    </svg>
  );
}

export function TinyCottage({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
      {/* Ground hill */}
      <ellipse cx="110" cy="154" rx="102" ry="20" fill="#a8bfa9" fillOpacity="0.85" />
      {/* Chimney */}
      <rect x="142" y="42" width="18" height="38" rx="3" fill="#d48a9c" />
      <circle cx="151" cy="30" r="6" fill="white" fillOpacity="0.55" />
      <circle cx="161" cy="18" r="8" fill="white" fillOpacity="0.4" />
      {/* House walls */}
      <rect x="52" y="84" width="116" height="68" rx="8" fill="#fffdf9" stroke="#e5c6cf" strokeWidth="2" />
      {/* Roof */}
      <path d="M36 90L110 34L184 90Z" fill="#c96885" />
      <path d="M46 88L110 40L174 88" stroke="#eeb3c3" strokeWidth="3" strokeLinecap="round" />
      {/* Glowing windows */}
      <rect x="66" y="102" width="24" height="24" rx="5" fill="#fcebb3" stroke="#d48a9c" strokeWidth="2" />
      <line x1="78" y1="102" x2="78" y2="126" stroke="#d48a9c" strokeWidth="1.5" />
      <line x1="66" y1="114" x2="90" y2="114" stroke="#d48a9c" strokeWidth="1.5" />
      <rect x="130" y="102" width="24" height="24" rx="5" fill="#fcebb3" stroke="#d48a9c" strokeWidth="2" />
      <line x1="142" y1="102" x2="142" y2="126" stroke="#d48a9c" strokeWidth="1.5" />
      <line x1="130" y1="114" x2="154" y2="114" stroke="#d48a9c" strokeWidth="1.5" />
      {/* Door */}
      <path d="M98 152v-30a12 12 0 0 1 24 0v30H98Z" fill="#b85d76" />
      <circle cx="116" cy="134" r="2.2" fill="#fcebb3" />
      {/* Stepping stones */}
      <ellipse cx="110" cy="160" rx="14" ry="4" fill="#eedfd0" />
    </svg>
  );
}

export function BotanicalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 opacity-60 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-blush-300" />
      <StarSparkle className="w-3.5 h-3.5 text-blush-400" />
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-blush-300" />
    </div>
  );
}
