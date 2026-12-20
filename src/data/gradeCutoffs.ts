import type {LocalizedText} from '../i18n';

export type PaperKey =
  | 'physics-p1a'
  | 'physics-p1b'
  | 'physics-p2'
  | 'math-p1'
  | 'math-p2'
  | 'm2';

export type GradeLevel = '5**' | '5*' | '5' | '4' | '3' | '2' | '1' | 'U';

export interface PaperMeta {
  key: PaperKey;
  subjectGroup: 'Physics' | 'Math' | 'M2';
  label: LocalizedText;
  shortLabel: string;
  defaultMaxMark: number;
}

export const PAPER_OPTIONS: PaperMeta[] = [
  {
    key: 'physics-p1a',
    subjectGroup: 'Physics',
    label: {'zh-Hant': 'Physics P1A（選擇題）', 'zh-Hans': 'Physics P1A（选择题）', en: 'Physics P1A (MC)'},
    shortLabel: 'Physics P1A',
    defaultMaxMark: 33,
  },
  {
    key: 'physics-p1b',
    subjectGroup: 'Physics',
    label: {'zh-Hant': 'Physics P1B（長題目）', 'zh-Hans': 'Physics P1B（长题目）', en: 'Physics P1B (Conventional)'},
    shortLabel: 'Physics P1B',
    defaultMaxMark: 84,
  },
  {
    key: 'physics-p2',
    subjectGroup: 'Physics',
    label: {'zh-Hant': 'Physics P2（選修部分）', 'zh-Hans': 'Physics P2（选修部分）', en: 'Physics P2 (Electives)'},
    shortLabel: 'Physics P2',
    defaultMaxMark: 40,
  },
  {
    key: 'math-p1',
    subjectGroup: 'Math',
    label: {'zh-Hant': 'Math P1（長題目）', 'zh-Hans': 'Math P1（长题目）', en: 'Math P1 (Conventional)'},
    shortLabel: 'Math P1',
    defaultMaxMark: 105,
  },
  {
    key: 'math-p2',
    subjectGroup: 'Math',
    label: {'zh-Hant': 'Math P2（選擇題）', 'zh-Hans': 'Math P2（选择题）', en: 'Math P2 (MC)'},
    shortLabel: 'Math P2',
    defaultMaxMark: 45,
  },
  {
    key: 'm2',
    subjectGroup: 'M2',
    label: {'zh-Hant': 'M2（代數與微積分）', 'zh-Hans': 'M2（代数与微积分）', en: 'M2 (Algebra & Calculus)'},
    shortLabel: 'M2',
    defaultMaxMark: 100,
  },
];

export const PAPER_MAP: Record<PaperKey, PaperMeta> = Object.fromEntries(
  PAPER_OPTIONS.map((p) => [p.key, p]),
) as Record<PaperKey, PaperMeta>;

export const PAST_PAPER_YEARS: number[] = Array.from(
  {length: 2026 - 2012 + 1},
  (_, idx) => 2026 - idx,
);

/**
 * Percentage cut-off thresholds [5**, 5*, 5, 4, 3, 2, 1] compiled from public
 * HKDSE estimated cut-off datasets (AfterSchool, DSE.best, Getutor, MathConcept).
 * Note: HKEAA does not officially publish exact cut-off scores.
 */
interface YearCutoff {
  '5**': number;
  '5*': number;
  '5': number;
  '4': number;
  '3': number;
  '2': number;
  '1': number;
}

