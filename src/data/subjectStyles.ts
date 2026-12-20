import type {CourseCategory} from './courses';

export interface SubjectStyle {
  softBg: string;
  hoverBg: string;
  border: string;
  text: string;
  solidBg: string;
  dot: string;
}

export const SUBJECT_STYLES: Record<CourseCategory, SubjectStyle> = {
  Math: {
    softBg: 'bg-[var(--color-math-bg)]',
    hoverBg: 'hover:bg-[var(--color-math-hover)] hover:border-[var(--color-math-line)]',
    border: 'border-[var(--color-math-line)]/70',
    text: 'text-[var(--color-math-ink)]',
    solidBg: 'bg-[#1d4ed8]',
    dot: 'bg-[#1d4ed8]',
  },
  M2: {
    softBg: 'bg-[var(--color-m2-bg)]',
    hoverBg: 'hover:bg-[var(--color-m2-hover)] hover:border-[var(--color-m2-line)]',
    border: 'border-[var(--color-m2-line)]/70',
    text: 'text-[var(--color-m2-ink)]',
    solidBg: 'bg-[#b42318]',
    dot: 'bg-[#b42318]',
  },
  Physics: {
    softBg: 'bg-[var(--color-phys-bg)]',
    hoverBg: 'hover:bg-[var(--color-phys-hover)] hover:border-[var(--color-phys-line)]',
    border: 'border-[var(--color-phys-line)]/70',
    text: 'text-[var(--color-phys-ink)]',
    solidBg: 'bg-[#0f6866]',
    dot: 'bg-[#0f6866]',
  },
};
