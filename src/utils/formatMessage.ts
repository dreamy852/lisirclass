import type {Course, CourseSession} from '../data/courses';
import {formatFee, STUDIO_CONTACT} from '../data/courses';
import {formatCompactDate, formatMonthHeading} from './date';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type CountryCode = '+852' | '+86';
export type ClassMode = 'in-person' | 'online';
export type ContactMethod = 'WhatsApp' | 'WeChat';

export interface ApplicationFormValues {
  fullName: string;
  countryCode: CountryCode;
  phone: string;
  contactMethods: ContactMethod[];
  mode: ClassMode;
  selectedDates: string[]; // sorted YYYY-MM-DD
  allMonthDates: string[]; // all dates of that course in the selected month
  experience: ExperienceLevel;
  note: string;
}

const EXPERIENCE_TEXT_ZH: Record<ExperienceLevel, string> = {
  beginner: '打基礎',
  intermediate: '跟進度',
  advanced: '拔尖',
};

const MODE_TEXT_ZH: Record<ClassMode, string> = {
  'in-person': '實體',
  online: '網上',
};

const DAY_LABEL_ZH: Record<number, string> = {
  0: '星期日',
  1: '星期一',
  2: '星期二',
  6: '星期六',
};

/**
 * Always formats the pre-send WhatsApp / WeChat message in Traditional Chinese.
 */
export function formatApplicationMessage(
  course: Course,
  anchorSession: CourseSession,
  form: ApplicationFormValues,
): string {
  const trimmedNote = form.note.trim();
  const sortedSelected = [...form.selectedDates].sort();
  const skippedDates = form.allMonthDates
    .filter((d) => !sortedSelected.includes(d))
    .sort();

  const [y, m] = anchorSession.date.split('-').map(Number);
  const monthText = formatMonthHeading(y, m - 1, 'zh-Hant');
  const dateListStr = sortedSelected
    .map((d) => formatCompactDate(d, 'zh-Hant'))
    .join('、');

  const count = sortedSelected.length;
  const totalFee = course.fee * count;
  const isFullMonth = count === form.allMonthDates.length && count > 1;
  const dateSummary = isFullMonth
    ? `${monthText}全月共 ${count} 堂（${dateListStr}）`
    : `共 ${count} 堂（${dateListStr}）`;

  const cleanPhone = form.phone.replace(/[\s-]/g, '');
  const methodsStr = form.contactMethods.join('、');

  const lines = [
    `你好，${STUDIO_CONTACT.name}：`,
    '我想報名以下課程：',
    '',
    `課程：${course.title['zh-Hant']}`,
    `逢${DAY_LABEL_ZH[course.dayOfWeek]}：${anchorSession.startTime} – ${anchorSession.endTime}`,
    `月份及日期：${dateSummary}`,
  ];

  if (skippedDates.length > 0) {
    lines.push(
      `跳過日期：${skippedDates.map((d) => formatCompactDate(d, 'zh-Hant')).join('、')}`,
    );
  }

  lines.push(
    `上課模式：${MODE_TEXT_ZH[form.mode]}${form.mode === 'in-person' ? `（${course.room['zh-Hant']}）` : ''}`,
    `參考學費：HK$${formatFee(course.fee)} × ${count} 堂 = HK$${formatFee(totalFee)}（$250/hr）`,
    '',
    `學生姓名：${form.fullName.trim()}`,
    `聯絡電話：${form.countryCode} ${cleanPhone}`,
    `聯絡方法：${methodsStr}`,
    `目前程度：${EXPERIENCE_TEXT_ZH[form.experience]}`,
  );

  if (trimmedNote) {
    lines.push(`備註：${trimmedNote}`);
  }

  lines.push('', '請問是否還有學位？謝謝！');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
