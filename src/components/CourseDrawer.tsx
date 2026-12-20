import {useEffect, useId, useMemo, useState, type FormEvent} from 'react';
import {Check, Copy, ExternalLink, RotateCcw, X} from 'lucide-react';
import {
  COURSE_MAP,
  formatFee,
  generateCourseDatesForMonth,
  STUDIO_CONTACT,
  type CourseSession,
} from '../data/courses';
import {pickText, UI_COPY, type Locale} from '../i18n';
import {formatCompactDate, formatLongDate, formatMonthHeading} from '../utils/date';
import {
  buildWhatsAppUrl,
  formatApplicationMessage,
  type ApplicationFormValues,
  type ClassMode,
  type ContactMethod,
  type CountryCode,
  type ExperienceLevel,
} from '../utils/formatMessage';
import {WeChatIcon, WhatsAppIcon} from './BrandIcons';

const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  'beginner',
  'intermediate',
  'advanced',
];

const DRAFT_STORAGE_KEY = 'lisir_applicant_draft_v2';

interface SavedDraft {
  fullName: string;
  countryCode: CountryCode;
  phone: string;
  contactMethods: ContactMethod[];
  mode: ClassMode;
  experience: ExperienceLevel;
}

function loadDraft(): SavedDraft {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) {
      return {
        fullName: '',
        countryCode: '+852',
        phone: '',
        contactMethods: ['WhatsApp'],
        mode: 'in-person',
        experience: 'intermediate',
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedDraft>;
    const validExp = EXPERIENCE_LEVELS.includes(parsed.experience as ExperienceLevel)
      ? (parsed.experience as ExperienceLevel)
      : 'intermediate';
    const validCode: CountryCode = parsed.countryCode === '+86' ? '+86' : '+852';
    const validMode: ClassMode = parsed.mode === 'online' ? 'online' : 'in-person';
    const validMethods = Array.isArray(parsed.contactMethods)
      ? parsed.contactMethods.filter(
          (m): m is ContactMethod => m === 'WhatsApp' || m === 'WeChat',
        )
      : ['WhatsApp' as ContactMethod];

    return {
      fullName: typeof parsed.fullName === 'string' ? parsed.fullName : '',
      countryCode: validCode,
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      contactMethods: validMethods.length > 0 ? validMethods : ['WhatsApp'],
      mode: validMode,
      experience: validExp,
    };
  } catch {
    return {
      fullName: '',
      countryCode: '+852',
      phone: '',
      contactMethods: ['WhatsApp'],
      mode: 'in-person',
      experience: 'intermediate',
    };
  }
}

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

interface FormErrors {
  dates?: string;
  fullName?: string;
  phone?: string;
  contactMethods?: string;
}

interface CourseDrawerProps {
  locale: Locale;
  session: CourseSession | null;
  onClose: () => void;
}

