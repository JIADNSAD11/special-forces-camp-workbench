import type { MonthlyPlan, ScheduleDay, SquadMember } from '../types';

/**
 * ============================================================================
 * 班级唯一核心配置文件（其他班级 Fork 后只需修改此文件 + 替换 public/logo.svg）
 * ============================================================================
 */
export const SQUAD_INFO = {
  campName: '特种兵训练营',
  unit: '火星二班',
  className: '火星二班',
  fullName: '心怀远方勇于探索彼此同行突破边界',
  instructor: '金砖',
  commander: '待定',
  chiefCommander: '待定',
  /** 生成随机个人登录 KEY 时的前缀，例如 MARS2-7K4M9Q（建议改为你班简称大写字母） */
  keyPrefix: 'MARS2',
  /** 本地存储命名空间前缀（多个班部署在同一域名子路径时防止缓存冲突） */
  storagePrefix: 'mars2_camp',
  /** 班标图片路径（默认使用 public/logo.svg，可替换为 public/logo.png） */
  logoPath: '/logo.png',
};

/**
 * 本地离线体验模式的默认示例成员（真实线上数据由 Supabase 云端接管）
 * 正式部署请使用 `node scripts/generate-keys.mjs` 生成全班真实名单与随机 KEY，
 * 并粘贴到 Supabase SQL Editor 执行初始化。
 */
export const INITIAL_MEMBERS: SquadMember[] = [
  { id: 'm_monitor', name: '十二月争', role: 'monitor', role_label: '班长', pin: 'MARS2-DEMO01', avatar_color: '#E5B44A', sort_order: 1 },
  { id: 'm_deputy', name: '坚持', role: 'deputy', role_label: '副班长', pin: 'MARS2-DEMO02', avatar_color: '#D89648', sort_order: 2 },
  { id: 'm_01', name: '半糖不加冰', role: 'member', role_label: '特种兵', pin: 'MARS2-DEMO03', avatar_color: '#58D189', sort_order: 3 },
  { id: 'm_02', name: '毛毛', role: 'member', role_label: '特种兵', pin: 'MARS2-DEMO04', avatar_color: '#67B8DE', sort_order: 4 },
  { id: 'm_03', name: '邢佳琪', role: 'member', role_label: '特种兵', pin: 'MARS2-DEMO05', avatar_color: '#E3886B', sort_order: 5 },
  { id: 'm_04', name: '阿须', role: 'member', role_label: '特种兵', pin: 'MARS2-DEMO06', avatar_color: '#A78BFA', sort_order: 6 },
  { id: 'm_05', name: '浈浈', role: 'member', role_label: '特种兵', pin: 'MARS2-DEMO07', avatar_color: '#F472B6', sort_order: 7 },
  { id: 'm_06', name: '觅宇', role: 'member', role_label: '特种兵', pin: 'MARS2-DEMO08', avatar_color: '#38BDF8', sort_order: 8 },
  { id: 'm_07', name: 'Jerry', role: 'member', role_label: '特种兵', pin: 'MARS2-DEMO09', avatar_color: '#FBBF24', sort_order: 9 },
  { id: 'm_08', name: '老白', role: 'member', role_label: '特种兵', pin: 'MARS2-DEMO10', avatar_color: '#94A3B8', sort_order: 10 },
];

/**
 * 示例月度计划（正式使用时，班长可直接在网页端「作战月历 → 更新月度日程」一键导入官方 JSON）
 */
export const INITIAL_MONTHLY_PLANS: MonthlyPlan[] = [
  {
    month_key: '2027-01',
    title: '一月',
    subtitle: '火星二班月度作战计划：班长可在右上角「更新月度日程」一键粘贴 JSON 导入本班真实日程，全班云端秒级同步。',
    objective_title: '适应性训练（示例）',
    objective_tags: '建立节奏 | 培养习惯 | 跑通 > 质量 | 出勤 > 进度',
    weeks: [
      { code: 'W01', name: '启动', range: '01.04 - 01.10', desc: '建立每日打卡节律 · 跑通 SOP 闭环' },
      { code: 'W02', name: '深入', range: '01.11 - 01.17', desc: '在「更新月度日程」中自由导入后续周次' },
    ],
  },
];

/**
 * 示例 7 天日程（涵盖全部任务类型，供开箱体验与 JSON 导入格式参考）
 */
