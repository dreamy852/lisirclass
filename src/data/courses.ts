import type {LocalizedText} from '../i18n';
import {toDateKey, parseDateKey} from '../utils/date';

export type CourseCategory = 'Math' | 'M2' | 'Physics';

export interface CourseSession {
  id: string;
  courseId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  seatsTotal: number;
  seatsOpen: number;
}

export interface Course {
  id: string;
  title: LocalizedText;
  category: CourseCategory;
  categoryLabel: LocalizedText;
  dayOfWeek: 0 | 1 | 2 | 6; // 0 = Sunday, 1 = Monday, 2 = Tuesday, 6 = Saturday
  startTime: string;
  endTime: string;
  instructor: LocalizedText;
  room: LocalizedText;
  duration: LocalizedText;
  fee: number;
  level: LocalizedText;
  seatsTotal: number;
  seatsOpen: number;
  description: LocalizedText;
  included: {
    'zh-Hant': string[];
    'zh-Hans': string[];
    en: string[];
  };
  imageUrl: string;
  imageAlt: LocalizedText;
}

export const STUDIO_CONTACT = {
  name: 'Li Sir Classroom 李Sir 教室',
  whatsappNumber: '85292578272',
  whatsappDisplay: '(852) 9257 8272',
  instagramHandle: 'lisir_math',
  instagramUrl: 'https://www.instagram.com/lisir_math/',
  wechatId: 'science_belief',
};

export const HOURLY_RATE = 250;

export function formatFee(amount: number): string {
  if (Number.isInteger(amount)) {
    return amount.toLocaleString('en-US');
  }
  return amount.toLocaleString('en-US', {minimumFractionDigits: 1, maximumFractionDigits: 1});
}

const MATH_IMAGE = '/src/assets/images/course_dse_math_1797748891768.jpg';
const M2_IMAGE = '/src/assets/images/course_dse_m2_1797748890635.jpg';
const PHYSICS_IMAGE = '/src/assets/images/course_dse_physics_1797748893539.jpg';

const INSTRUCTOR_LI: LocalizedText = {
  'zh-Hant': '李Sir',
  'zh-Hans': '李Sir',
  en: 'Li Sir',
};