const MATH_CORE_CUTOFFS: Record<number, YearCutoff> = {
  2025: {'5**': 90.0, '5*': 83.2, '5': 74.3, '4': 61.8, '3': 47.6, '2': 31.9, '1': 18.0},
  2024: {'5**': 94.9, '5*': 88.6, '5': 81.2, '4': 64.8, '3': 50.6, '2': 35.8, '1': 20.0},
  2023: {'5**': 90.1, '5*': 82.3, '5': 74.0, '4': 59.4, '3': 53.6, '2': 33.3, '1': 18.0},
  2022: {'5**': 93.9, '5*': 87.2, '5': 79.9, '4': 67.6, '3': 60.9, '2': 48.6, '1': 22.0},
  2021: {'5**': 90.4, '5*': 84.0, '5': 76.0, '4': 62.0, '3': 55.1, '2': 37.4, '1': 20.0},
  2020: {'5**': 94.0, '5*': 86.8, '5': 79.1, '4': 62.1, '3': 54.9, '2': 35.2, '1': 19.0},
  2019: {'5**': 90.4, '5*': 84.0, '5': 76.1, '4': 65.4, '3': 53.2, '2': 34.0, '1': 19.0},
  2018: {'5**': 89.5, '5*': 83.2, '5': 76.3, '4': 62.6, '3': 55.3, '2': 35.8, '1': 20.0},
  2017: {'5**': 92.9, '5*': 85.8, '5': 82.0, '4': 66.7, '3': 54.6, '2': 36.1, '1': 20.0},
  2016: {'5**': 93.4, '5*': 87.4, '5': 79.8, '4': 66.7, '3': 51.4, '2': 33.9, '1': 19.0},
  2015: {'5**': 92.3, '5*': 86.9, '5': 79.2, '4': 65.0, '3': 51.9, '2': 33.3, '1': 19.0},
  2014: {'5**': 92.4, '5*': 87.0, '5': 79.3, '4': 65.2, '3': 48.9, '2': 32.6, '1': 18.0},
  2013: {'5**': 88.6, '5*': 81.1, '5': 74.1, '4': 61.2, '3': 52.2, '2': 31.8, '1': 18.0},
  2012: {'5**': 92.9, '5*': 81.8, '5': 78.8, '4': 67.7, '3': 58.1, '2': 35.4, '1': 20.0},
};

const M2_CUTOFFS: Record<number, YearCutoff> = {
  2025: {'5**': 86.0, '5*': 74.0, '5': 68.0, '4': 57.0, '3': 43.0, '2': 30.0, '1': 17.0},
  2024: {'5**': 92.0, '5*': 76.0, '5': 72.0, '4': 61.0, '3': 45.0, '2': 32.0, '1': 18.0},
  2023: {'5**': 91.0, '5*': 76.0, '5': 65.0, '4': 57.0, '3': 44.0, '2': 33.0, '1': 18.0},
  2022: {'5**': 85.0, '5*': 80.0, '5': 65.0, '4': 51.0, '3': 42.0, '2': 31.0, '1': 17.0},
  2021: {'5**': 94.0, '5*': 85.0, '5': 74.0, '4': 62.0, '3': 45.0, '2': 32.0, '1': 18.0},
  2020: {'5**': 87.0, '5*': 83.0, '5': 79.0, '4': 60.0, '3': 45.0, '2': 32.0, '1': 18.0},
  2019: {'5**': 93.0, '5*': 91.0, '5': 80.0, '4': 73.0, '3': 38.0, '2': 28.0, '1': 16.0},
  2018: {'5**': 93.0, '5*': 86.0, '5': 77.0, '4': 68.0, '3': 38.0, '2': 28.0, '1': 16.0},
  2017: {'5**': 91.0, '5*': 79.0, '5': 74.0, '4': 64.0, '3': 44.0, '2': 31.0, '1': 18.0},
  2016: {'5**': 88.0, '5*': 84.0, '5': 77.0, '4': 67.0, '3': 46.0, '2': 32.0, '1': 18.0},
  2015: {'5**': 93.0, '5*': 90.0, '5': 77.0, '4': 67.0, '3': 46.0, '2': 32.0, '1': 18.0},
  2014: {'5**': 84.0, '5*': 75.0, '5': 60.0, '4': 57.0, '3': 41.0, '2': 29.0, '1': 17.0},
  2013: {'5**': 92.0, '5*': 79.0, '5': 71.0, '4': 55.0, '3': 42.0, '2': 30.0, '1': 17.0},
  2012: {'5**': 91.0, '5*': 87.0, '5': 73.0, '4': 57.0, '3': 43.0, '2': 30.0, '1': 17.0},
};

