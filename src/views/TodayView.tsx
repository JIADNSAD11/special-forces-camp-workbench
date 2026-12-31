import React, { useMemo } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Flame,
  MessageSquareHeart,
  Play,
  Sparkles,
  Timer,
} from 'lucide-react';
import { getTodayDateKey, useCamp } from '../lib/store';
import { SCHEDULE_TYPE_META, SQUAD_INFO } from '../data/campData';

function shiftDate(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

/**
 * 今日页 · 极简版
 * 只回答三件事：今天做什么 / 开始专注 / 完成打卡
 */
export const TodayView: React.FC = () => {
  const {
    currentMember,
    scheduleDays,
    selectedDate,
    setSelectedDate,
    getCheckin,
    upsertCheckin,
    launchPomodoroForTask,
    setActiveTab,
    skin,
  } = useCamp();

  const dayPlan = useMemo(
    () => scheduleDays.find((d) => d.date_key === selectedDate) || null,
    [scheduleDays, selectedDate]
  );

  const myCheckin = currentMember ? getCheckin(currentMember.id, selectedDate) : null;
  const isToday = selectedDate === getTodayDateKey();

  const steps = [
    { key: 'attended' as const, label: '晨间出勤' },
    { key: 'input_done' as const, label: '刻意输入 / 练习' },
    { key: 'homework_done' as const, label: dayPlan?.homework ? `交付作业：${dayPlan.homework}` : '交付今日作业' },
    { key: 'feedback_done' as const, label: '反馈与互评' },
  ];

  const doneCount = steps.filter((s) => Boolean(myCheckin?.[s.key])).length;
  const allDone = doneCount === steps.length;
  const typeMeta = dayPlan ? SCHEDULE_TYPE_META[dayPlan.type] : null;
  const taskTitle = dayPlan ? `${dayPlan.title} · ${dayPlan.topic}` : '今天没有课 · 自主练习';

  const toggle = (field: 'attended' | 'input_done' | 'homework_done' | 'feedback_done') => {
    if (!currentMember || !myCheckin) return;
    upsertCheckin(currentMember.id, selectedDate, { [field]: !myCheckin[field] });
  };

  const startFocus = () => {
    launchPomodoroForTask(
      dayPlan ? `${dayPlan.title}：${dayPlan.topic}` : '特种兵刻意练习',
      dayPlan?.is_big_class
        ? 'deep'
        : dayPlan?.homework?.includes('视频') || dayPlan?.homework?.includes('背诵')
          ? 'speech'
          : 'pomodoro'
    );
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4 lg:max-w-5xl lg:grid lg:grid-cols-2 lg:gap-5 lg:space-y-0 lg:items-start">
      {/* ① 日期条：一行搞定 */}
      <div className="flex items-center gap-2 lg:col-span-full">
        <button
          onClick={() => setSelectedDate(shiftDate(selectedDate, -1))}
          className="p-2 rounded-xl border shrink-0"
          style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)' }}
          aria-label="前一天"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 text-center min-w-0">
          <div className="text-sm font-black truncate">
            {selectedDate}
            {isToday && (
              <span className="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: 'var(--gold-bg)', color: 'var(--gold-hi)' }}>
                今天
              </span>
            )}
          </div>
          <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
            {SQUAD_INFO.className} · {currentMember?.name}
          </div>
        </div>
        <button
          onClick={() => setSelectedDate(shiftDate(selectedDate, 1))}
          className="p-2 rounded-xl border shrink-0"
          style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)' }}
          aria-label="后一天"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        {!isToday && (
          <button
            onClick={() => setSelectedDate(getTodayDateKey())}
            className="px-2.5 py-2 rounded-xl text-[11px] font-extrabold border shrink-0"
            style={{ background: 'var(--gold-bg)', borderColor: 'var(--border-strong)', color: 'var(--gold-hi)' }}
          >
            回到今天
          </button>
        )}
      </div>

      {/* ② 今天做什么：一句话 */}
      <div
        className="card-hero-anchor p-4 sm:p-5 relative overflow-hidden"
        style={dayPlan?.is_big_class ? { borderColor: 'var(--minus)' } : undefined}
      >
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          {typeMeta ? (
            <span
              className="px-2 py-0.5 rounded-md text-[11px] font-extrabold border"
              style={{
                color: typeMeta.color,
                background: skin === 'editorial' ? typeMeta.bgLight : typeMeta.bgDark,
                borderColor: typeMeta.border,
              }}
            >
              ● {dayPlan?.type}
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-bold" style={{ background: 'var(--bg-surface-3)', color: 'var(--text-muted)' }}>
              今天没排课
            </span>
          )}
          <span className="text-[11px] font-bold flex items-center gap-1" style={{ color: 'var(--hero-sub)' }}>
            <Clock className="w-3 h-3" />
            {dayPlan?.time_range || '45-60 分钟'}
          </span>
        </div>

        <h2 className="text-lg sm:text-xl font-black leading-snug font-skin-heading">{taskTitle}</h2>
        <p className="text-xs mt-1.5 leading-relaxed line-clamp-3" style={{ color: 'var(--hero-sub)' }}>
          {dayPlan?.detail || '课表上今天没有课。做 25 分钟刻意练习保持节奏就行，有课的日子这里会自动显示科目和作业。'}
        </p>
        {dayPlan?.homework && (
          <div className="mt-2.5 text-[11px] font-bold rounded-lg px-2.5 py-1.5 inline-block" style={{ background: 'rgba(0,0,0,0.18)', color: 'var(--hero-sub)' }}>
            今日作业：{dayPlan.homework}
          </div>
        )}
      </div>

      {/* ③ 进度 + 开始专注 */}
      <div className="card-luxury p-4 sm:p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
            今日闭环
          </span>
          <span className="text-sm font-black" style={{ color: allDone ? 'var(--plus)' : 'var(--gold-hi)' }}>
            {doneCount} / {steps.length}
          </span>
        </div>
        <div className="h-2 rounded-full overflow-hidden mb-4" style={{ background: 'var(--bg-surface-3)' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.round((doneCount / steps.length) * 100)}%`,
              background: 'linear-gradient(90deg, #52D488, #E5B44A)',
            }}
          />
        </div>

        <button
          onClick={startFocus}
          className="w-full py-3.5 rounded-2xl text-base font-black flex items-center justify-center gap-2 btn-skin-primary"
        >
          <Play className="w-5 h-5" />
          开始专注
        </button>
        <div className="text-[11px] text-center mt-2" style={{ color: 'var(--text-muted)' }}>
          今日已专注 {myCheckin?.focus_minutes || 0} 分钟
        </div>
      </div>

      {/* ④ 四项打卡：两列小块，一眼看完 */}
      <div className="card-luxury p-4 sm:p-5">
        <div className="text-xs font-bold mb-2.5" style={{ color: 'var(--text-secondary)' }}>
          点一下就打卡
        </div>
        <div className="grid grid-cols-2 gap-2">
          {steps.map((s) => {
            const checked = Boolean(myCheckin?.[s.key]);
            const short = s.key === 'attended' ? '晨间出勤'
              : s.key === 'input_done' ? '输入 / 练习'
              : s.key === 'homework_done' ? '交付作业'
              : '反馈互评';
            return (
              <button
                key={s.key}
                onClick={() => toggle(s.key)}
                className="rounded-xl px-3 py-2.5 border flex items-center gap-2 transition-all text-left"
                style={{
                  background: checked ? 'var(--plus-bg)' : 'var(--bg-surface-3)',
                  borderColor: checked ? 'var(--plus)' : 'var(--border-subtle)',
                }}
              >
                {checked ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--plus)' }} />
                ) : (
                  <Circle className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                )}
                <span className={`text-[13px] font-bold truncate ${checked ? 'opacity-70' : ''}`}>{short}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => currentMember && myCheckin && upsertCheckin(currentMember.id, selectedDate, { declaration_done: !myCheckin.declaration_done })}
          className="mt-2 w-full text-left rounded-xl px-3 py-2.5 border flex items-center gap-2"
          style={{
            background: myCheckin?.declaration_done ? 'var(--gold-bg)' : 'var(--bg-surface-3)',
            borderColor: myCheckin?.declaration_done ? 'var(--gold)' : 'var(--border-subtle)',
          }}
        >
          {myCheckin?.declaration_done ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--gold)' }} />
          ) : (
            <Flame className="w-4 h-4 shrink-0" style={{ color: 'var(--gold)' }} />
          )}
          <span className="text-[13px] font-bold flex-1 min-w-0 truncate">宣言晨读（可选）</span>
        </button>

        <button
          onClick={() => setActiveTab('checkin')}
          className="mt-3 w-full py-3 rounded-2xl text-sm font-extrabold border flex items-center justify-center gap-2"
          style={{ background: 'var(--gold-bg)', borderColor: 'var(--border-strong)', color: 'var(--gold-hi)' }}
        >
          {allDone ? '查看今天的打卡记录' : '写感想 / 提交今日打卡'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* ⑤ 完成状态 */}
      {allDone && (
        <div className="rounded-2xl px-4 py-3 border flex items-center gap-2.5" style={{ background: 'var(--plus-bg)', borderColor: 'var(--plus)' }}>
          <Sparkles className="w-5 h-5 shrink-0" style={{ color: 'var(--plus)' }} />
          <div className="text-sm font-extrabold" style={{ color: 'var(--plus)' }}>
            今日闭环完成，明天继续
          </div>
        </div>
      )}

      {/* ⑥ 小字入口 */}
      <div className="flex items-center justify-center gap-4 text-[11px] font-bold pb-2 lg:col-span-full" style={{ color: 'var(--text-muted)' }}>
        <button onClick={() => setActiveTab('declaration')} className="flex items-center gap-1 hover:opacity-80">
          <Timer className="w-3.5 h-3.5" /> 读宣言
        </button>
        <button onClick={() => setActiveTab('reflections')} className="flex items-center gap-1 hover:opacity-80">
          <MessageSquareHeart className="w-3.5 h-3.5" /> 写卡点
        </button>
        <button onClick={() => setActiveTab('more')} className="flex items-center gap-1 hover:opacity-80">
          <ArrowRight className="w-3.5 h-3.5" /> 更多
        </button>
      </div>
    </div>
  );
};
