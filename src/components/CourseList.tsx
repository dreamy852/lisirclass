import {ArrowUpRight} from 'lucide-react';
import {COURSE_MAP, formatFee, type CourseSession} from '../data/courses';
import {SUBJECT_STYLES} from '../data/subjectStyles';
import {pickText, UI_COPY, type Locale} from '../i18n';
import {formatCompactDate, formatWeekdayShort} from '../utils/date';

interface CourseListProps {
  locale: Locale;
  sessions: CourseSession[];
  selectedSessionId: string | null;
  onSelectSession: (session: CourseSession) => void;
  emptyMessage?: string;
}

export function CourseList({
  locale,
  sessions,
  selectedSessionId,
  onSelectSession,
  emptyMessage,
}: CourseListProps) {
  if (sessions.length === 0) {
    return (
      <div className="border-t border-b border-[var(--color-line)] py-10 text-center text-sm text-[var(--color-ink-secondary)]">
        {emptyMessage ?? pickText(UI_COPY.toolbar.emptyMonth, locale)}
      </div>
    );
  }

  return (
    <div className="border-t border-[var(--color-line)] divide-y divide-[var(--color-line)]">
      {sessions.map((session) => {
        const course = COURSE_MAP[session.courseId];
        if (!course) return null;
        const style = SUBJECT_STYLES[course.category];
        const isSelected = selectedSessionId === session.id;

        return (
          <button
            key={session.id}
            type="button"
            onClick={() => onSelectSession(session)}
            className={[
              'group w-full py-4 sm:py-5 px-2 sm:px-3 text-left grid grid-cols-1 sm:grid-cols-[124px_1fr_auto] gap-2 sm:gap-6 items-start sm:items-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2',
              isSelected
                ? style.softBg
                : 'hover:bg-[var(--color-subtle)]/65',
            ].join(' ')}
          >
            <div className="tabular-nums">
              <div className="text-sm font-medium text-[var(--color-ink)]">
                {formatCompactDate(session.date, locale)}
              </div>
              <div className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                {formatWeekdayShort(session.date, locale)} · {session.startTime}–{session.endTime}
              </div>
            </div>

            <div className="min-w-0">
              <div className="text-base font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                {pickText(course.title, locale)}
              </div>
              <div className="mt-0.5 text-xs text-[var(--color-ink-secondary)]">
                <span className={`font-medium ${style.text}`}>
                  {pickText(course.categoryLabel, locale)}
                </span>{' '}
                · {pickText(course.room, locale)} · {pickText(course.duration, locale)}
              </div>
            </div>

            <div className="flex items-center gap-5 sm:justify-end tabular-nums pt-1 sm:pt-0">
              <div className="text-left sm:text-right">
                <div className="text-sm font-medium text-[var(--color-ink)]">
                  HK${formatFee(course.fee)}
                </div>
                <div className="text-xs text-[var(--color-ink-muted)]">
                  {pickText(UI_COPY.weeklySection.openText(session.seatsOpen, session.seatsTotal), locale)}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)] whitespace-nowrap shrink-0">
                {pickText(UI_COPY.weeklySection.apply, locale)}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
