import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {Trash2} from 'lucide-react';
import {
  PAPER_MAP,
  PAPER_OPTIONS,
  PAST_PAPER_YEARS,
  predictGrade,
  type GradeLevel,
  type PaperKey,
} from '../data/gradeCutoffs';
import {SUBJECT_STYLES} from '../data/subjectStyles';
import {pickText, UI_COPY, type Locale} from '../i18n';

const STORAGE_KEY = 'lisir_past_paper_records_v1';

interface ScoreRecord {
  id: string;
  paper: PaperKey;
  year: number;
  mark: number;
  maxMark: number;
  createdAt: number;
}

type SubjectFilter = 'All' | 'Physics' | 'Math' | 'M2';

function loadRecords(): ScoreRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ScoreRecord =>
        item &&
        typeof item.id === 'string' &&
        item.paper in PAPER_MAP &&
        typeof item.year === 'number' &&
        typeof item.mark === 'number' &&
        typeof item.maxMark === 'number',
    );
  } catch {
    return [];
  }
}

function gradeTextClass(grade: GradeLevel): string {
  if (grade === '5**' || grade === '5*') return 'text-[var(--color-accent)] font-semibold';
  if (grade === '5' || grade === '4') return 'text-[var(--color-ink)] font-semibold';
  return 'text-[var(--color-ink-secondary)] font-medium';
}

