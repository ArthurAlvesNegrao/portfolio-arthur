/** First focusable element on every page (WCAG 2.4.1 Bypass Blocks). */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="no-print bg-fg text-bg fixed top-3 left-3 z-[300] -translate-y-20 rounded-full px-4 py-2 text-sm font-semibold transition-transform focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