export const COURSES: Course[] = [
  // Monday 17:00 - 18:15 (中六 Physics)
  {
    id: 's6-physics-mon',
    title: {
      'zh-Hant': '中六 Physics',
      'zh-Hans': '中六 Physics',
      en: 'S6 Physics',
    },
    category: 'Physics',
    categoryLabel: {
      'zh-Hant': '物理',
      'zh-Hans': '物理',
      en: 'Physics',
    },
    dayOfWeek: 1,
    startTime: '17:00',
    endTime: '18:15',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '1.25 小時', 'zh-Hans': '1.25 小时', en: '1.25 hours'},
    fee: 312.5, // 1.25 hr × $250
    level: {'zh-Hant': '中六', 'zh-Hans': '中六', en: 'Form 6'},
    seatsTotal: 10,
    seatsOpen: 4,
    description: {
      'zh-Hant': '全面重溫力學、波動、電磁學及選修單元，重點訓練物理實驗解釋題與長題目論證寫法。提供實體及網上同步上課。',
      'zh-Hans': '全面重温力学、波动、电磁学及选修单元，重点训练物理实验解释题与长题目论证写法。提供实体及网上同步上课。',
      en: 'Full DSE Physics revision across mechanics, waves, electromagnetism, and electives. Available in person or live online.',
    },
    included: {
      'zh-Hant': ['DSE 物理核心概念及公式手冊', '長題目關鍵得分字詞整理', '支援實體或網上上課'],
      'zh-Hans': ['DSE 物理核心概念及公式手册', '长题目关键得分字词整理', '支持实体或网上上课'],
      en: ['Core concept and formula guide', 'Key marking-scheme phrasing sheets', 'Available in person or online'],
    },
    imageUrl: PHYSICS_IMAGE,
    imageAlt: {
      'zh-Hant': '物理課堂木桌上的透明三稜鏡折射光束與計時器',
      'zh-Hans': '物理课堂木桌上的透明三棱镜折射光束与计时器',
      en: 'Clear triangular glass prism refracting soft light beside a dark stopwatch and grid notebook',
    },
  },
  // Monday 18:30 - 19:45 (中六 Math)
  {
    id: 's6-math-mon',
    title: {
      'zh-Hant': '中六 Math',
      'zh-Hans': '中六 Math',
      en: 'S6 Math',
    },
    category: 'Math',
    categoryLabel: {
      'zh-Hant': '數學必修部分',
      'zh-Hans': '数学必修部分',
      en: 'Core Mathematics',
    },
    dayOfWeek: 1,
    startTime: '18:30',
    endTime: '19:45',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '1.25 小時', 'zh-Hans': '1.25 小时', en: '1.25 hours'},
    fee: 312.5, // 1.25 hr × $250
    level: {'zh-Hant': '中六', 'zh-Hans': '中六', en: 'Form 6'},
    seatsTotal: 10,
    seatsOpen: 3,
    description: {
      'zh-Hant': '針對 DSE 備戰而設，系統重溫 Paper 1 乙部難題與 Paper 2 MC 速解策略，並提供模擬操卷與弱點分析。提供實體及網上同步上課。',
      'zh-Hans': '针对 DSE 备战而设，系统重温 Paper 1 乙部难题与 Paper 2 MC 速解策略，并提供模拟操卷与弱点分析。提供实体及网上同步上课。',
      en: 'Focused DSE Mathematics exam prep covering Paper 1 Section B mastery and Paper 2 MC shortcuts. Available in person or live online.',
    },
    included: {
      'zh-Hant': ['精選 DSE 模擬試卷及評分參考', '常見陷阱與得分步驟清單', '支援實體或網上上課'],
      'zh-Hans': ['精选 DSE 模拟试卷及评分参考', '常见陷阱与得分步骤清单', '支持实体或网上上课'],
      en: ['Curated mock papers with marking schemes', 'Common-pitfall and scoring checklists', 'Available in person or online'],
    },
    imageUrl: MATH_IMAGE,
    imageAlt: {
      'zh-Hant': '香港明亮補習室書桌上的數學筆記與尺',
      'zh-Hans': '香港明亮补习室书桌上的数学笔记与尺',
      en: 'Minimalist classroom desk prepared for S6 mathematics revision',
    },
  },
  // Tuesday 17:00 - 18:15 (中五 Physics)
  {
    id: 's5-physics-tue',
    title: {
      'zh-Hant': '中五 Physics',
      'zh-Hans': '中五 Physics',
      en: 'S5 Physics',
    },
    category: 'Physics',
    categoryLabel: {
      'zh-Hant': '物理',
      'zh-Hans': '物理',
      en: 'Physics',
    },
    dayOfWeek: 2,
    startTime: '17:00',
    endTime: '18:15',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '1.25 小時', 'zh-Hans': '1.25 小时', en: '1.25 hours'},
    fee: 312.5, // 1.25 hr × $250
    level: {'zh-Hant': '中五', 'zh-Hans': '中五', en: 'Form 5'},
    seatsTotal: 10,
    seatsOpen: 5,
    description: {
      'zh-Hant': '配合學校中五課程，深入拆解波動性質、光學、靜電與電路分析及電磁感應，把抽象公式轉化為直觀圖像思考。提供實體及網上同步上課。',
      'zh-Hans': '配合学校中五课程，深入拆解波动性质、光学、静电与电路分析及电磁感应，把抽象公式转化为直观图像思考。提供实体及网上同步上课。',
      en: 'Covers wave properties, optics, electrostatics, circuits, and electromagnetism with clear visual intuition. Available in person or live online.',
    },
    included: {
      'zh-Hant': ['圖解物理筆記與公式推導', '分類練習連詳細解釋', '支援實體或網上上課'],
      'zh-Hans': ['图解物理笔记与公式推导', '分类练习连详细解释', '支持实体或网上上课'],
      en: ['Illustrated physics notes and derivations', 'Categorised exercises with full explanations', 'Available in person or online'],
    },
    imageUrl: PHYSICS_IMAGE,
    imageAlt: {
      'zh-Hant': '自然光下的物理實驗室桌面與稜鏡',
      'zh-Hans': '自然光下的物理实验室桌面与棱镜',
      en: 'Physics classroom bench with glass prism and notebook in calm daylight',
    },
  },
  // Tuesday 18:30 - 19:45 (中五 M2)
  {
    id: 's5-m2-tue',
    title: {
      'zh-Hant': '中五 M2',
      'zh-Hans': '中五 M2',
      en: 'S5 M2',
    },
    category: 'M2',
    categoryLabel: {
      'zh-Hant': 'M2 延伸單元二',
      'zh-Hans': 'M2 延伸单元二',
      en: 'M2 Calculus & Algebra',
    },
    dayOfWeek: 2,
    startTime: '18:30',
    endTime: '19:45',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '1.25 小時', 'zh-Hans': '1.25 小时', en: '1.25 hours'},
    fee: 312.5, // 1.25 hr × $250
    level: {'zh-Hant': '中五', 'zh-Hans': '中五', en: 'Form 5'},
    seatsTotal: 8,
    seatsOpen: 4,
    description: {
      'zh-Hant': '專攻中五 M2 微分與積分核心技巧、應用問題、矩陣及線性方程組，配合每週精選操練，為中六公開試做好準備。提供實體及網上同步上課。',
      'zh-Hans': '专攻中五 M2 微分与积分核心技巧、应用问题、矩阵及线性方程组，配合每周精选操练，为中六公开试做好准备。提供实体及网上同步上课。',
      en: 'Focused S5 M2 training on differentiation, integration techniques, applications, and matrices. Available in person or live online.',
    },
    included: {
      'zh-Hant': ['精編中五 M2 概念及例題筆記', '分級練習及詳細步驟題解', '支援實體或網上上課'],
      'zh-Hans': ['精编中五 M2 概念及例题笔记', '分级练习及详细步骤题解', '支持实体或网上上课'],
      en: ['Curated S5 M2 notes and worked examples', 'Graded problem sets with full workings', 'Available in person or online'],
    },
    imageUrl: M2_IMAGE,
    imageAlt: {
      'zh-Hant': '書桌上放有曲線座標方格紙、鋼筆與圓規',
      'zh-Hans': '书桌上放有曲线坐标方格纸、钢笔与圆规',
      en: 'Dotted grid paper showing a smooth curve and coordinate axes beside a fountain pen and brass compass',
    },
  },
  // Saturday 10:00 - 12:00 (中四 M2)
  {
    id: 's4-m2',
    title: {
      'zh-Hant': '中四 M2',
      'zh-Hans': '中四 M2',
      en: 'S4 M2',
    },
    category: 'M2',
    categoryLabel: {
      'zh-Hant': 'M2 延伸單元二',
      'zh-Hans': 'M2 延伸单元二',
      en: 'M2 Calculus & Algebra',
    },
    dayOfWeek: 6,
    startTime: '10:00',
    endTime: '12:00',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '2 小時', 'zh-Hans': '2 小时', en: '2 hours'},
    fee: 500, // 2 hr × $250
    level: {'zh-Hant': '中四', 'zh-Hans': '中四', en: 'Form 4'},
    seatsTotal: 8,
    seatsOpen: 3,
    description: {
      'zh-Hant': '由基礎代數與微積分概念出發，循序掌握數學歸納法、二項式定理、三角函數恆等式與極限計算，為中五及 DSE M2 打穩根基。',
      'zh-Hans': '由基础代数与微积分概念出发，循序掌握数学归纳法、二项式定理、三角函数恒等式与极限计算，为中五及 DSE M2 打稳根基。',
      en: 'Builds strong foundations in mathematical induction, binomial expansion, trigonometric identities, and limits for HKDSE Module 2.',
    },
    included: {
      'zh-Hant': ['精編中四 M2 概念筆記', '分級練習及詳細步驟題解', '支援實體或網上上課'],
      'zh-Hans': ['精编中四 M2 概念笔记', '分级练习及详细步骤题解', '支持实体或网上上课'],
      en: ['Curated S4 M2 concept notes', 'Graded problem sets with full workings', 'Available in person or online'],
    },
    imageUrl: M2_IMAGE,
    imageAlt: {
      'zh-Hant': '書桌上放有曲線座標方格紙、鋼筆與圓規',
      'zh-Hans': '书桌上放有曲线坐标方格纸、钢笔与圆规',
      en: 'Dotted grid paper showing a smooth curve and coordinate axes beside a fountain pen and brass compass',
    },
  },
  // Saturday 13:00 - 14:30 (中四 Math)
  {
    id: 's4-math',
    title: {
      'zh-Hant': '中四 Math',
      'zh-Hans': '中四 Math',
      en: 'S4 Math',
    },
    category: 'Math',
    categoryLabel: {
      'zh-Hant': '數學必修部分',
      'zh-Hans': '数学必修部分',
      en: 'Core Mathematics',
    },
    dayOfWeek: 6,
    startTime: '13:00',
    endTime: '14:30',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '1.5 小時', 'zh-Hans': '1.5 小时', en: '1.5 hours'},
    fee: 375, // 1.5 hr × $250
    level: {'zh-Hant': '中四', 'zh-Hans': '中四', en: 'Form 4'},
    seatsTotal: 10,
    seatsOpen: 4,
    description: {
      'zh-Hant': '緊貼高中必修進度，重溫二次方程、函數圖像、直線方程、指數對數與圓形幾何，建立清晰解題步驟與常見失分提醒。',
      'zh-Hans': '紧贴高中必修进度，重温二次方程、函数图像、直线方程、指数对数与圆形几何，建立清晰解题步骤与常见失分提醒。',
      en: 'Covers quadratics, functions and graphs, straight lines, logarithms, and circle geometry with clear step-by-step solving methods.',
    },
    included: {
      'zh-Hant': ['每週主題重點講義', '必考題型與 MC 技巧練習', '支援實體或網上上課'],
      'zh-Hans': ['每周主题重点讲义', '必考题型与 MC 技巧练习', '支持实体或网上上课'],
      en: ['Weekly topic summaries', 'Essential long-question & MC practice', 'Available in person or online'],
    },
    imageUrl: MATH_IMAGE,
    imageAlt: {
      'zh-Hant': '明亮教室木桌上放有幾何方格簿與間尺',
      'zh-Hans': '明亮教室木桌上放有几何方格簿与直尺',
      en: 'Bright tutoring desk with geometric graph notebook, mechanical pencil, and ruler',
    },
  },
  // Sunday 13:00 - 14:30 (中五 Math) — swapped with Sun 13:00-14:30 S6 Physics
  {
    id: 's5-math',
    title: {
      'zh-Hant': '中五 Math',
      'zh-Hans': '中五 Math',
      en: 'S5 Math',
    },
    category: 'Math',
    categoryLabel: {
      'zh-Hant': '數學必修部分',
      'zh-Hans': '数学必修部分',
      en: 'Core Mathematics',
    },
    dayOfWeek: 0,
    startTime: '13:00',
    endTime: '14:30',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '1.5 小時', 'zh-Hans': '1.5 小时', en: '1.5 hours'},
    fee: 375, // 1.5 hr × $250
    level: {'zh-Hant': '中五', 'zh-Hans': '中五', en: 'Form 5'},
    seatsTotal: 10,
    seatsOpen: 5,
    description: {
      'zh-Hant': '深入講解等差等比數列、排列組合、概率統計、軌跡與三維三角學，配合 DSE 題型拆解，提升做卷準確度及速度。',
      'zh-Hans': '深入讲解等差等比数列、排列组合、概率统计、轨迹与三维三角学，配合 DSE 题型拆解，提升做卷准确度及速度。',
      en: 'Focuses on sequences, permutations and probability, loci, and 3D trigonometry, pairing core concepts with DSE problem-solving speed.',
    },
    included: {
      'zh-Hant': ['中五課題精要與例題冊', '按難度分類 MC / 甲二乙部練習', '支援實體或網上上課'],
      'zh-Hans': ['中五课题精要与例题册', '按难度分类 MC / 甲二乙部练习', '支持实体或网上上课'],
      en: ['Topic notes and worked-example booklets', 'Graded MC and Section A(2)/B exercises', 'Available in person or online'],
    },
    imageUrl: MATH_IMAGE,
    imageAlt: {
      'zh-Hant': '窗邊木桌上的數學幾何練習與鉛筆',
      'zh-Hans': '窗边木桌上的数学几何练习与铅笔',
      en: 'Clean study desk with geometry notes and pencil beside natural window light',
    },
  },
  // Saturday 17:00 - 19:00 (中六 Math)
  {
    id: 's6-math',
    title: {
      'zh-Hant': '中六 Math',
      'zh-Hans': '中六 Math',
      en: 'S6 Math',
    },
    category: 'Math',
    categoryLabel: {
      'zh-Hant': '數學必修部分',
      'zh-Hans': '数学必修部分',
      en: 'Core Mathematics',
    },
    dayOfWeek: 6,
    startTime: '17:00',
    endTime: '19:00',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '2 小時', 'zh-Hans': '2 小时', en: '2 hours'},
    fee: 500, // 2 hr × $250
    level: {'zh-Hant': '中六', 'zh-Hans': '中六', en: 'Form 6'},
    seatsTotal: 10,
    seatsOpen: 3,
    description: {
      'zh-Hant': '針對 DSE 備戰而設，系統重溫 Paper 1 乙部難題與 Paper 2 MC 速解策略，並定期進行模擬操卷與個別弱點分析。',
      'zh-Hans': '针对 DSE 备战而设，系统重温 Paper 1 乙部难题与 Paper 2 MC 速解策略，并定期进行模拟操卷与个别弱点分析。',
      en: 'Dedicated DSE exam preparation covering Paper 1 Section B mastery, Paper 2 MC shortcuts, timed mock reviews, and weak-area coaching.',
    },
    included: {
      'zh-Hant': ['精選 DSE 模擬試卷及評分參考', '常見陷阱與得分步驟清單', '支援實體或網上上課'],
      'zh-Hans': ['精选 DSE 模拟试卷及评分参考', '常见陷阱与得分步骤清单', '支持实体或网上上课'],
      en: ['Curated mock papers with marking schemes', 'Common-pitfall and scoring checklists', 'Available in person or online'],
    },
    imageUrl: MATH_IMAGE,
    imageAlt: {
      'zh-Hant': '香港明亮補習室書桌上的數學筆記與尺',
      'zh-Hans': '香港明亮补习室书桌上的数学笔记与尺',
      en: 'Minimalist classroom desk prepared for S6 mathematics revision',
    },
  },
  // Sunday 10:00 - 12:00 (中六 M2) — moved from Saturday
  {
    id: 's6-m2',
    title: {
      'zh-Hant': '中六 M2',
      'zh-Hans': '中六 M2',
      en: 'S6 M2',
    },
    category: 'M2',
    categoryLabel: {
      'zh-Hant': 'M2 延伸單元二',
      'zh-Hans': 'M2 延伸单元二',
      en: 'M2 Calculus & Algebra',
    },
    dayOfWeek: 0,
    startTime: '10:00',
    endTime: '12:00',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '2 小時', 'zh-Hans': '2 小时', en: '2 hours'},
    fee: 500, // 2 hr × $250
    level: {'zh-Hant': '中六', 'zh-Hans': '中六', en: 'Form 6'},
    seatsTotal: 8,
    seatsOpen: 2,
    description: {
      'zh-Hant': '集中操練中六 DSE M2 微積分應用、積分技巧、矩陣與線性方程組及向量幾何，強化公開試長題目得分能力與時間分配。',
      'zh-Hans': '集中操练中六 DSE M2 微积分应用、积分技巧、矩阵与线性方程组及向量几何，强化公开试长题目得分能力与时间分配。',
      en: 'Intensive S6 DSE Module 2 coaching covering calculus applications, integration, matrices, linear systems, and vectors with past-paper drills.',
    },
    included: {
      'zh-Hant': ['中六 M2 精選講義', 'DSE 歷屆試題及變體精析', '支援實體或網上上課'],
      'zh-Hans': ['中六 M2 精选讲义', 'DSE 历届试题及变体精析', '支持实体或网上上课'],
      en: ['Curated S6 M2 handouts', 'DSE past-paper walkthroughs and variations', 'Available in person or online'],
    },
    imageUrl: M2_IMAGE,
    imageAlt: {
      'zh-Hant': '安靜書桌上的微積分曲線紙與數學參考書',
      'zh-Hans': '安静书桌上的微积分曲线纸与数学参考书',
      en: 'Minimalist study desk with calculus graph paper and mathematics reference books',
    },
  },
  // Saturday 15:00 - 16:30 (中六 Physics) — swapped with Sat 15:00-16:30 S5 Math
  {
    id: 's6-physics',
    title: {
      'zh-Hant': '中六 Physics',
      'zh-Hans': '中六 Physics',
      en: 'S6 Physics',
    },
    category: 'Physics',
    categoryLabel: {
      'zh-Hant': '物理',
      'zh-Hans': '物理',
      en: 'Physics',
    },
    dayOfWeek: 6,
    startTime: '15:00',
    endTime: '16:30',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '1.5 小時', 'zh-Hans': '1.5 小时', en: '1.5 hours'},
    fee: 375, // 1.5 hr × $250
    level: {'zh-Hant': '中六', 'zh-Hans': '中六', en: 'Form 6'},
    seatsTotal: 10,
    seatsOpen: 4,
    description: {
      'zh-Hant': '全面重溫力學、波動、電磁學及選修單元，重點訓練物理實驗解釋題與長題目論證寫法，務求穩奪關鍵分數。',
      'zh-Hans': '全面重温力学、波动、电磁学及选修单元，重点训练物理实验解释题与长题目论证写法，务求稳夺关键分数。',
      en: 'Full DSE Physics revision across mechanics, waves, electromagnetism, and electives, focusing on explanation questions and clear marking terms.',
    },
    included: {
      'zh-Hant': ['DSE 物理核心概念及公式手冊', '長題目關鍵得分字詞整理', '支援實體或網上上課'],
      'zh-Hans': ['DSE 物理核心概念及公式手册', '长题目关键得分字词整理', '支持实体或网上上课'],
      en: ['Core concept and formula guide', 'Key marking-scheme phrasing sheets', 'Available in person or online'],
    },
    imageUrl: PHYSICS_IMAGE,
    imageAlt: {
      'zh-Hant': '物理課堂木桌上的透明三稜鏡折射光束與計時器',
      'zh-Hans': '物理课堂木桌上的透明三棱镜折射光束与计时器',
      en: 'Clear triangular glass prism refracting soft light beside a dark stopwatch and grid notebook',
    },
  },
  // Sunday 15:00 - 16:30 (中五 Physics)
  {
    id: 's5-physics',
    title: {
      'zh-Hant': '中五 Physics',
      'zh-Hans': '中五 Physics',
      en: 'S5 Physics',
    },
    category: 'Physics',
    categoryLabel: {
      'zh-Hant': '物理',
      'zh-Hans': '物理',
      en: 'Physics',
    },
    dayOfWeek: 0,
    startTime: '15:00',
    endTime: '16:30',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '1.5 小時', 'zh-Hans': '1.5 小时', en: '1.5 hours'},
    fee: 375, // 1.5 hr × $250
    level: {'zh-Hant': '中五', 'zh-Hans': '中五', en: 'Form 5'},
    seatsTotal: 10,
    seatsOpen: 5,
    description: {
      'zh-Hant': '配合學校中五課程，深入拆解波動性質、光學、靜電與電路分析及電磁感應，把抽象公式轉化為直觀圖像思考。',
      'zh-Hans': '配合学校中五课程，深入拆解波动性质、光学、静电与电路分析及电磁感应，把抽象公式转化为直观图像思考。',
      en: 'Covers wave properties, optics, electrostatics, circuits, and electromagnetism, turning abstract formulas into clear visual intuition.',
    },
    included: {
      'zh-Hant': ['圖解物理筆記與公式推導', '分類練習連詳細解釋', '支援實體或網上上課'],
      'zh-Hans': ['图解物理笔记与公式推导', '分类练习连详细解释', '支持实体或网上上课'],
      en: ['Illustrated physics notes and derivations', 'Categorised exercises with full explanations', 'Available in person or online'],
    },
    imageUrl: PHYSICS_IMAGE,
    imageAlt: {
      'zh-Hant': '自然光下的物理實驗室桌面與稜鏡',
      'zh-Hans': '自然光下的物理实验室桌面与棱镜',
      en: 'Physics classroom bench with glass prism and notebook in calm daylight',
    },
  },
  // Sunday 17:00 - 19:00 (中四 Physics)
  {
    id: 's4-physics',
    title: {
      'zh-Hant': '中四 Physics',
      'zh-Hans': '中四 Physics',
      en: 'S4 Physics',
    },
    category: 'Physics',
    categoryLabel: {
      'zh-Hant': '物理',
      'zh-Hans': '物理',
      en: 'Physics',
    },
    dayOfWeek: 0,
    startTime: '17:00',
    endTime: '19:00',
    instructor: INSTRUCTOR_LI,
    room: {'zh-Hant': 'A 室', 'zh-Hans': 'A 室', en: 'Room A'},
    duration: {'zh-Hant': '2 小時', 'zh-Hans': '2 小时', en: '2 hours'},
    fee: 500, // 2 hr × $250
    level: {'zh-Hant': '中四', 'zh-Hans': '中四', en: 'Form 4'},
    seatsTotal: 10,
    seatsOpen: 6,
    description: {
      'zh-Hant': '從熱學、氣體定律至力學核心（運動學、牛頓定律、動量與能量守恆），建立扎實的物理思維與標準運算習慣。',
      'zh-Hans': '从热学、气体定律至力学核心（运动学、牛顿定律、动量与能量守恒），建立扎实的物理思维与标准运算习惯。',
      en: 'Establishes core physical reasoning across heat, gases, kinematics, Newton’s laws, momentum, and energy conservation.',
    },
    included: {
      'zh-Hant': ['中四物理概念精講講義', '力學圖解法與基礎實驗題', '支援實體或網上上課'],
      'zh-Hans': ['中四物理概念精讲讲义', '力学图解法与基础实验题', '支持实体或网上上课'],
      en: ['Structured S4 physics concept notes', 'Force-diagram and experiment drills', 'Available in person or online'],
    },
    imageUrl: PHYSICS_IMAGE,
    imageAlt: {
      'zh-Hant': '安靜物理教室內的稜鏡光譜與方格簿',
      'zh-Hans': '安静物理教室内的棱镜光谱与方格簿',
      en: 'Quiet physics desk featuring a refracting glass prism and notebook',
    },
  },
];