function formatMarkValue(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function formatInputDate(timestamp: number | undefined, locale: Locale): string {
  if (!timestamp || !Number.isFinite(timestamp)) return '—';
  const intlLocale =
    locale === 'zh-Hant' ? 'zh-HK' : locale === 'zh-Hans' ? 'zh-CN' : 'en-US';
  return new Intl.DateTimeFormat(intlLocale, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(timestamp));
}

export function PastPaperTracker({locale}: {locale: Locale}) {
  const [records, setRecords] = useState<ScoreRecord[]>(loadRecords);
  const [paper, setPaper] = useState<PaperKey>('math-p1');
  const [year, setYear] = useState<number>(2025);
  const [markInput, setMarkInput] = useState<string>('');
  const [maxMarkInput, setMaxMarkInput] = useState<string>(
    String(PAPER_MAP['math-p1'].defaultMaxMark),
  );
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<SubjectFilter>('All');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore quota or storage restrictions
    }
  }, [records]);

  useEffect(() => {
    if (!confirmClear) return;
    const timer = window.setTimeout(() => setConfirmClear(false), 3500);
    return () => window.clearTimeout(timer);
  }, [confirmClear]);

  function handlePaperChange(nextPaper: PaperKey) {
    setPaper(nextPaper);
    setMaxMarkInput(String(PAPER_MAP[nextPaper].defaultMaxMark));
    setError(null);
  }

  const parsedMark = Number(markInput);
  const parsedMax = Number(maxMarkInput);
  const hasValidPreview =
    markInput.trim() !== '' &&
    Number.isFinite(parsedMark) &&
    Number.isFinite(parsedMax) &&
    parsedMax > 0 &&
    parsedMark >= 0 &&
    parsedMark <= parsedMax;

  const livePreview = useMemo(() => {
    if (!hasValidPreview) return null;
    return predictGrade(paper, year, parsedMark, parsedMax);
  }, [hasValidPreview, paper, year, parsedMark, parsedMax]);

  function handleAdd(event: FormEvent) {
    event.preventDefault();
    if (!hasValidPreview) {
      setError(pickText(UI_COPY.tracker.markError, locale));
      return;
    }

    const newRecord: ScoreRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      paper,
      year,
      mark: Math.round(parsedMark * 10) / 10,
      maxMark: Math.round(parsedMax * 10) / 10,
      createdAt: Date.now(),
    };

    setRecords((prev) => [newRecord, ...prev]);
    setMarkInput('');
    setError(null);
  }

  function handleDelete(id: string) {
    setRecords((prev) => prev.filter((item) => item.id !== id));
  }

  function handleClearAll() {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setRecords([]);
    setConfirmClear(false);
  }

  const filteredRecords = useMemo(() => {
    if (filter === 'All') return records;
    return records.filter((item) => PAPER_MAP[item.paper].subjectGroup === filter);
  }, [filter, records]);

  return (
    <section
      id="tracker"
      aria-label={pickText(UI_COPY.tracker.heading, locale)}
      className="mt-20 pt-12 border-t border-[var(--color-line)] scroll-mt-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-[28px] font-medium tracking-tight text-[var(--color-ink)]">
            {pickText(UI_COPY.tracker.heading, locale)}
          </h2>
          <p className="mt-1.5 text-sm text-[var(--color-ink-secondary)] max-w-2xl">
            {pickText(UI_COPY.tracker.subtitle, locale)}
          </p>
        </div>
        {records.length > 0 && (
          <span className="text-xs text-[var(--color-ink-muted)] tabular-nums shrink-0">
            {pickText(UI_COPY.tracker.countText(records.length), locale)}
          </span>
        )}
      </div>

      {/* Entry Form */}
      <form
        onSubmit={handleAdd}
        noValidate
        className="border border-[var(--color-line)] rounded-lg bg-[var(--color-surface)] p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.75fr_0.8fr_0.7fr_auto] gap-3.5 items-end">
          <div>
            <label
              htmlFor="tracker-paper"
              className="block text-xs font-medium text-[var(--color-ink-secondary)] mb-1.5"
            >
              {pickText(UI_COPY.tracker.subjectLabel, locale)}
            </label>
            <select
              id="tracker-paper"
              value={paper}
              onChange={(e) => handlePaperChange(e.target.value as PaperKey)}
              className="w-full min-h-11 rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] focus:outline-none"
            >
              {PAPER_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {pickText(opt.label, locale)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="tracker-year"
              className="block text-xs font-medium text-[var(--color-ink-secondary)] mb-1.5"
            >
              {pickText(UI_COPY.tracker.yearLabel, locale)}
            </label>
            <select
              id="tracker-year"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full min-h-11 rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] tabular-nums focus:border-[var(--color-accent)] focus:outline-none"
            >
              {PAST_PAPER_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="tracker-mark"
              className="block text-xs font-medium text-[var(--color-ink-secondary)] mb-1.5"
            >
              {pickText(UI_COPY.tracker.markLabel, locale)}
            </label>
            <input
              id="tracker-mark"
              type="number"
              inputMode="decimal"
              step="0.5"
              min="0"
              max={parsedMax > 0 ? parsedMax : undefined}
              value={markInput}
              onChange={(e) => {
                setMarkInput(e.target.value);
                if (error) setError(null);
              }}
              placeholder="0"
              className={[
                'w-full min-h-11 rounded-md border bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] tabular-nums placeholder:text-[var(--color-ink-muted)]/60 focus:border-[var(--color-accent)] focus:outline-none',
                error ? 'border-red-600' : 'border-[var(--color-line-strong)]',
              ].join(' ')}
            />
          </div>

          <div>
            <label
              htmlFor="tracker-max"
              className="block text-xs font-medium text-[var(--color-ink-secondary)] mb-1.5"
            >
              {pickText(UI_COPY.tracker.maxMarkLabel, locale)}
            </label>
            <input
              id="tracker-max"
              type="number"
              inputMode="numeric"
              min="1"
              value={maxMarkInput}
              onChange={(e) => {
                setMaxMarkInput(e.target.value);
                if (error) setError(null);
              }}
              className="w-full min-h-11 rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] tabular-nums focus:border-[var(--color-accent)] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="min-h-11 rounded-md bg-[var(--color-accent)] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {pickText(UI_COPY.tracker.addBtn, locale)}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 min-h-5 text-xs">
          {error ? (
            <p className="text-red-700" role="alert">
              {error}
            </p>
          ) : livePreview ? (
            <p className="text-[var(--color-ink-secondary)] tabular-nums">
              {pickText(UI_COPY.tracker.previewPrefix, locale)}{' '}
              <span className="font-medium text-[var(--color-ink)]">
                {livePreview.percentage.toFixed(1)}%
              </span>
              {' · '}
              <span className={gradeTextClass(livePreview.grade)}>
                Lv {livePreview.grade}
              </span>
              {livePreview.nextGrade && livePreview.marksToNext !== null && (
                <span className="text-[var(--color-ink-muted)]">
                  {' · '}
                  {pickText(
                    UI_COPY.tracker.nextGradeHint(
                      livePreview.nextGrade,
                      livePreview.marksToNext,
                    ),
                    locale,
                  )}
                </span>
              )}
              {livePreview.isFallbackYear && (
                <span className="text-[var(--color-ink-muted)]">
                  {' '}
                  {pickText(UI_COPY.tracker.fallbackNote(livePreview.referenceYear), locale)}
                </span>
              )}
            </p>
          ) : (
            <span className="text-[var(--color-ink-muted)]">
              {pickText(PAPER_MAP[paper].label, locale)} · {pickText(UI_COPY.tracker.maxMarkLabel, locale)} {PAPER_MAP[paper].defaultMaxMark}
            </span>
          )}
        </div>
      </form>

      {/* Filter Toolbar */}
      {records.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter score records"
            className="flex items-center gap-1 p-1 rounded-md bg-[var(--color-subtle)]"
          >
            {(['All', 'Physics', 'Math', 'M2'] as SubjectFilter[]).map((item) => {
              const active = filter === item;
              const label =
                item === 'All' ? pickText(UI_COPY.tracker.allFilter, locale) : item;
              const activeClass =
                item === 'All'
                  ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                  : `${SUBJECT_STYLES[item].solidBg} text-white shadow-xs`;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={[
                    'min-h-8 rounded px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    active
                      ? activeClass
                      : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]',
                  ].join(' ')}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleClearAll}
            className={[
              'min-h-8 rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
              confirmClear
                ? 'bg-red-700 text-white hover:bg-red-800'
                : 'text-[var(--color-ink-secondary)] hover:text-red-700 hover:bg-red-50',
            ].join(' ')}
          >
            {confirmClear
              ? pickText(UI_COPY.tracker.confirmClear, locale)
              : pickText(UI_COPY.tracker.clearAll, locale)}
          </button>
        </div>
      )}

      {/* Results Table */}
      <div className="mt-4 overflow-x-auto border border-[var(--color-line)] rounded-lg bg-[var(--color-surface)]">
        {filteredRecords.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-medium text-[var(--color-ink)]">
              {pickText(UI_COPY.tracker.emptyTitle, locale)}
            </p>
            <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
              {pickText(UI_COPY.tracker.emptySubtitle, locale)}
            </p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--color-line)] bg-[var(--color-subtle)]/70 text-xs font-medium text-[var(--color-ink-secondary)]">
                <th className="py-3 px-4">{pickText(UI_COPY.tracker.colPaper, locale)}</th>
                <th className="py-3 px-4">{pickText(UI_COPY.tracker.colYear, locale)}</th>
                <th className="py-3 px-4 text-right">{pickText(UI_COPY.tracker.colScore, locale)}</th>
                <th className="py-3 px-4 text-right">{pickText(UI_COPY.tracker.colPct, locale)}</th>
                <th className="py-3 px-4 text-right">{pickText(UI_COPY.tracker.colGrade, locale)}</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">{pickText(UI_COPY.tracker.colDate, locale)}</th>
                <th className="py-3 px-4 text-right w-16">
                  <span className="sr-only">{pickText(UI_COPY.tracker.colAction, locale)}</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-line)] text-sm">
              {filteredRecords.map((record) => {
                const meta = PAPER_MAP[record.paper];
                const result = predictGrade(
                  record.paper,
                  record.year,
                  record.mark,
                  record.maxMark,
                );
                return (
                  <tr
                    key={record.id}
                    className="hover:bg-[var(--color-subtle)]/45 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-medium">
                      <span className={SUBJECT_STYLES[meta.subjectGroup].text}>
                        {meta.shortLabel}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-[var(--color-ink-secondary)] tabular-nums">
                      {record.year}
                      {result.isFallbackYear && (
                        <span className="ml-1.5 text-[11px] text-[var(--color-ink-muted)]">
                          {pickText(UI_COPY.tracker.fallbackNote(result.referenceYear), locale)}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[var(--color-ink)] tabular-nums">
                      {formatMarkValue(record.mark)} / {formatMarkValue(record.maxMark)}
                    </td>
                    <td className="py-3.5 px-4 text-right text-[var(--color-ink-secondary)] tabular-nums">
                      {result.percentage.toFixed(1)}%
                    </td>
                    <td className="py-3.5 px-4 text-right tabular-nums">
                      <span className={gradeTextClass(result.grade)}>
                        Lv {result.grade}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right text-xs text-[var(--color-ink-muted)] tabular-nums whitespace-nowrap">
                      {formatInputDate(record.createdAt, locale)}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(record.id)}
                        aria-label={pickText(UI_COPY.tracker.deleteLabel, locale)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--color-ink-muted)] hover:bg-red-50 hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink-muted)]">
        {pickText(UI_COPY.tracker.sourceNote, locale)}
      </p>
    </section>
  );
}
