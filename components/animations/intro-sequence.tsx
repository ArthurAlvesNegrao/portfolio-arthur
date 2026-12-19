/**
 * Loading sequence (spec Chapter 6: "an engineering system booting up",
 * 1.5–2 s, ending on Arthur's initials). Implemented in CSS (see
 * globals.css `.intro`) so it can never trap the page behind an overlay if
 * JavaScript fails — it removes itself on a timer either way. Skipped
 * after the first page view of a session and under reduced motion.
 */
export function IntroSequence({ initials }: { initials: string }) {
  return (
    <div
      aria-hidden="true"
      className="intro bg-bg pointer-events-none fixed inset-0 z-[200] flex items-center justify-center"
    >
      <svg viewBox="0 0 320 180" className="w-[min(70vw,420px)]" fill="none">
        <g stroke="rgb(255 255 255 / 0.55)" strokeWidth="1.2" strokeLinecap="round">
          <path d="M10 40 H90 L110 60 H150" />
          <path d="M10 140 H70 L95 115 H150" style={{ animationDelay: '0.1s' }} />
          <path d="M310 30 H240 L215 55 H170" style={{ animationDelay: '0.15s' }} />
          <path d="M310 150 H250 L230 130 H170" style={{ animationDelay: '0.05s' }} />
          <path d="M160 0 V50" style={{ animationDelay: '0.2s' }} />
          <path d="M160 180 V130" style={{ animationDelay: '0.25s' }} />
        </g>
        <g className="intro-mark" style={{ transformOrigin: '160px 90px' }}>
          <rect x="120" y="50" width="80" height="80" rx="14" stroke="#ffffff" strokeWidth="1.5" />
          <text
            x="160"
            y="100"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="var(--font-sans)"
            letterSpacing="1"
          >
            {initials}
          </text>
        </g>
      </svg>
    </div>
  );
}

/** Inline, render-blocking-safe script: marks the intro as seen for this session. */
export const introScript = `try{if(sessionStorage.getItem('intro-seen')){document.documentElement.dataset.intro='skip'}else{sessionStorage.setItem('intro-seen','1')}}catch(e){}`;
