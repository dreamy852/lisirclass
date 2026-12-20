import {useMemo, useState} from 'react';
import {COURSE_MAP, type CourseSession} from '../data/courses';
import {SUBJECT_STYLES} from '../data/subjectStyles';
import {pickText, UI_COPY, type Locale} from '../i18n';
import {formatLongDate, getMonthMatrix} from '../utils/date';

interface CalendarGridProps {
  year: number;
  monthIndex: number;
  todayKey: string;
  locale: Locale;
  sessions: CourseSession[];
  selectedSessionId: string | null;
  onSelectSession: (session: CourseSession) => void;
}

export function CalendarGrid({
  year,
  monthIndex,
  todayKey,
  locale,
  sessions,
  selectedSessionId,
  onSelectSession,
}: CalendarGridProps) {
  const days = useMemo(() => getMonthMatrix(year, monthIndex), [year, monthIndex]);
  const weekdays = UI_COPY.weekdaysFull[locale];
  const weekdaysShort = UI_COPY.weekdaysShort[locale];

  const sessionsByDate = useMemo(() => {
    const map: Record<string, CourseSession[]> = {};
    for (const session of sessions) {
      if (!map[session.date]) {
        map[session.date] = [];
      }
      map[session.date].push(session);
    }
    for (const key of Object.keys(map)) {
      map[key].sort((a, b) => {
        const t = a.startTime.localeCompare(b.startTime);
        return t !== 0 ? t : a.courseId.localeCompare(b.courseId);
      });
    }
    return map;
  }, [sessions]);

  const defaultMobileDate = useMemo(() => {
    const monthPrefix = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
    if (todayKey.startsWith(monthPrefix) && sessionsByDate[todayKey]?.length) {
      return todayKey;
    }
    const firstWithSession = days.find(
      (d) => d.inCurrentMonth && sessionsByDate[d.dateKey]?.length,
    );
    return firstWithSession?.dateKey ?? `${monthPrefix}-01`;
  }, [days, monthIndex, sessionsByDate, todayKey, year]);

  const [mobileSelectedDate, setMobileSelectedDate] = useState<string>(defaultMobileDate);

  const activeMobileDate =
    mobileSelectedDate.startsWith(`${year}-${String(monthIndex + 1).padStart(2, '0')}`)
      ? mobileSelectedDate
      : defaultMobileDate;

  const mobileDaySessions = sessionsByDate[activeMobileDate] ?? [];

  // Desktop column template: Mon & Tue wide, Wed-Fri slim, Sat & Sun wide
  const desktopCols =
    'grid-cols-[repeat(2,minmax(0,1.42fr))_repeat(3,minmax(0,0.46fr))_repeat(2,minmax(0,1.52fr))]';

  return (
    <div>
      {/* Desktop Calendar Grid */}
      <div className="hidden md:block border border-[var(--color-line)] rounded-lg bg-[var(--color-surface)] shadow-[0_1px_2px_rgba(20,24,31,0.03)] overflow-hidden">
        <div className={`grid ${desktopCols} border-b border-[var(--color-line)] bg-[var(--color-subtle)]/80`}>
          {weekdays.map((day, idx) => {
            const isClassDay = idx === 0 || idx === 1 || idx === 5 || idx === 6;
            return (
              <div
                key={`${day}-${idx}`}
                className={[
                  'px-2.5 py-2.5 text-xs font-medium',
                  isClassDay ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-muted)]',
                ].join(' ')}
              >
                {day}
              </div>
            );
          })}
        </div>

        <div className={`grid ${desktopCols}`}>
          {days.map((day, idx) => {
            const daySessions = sessionsByDate[day.dateKey] ?? [];
            const isToday = day.dateKey === todayKey;
            const isLastRow = idx >= days.length - 7;
            const colIdx = idx % 7;
            const isRightEdge = colIdx === 6;
            const isClassDay = colIdx === 0 || colIdx === 1 || colIdx === 5 || colIdx === 6;

            return (
              <div
                key={day.dateKey}
                className={[
                  'p-2 flex flex-col gap-1.5 transition-colors',
                  isClassDay ? 'min-h-[128px]' : 'min-h-[96px]',
                  !isLastRow && 'border-b border-[var(--color-line)]',
                  !isRightEdge && 'border-r border-[var(--color-line)]',
                  day.inCurrentMonth
                    ? 'bg-[var(--color-surface)]'
                    : 'bg-[var(--color-canvas)]/75',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <div className="flex items-center justify-between px-0.5">
                  <span
                    className={[
                      'text-xs font-medium tabular-nums inline-flex items-center justify-center',
                      isToday
                        ? 'h-6 w-6 rounded-full bg-[var(--color-accent)] text-white'
                        : day.inCurrentMonth
                          ? 'text-[var(--color-ink)]'
                          : 'text-[var(--color-ink-muted)]/55',
                    ].join(' ')}
                  >
                    {day.dayNumber}
                  </span>
                  {isToday && (
                    <span className="text-[11px] text-[var(--color-accent)] font-medium">
                      {pickText(UI_COPY.toolbar.todayLabel, locale)}
                    </span>
                  )}
                </div>

                {daySessions.length > 0 && (
                  <div className="flex flex-col gap-1">
                    {daySessions.map((session) => {
                      const course = COURSE_MAP[session.courseId];
                      if (!course) return null;
                      const style = SUBJECT_STYLES[course.category];
                      const isSelected = selectedSessionId === session.id;
                      const isOutsideMonth = !day.inCurrentMonth;

                      return (
                        <button
                          key={session.id}
                          type="button"
                          onClick={() => onSelectSession(session)}
                          className={[
                            'w-full text-left rounded px-2 py-1.5 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1',
                            isSelected
                              ? `${style.solidBg} border-transparent text-white`
                              : isOutsideMonth
                                ? 'bg-[var(--color-subtle)]/60 border-transparent hover:border-[var(--color-line-strong)] text-[var(--color-ink-secondary)]'
                                : `${style.softBg} ${style.border} ${style.hoverBg} text-[var(--color-ink)]`,
                          ].join(' ')}
                        >
                          <div className="flex items-baseline justify-between gap-1.5">
                            <span
                              className={[
                                'text-xs font-medium leading-tight truncate',
                                isSelected ? 'text-white' : style.text,
                              ].join(' ')}
                            >
                              {pickText(course.title, locale)}
                            </span>
                            <span
                              className={[
                                'text-[10px] tabular-nums whitespace-nowrap shrink-0',
                                isSelected ? 'text-white/90' : 'text-[var(--color-ink-secondary)]',
                              ].join(' ')}
                            >
                              {session.startTime}–{session.endTime}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Calendar + Selected Day List */}
      <div className="md:hidden">
        <div className="border border-[var(--color-line)] rounded-lg bg-[var(--color-surface)] overflow-hidden">
          <div className="grid grid-cols-7 border-b border-[var(--color-line)] bg-[var(--color-subtle)]/70">
            {weekdaysShort.map((day, i) => {
              const isClassDay = i === 0 || i === 1 || i === 5 || i === 6;
              return (
                <div
                  key={`${day}-${i}`}
                  className={[
                    'py-2 text-center text-xs font-medium',
                    isClassDay ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-muted)]',
                  ].join(' ')}
                >
                  {day}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-7">
            {days.map((day) => {
              const hasSessions = Boolean(sessionsByDate[day.dateKey]?.length);
              const isSelectedDay = activeMobileDate === day.dateKey;
              const isToday = day.dateKey === todayKey;

              return (
                <button
                  key={day.dateKey}
                  type="button"
                  disabled={!day.inCurrentMonth}
                  onClick={() => setMobileSelectedDate(day.dateKey)}
                  className={[
                    'min-h-[44px] flex flex-col items-center justify-center gap-1 text-sm tabular-nums transition-colors cursor-pointer disabled:cursor-default',
                    !day.inCurrentMonth && 'text-[var(--color-ink-muted)]/35',
                    day.inCurrentMonth && !isSelectedDay && 'text-[var(--color-ink)] hover:bg-[var(--color-subtle)]',
                    isSelectedDay && 'bg-[var(--color-accent)] text-white font-medium',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span className={isToday && !isSelectedDay ? 'underline underline-offset-4 decoration-[var(--color-accent)] font-medium' : ''}>
                    {day.dayNumber}
                  </span>
                  <span
                    className={[
                      'h-1 w-1 rounded-full',
                      hasSessions
                        ? isSelectedDay
                          ? 'bg-white'
                          : 'bg-[var(--color-accent)]'
                        : 'bg-transparent',
                    ].join(' ')}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-medium text-[var(--color-ink-secondary)] mb-2">
            {formatLongDate(activeMobileDate, locale)}
          </p>
          {mobileDaySessions.length === 0 ? (
            <p className="text-sm text-[var(--color-ink-muted)] py-5 border-t border-b border-[var(--color-line)]">
              {pickText(UI_COPY.toolbar.mobileEmptyDay, locale)}
            </p>
          ) : (
            <div className="divide-y divide-[var(--color-line)] border-t border-b border-[var(--color-line)]">
              {mobileDaySessions.map((session) => {
                const course = COURSE_MAP[session.courseId];
                if (!course) return null;
                return (
                  <button
                    key={session.id}
                    type="button"
                    onClick={() => onSelectSession(session)}
                    className="w-full py-3.5 text-left flex items-center justify-between gap-4 cursor-pointer active:bg-[var(--color-subtle)]"
                  >
                    <div>
                      <div className="text-[15px] font-medium text-[var(--color-ink)]">
                        {pickText(course.title, locale)}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--color-ink-secondary)] tabular-nums">
                        {session.startTime} – {session.endTime} · {pickText(course.room, locale)} · {pickText(UI_COPY.weeklySection.openText(session.seatsOpen, session.seatsTotal), locale)}
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[var(--color-accent)] whitespace-nowrap shrink-0">
                      {pickText(UI_COPY.toolbar.details, locale)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
