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
 * 一月作战计划（按官方课表录入）
 */
export const INITIAL_MONTHLY_PLANS: MonthlyPlan[] = [
  {
    month_key: '2027-01',
    title: '一月',
    subtitle: '火星二班一月作战计划：适应性训练，建立节奏、培养习惯，跑通大于质量、出勤大于进度。',
    objective_title: '适应性训练',
    objective_tags: '建立节奏 | 培养习惯 | 跑通 > 质量 | 出勤 > 进度',
    weeks: [
      { code: 'W00', name: '启动', range: '12.28 - 01.03', desc: '适应性过渡 · 训练营逐渐导入' },
      { code: 'W01', name: '适应', range: '01.04 - 01.10', desc: '信息输入 · 逐渐培养习惯' },
      { code: 'W02', name: '深入', range: '01.11 - 01.17', desc: '逐渐加码 · 增加新内容' },
      { code: 'W03', name: '强化', range: '01.18 - 01.24', desc: '强化训练 · 将方法稳固并内化' },
      { code: 'W04', name: '应用', range: '01.25 - 01.31', desc: '为我所用 · 讲知识与模型融入' },
    ],
  },
];

/**
 * 一月课表（2026-12-28 ～ 2027-01-31），按官方课表逐日录入
 */
export const INITIAL_SCHEDULE_DAYS: ScheduleDay[] = [
  { date_key: '2026-12-28', month_key: '2026-12', week_code: 'W00', weekday: '周一', type: '休整', title: '特种兵小队破冰', topic: '自我介绍', detail: '聆听、暴露脆弱、赞美', time_range: '20:00-21:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: 'OPEN DAY', is_big_class: false },
  { date_key: '2026-12-29', month_key: '2026-12', week_code: 'W00', weekday: '周二', type: '直播', title: '老强直播讲解', topic: '吸引力法则', detail: '《特种兵宣言》+ 一月训练日程表发布', time_range: '20:00-21:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2026-12-30', month_key: '2026-12', week_code: 'W00', weekday: '周三', type: '表达', title: '表达训练', topic: '《特种兵宣言》', detail: '感受文字的力量', time_range: '20:00-21:00', homework: '脱稿背诵', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2026-12-31', month_key: '2026-12', week_code: 'W00', weekday: '周四', type: '表达', title: '表达训练', topic: '《特种兵宣言》', detail: '语速、选词、重音、情绪与肢体', time_range: '20:00-21:00', homework: '视频录制', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-01', month_key: '2027-01', week_code: 'W00', weekday: '周五', type: '假期', title: '元旦·Day01', topic: '过程资产记录', detail: '我想对一年后的自己说的话，时长 1-3min', time_range: '', homework: '视频录制', reviewer: '只提交不点评', special_tag: 'REST DAY', is_big_class: false },
  { date_key: '2027-01-02', month_key: '2027-01', week_code: 'W00', weekday: '周六', type: '假期', title: '深度思考', topic: '过程资产记录', detail: '2035 年，我会成为一个什么样的人，拥有什么样的生活和事业？', time_range: '', homework: '人生规划', reviewer: '只提交不点评', special_tag: 'REST DAY', is_big_class: false },
  { date_key: '2027-01-03', month_key: '2027-01', week_code: 'W00', weekday: '周日', type: '假期', title: '元旦·Day03', topic: '写作训练', detail: '身份、价值、记忆点', time_range: '', homework: '500字《自我介绍》', reviewer: '只提交不点评', special_tag: 'REST DAY', is_big_class: false },
  { date_key: '2027-01-04', month_key: '2027-01', week_code: 'W01', weekday: '周一', type: '直播', title: '老强直播讲解', topic: '本周重点', detail: '创意练习 + 课题分离 + 阅读习惯 + 写作训练 + 表达训练学习', time_range: '20:00-22:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-05', month_key: '2027-01', week_code: 'W01', weekday: '周二', type: '阅读', title: '把书读薄', topic: '《被讨厌的勇气》', detail: '这本书的关键议题是什么？', time_range: '20:00-21:00', homework: '读书笔记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-06', month_key: '2027-01', week_code: 'W01', weekday: '周三', type: '模型', title: '模型训练', topic: '课题分离', detail: '模型关键认知强化', time_range: '20:00-21:00', homework: '课题练习', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-07', month_key: '2027-01', week_code: 'W01', weekday: '周四', type: '写作', title: '写作训练', topic: '自我介绍', detail: '仿写与输出', time_range: '20:00-21:00', homework: '《自我介绍》文字版', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-08', month_key: '2027-01', week_code: 'W01', weekday: '周五', type: '表达', title: '表达训练', topic: '自我介绍', detail: '结构、逻辑、语速、语调、重音、情绪与肢体', time_range: '20:00-21:00', homework: '特种兵日记', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-09', month_key: '2027-01', week_code: 'W01', weekday: '周六', type: '录制', title: '内容输出', topic: '自我介绍视频录制', detail: '习惯面对镜头，每排推选 1 名特种兵参赛', time_range: '', homework: '视频录制', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-10', month_key: '2027-01', week_code: 'W01', weekday: '周日', type: '直播', title: '直播PK', topic: '自我介绍演讲', detail: '两轮 PK：5 晋 3、3 晋 1', time_range: '20:00-23:00', homework: '特种兵日记', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-11', month_key: '2027-01', week_code: 'W02', weekday: '周一', type: '直播', title: '老强直播讲解', topic: 'NLP模型', detail: '人生规范本', time_range: '20:00-21:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-12', month_key: '2027-01', week_code: 'W02', weekday: '周二', type: '阅读', title: '把书读薄', topic: '《被讨厌的勇气》', detail: '这本书的核心观点有哪些？', time_range: '20:00-21:00', homework: '读书笔记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-13', month_key: '2027-01', week_code: 'W02', weekday: '周三', type: '模型', title: '模型训练', topic: 'NLP模型', detail: '构建属于自己的个人 NLP 模型', time_range: '20:00-21:00', homework: 'NLP模型规划', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-14', month_key: '2027-01', week_code: 'W02', weekday: '周四', type: '写作', title: '写作训练', topic: '天生我才必有用', detail: '以 NLP 模型为基础，撰写以《天生我才必有用》为主题的演讲稿', time_range: '20:00-21:00', homework: '演讲稿文稿', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-15', month_key: '2027-01', week_code: 'W02', weekday: '周五', type: '表达', title: '表达训练', topic: '天生我才必有用', detail: '以《天生我才必有用》为主题发表演讲', time_range: '20:00-21:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-16', month_key: '2027-01', week_code: 'W02', weekday: '周六', type: '录制', title: '内容输出', topic: '《天生我才必有用》视频录制', detail: '面对镜头强化训练，每排推选 1 名特种兵参赛', time_range: '', homework: '视频录制', reviewer: '老强点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-17', month_key: '2027-01', week_code: 'W02', weekday: '周日', type: '直播', title: '直播PK', topic: '主题演讲即兴演讲', detail: '两轮 PK：5 晋 3、3 晋 1', time_range: '20:00-23:00', homework: '特种兵日记', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-18', month_key: '2027-01', week_code: 'W03', weekday: '周一', type: '直播', title: '老强直播讲解', topic: '课题分离模型', detail: '让内核变得强大、不受外界干扰的基础方法', time_range: '20:00-22:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-19', month_key: '2027-01', week_code: 'W03', weekday: '周二', type: '阅读', title: '把书读薄', topic: '《被讨厌的勇气》', detail: '这本书对我有哪些价值？我如何应用？', time_range: '20:00-21:00', homework: '读书笔记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-20', month_key: '2027-01', week_code: 'W03', weekday: '周三', type: '模型', title: '模型训练', topic: '熟悉课题分离', detail: '根据常见人际困扰清单，进行课题分离训练', time_range: '20:00-21:00', homework: '课题练习', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-21', month_key: '2027-01', week_code: 'W03', weekday: '周四', type: '模型', title: '模型实战训练', topic: '课题分离强化', detail: '由班长基于人际问题困扰题库向队员发起提问，根据回答给予反馈', time_range: '20:00-21:00', homework: '点评', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-22', month_key: '2027-01', week_code: 'W03', weekday: '周五', type: '表达', title: '表达训练', topic: '内心创伤觉察与课题分离', detail: '每人进行自我觉察，对过往创伤进行描述和分析，采用课题分离进行自我疗愈', time_range: '20:00-21:00', homework: '特种兵日记', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-23', month_key: '2027-01', week_code: 'W03', weekday: '周六', type: '表达', title: '表达训练', topic: '交叉训练与验证', detail: '班长主持，随机指定 2 人对话，就实际人际困扰展开课题分离对话', time_range: '20:00-21:00', homework: '点评', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-24', month_key: '2027-01', week_code: 'W03', weekday: '周日', type: '直播', title: '直播PK', topic: '课题分离大考验', detail: '由老强抛出各种人际关系问题，参赛者按课题分离模型进行分析', time_range: '20:00-23:00', homework: '特种兵日记', reviewer: '老强点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-25', month_key: '2027-01', week_code: 'W04', weekday: '周一', type: '写作', title: '大课作业', topic: '2027：让改变发生', detail: '基于一月训练内容，解决人际关系困扰、强化内核，对自身状态、未来有明确目标和路径，对 2027 进行规划', time_range: '20:00-21:00', homework: '大课作业', reviewer: '教官点评', special_tag: '', is_big_class: true },
  { date_key: '2027-01-26', month_key: '2027-01', week_code: 'W04', weekday: '周二', type: '写作', title: '大课作业', topic: '2027：让改变发生', detail: '基于一月训练内容，解决人际关系困扰、强化内核，明确目标和路径，对 2027 进行规划', time_range: '20:00-21:00', homework: '大课作业', reviewer: '教官点评', special_tag: '', is_big_class: true },
  { date_key: '2027-01-27', month_key: '2027-01', week_code: 'W04', weekday: '周三', type: '表达', title: '表达训练', topic: '《我的2027》演讲排练', detail: '以班为单位进行内部 PK，每排推荐 2 人参加排内 PK', time_range: '20:00-21:00', homework: '点评', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-28', month_key: '2027-01', week_code: 'W04', weekday: '周四', type: '表达', title: '表达训练', topic: '《我的2027》脱稿演讲', detail: '以班为单位进行内部 PK，每排推荐 2 人参加排内 PK', time_range: '20:00-22:00', homework: '点评', reviewer: '班长点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-29', month_key: '2027-01', week_code: 'W04', weekday: '周五', type: '表达', title: '表达训练', topic: '《我的2027》脱稿演讲', detail: '以班为单位进行内部 PK，每排推荐 2 人参加排内 PK', time_range: '20:00-21:00', homework: '点评', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-30', month_key: '2027-01', week_code: 'W04', weekday: '周六', type: '表达', title: '表达训练', topic: '《我的2027》脱稿演讲', detail: '以排为单位进行内部 PK，每排推荐 1 人参加月度 PK', time_range: '20:00-22:00', homework: '2027年度规划', reviewer: '教官点评', special_tag: '', is_big_class: false },
  { date_key: '2027-01-31', month_key: '2027-01', week_code: 'W04', weekday: '周日', type: '直播', title: '老强直播', topic: '特种兵训练月度PK', detail: '脱稿演讲 + 月度复盘 + 新年福利', time_range: '20:00-22:00', homework: '点评', reviewer: '教官点评', special_tag: '', is_big_class: false },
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
