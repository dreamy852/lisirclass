import type {Locale} from '../i18n';

export interface CalendarDay {
  dateKey: string; // YYYY-MM-DD
  dayNumber: number;
  inCurrentMonth: boolean;
}

export function toDateKey(year: number, monthIndex: number, day: number): string {
  const d = new Date(year, monthIndex, day);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dayStr = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dayStr}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function getMonthMatrix(year: number, monthIndex: number): CalendarDay[] {
  const firstOfMonth = new Date(year, monthIndex, 1);
  // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const cells: CalendarDay[] = [];
  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - startOffset + 1;
    const date = new Date(year, monthIndex, dayNum);
    cells.push({
      dateKey: toDateKey(date.getFullYear(), date.getMonth(), date.getDate()),
      dayNumber: date.getDate(),
      inCurrentMonth: date.getMonth() === monthIndex,
    });
  }
  return cells;
}

function intlLocale(locale: Locale): string {
  if (locale === 'zh-Hant') return 'zh-HK';
  if (locale === 'zh-Hans') return 'zh-CN';
  return 'en-US';
}

export function formatMonthHeading(year: number, monthIndex: number, locale: Locale = 'zh-Hant'): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, monthIndex, 1));
}

export function formatLongDate(dateKey: string, locale: Locale = 'zh-Hant'): string {
  const date = parseDateKey(dateKey);
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatCompactDate(dateKey: string, locale: Locale = 'zh-Hant'): string {
  const date = parseDateKey(dateKey);
  return new Intl.DateTimeFormat(intlLocale(locale), {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatWeekdayShort(dateKey: string, locale: Locale = 'zh-Hant'): string {
  const date = parseDateKey(dateKey);
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: 'short',
  }).format(date);
}