const PHYSICS_CUTOFFS: Record<number, YearCutoff> = {
  2025: {'5**': 93.0, '5*': 87.0, '5': 79.0, '4': 63.0, '3': 56.0, '2': 38.0, '1': 22.0},
  2024: {'5**': 92.0, '5*': 85.0, '5': 76.0, '4': 64.0, '3': 56.0, '2': 38.0, '1': 22.0},
  2023: {'5**': 92.0, '5*': 85.0, '5': 74.0, '4': 61.0, '3': 45.0, '2': 32.0, '1': 19.0},
  2022: {'5**': 85.0, '5*': 76.0, '5': 67.0, '4': 47.0, '3': 38.0, '2': 27.0, '1': 16.0},
  2021: {'5**': 90.0, '5*': 86.0, '5': 68.0, '4': 62.0, '3': 42.0, '2': 30.0, '1': 18.0},
  2020: {'5**': 88.0, '5*': 80.0, '5': 70.0, '4': 58.0, '3': 50.0, '2': 34.0, '1': 20.0},
  2019: {'5**': 89.0, '5*': 83.0, '5': 72.0, '4': 65.0, '3': 53.0, '2': 36.0, '1': 20.0},
  2018: {'5**': 86.0, '5*': 78.0, '5': 69.0, '4': 60.0, '3': 50.0, '2': 34.0, '1': 19.0},
  2017: {'5**': 90.0, '5*': 83.0, '5': 78.0, '4': 67.0, '3': 55.0, '2': 37.0, '1': 21.0},
  2016: {'5**': 87.0, '5*': 80.0, '5': 70.0, '4': 54.0, '3': 48.0, '2': 33.0, '1': 19.0},
  2015: {'5**': 86.0, '5*': 80.0, '5': 71.0, '4': 60.0, '3': 56.0, '2': 37.0, '1': 21.0},
  2014: {'5**': 87.0, '5*': 80.0, '5': 71.0, '4': 61.0, '3': 56.0, '2': 37.0, '1': 21.0},
  2013: {'5**': 85.0, '5*': 78.0, '5': 65.0, '4': 52.0, '3': 49.0, '2': 34.0, '1': 19.0},
  2012: {'5**': 89.0, '5*': 83.0, '5': 75.0, '4': 68.0, '3': 57.0, '2': 38.0, '1': 21.0},
};

const GRADE_ORDER: Array<Exclude<GradeLevel, 'U'>> = ['5**', '5*', '5', '4', '3', '2', '1'];

export interface GradePrediction {
  percentage: number;
  grade: GradeLevel;
  referenceYear: number;
  isFallbackYear: boolean;
  nextGrade: Exclude<GradeLevel, 'U'> | null;
  marksToNext: number | null;
}

export function predictGrade(
  paper: PaperKey,
  year: number,
  mark: number,
  maxMark: number,
): GradePrediction {
  const safeMax = maxMark > 0 ? maxMark : PAPER_MAP[paper].defaultMaxMark;
  const percentage = Math.max(0, Math.min(100, (mark / safeMax) * 100));

  const table =
    paper === 'm2'
      ? M2_CUTOFFS
      : paper === 'math-p1' || paper === 'math-p2'
        ? MATH_CORE_CUTOFFS
        : PHYSICS_CUTOFFS;

  const isFallbackYear = !(year in table);
  const referenceYear = isFallbackYear ? 2025 : year;
  const cutoffs = table[referenceYear];

  let grade: GradeLevel = 'U';
  let nextGrade: Exclude<GradeLevel, 'U'> | null = '1';
  let nextThreshold = cutoffs['1'];

  for (let i = 0; i < GRADE_ORDER.length; i++) {
    const level = GRADE_ORDER[i];
    if (percentage >= cutoffs[level]) {
      grade = level;
      if (i > 0) {
        nextGrade = GRADE_ORDER[i - 1];
        nextThreshold = cutoffs[nextGrade];
      } else {
        nextGrade = null;
        nextThreshold = 100;
      }
      break;
    }
  }

  const marksToNext = nextGrade
    ? Math.max(0.1, Math.ceil(((nextThreshold / 100) * safeMax - mark) * 10) / 10)
    : null;

  return {
    percentage,
    grade,
    referenceYear,
    isFallbackYear,
    nextGrade,
    marksToNext,
  };
}