export const COURSE_MAP: Record<string, Course> = Object.fromEntries(
  COURSES.map((course) => [course.id, course]),
);

export const CATEGORIES: Array<'All' | CourseCategory> = ['All', 'Math', 'M2', 'Physics'];

export const SCHEDULE_START_DATE = '2027-01-01';

/**
 * Generates every recurring Monday/Tuesday/Saturday/Sunday session for a given month from 2027 onward.
 */
export function generateSessionsForMonth(year: number, monthIndex: number): CourseSession[] {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const sessions: CourseSession[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(year, monthIndex, day);
    const weekday = dateObj.getDay();
    if (weekday !== 0 && weekday !== 1 && weekday !== 2 && weekday !== 6) continue;

    const dateKey = toDateKey(year, monthIndex, day);
    if (dateKey < SCHEDULE_START_DATE) continue;

    const dayCourses = COURSES.filter((c) => c.dayOfWeek === weekday).sort((a, b) => {
      const timeCmp = a.startTime.localeCompare(b.startTime);
      return timeCmp !== 0 ? timeCmp : a.id.localeCompare(b.id);
    });

    for (const course of dayCourses) {
      sessions.push({
        id: `${course.id}-${dateKey}`,
        courseId: course.id,
        date: dateKey,
        startTime: course.startTime,
        endTime: course.endTime,
        seatsTotal: course.seatsTotal,
        seatsOpen: course.seatsOpen,
      });
    }
  }

  return sessions;
}

