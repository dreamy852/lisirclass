import {useEffect, useMemo, useState} from 'react';
import {ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, List} from 'lucide-react';
import {CalendarGrid} from './components/CalendarGrid';
import {CourseDrawer} from './components/CourseDrawer';
import {CourseList} from './components/CourseList';
import {Header} from './components/Header';
import {PastPaperTracker} from './components/PastPaperTracker';
import {
  CATEGORIES,
  COURSE_MAP,
  COURSES,
  formatFee,
  generateSessionsForMonth,
  getNextSessionForCourse,
  STUDIO_CONTACT,
  type CourseCategory,
  type CourseSession,
} from './data/courses';
import {SUBJECT_STYLES} from './data/subjectStyles';
import {LOCALE_OPTIONS, pickText, UI_COPY, type Locale} from './i18n';
import {formatMonthHeading} from './utils/date';

const TODAY_KEY = '2026-12-19';
const INITIAL_YEAR = 2027;
const INITIAL_MONTH = 0; // January 2027 (0-indexed)
const SCHEDULE_ANCHOR_DATE = '2027-01-01';
const LOCALE_STORAGE_KEY = 'lisir_locale_v1';

function loadLocale(): Locale {
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (raw === 'zh-Hant' || raw === 'zh-Hans' || raw === 'en') {
      return raw;
    }
  } catch {
    // ignore
  }
  return 'zh-Hant';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(loadLocale);
  const [year, setYear] = useState(INITIAL_YEAR);
  const [monthIndex, setMonthIndex] = useState(INITIAL_MONTH);
  const [category, setCategory] = useState<'All' | CourseCategory>('All');
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [selectedSession, setSelectedSession] = useState<CourseSession | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale]);

  const monthSessions = useMemo(() => {
    const allForMonth = generateSessionsForMonth(year, monthIndex);
    if (category === 'All') return allForMonth;
    return allForMonth.filter((session) => COURSE_MAP[session.courseId]?.category === category);
  }, [category, monthIndex, year]);

  const mondayCourses = useMemo(
    () =>
      COURSES.filter((c) => c.dayOfWeek === 1)
        .filter((c) => category === 'All' || c.category === category)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [category],
  );

  const tuesdayCourses = useMemo(
    () =>
      COURSES.filter((c) => c.dayOfWeek === 2)
        .filter((c) => category === 'All' || c.category === category)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [category],
  );

  const saturdayCourses = useMemo(
    () =>
      COURSES.filter((c) => c.dayOfWeek === 6)
        .filter((c) => category === 'All' || c.category === category)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [category],
  );

  const sundayCourses = useMemo(
    () =>
      COURSES.filter((c) => c.dayOfWeek === 0)
        .filter((c) => category === 'All' || c.category === category)
        .sort((a, b) => a.startTime.localeCompare(b.startTime)),
    [category],
  );

  const monthLabel = formatMonthHeading(year, monthIndex, locale);
  const isDefaultMonth = year === INITIAL_YEAR && monthIndex === INITIAL_MONTH;

  function handlePrevMonth() {
    if (year === INITIAL_YEAR && monthIndex === INITIAL_MONTH) return;
    if (monthIndex === 0) {
      setYear((y) => y - 1);
      setMonthIndex(11);
    } else {
      setMonthIndex((m) => m - 1);
    }
  }

  function handleNextMonth() {
    if (monthIndex === 11) {
      setYear((y) => y + 1);
      setMonthIndex(0);
    } else {
      setMonthIndex((m) => m + 1);
    }
  }

  function handleResetMonth() {
    setYear(INITIAL_YEAR);
    setMonthIndex(INITIAL_MONTH);
  }

  function handleApplyNext() {
    const upcoming =
      monthSessions.find((s) => s.date >= SCHEDULE_ANCHOR_DATE) ??
      monthSessions[0] ??
      getNextSessionForCourse(COURSES[0].id, SCHEDULE_ANCHOR_DATE);
    setSelectedSession(upcoming);
  }

  function handlePickCourse(courseId: string) {
    const monthStart = `${year}-${String(monthIndex + 1).padStart(2, '0')}-01`;
    setSelectedSession(getNextSessionForCourse(courseId, monthStart));
  }

  const weeklyColumns = [
    {key: 'mon', heading: pickText(UI_COPY.weeklySection.monday, locale), items: mondayCourses},
    {key: 'tue', heading: pickText(UI_COPY.weeklySection.tuesday, locale), items: tuesdayCourses},
    {key: 'sat', heading: pickText(UI_COPY.weeklySection.saturday, locale), items: saturdayCourses},
    {key: 'sun', heading: pickText(UI_COPY.weeklySection.sunday, locale), items: sundayCourses},
  ];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Header locale={locale} onApplyNext={handleApplyNext} />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-20">
        {/* Quiet Intro Heading + Language Switcher */}
        <section className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8 sm:mb-10 pb-7 border-b border-[var(--color-line)]">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium tracking-tight leading-[1.16] text-[var(--color-ink)]">
              {pickText(UI_COPY.hero.title, locale)}
            </h1>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[var(--color-ink-secondary)]">
              {pickText(UI_COPY.hero.subtitle, locale)}
            </p>
          </div>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 p-1 rounded-md bg-[var(--color-subtle)] self-start sm:self-auto shrink-0"
          >
            {LOCALE_OPTIONS.map((opt) => {
              const active = locale === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-label={opt.ariaLabel}
                  aria-pressed={active}
                  onClick={() => setLocale(opt.value)}
                  className={[
                    'min-h-9 min-w-10 rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    active
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Calendar Section */}
        <section id="calendar" aria-label="Course calendar" className="scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-[var(--color-line)] mb-5">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[var(--color-line)] rounded-md bg-[var(--color-surface)] overflow-hidden">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  disabled={isDefaultMonth}
                  aria-label={pickText(UI_COPY.toolbar.prevMonth, locale)}
                  className="inline-flex h-10 w-10 items-center justify-center text-[var(--color-ink-secondary)] hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)] transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label={pickText(UI_COPY.toolbar.nextMonth, locale)}
                  className="inline-flex h-10 w-10 items-center justify-center border-l border-[var(--color-line)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-medium tracking-tight text-[var(--color-ink)] tabular-nums whitespace-nowrap">
                {monthLabel}
              </h2>

              {!isDefaultMonth && (
                <button
                  type="button"
                  onClick={handleResetMonth}
                  className="min-h-9 rounded-md px-2.5 py-1 text-xs font-medium text-[var(--color-accent)] hover:bg-[var(--color-accent-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  2027-01
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
              {/* Subject Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter courses by subject"
                className="flex items-center gap-1 p-1 rounded-md bg-[var(--color-subtle)] overflow-x-auto max-w-full"
              >
                {CATEGORIES.map((item) => {
                  const active = category === item;
                  const label =
                    item === 'All' ? pickText(UI_COPY.toolbar.allCategories, locale) : item;
                  const activeColor =
                    item === 'All'
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                      : `${SUBJECT_STYLES[item].solidBg} text-white shadow-xs`;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(item)}
                      className={[
                        'min-h-8 rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                        active
                          ? activeColor
                          : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]',
                      ].join(' ')}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* View Switch */}
              <div
                className="flex items-center gap-1 p-1 rounded-md bg-[var(--color-subtle)] shrink-0"
                aria-label="Schedule display mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('calendar')}
                  aria-pressed={viewMode === 'calendar'}
                  className={[
                    'min-h-8 inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    viewMode === 'calendar'
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]',
                  ].join(' ')}
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  {pickText(UI_COPY.toolbar.calendar, locale)}
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  className={[
                    'min-h-8 inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    viewMode === 'list'
                      ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]',
                  ].join(' ')}
                >
                  <List className="w-3.5 h-3.5" />
                  {pickText(UI_COPY.toolbar.list, locale)}
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'calendar' ? (
            <CalendarGrid
              year={year}
              monthIndex={monthIndex}
              todayKey={TODAY_KEY}
              locale={locale}
              sessions={monthSessions}
              selectedSessionId={selectedSession?.id ?? null}
              onSelectSession={setSelectedSession}
            />
          ) : (
            <CourseList
              locale={locale}
              sessions={monthSessions}
              selectedSessionId={selectedSession?.id ?? null}
              onSelectSession={setSelectedSession}
            />
          )}
        </section>

        {/* Weekly Recurring Timetable Summary (Tue / Sat / Sun) */}
        <section id="weekly" className="mt-20 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
            <h2 className="font-display text-2xl sm:text-[28px] font-medium tracking-tight text-[var(--color-ink)]">
              {pickText(UI_COPY.weeklySection.heading, locale)}
            </h2>
            <p className="text-sm text-[var(--color-ink-secondary)]">
              {pickText(UI_COPY.weeklySection.caption, locale)}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7">
            {weeklyColumns.map((col) => (
              <div key={col.key}>
                <h3 className="font-sans text-sm font-medium text-[var(--color-ink)] pb-3 border-b border-[var(--color-line-strong)]">
                  {col.heading}
                </h3>
                {col.items.length === 0 ? (
                  <p className="py-5 text-sm text-[var(--color-ink-muted)] border-b border-[var(--color-line)]">
                    {pickText(UI_COPY.toolbar.emptyMonth, locale)}
                  </p>
                ) : (
                  <div className="divide-y divide-[var(--color-line)] border-b border-[var(--color-line)]">
                    {col.items.map((course) => {
                      const style = SUBJECT_STYLES[course.category];
                      return (
                        <button
                          key={course.id}
                          type="button"
                          onClick={() => handlePickCourse(course.id)}
                          className={`group w-full py-3.5 text-left flex items-center justify-between gap-3 px-2.5 -mx-2.5 rounded-md transition-colors cursor-pointer hover:bg-[var(--color-surface)] ${style.hoverBg}`}
                        >
                          <div className="min-w-0">
                            <div className={`text-base font-medium ${style.text} transition-colors`}>
                              {pickText(course.title, locale)}
                            </div>
                            <div className="mt-1 text-xs text-[var(--color-ink-secondary)] tabular-nums">
                              {course.startTime} – {course.endTime} · HK${formatFee(course.fee)}
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-0.5 text-sm font-medium text-[var(--color-ink-secondary)] group-hover:text-[var(--color-accent)] whitespace-nowrap shrink-0 transition-colors">
                            {pickText(UI_COPY.weeklySection.apply, locale)}
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* LocalStorage Past Paper Score & Predicted Grade Tracker */}
        <PastPaperTracker locale={locale} />
      </main>

      {/* Quiet Footer */}
      <footer
        id="contact"
        className="border-t border-[var(--color-line)] bg-[var(--color-surface)] scroll-mt-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <img
              src="/assets/aistudio/logo_white_31a52abb.jpg"
              alt={STUDIO_CONTACT.name}
              className="h-12 w-auto object-contain mix-blend-multiply"
            />
            <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
              {pickText(UI_COPY.footer.address, locale)} · {pickText(UI_COPY.footer.hours, locale)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--color-ink-secondary)] tabular-nums">
            <a
              href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors"
            >
              WhatsApp: {STUDIO_CONTACT.whatsappDisplay}
            </a>
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-ink)] hover:underline underline-offset-4 transition-colors"
            >
              IG: @{STUDIO_CONTACT.instagramHandle}
            </a>
            <span>WeChat: {STUDIO_CONTACT.wechatId}</span>
          </div>
        </div>
      </footer>

      <CourseDrawer
        locale={locale}
        session={selectedSession}
        onClose={() => setSelectedSession(null)}
      />
    </div>
  );
}
