export type Locale = 'zh-Hant' | 'zh-Hans' | 'en';

export interface LocalizedText {
  'zh-Hant': string;
  'zh-Hans': string;
  en: string;
}

export const LOCALE_OPTIONS: Array<{value: Locale; label: string; ariaLabel: string}> = [
  {value: 'zh-Hant', label: '繁', ariaLabel: '繁體中文'},
  {value: 'zh-Hans', label: '简', ariaLabel: '简体中文'},
  {value: 'en', label: 'EN', ariaLabel: 'English'},
];

export const UI_COPY = {
  brand: 'Li Sir Classroom 李Sir 教室',
  brandShort: 'Li Sir Classroom',
  nav: {
    calendar: {'zh-Hant': '課程日曆', 'zh-Hans': '课程日历', en: 'Calendar'},
    timetable: {'zh-Hant': '每週時間表', 'zh-Hans': '每周时间表', en: 'Weekly'},
    tracker: {'zh-Hant': '預測等級', 'zh-Hans': '预测等级', en: 'Grade Tracker'},
    contact: {'zh-Hant': '聯絡方法', 'zh-Hans': '联络方式', en: 'Contact'},
    applyNow: {'zh-Hant': '立即報名', 'zh-Hans': '立即报名', en: 'Apply Now'},
  },
  hero: {
    title: {
      'zh-Hant': '小班教學，專注數學、M2 與物理。',
      'zh-Hans': '小班教学，专注数学、M2 与物理。',
      en: 'Small-group coaching in Math, M2, and Physics.',
    },
    subtitle: {
      'zh-Hant': '直接點選日曆上的課堂即可查看詳情及報名（經 WhatsApp 或 WeChat 傳送）。',
      'zh-Hans': '直接点击日历上的课堂即可查看详情及报名（通过 WhatsApp 或 WeChat 发送）。',
      en: 'Simply click any class on the calendar to view details and apply via WhatsApp or WeChat.',
    },
  },
  toolbar: {
    prevMonth: {'zh-Hant': '上個月', 'zh-Hans': '上个月', en: 'Previous month'},
    nextMonth: {'zh-Hant': '下個月', 'zh-Hans': '下个月', en: 'Next month'},
    today: {'zh-Hant': '本月', 'zh-Hans': '本月', en: 'Today'},
    calendar: {'zh-Hant': '日曆', 'zh-Hans': '日历', en: 'Calendar'},
    list: {'zh-Hant': '清單', 'zh-Hans': '列表', en: 'List'},
    allCategories: {'zh-Hant': '全部', 'zh-Hans': '全部', en: 'All'},
    emptyMonth: {
      'zh-Hant': '此月份沒有符合篩選條件的課堂。',
      'zh-Hans': '此月份没有符合筛选条件的课堂。',
      en: 'No classes match this filter in the selected month.',
    },
    showAll: {'zh-Hant': '顯示全部科目', 'zh-Hans': '显示全部科目', en: 'Show all subjects'},
    todayLabel: {'zh-Hant': '今日', 'zh-Hans': '今日', en: 'Today'},
    details: {'zh-Hant': '詳情', 'zh-Hans': '详情', en: 'Details'},
    mobileEmptyDay: {
      'zh-Hant': '當日沒有課堂。請點選上方有標記的星期一、二、六或日瀏覽時間表。',
      'zh-Hans': '当日没有课堂。请点击上方有标记的星期一、二、六或日浏览时间表。',
      en: 'No classes on this day. Tap a marked Monday, Tuesday, Saturday, or Sunday above to browse sessions.',
    },
  },
  weeklySection: {
    heading: {'zh-Hant': '每週固定時間表', 'zh-Hans': '每周固定时间表', en: 'Weekly recurring timetable'},
    caption: {
      'zh-Hant': '2027 年起每週重複開課，點選任何班別即可一次選擇本月日期報名',
      'zh-Hans': '2027 年起每周重复开课，点击任何班别即可一次选择本月日期报名',
      en: 'Runs every week from 2027. Click any class to pick dates for the month and apply.',
    },
    monday: {'zh-Hant': '星期一（Physics / Math）', 'zh-Hans': '星期一（Physics / Math）', en: 'Monday (Physics / Math)'},
    tuesday: {'zh-Hant': '星期二（Physics / M2）', 'zh-Hans': '星期二（Physics / M2）', en: 'Tuesday (Physics / M2)'},
    saturday: {'zh-Hant': '星期六（M2 / Math / Physics）', 'zh-Hans': '星期六（M2 / Math / Physics）', en: 'Saturday (M2 / Math / Physics)'},
    sunday: {'zh-Hant': '星期日（M2 / Math / Physics）', 'zh-Hans': '星期日（M2 / Math / Physics）', en: 'Sunday (M2 / Math / Physics)'},
    everyWeek: {'zh-Hant': '每週', 'zh-Hans': '每周', en: 'Every week'},
    apply: {'zh-Hant': '報名', 'zh-Hans': '报名', en: 'Apply'},
    openText: (open: number, total: number) => ({
      'zh-Hant': `餘 ${open}/${total} 位`,
      'zh-Hans': `余 ${open}/${total} 位`,
      en: `${open} of ${total} open`,
    }),
  },
  drawer: {
    formHeader: {'zh-Hant': '課程詳情及報名', 'zh-Hans': '课程详情及报名', en: 'Course Details & Application'},
    previewHeader: {'zh-Hant': '已格式化的中文報名訊息', 'zh-Hans': '已格式化的中文报名消息', en: 'Formatted Message (Chinese)'},
    closeLabel: {'zh-Hant': '關閉視窗', 'zh-Hans': '关闭窗口', en: 'Close panel'},
    included: {'zh-Hant': '課程配套', 'zh-Hans': '课程配套', en: 'Included with your class'},
    formTitle: {'zh-Hant': '填寫報名表格', 'zh-Hans': '填写报名表格', en: 'Apply for this course'},
    separateNotice: {
      'zh-Hant': '如報名多於一人，請分開提交兩次表格。',
      'zh-Hans': '如报名多于一人，请分开提交两次表格。',
      en: 'To register more than one student, please submit separate forms.',
    },
    monthDatesLabel: (monthHeading: string) => ({
      'zh-Hant': `${monthHeading} 上課日期（可取消剔選跳過個別課堂）`,
      'zh-Hans': `${monthHeading} 上课日期（可取消勾选跳过个别课堂）`,
      en: `Dates in ${monthHeading} (uncheck any date to skip)`,
    }),
    selectAllMonth: {'zh-Hant': '全選本月', 'zh-Hans': '全选本月', en: 'Select all'},
    selectSingleDate: {'zh-Hant': '只選所點日期', 'zh-Hans': '只选所点日期', en: 'Clicked date only'},
    datesRequiredError: {'zh-Hant': '請至少選擇一堂日期。', 'zh-Hans': '请至少选择一堂日期。', en: 'Please select at least one date.'},
    selectedCountText: (selected: number, total: number) => ({
      'zh-Hant': selected === total ? `已選全月 ${selected} 堂` : `已選 ${selected} / ${total} 堂（跳過 ${total - selected} 堂）`,
      'zh-Hans': selected === total ? `已选全月 ${selected} 堂` : `已选 ${selected} / ${total} 堂（跳过 ${total - selected} 堂）`,
      en: selected === total ? `All ${selected} lessons selected` : `${selected} of ${total} selected (${total - selected} skipped)`,
    }),
    fullName: {'zh-Hant': '學生姓名', 'zh-Hans': '学生姓名', en: 'Student name'},
    namePlaceholder: {'zh-Hant': '陳大文 / Alex Chan', 'zh-Hans': '陈大文 / Alex Chan', en: 'Alex Chan'},
    nameError: {'zh-Hant': '請填寫學生姓名。', 'zh-Hans': '请填写学生姓名。', en: 'Please enter student name.'},
    phoneLabel: {'zh-Hant': '聯絡電話（只限 +852 或 +86）', 'zh-Hans': '联络电话（只限 +852 或 +86）', en: 'Phone number (+852 or +86 required)'},
    phonePlaceholder852: {'zh-Hant': '例如：91234567（8 位數字）', 'zh-Hans': '例如：91234567（8 位数字）', en: '8-digit HK number'},
    phonePlaceholder86: {'zh-Hant': '例如：13800138000（11 位數字）', 'zh-Hans': '例如：13800138000（11 位数字）', en: '11-digit Mainland number'},
    phoneError852: {'zh-Hant': '請輸入有效的 8 位香港電話號碼（+852）。', 'zh-Hans': '请输入有效的 8 位香港电话号码（+852）。', en: 'Please enter a valid 8-digit +852 phone number.'},
    phoneError86: {'zh-Hant': '請輸入有效的 11 位內地電話號碼（+86）。', 'zh-Hans': '请输入有效的 11 位内地电话号码（+86）。', en: 'Please enter a valid 11-digit +86 phone number.'},
    contactMethodsLabel: {'zh-Hant': '聯絡方式（可同時選擇兩項）', 'zh-Hans': '联络方式（可同时选择两项）', en: 'Preferred contact method (select one or both)'},
    contactMethodsError: {'zh-Hant': '請至少選擇 WhatsApp 或 WeChat。', 'zh-Hans': '请至少选择 WhatsApp 或 WeChat。', en: 'Please select WhatsApp, WeChat, or both.'},
    modeLabel: {'zh-Hant': '上課模式', 'zh-Hans': '上课模式', en: 'Class mode'},
    modeInPerson: {'zh-Hant': '實體', 'zh-Hans': '实体', en: 'In-person'},
    modeOnline: {'zh-Hant': '網上', 'zh-Hans': '网上', en: 'Online'},
    experienceLabel: {'zh-Hant': '目前程度', 'zh-Hans': '目前程度', en: 'Current level'},
    expOptions: {
      beginner: {'zh-Hant': '打基礎', 'zh-Hans': '打基础', en: 'Foundation'},
      intermediate: {'zh-Hant': '跟進度', 'zh-Hans': '跟进度', en: 'On track'},
      advanced: {'zh-Hant': '拔尖', 'zh-Hans': '拔尖', en: 'Advanced'},
    },
    noteLabel: {'zh-Hant': '備註或問題', 'zh-Hans': '备注或问题', en: 'Note or questions'},
    optional: {'zh-Hant': '（選填）', 'zh-Hans': '（选填）', en: '(optional)'},
    notePlaceholder: {
      'zh-Hant': '例如：學校名稱、想重點溫習的課題或試堂查詢。',
      'zh-Hans': '例如：学校名称、想重点复习的课题或试堂查询。',
      en: 'e.g. School name, topics you want to focus on, or trial lesson inquiry.',
    },
    submitPrefix: {'zh-Hant': '生成報名訊息', 'zh-Hans': '生成报名消息', en: 'Prepare Message'},
    perLessonHint: {
      'zh-Hant': '下一步將以中文整理報名內容並顯示 WhatsApp 與 WeChat 按鈕。無需在此付款。',
      'zh-Hans': '下一步将以中文整理报名内容并显示 WhatsApp 与 WeChat 按钮。无需在此付款。',
      en: 'Next step generates a Chinese message ready to send via WhatsApp or WeChat. No payment is taken here.',
    },
    readyTitle: {'zh-Hant': '中文訊息已準備就緒', 'zh-Hans': '中文消息已准备就绪', en: 'Ready to send (Chinese message)'},
    editForm: {'zh-Hant': '修改表格', 'zh-Hans': '修改表格', en: 'Edit form'},
    previewLabel: {'zh-Hant': '預填報名訊息（全中文）', 'zh-Hans': '预填报名消息（全中文）', en: 'Pre-filled message (Chinese)'},
    copyText: {'zh-Hant': '複製內容', 'zh-Hans': '复制内容', en: 'Copy text'},
    copied: {'zh-Hant': '已複製', 'zh-Hans': '已复制', en: 'Copied'},
    sendWhatsApp: {'zh-Hant': '經 WhatsApp 發送', 'zh-Hans': '通过 WhatsApp 发送', en: 'Send via WhatsApp'},
    sendWeChat: {'zh-Hant': '經 WeChat 發送', 'zh-Hans': '通过 WeChat 发送', en: 'Send via WeChat'},
    waOpenedTitle: {'zh-Hant': '已在新分頁開啟 WhatsApp 對話', 'zh-Hans': '已在新标签页打开 WhatsApp 对话', en: 'WhatsApp chat opened in a new tab'},
    waOpenedBody: (phone: string) => ({
      'zh-Hant': `已自動填寫中文訊息至 ${phone}，請在 WhatsApp 確認內容後按發送。`,
      'zh-Hans': `已自动填写中文消息至 ${phone}，请在 WhatsApp 确认内容后按发送。`,
      en: `Your Chinese message is pre-filled for ${phone}. Review it in WhatsApp and press Send.`,
    }),
    wcCopiedTitle: {'zh-Hant': '已複製報名訊息至剪貼簿', 'zh-Hans': '已复制报名消息至剪贴板', en: 'Message copied for WeChat'},
    wcCopiedBody: {
      'zh-Hant': 'WeChat 不支援網頁直接預填文字。內容已自動複製，請貼上並傳送至以下教室帳號：',
      'zh-Hans': 'WeChat 不支持网页直接预填文字。内容已自动复制，请粘贴并发送至以下教室账号：',
      en: 'WeChat does not allow web pages to pre-fill a chat automatically. Paste the copied Chinese message to our classroom account:',
    },
    wechatIdLabel: {'zh-Hant': '教室 WeChat ID', 'zh-Hans': '教室 WeChat ID', en: 'Classroom WeChat ID'},
    copyId: {'zh-Hant': '複製 ID', 'zh-Hans': '复制 ID', en: 'Copy ID'},
    idCopied: {'zh-Hant': '已複製 ID', 'zh-Hans': '已复制 ID', en: 'ID copied'},
    openWeChat: {'zh-Hant': '開啟 WeChat', 'zh-Hans': '打开 WeChat', en: 'Open WeChat'},
    replyNote: {
      'zh-Hant': '收到訊息後，李Sir 教室會在一個工作天內確認學位。',
      'zh-Hans': '收到消息后，李Sir 教室会在一个工作日内确认学位。',
      en: 'Li Sir Classroom will confirm your seat within one business day.',
    },
    monthlyLabel: (fee: string) => ({
      'zh-Hant': `每堂 HK$${fee}（$250/hr）`,
      'zh-Hans': `每堂 HK$${fee}（$250/hr）`,
      en: `HK$${fee} / lesson ($250/hr)`,
    }),
    instructorLine: (instructor: string) => ({
      'zh-Hant': `任教：${instructor}`,
      'zh-Hans': `任教：${instructor}`,
      en: `Instructor: ${instructor}`,
    }),
  },
  tracker: {
    heading: {'zh-Hant': '歷屆試卷分數與預測等級', 'zh-Hans': '历届试卷分数与预测等级', en: 'Past paper score & grade tracker'},
    subtitle: {
      'zh-Hant': '輸入試卷科目、年份（2012–2026）及分數，即時估算預測等級。資料只儲存於此瀏覽器本機（LocalStorage），不會上傳。',
      'zh-Hans': '输入试卷科目、年份（2012–2026）及分数，即时估算预测等级。资料仅储存于此浏览器本机（LocalStorage），不会上传。',
      en: 'Log your paper, year (2012–2026), and score to estimate your HKDSE grade. Stored only in this browser (LocalStorage).',
    },
    subjectLabel: {'zh-Hant': '科目 / 卷別', 'zh-Hans': '科目 / 卷别', en: 'Subject / Paper'},
    yearLabel: {'zh-Hant': '年份', 'zh-Hans': '年份', en: 'Year'},
    markLabel: {'zh-Hant': '得分', 'zh-Hans': '得分', en: 'Mark'},
    maxMarkLabel: {'zh-Hant': '滿分', 'zh-Hans': '满分', en: 'Full mark'},
    addBtn: {'zh-Hant': '加入紀錄', 'zh-Hans': '加入记录', en: 'Add record'},
    previewPrefix: {'zh-Hant': '即時估算：', 'zh-Hans': '即时估算：', en: 'Preview:'},
    fallbackNote: (refYear: number) => ({
      'zh-Hant': `（暫參考 ${refYear} 年數據）`,
      'zh-Hans': `（暂参考 ${refYear} 年数据）`,
      en: `(ref. ${refYear} est.)`,
    }),
    markError: {'zh-Hant': '請輸入 0 至滿分之間的數值。', 'zh-Hans': '请输入 0 至满分之间的数值。', en: 'Enter a score between 0 and full mark.'},
    allFilter: {'zh-Hant': '全部', 'zh-Hans': '全部', en: 'All'},
    clearAll: {'zh-Hant': '清除全部', 'zh-Hans': '清除全部', en: 'Clear all'},
    confirmClear: {'zh-Hant': '再按確認清除', 'zh-Hans': '再按确认清除', en: 'Click again to clear'},
    emptyTitle: {'zh-Hant': '暫無試卷紀錄', 'zh-Hans': '暂无试卷记录', en: 'No scores logged yet'},
    emptySubtitle: {
      'zh-Hant': '在上方輸入分數後會自動儲存至此瀏覽器。',
      'zh-Hans': '在上方输入分数后会自动储存至此浏览器。',
      en: 'Add a score above to save it locally in this browser.',
    },
    colPaper: {'zh-Hant': '科目 / 卷別', 'zh-Hans': '科目 / 卷别', en: 'Paper'},
    colYear: {'zh-Hant': '年份', 'zh-Hans': '年份', en: 'Year'},
    colScore: {'zh-Hant': '分數', 'zh-Hans': '分数', en: 'Score'},
    colPct: {'zh-Hant': '百分比', 'zh-Hans': '百分比', en: '%'},
    colGrade: {'zh-Hant': '預測等級', 'zh-Hans': '预测等级', en: 'Predicted Grade'},
    colDate: {'zh-Hant': '輸入日期', 'zh-Hans': '输入日期', en: 'Date Added'},
    colAction: {'zh-Hant': '移除', 'zh-Hans': '移除', en: 'Remove'},
    deleteLabel: {'zh-Hant': '刪除此紀錄', 'zh-Hans': '删除此记录', en: 'Delete record'},
    nextGradeHint: (next: string, diff: number) => ({
      'zh-Hant': `距 ${next} 約差 ${diff} 分`,
      'zh-Hans': `距 ${next} 约差 ${diff} 分`,
      en: `${diff} marks to ${next}`,
    }),
    sourceNote: {
      'zh-Hant': '備註：考評局不會官方公布確實等級分數線。預測等級參考公開歷屆考生估算統計（AfterSchool、DSE.best、Getutor、MathConcept，2012–2025 年），單卷分數估算僅供操卷參考。',
      'zh-Hans': '备注：考评局不会官方公布确实等级分数线。预测等级参考公开历届考生估算统计（AfterSchool、DSE.best、Getutor、MathConcept，2012–2025 年），单卷分数估算仅供参考。',
      en: 'Note: HKEAA does not officially publish exact cut-off scores. Estimates reference public 2012–2025 compilations (AfterSchool, DSE.best, Getutor, MathConcept) for practice guidance only.',
    },
    countText: (n: number) => ({
      'zh-Hant': `共 ${n} 筆本機紀錄`,
      'zh-Hans': `共 ${n} 笔本机记录`,
      en: `${n} local ${n === 1 ? 'record' : 'records'}`,
    }),
  },
  footer: {
    address: {'zh-Hant': '旺角彌敦道中心（詳細地址報名後確認）', 'zh-Hans': '旺角弥敦道中心（详细地址报名后确认）', en: 'Mong Kok Classroom (exact room confirmed upon reply)'},
    hours: {'zh-Hant': '星期一、二 17:00 – 19:45 · 星期六、日 10:00 – 19:00', 'zh-Hans': '星期一、二 17:00 – 19:45 · 星期六、日 10:00 – 19:00', en: 'Mon–Tue 17:00 – 19:45 · Sat–Sun 10:00 – 19:00'},
  },
  weekdaysFull: {
    'zh-Hant': ['一', '二', '三', '四', '五', '六', '日'],
    'zh-Hans': ['一', '二', '三', '四', '五', '六', '日'],
    en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  weekdaysShort: {
    'zh-Hant': ['一', '二', '三', '四', '五', '六', '日'],
    'zh-Hans': ['一', '二', '三', '四', '五', '六', '日'],
    en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  },
};

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