/**
 * Returns every date of a specific course inside the given month (year, monthIndex).
 */
export function generateCourseDatesForMonth(
  courseId: string,
  year: number,
  monthIndex: number,
): CourseSession[] {
  const course = COURSE_MAP[courseId];
  if (!course) return [];
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const results: CourseSession[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const dateObj = new Date(year, monthIndex, day);
    if (dateObj.getDay() !== course.dayOfWeek) continue;
    const dateKey = toDateKey(year, monthIndex, day);
    if (dateKey < SCHEDULE_START_DATE) continue;
    results.push({
      id: `${course.id}-${dateKey}`,
      courseId: course.id,
      date: dateKey,
      startTime: course.startTime,
      endTime: course.endTime,
      seatsTotal: course.seatsTotal,
      seatsOpen: course.seatsOpen,
    });
  }

  return results;
}

/**
 * Returns the next upcoming session on or after `fromDateKey` for a specific course.
 */
export function getNextSessionForCourse(courseId: string, fromDateKey: string): CourseSession {
  const course = COURSE_MAP[courseId];
  const base = parseDateKey(fromDateKey);
  const diff = (course.dayOfWeek - base.getDay() + 7) % 7;
  const target = new Date(base.getFullYear(), base.getMonth(), base.getDate() + diff);
  const dateKey = toDateKey(target.getFullYear(), target.getMonth(), target.getDate());
  return {
    id: `${course.id}-${dateKey}`,
    courseId: course.id,
    date: dateKey,
    startTime: course.startTime,
    endTime: course.endTime,
    seatsTotal: course.seatsTotal,
    seatsOpen: course.seatsOpen,
  };
}
