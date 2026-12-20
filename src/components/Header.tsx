import {pickText, UI_COPY, type Locale} from '../i18n';

interface HeaderProps {
  locale: Locale;
  onApplyNext: () => void;
}

export function Header({locale, onApplyNext}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-t-2 border-t-[var(--color-accent)] border-b border-[var(--color-line)] bg-[var(--color-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label={UI_COPY.brand}
          className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <img
            src="/assets/aistudio/logo_white_31a52abb.jpg"
            alt={UI_COPY.brand}
            className="h-10 sm:h-11 w-auto object-contain mix-blend-multiply"
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm text-[var(--color-ink-secondary)]"
        >
          <a
            href="#calendar"
            className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {pickText(UI_COPY.nav.calendar, locale)}
          </a>
          <a
            href="#weekly"
            className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {pickText(UI_COPY.nav.timetable, locale)}
          </a>
          <a
            href="#tracker"
            className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {pickText(UI_COPY.nav.tracker, locale)}
          </a>
          <a
            href="#contact"
            className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {pickText(UI_COPY.nav.contact, locale)}
          </a>
        </nav>

        <button
          type="button"
          onClick={onApplyNext}
          className="min-h-10 rounded-md bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {pickText(UI_COPY.nav.applyNow, locale)}
        </button>
      </div>
    </header>
  );
}
