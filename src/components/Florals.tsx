export function FloralHero() {
  return (
    <svg
      viewBox="0 0 420 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <linearGradient id="leafG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7FA07A" />
          <stop offset="100%" stopColor="#2F5B3A" />
        </linearGradient>
      </defs>
      {/* monstera leaf left */}
      <g transform="translate(10,30) rotate(-15 60 70)">
        <path d="M60 130C30 110 10 75 18 45C28 10 65 5 90 20C120 38 130 80 115 110C105 128 82 138 60 130Z" fill="url(#leafG)" fillOpacity="0.22" stroke="#2F5B3A" strokeWidth="1.2"/>
        <path d="M62 125C58 95 55 65 75 30" stroke="#2F5B3A" strokeWidth="1" strokeOpacity="0.55"/>
        <path d="M65 95C45 85 32 72 28 55" stroke="#2F5B3A" strokeWidth="0.8" strokeOpacity="0.4"/>
        <path d="M72 75C90 68 102 55 108 40" stroke="#2F5B3A" strokeWidth="0.8" strokeOpacity="0.4"/>
        <ellipse cx="45" cy="78" rx="6" ry="10" fill="#F5F8F3" fillOpacity="0.95"/>
        <ellipse cx="90" cy="58" rx="5" ry="9" fill="#F5F8F3" fillOpacity="0.95"/>
      </g>
      {/* palm frond right */}
      <g transform="translate(300,10) rotate(18 60 80)">
        <path d="M60 150 L58 20" stroke="#2F5B3A" strokeWidth="1.2" strokeOpacity="0.55"/>
        <path d="M58 35C30 25 15 30 5 40C25 42 45 45 58 50" fill="#2F5B3A" fillOpacity="0.14" stroke="#2F5B3A" strokeWidth="0.9" strokeOpacity="0.55"/>
        <path d="M58 55C28 50 12 58 2 72C24 70 44 66 58 66" fill="#2F5B3A" fillOpacity="0.12" stroke="#2F5B3A" strokeWidth="0.9" strokeOpacity="0.55"/>
        <path d="M58 75C30 75 15 86 8 100C28 94 46 86 58 82" fill="#2F5B3A" fillOpacity="0.1" stroke="#2F5B3A" strokeWidth="0.9" strokeOpacity="0.55"/>
        <path d="M59 35C88 22 105 25 118 34C98 38 78 44 59 50" fill="#2F5B3A" fillOpacity="0.14" stroke="#2F5B3A" strokeWidth="0.9" strokeOpacity="0.55"/>
        <path d="M59 55C90 48 108 54 120 66C98 66 78 64 59 66" fill="#2F5B3A" fillOpacity="0.12" stroke="#2F5B3A" strokeWidth="0.9" strokeOpacity="0.55"/>
        <path d="M59 75C88 72 105 82 114 96C94 92 76 85 59 82" fill="#2F5B3A" fillOpacity="0.1" stroke="#2F5B3A" strokeWidth="0.9" strokeOpacity="0.55"/>
      </g>
      {/* soft flower center-left */}
      <g transform="translate(120,55)">
        <ellipse cx="0" cy="0" rx="10" ry="18" fill="#E7C97A" fillOpacity="0.22" stroke="#D9B96A" strokeWidth="0.9" transform="rotate(-20)"/>
        <ellipse cx="0" cy="0" rx="10" ry="18" fill="#A8C49A" fillOpacity="0.18" stroke="#7FA07A" strokeWidth="0.9" transform="rotate(55)"/>
        <ellipse cx="0" cy="0" rx="10" ry="18" fill="#E7C97A" fillOpacity="0.16" stroke="#D9B96A" strokeWidth="0.9" transform="rotate(130)"/>
        <ellipse cx="0" cy="0" rx="9" ry="16" fill="#A8C49A" fillOpacity="0.16" stroke="#7FA07A" strokeWidth="0.9" transform="rotate(200)"/>
        <ellipse cx="0" cy="0" rx="9" ry="16" fill="#E7C97A" fillOpacity="0.16" stroke="#D9B96A" strokeWidth="0.9" transform="rotate(270)"/>
        <circle cx="0" cy="0" r="5" fill="#E7C97A" fillOpacity="0.75"/>
        <circle cx="0" cy="0" r="2.5" fill="#D9896A" fillOpacity="0.75"/>
      </g>
      {/* small tropical bud right */}
      <g transform="translate(285,95)">
        <path d="M0 40 C0 20 5 10 15 -5" stroke="#2F5B3A" strokeWidth="1.2" strokeOpacity="0.55"/>
        <path d="M12 0C25 -5 38 -2 45 8C32 10 18 10 8 6Z" fill="#A8C49A" fillOpacity="0.7" stroke="#7FA07A" strokeWidth="0.8"/>
        <path d="M8 8C22 6 34 12 38 22C25 22 12 18 4 12Z" fill="#E7C97A" fillOpacity="0.65" stroke="#D9B96A" strokeWidth="0.8"/>
        <path d="M5 16C18 16 28 24 30 34C18 32 8 26 2 20Z" fill="#A8C49A" fillOpacity="0.6" stroke="#7FA07A" strokeWidth="0.8"/>
      </g>
      {/* scattered petals */}
      <ellipse cx="185" cy="35" rx="4" ry="7" fill="#A8C49A" fillOpacity="0.35" transform="rotate(30 185 35)"/>
      <ellipse cx="245" cy="140" rx="3.5" ry="6" fill="#E7C97A" fillOpacity="0.35" transform="rotate(-20 245 140)"/>
      <ellipse cx="210" cy="150" rx="3" ry="5" fill="#D9896A" fillOpacity="0.2" transform="rotate(50 210 150)"/>
      {/* delicate stem line */}
      <path d="M150 160C180 140 200 145 230 130" stroke="#2F5B3A" strokeWidth="0.8" strokeOpacity="0.25" strokeDasharray="3 4"/>
    </svg>
  );
}