export function CourseDrawer({
  locale,
  session,
  onClose,
}: CourseDrawerProps) {
  const titleId = useId();
  const [imageFailed, setImageFailed] = useState(false);

  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState<CountryCode>('+852');
  const [phone, setPhone] = useState('');
  const [contactMethods, setContactMethods] = useState<ContactMethod[]>(['WhatsApp']);
  const [mode, setMode] = useState<ClassMode>('in-person');
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [experience, setExperience] = useState<ExperienceLevel>('intermediate');
  const [note, setNote] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState<'form' | 'preview'>('form');
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedWechatId, setCopiedWechatId] = useState(false);
  const [activeChannel, setActiveChannel] = useState<'whatsapp' | 'wechat' | null>(null);

  const course = session ? COURSE_MAP[session.courseId] : null;

  // All recurring dates of this course inside the clicked session's month
  const monthInfo = useMemo(() => {
    if (!session) return null;
    const [y, m] = session.date.split('-').map(Number);
    const sessionsInMonth = generateCourseDatesForMonth(session.courseId, y, m - 1);
    return {
      year: y,
      monthIndex: m - 1,
      sessions: sessionsInMonth,
      dateKeys: sessionsInMonth.map((s) => s.date),
    };
  }, [session]);

  useEffect(() => {
    if (!session || !monthInfo) return;
    const draft = loadDraft();
    setFullName((prev) => prev || draft.fullName);
    setCountryCode(draft.countryCode);
    setPhone((prev) => prev || draft.phone);
    setContactMethods(draft.contactMethods);
    setMode(draft.mode);
    setExperience(draft.experience);
    // Default to selecting all dates in the month so users can apply all at once or uncheck to skip
    setSelectedDates(monthInfo.dateKeys);
    setErrors({});
    setStep('form');
    setCopiedMessage(false);
    setCopiedWechatId(false);
    setActiveChannel(null);
    setImageFailed(false);
  }, [session?.id]);

  useEffect(() => {
    if (!session) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [session, onClose]);

  const formValues: ApplicationFormValues = useMemo(
    () => ({
      fullName,
      countryCode,
      phone,
      contactMethods,
      mode,
      selectedDates,
      allMonthDates: monthInfo?.dateKeys ?? [],
      experience,
      note,
    }),
    [fullName, countryCode, phone, contactMethods, mode, selectedDates, monthInfo, experience, note],
  );

  // Formatted pre-send message is ALWAYS in Traditional Chinese
  const formattedMessage = useMemo(() => {
    if (!course || !session) return '';
    return formatApplicationMessage(course, session, formValues);
  }, [course, session, formValues]);

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(formattedMessage),
    [formattedMessage],
  );

  if (!session || !course || !monthInfo) return null;

  const monthHeading = formatMonthHeading(monthInfo.year, monthInfo.monthIndex, locale);
  const totalSelectedFee = course.fee * selectedDates.length;

  function toggleDate(dateKey: string) {
    setSelectedDates((prev) => {
      const exists = prev.includes(dateKey);
      const next = exists
        ? prev.filter((d) => d !== dateKey)
        : [...prev, dateKey].sort();
      if (next.length > 0 && errors.dates) {
        setErrors((e) => ({...e, dates: undefined}));
      }
      return next;
    });
  }

  function handleSelectAllDates() {
    setSelectedDates(monthInfo!.dateKeys);
    if (errors.dates) setErrors((e) => ({...e, dates: undefined}));
  }

  function handleSelectOnlyClicked() {
    setSelectedDates([session!.date]);
    if (errors.dates) setErrors((e) => ({...e, dates: undefined}));
  }

  function toggleContactMethod(method: ContactMethod) {
    setContactMethods((prev) => {
      const exists = prev.includes(method);
      const next = exists ? prev.filter((m) => m !== method) : [...prev, method];
      if (next.length > 0 && errors.contactMethods) {
        setErrors((e) => ({...e, contactMethods: undefined}));
      }
      return next;
    });
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (selectedDates.length === 0) {
      nextErrors.dates = pickText(UI_COPY.drawer.datesRequiredError, locale);
    }

    if (fullName.trim().length < 2) {
      nextErrors.fullName = pickText(UI_COPY.drawer.nameError, locale);
    }

    const digitsOnly = phone.replace(/[\s-]/g, '');
    if (countryCode === '+852' && !/^\d{8}$/.test(digitsOnly)) {
      nextErrors.phone = pickText(UI_COPY.drawer.phoneError852, locale);
    } else if (countryCode === '+86' && !/^\d{11}$/.test(digitsOnly)) {
      nextErrors.phone = pickText(UI_COPY.drawer.phoneError86, locale);
    }

    if (contactMethods.length === 0) {
      nextErrors.contactMethods = pickText(UI_COPY.drawer.contactMethodsError, locale);
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      const draft: SavedDraft = {
        fullName: fullName.trim(),
        countryCode,
        phone: digitsOnly,
        contactMethods,
        mode,
        experience,
      };
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage errors
    }

    setCopiedMessage(false);
    setActiveChannel(null);
    setStep('preview');
  }

  async function handleCopyMessage() {
    const ok = await copyTextSafely(formattedMessage);
    if (ok) {
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2600);
    }
  }

  async function handleWeChatClick() {
    const ok = await copyTextSafely(formattedMessage);
    if (ok) {
      setCopiedMessage(true);
    }
    setActiveChannel('wechat');
  }

  async function handleCopyWechatId() {
    const ok = await copyTextSafely(STUDIO_CONTACT.wechatId);
    if (ok) {
      setCopiedWechatId(true);
      window.setTimeout(() => setCopiedWechatId(false), 2600);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        aria-label={pickText(UI_COPY.drawer.closeLabel, locale)}
        onClick={onClose}
        className="absolute inset-0 bg-[#111820]/40 transition-opacity cursor-default"
      />

      <div className="relative z-10 w-full max-w-[540px] h-full bg-[var(--color-surface)] flex flex-col border-l border-[var(--color-line)] shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 sm:px-6 h-14 border-b border-[var(--color-line)] shrink-0">
          <span className="text-xs font-medium text-[var(--color-ink-secondary)]">
            {step === 'form'
              ? pickText(UI_COPY.drawer.formHeader, locale)
              : pickText(UI_COPY.drawer.previewHeader, locale)}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={pickText(UI_COPY.drawer.closeLabel, locale)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--color-ink-secondary)] hover:bg-[var(--color-subtle)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-6">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[var(--color-subtle)] mb-5">
            {!imageFailed ? (
              <img
                src={course.imageUrl}
                alt={pickText(course.imageAlt, locale)}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-[var(--color-subtle)] to-[var(--color-accent-soft)]">
                <span className="font-display text-lg text-[var(--color-ink)]">
                  {pickText(course.title, locale)}
                </span>
                <span className="mt-1 text-xs text-[var(--color-ink-secondary)]">
                  {pickText(course.room, locale)} · {pickText(course.duration, locale)}
                </span>
              </div>
            )}
          </div>

          <div>
            <p className="text-xs text-[var(--color-ink-secondary)]">
              {pickText(course.categoryLabel, locale)} · {pickText(course.level, locale)} · {pickText(UI_COPY.drawer.instructorLine(pickText(course.instructor, locale)), locale)}
            </p>
            <h2
              id={titleId}
              className="mt-1 font-display text-2xl sm:text-[28px] font-medium tracking-tight text-[var(--color-ink)] leading-tight"
            >
              {pickText(course.title, locale)}
            </h2>
            <p className="mt-2 text-sm text-[var(--color-ink-secondary)] tabular-nums">
              {formatLongDate(session.date, locale)} · {session.startTime} – {session.endTime} · {pickText(course.duration, locale)} · {pickText(UI_COPY.drawer.monthlyLabel(formatFee(course.fee)), locale)}
            </p>
          </div>

          {step === 'form' ? (
            <>
              <div className="mt-5 pt-5 border-t border-[var(--color-line)]">
                <p className="text-[15px] leading-relaxed text-[var(--color-ink-secondary)]">
                  {pickText(course.description, locale)}
                </p>
                <div className="mt-4">
                  <h3 className="font-sans text-xs font-medium text-[var(--color-ink)]">
                    {pickText(UI_COPY.drawer.included, locale)}
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-[var(--color-ink-secondary)]">
                    {course.included[locale].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1 w-1 rounded-full bg-[var(--color-accent)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 pt-6 border-t border-[var(--color-line)] space-y-5"
              >
                <div>
                  <h3 className="font-display text-lg font-medium text-[var(--color-ink)]">
                    {pickText(UI_COPY.drawer.formTitle, locale)}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                    {pickText(UI_COPY.drawer.separateNotice, locale)}
                  </p>
                </div>

                {/* Multiple-select monthly date checkboxes */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-medium text-[var(--color-ink)]">
                      {pickText(UI_COPY.drawer.monthDatesLabel(monthHeading), locale)}
                    </span>
                    <div className="flex items-center gap-3 text-xs">
                      <button
                        type="button"
                        onClick={handleSelectAllDates}
                        className="font-medium text-[var(--color-accent)] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        {pickText(UI_COPY.drawer.selectAllMonth, locale)}
                      </button>
                      <button
                        type="button"
                        onClick={handleSelectOnlyClicked}
                        className="text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                      >
                        {pickText(UI_COPY.drawer.selectSingleDate, locale)}
                      </button>
                    </div>
                  </div>

                  <div className="border border-[var(--color-line)] rounded-md divide-y divide-[var(--color-line)] bg-[var(--color-canvas)]/50">
                    {monthInfo.sessions.map((item) => {
                      const checked = selectedDates.includes(item.date);
                      return (
                        <label
                          key={item.id}
                          className={[
                            'flex items-center justify-between gap-3 px-3.5 py-2.5 min-h-11 cursor-pointer transition-colors',
                            checked
                              ? 'bg-[var(--color-accent-soft)]/70'
                              : 'bg-[var(--color-surface)] hover:bg-[var(--color-subtle)]/60',
                          ].join(' ')}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleDate(item.date)}
                              className="h-4 w-4 accent-[var(--color-accent)] rounded cursor-pointer shrink-0"
                            />
                            <span className="text-sm text-[var(--color-ink)] tabular-nums truncate">
                              {formatCompactDate(item.date, locale)} · {item.startTime}–{item.endTime}
                            </span>
                          </div>
                          <span className="text-xs text-[var(--color-ink-secondary)] tabular-nums shrink-0">
                            HK${formatFee(course.fee)}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="mt-1.5 flex items-center justify-between text-xs tabular-nums">
                    <span className="text-[var(--color-ink-secondary)]">
                      {pickText(
                        UI_COPY.drawer.selectedCountText(
                          selectedDates.length,
                          monthInfo.dateKeys.length,
                        ),
                        locale,
                      )}
                    </span>
                    {errors.dates && (
                      <span className="text-red-700" role="alert">
                        {errors.dates}
                      </span>
                    )}
                  </div>
                </div>

                {/* Student Name */}
                <div>
                  <label
                    htmlFor="applicant-name"
                    className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
                  >
                    {pickText(UI_COPY.drawer.fullName, locale)}
                  </label>
                  <input
                    id="applicant-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({...prev, fullName: undefined}));
                    }}
                    placeholder={pickText(UI_COPY.drawer.namePlaceholder, locale)}
                    className={[
                      'w-full min-h-11 rounded-md border bg-[var(--color-surface)] px-3.5 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 transition-colors focus:border-[var(--color-accent)] focus:outline-none',
                      errors.fullName ? 'border-red-600' : 'border-[var(--color-line-strong)]',
                    ].join(' ')}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Required Phone with +852 or +86 */}
                <div>
                  <label
                    htmlFor="applicant-phone"
                    className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
                  >
                    {pickText(UI_COPY.drawer.phoneLabel, locale)}
                  </label>
                  <div className="flex gap-2">
                    <select
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => {
                        setCountryCode(e.target.value as CountryCode);
                        if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                      }}
                      className="min-h-11 rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-3 py-2 text-sm font-medium text-[var(--color-ink)] tabular-nums focus:border-[var(--color-accent)] focus:outline-none shrink-0"
                    >
                      <option value="+852">+852</option>
                      <option value="+86">+86</option>
                    </select>
                    <input
                      id="applicant-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                      }}
                      placeholder={pickText(
                        countryCode === '+852'
                          ? UI_COPY.drawer.phonePlaceholder852
                          : UI_COPY.drawer.phonePlaceholder86,
                        locale,
                      )}
                      className={[
                        'flex-1 min-w-0 min-h-11 rounded-md border bg-[var(--color-surface)] px-3.5 py-2 text-sm text-[var(--color-ink)] tabular-nums placeholder:text-[var(--color-ink-muted)]/70 transition-colors focus:border-[var(--color-accent)] focus:outline-none',
                        errors.phone ? 'border-red-600' : 'border-[var(--color-line-strong)]',
                      ].join(' ')}
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Preferred contact methods (multi-select checkboxes: WhatsApp / WeChat) */}
                <div>
                  <span className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                    {pickText(UI_COPY.drawer.contactMethodsLabel, locale)}
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['WhatsApp', 'WeChat'] as ContactMethod[]).map((method) => {
                      const active = contactMethods.includes(method);
                      return (
                        <label
                          key={method}
                          className={[
                            'min-h-11 flex items-center gap-2.5 rounded-md border px-3.5 py-2 text-sm font-medium cursor-pointer transition-colors',
                            active
                              ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]/70 text-[var(--color-ink)]'
                              : 'border-[var(--color-line-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-subtle)]',
                          ].join(' ')}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleContactMethod(method)}
                            className="h-4 w-4 accent-[var(--color-accent)] cursor-pointer shrink-0"
                          />
                          <span>{method}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.contactMethods && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.contactMethods}
                    </p>
                  )}
                </div>

                {/* Class Mode (實體 / 網上) + Experience */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                      {pickText(UI_COPY.drawer.modeLabel, locale)}
                    </span>
                    <div className="grid grid-cols-2 gap-1 p-1 rounded-md bg-[var(--color-subtle)] min-h-11">
                      {(['in-person', 'online'] as ClassMode[]).map((item) => {
                        const active = mode === item;
                        const label =
                          item === 'in-person'
                            ? pickText(UI_COPY.drawer.modeInPerson, locale)
                            : pickText(UI_COPY.drawer.modeOnline, locale);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setMode(item)}
                            className={[
                              'rounded px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
                              active
                                ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                                : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]',
                            ].join(' ')}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                      {pickText(UI_COPY.drawer.experienceLabel, locale)}
                    </span>
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-md bg-[var(--color-subtle)] min-h-11">
                      {EXPERIENCE_LEVELS.map((level) => {
                        const active = experience === level;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => setExperience(level)}
                            className={[
                              'rounded px-1.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer',
                              active
                                ? 'bg-[var(--color-surface)] text-[var(--color-ink)] shadow-xs'
                                : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]',
                            ].join(' ')}
                          >
                            {pickText(UI_COPY.drawer.expOptions[level], locale)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Optional note */}
                <div>
                  <label
                    htmlFor="applicant-note"
                    className="block text-sm font-medium text-[var(--color-ink)] mb-1.5"
                  >
                    {pickText(UI_COPY.drawer.noteLabel, locale)}{' '}
                    <span className="font-normal text-[var(--color-ink-muted)]">
                      {pickText(UI_COPY.drawer.optional, locale)}
                    </span>
                  </label>
                  <textarea
                    id="applicant-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={pickText(UI_COPY.drawer.notePlaceholder, locale)}
                    className="w-full rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none resize-y"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full min-h-12 rounded-md bg-[var(--color-accent)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-hover)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 tabular-nums"
                  >
                    {pickText(UI_COPY.drawer.submitPrefix, locale)} · HK${formatFee(totalSelectedFee)}
                  </button>
                  <p className="mt-2.5 text-xs text-[var(--color-ink-muted)] text-center">
                    {pickText(UI_COPY.drawer.perLessonHint, locale)}
                  </p>
                </div>
              </form>
            </>
          ) : (
            <div className="mt-6 pt-6 border-t border-[var(--color-line)] space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-medium text-[var(--color-ink)]">
                  {pickText(UI_COPY.drawer.readyTitle, locale)}
                </h3>
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {pickText(UI_COPY.drawer.editForm, locale)}
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-[var(--color-ink-secondary)]">
                    {pickText(UI_COPY.drawer.previewLabel, locale)}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        {pickText(UI_COPY.drawer.copied, locale)}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {pickText(UI_COPY.drawer.copyText, locale)}
                      </>
                    )}
                  </button>
                </div>

                <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[var(--color-ink)] bg-[var(--color-canvas)] border border-[var(--color-line)] rounded-lg p-4">
                  {formattedMessage}
                </pre>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setActiveChannel('whatsapp')}
                  className="min-h-12 inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-whatsapp)] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-whatsapp-hover)] whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  {pickText(UI_COPY.drawer.sendWhatsApp, locale)}
                </a>

                <button
                  type="button"
                  onClick={handleWeChatClick}
                  className="min-h-12 inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-wechat)] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-wechat-hover)] whitespace-nowrap cursor-pointer"
                >
                  <WeChatIcon className="w-4 h-4 shrink-0" />
                  {pickText(UI_COPY.drawer.sendWeChat, locale)}
                </button>
              </div>

              {activeChannel === 'whatsapp' && (
                <div className="rounded-lg bg-[var(--color-accent-soft)]/70 border border-[var(--color-line)] p-4 text-sm text-[var(--color-ink-secondary)]">
                  <p className="font-medium text-[var(--color-ink)]">
                    {pickText(UI_COPY.drawer.waOpenedTitle, locale)}
                  </p>
                  <p className="mt-1">
                    {pickText(UI_COPY.drawer.waOpenedBody(STUDIO_CONTACT.whatsappDisplay), locale)}
                  </p>
                </div>
              )}

              {activeChannel === 'wechat' && (
                <div className="rounded-lg bg-[var(--color-accent-soft)]/70 border border-[var(--color-line)] p-4 text-sm text-[var(--color-ink-secondary)] space-y-3">
                  <div>
                    <p className="font-medium text-[var(--color-ink)]">
                      {pickText(UI_COPY.drawer.wcCopiedTitle, locale)}
                    </p>
                    <p className="mt-1">
                      {pickText(UI_COPY.drawer.wcCopiedBody, locale)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--color-line)]">
                    <div>
                      <div className="text-xs text-[var(--color-ink-muted)]">
                        {pickText(UI_COPY.drawer.wechatIdLabel, locale)}
                      </div>
                      <div className="text-sm font-medium text-[var(--color-ink)]">
                        {STUDIO_CONTACT.wechatId}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyWechatId}
                        className="min-h-9 inline-flex items-center gap-1.5 rounded-md border border-[var(--color-line-strong)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] hover:bg-[var(--color-subtle)] cursor-pointer whitespace-nowrap"
                      >
                        {copiedWechatId ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                            {pickText(UI_COPY.drawer.idCopied, locale)}
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            {pickText(UI_COPY.drawer.copyId, locale)}
                          </>
                        )}
                      </button>

                      <a
                        href="weixin://"
                        className="min-h-9 inline-flex items-center gap-1.5 rounded-md bg-[var(--color-wechat)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--color-wechat-hover)] whitespace-nowrap"
                      >
                        {pickText(UI_COPY.drawer.openWeChat, locale)}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <p className="text-xs text-[var(--color-ink-muted)] text-center">
                {pickText(UI_COPY.drawer.replyNote, locale)}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