export const INITIAL_SCHEDULE_DAYS: ScheduleDay[] = [
  { date_key: '2027-01-04', month_key: '2027-01', week_code: 'W01', weekday: '周一', type: '休整', title: '小队破冰启动', topic: '自我介绍与目标立项', detail: '熟悉全班战友与作战台使用方式，写下本月核心目标', time_range: '20:00 - 21:00', homework: '特种兵日记', reviewer: '班长点评', special_tag: 'OPEN DAY', is_big_class: false },
  { date_key: '2027-01-05', month_key: '2027-01', week_code: 'W01', weekday: '周二', type: '直播', title: '主讲直播课', topic: '刻意练习与方法论', detail: '学习核心模型：正确模型 × 极致重复 × 及时反馈', time_range: '20:00 - 22:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-06', month_key: '2027-01', week_code: 'W01', weekday: '周三', type: '阅读', title: '把书读薄', topic: '本月精选共读书籍', detail: '提炼本周核心议题与 1 条可直接落地的行动点', time_range: '20:00 - 21:00', homework: '读书笔记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-07', month_key: '2027-01', week_code: 'W01', weekday: '周四', type: '模型', title: '思维模型训练', topic: '结构化拆解实战', detail: '结合自身真实场景套用当周思维模型输出分析', time_range: '20:00 - 21:00', homework: '模型作业', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-08', month_key: '2027-01', week_code: 'W01', weekday: '周五', type: '表达', title: '表达训练', topic: '3 分钟结构化主题演讲', detail: '聚焦逻辑、语速、重音与眼神交流，面对镜头输出', time_range: '20:00 - 21:00', homework: '脱稿背诵 / 录屏', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-09', month_key: '2027-01', week_code: 'W01', weekday: '周六', type: '写作', title: '月度大课作业（示例）', topic: '年度行动规划与复盘', detail: '基于当月所学模型输出深度长文交付（标记为大课高压日示例）', time_range: '20:00 - 21:00', homework: '大课作业', reviewer: '教官点评', special_tag: '大课红线 -10', is_big_class: true },
  { date_key: '2027-01-10', month_key: '2027-01', week_code: 'W01', weekday: '周日', type: '直播', title: '周度直播 PK', topic: '主题演讲与复盘', detail: '班级推选代表参加排内/全营 PK，全班互相点赞复盘', time_range: '20:00 - 22:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: 'WEEK PK', is_big_class: false },
];

export const DECLARATION_INTRO = {
  title: '铁打的特种兵 · 晨读与背诵模块',
  en: 'Self-fulfilling prophecy',
  summary: '人会不自觉地按自己深信的信念去行动，最终让信念变成现实。',
  core: '我坚信，当我做到这一切，我将不可阻挡！',
  note: '每天晨读一遍，睡前默背一遍。说出口的，才是你的。',
};

export interface DeclarationLine {
  id: number;
  text: string;
  blanks: string[];
  emphasis?: boolean;
}

/**
 * 火星二班 · 铁打的特种兵宣言
 */
export const DECLARATION_LINES: DeclarationLine[] = [
  { id: 1, text: '从今天起，我决定——重新规划我的未来！', blanks: ['重新规划'], emphasis: true },
  { id: 2, text: '从今天起，我选择——精心塑造我的价值！', blanks: ['精心塑造'], emphasis: true },
  { id: 3, text: '从今天起，我必须——高度珍惜我的时间！', blanks: ['高度珍惜'], emphasis: true },
  { id: 4, text: '因为，我要疯狂掠夺一切美好的东西：能力、事业、财富、声誉、健康、胆识、认知、爱情。', blanks: ['疯狂掠夺', '能力'] },
  { id: 5, text: '我毫不避讳我的野心，我就是要赢！', blanks: ['野心', '要赢'], emphasis: true },
  { id: 6, text: '我知道这一切不会从天而降，所以在未来的一年里，我将不断学习，持续精进，不惜一切代价投资自己。', blanks: ['不断学习', '投资自己'] },
  { id: 7, text: '用一年的艰苦训练，换十年的勇往无前！', blanks: ['艰苦训练', '勇往无前'], emphasis: true },
  { id: 8, text: '我坚信，当我做到这一切，我将不可阻挡！', blanks: ['不可阻挡'], emphasis: true },
  { id: 9, text: '在这个过程中，我庄重承诺：', blanks: ['庄重承诺'] },
  { id: 10, text: '没有谁的言语，可以让我动摇。', blanks: ['言语', '动摇'] },
  { id: 11, text: '没有哪种情绪，可以困住我心。', blanks: ['情绪', '困住我心'] },
  { id: 12, text: '没有什么关系，可以替我做主。', blanks: ['关系', '替我做主'] },
  { id: 13, text: '没有什么困难，可以把我打倒。', blanks: ['困难', '打倒'] },
  { id: 14, text: '过去的我，谢谢你，再见！', blanks: ['再见'] },
  { id: 15, text: '从今天起，我将成为一名，铁打的特种兵！', blanks: ['铁打的特种兵'], emphasis: true },
];