export function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="w-16 border-t border-dashed border-stone-500/60 sm:w-24" />
      <svg width="56" height="24" viewBox="0 0 56 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-coral opacity-90">
        <path d="M28 20C28 14 24 10 18 8C14 6 8 7 4 10C8 12 14 13 18 12C22 14 26 17 28 20Z" fill="#2F5B3A" fillOpacity="0.38" stroke="#2F5B3A" strokeWidth="1.1"/>
        <path d="M28 20C28 14 32 10 38 8C42 6 48 7 52 10C48 12 42 13 38 12C34 14 30 17 28 20Z" fill="#2F5B3A" fillOpacity="0.38" stroke="#2F5B3A" strokeWidth="1.1"/>
        <circle cx="28" cy="10" r="3" fill="#E7C97A" fillOpacity="0.8"/>
        <circle cx="28" cy="10" r="1.3" fill="#D9896A" fillOpacity="0.9"/>
        <path d="M28 13V20" stroke="#2F5B3A" strokeWidth="1.1" strokeOpacity="0.8"/>
      </svg>
      <span className="w-16 border-t border-dashed border-stone-500/60 sm:w-24" />
    </div>
  );
}

export function FlowerIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <ellipse cx="24" cy="12" rx="5" ry="9" fill="#A8C49A" fillOpacity="0.48" stroke="#52664B" strokeWidth="1.2"/>
      <ellipse cx="24" cy="12" rx="5" ry="9" fill="#E7C97A" fillOpacity="0.42" stroke="#8A7040" strokeWidth="1.2" transform="rotate(72 24 24)"/>
      <ellipse cx="24" cy="12" rx="5" ry="9" fill="#A8C49A" fillOpacity="0.44" stroke="#52664B" strokeWidth="1.2" transform="rotate(144 24 24)"/>
      <ellipse cx="24" cy="12" rx="5" ry="9" fill="#E7C97A" fillOpacity="0.42" stroke="#8A7040" strokeWidth="1.2" transform="rotate(216 24 24)"/>
      <ellipse cx="24" cy="12" rx="5" ry="9" fill="#A8C49A" fillOpacity="0.44" stroke="#52664B" strokeWidth="1.2" transform="rotate(288 24 24)"/>
      <circle cx="24" cy="24" r="4" fill="#E7C97A" fillOpacity="0.85"/>
      <circle cx="24" cy="24" r="1.8" fill="#A64F36" fillOpacity="0.9"/>
      <path d="M24 28V44" stroke="#2F5B3A" strokeWidth="1.5" strokeOpacity="0.9"/>
      <path d="M24 36C18 34 14 35 11 38C16 39 21 38 24 36Z" fill="#2F5B3A" fillOpacity="0.38" stroke="#2F5B3A" strokeWidth="1" strokeOpacity="0.85"/>
    </svg>
  );
}

export function CandleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M12 2C12 2 9.5 5 9.5 7.2C9.5 8.8 10.6 10 12 10C13.4 10 14.5 8.8 14.5 7.2C14.5 5 12 2 12 2Z" fill="#E7C97A" fillOpacity="0.85"/>
      <path d="M12 4.5C12 4.5 11 6.2 11 7.2C11 7.8 11.4 8.3 12 8.3C12.6 8.3 13 7.8 13 7.2C13 6.2 12 4.5 12 4.5Z" fill="#F5F8F3"/>
      <rect x="9" y="10" width="6" height="10" rx="1" fill="#F1F5EE" stroke="#D7E2D2"/>
      <rect x="8" y="19" width="8" height="2" rx="0.8" fill="#D7E2D2"/>
    </svg>
  );
}
