import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, Circle, Copy, PartyPopper } from 'lucide-react';
import { getTodayDateKey, useCamp } from '../lib/store';
import { SQUAD_INFO } from '../data/campData';

/**
 * 打卡页 · 只做一件事：把今天这 4 项确认掉，顺手留一句话
 */
export const CheckinView: React.FC = () => {
  const {
    currentMember,
    members,
    scheduleDays,
    selectedDate,
    setSelectedDate,
    getCheckin,
    upsertCheckin,
    setActiveTab,
  } = useCamp();

  const [copied, setCopied] = useState(false);

  const dayPlan = useMemo(
    () => scheduleDays.find((d) => d.date_key === selectedDate) || null,
    [scheduleDays, selectedDate]
  );
  const myCheckin = currentMember ? getCheckin(currentMember.id, selectedDate) : null;

  const steps = [
    { key: 'attended' as const, label: '晨间出勤' },
    { key: 'input_done' as const, label: '刻意输入 / 练习' },
    { key: 'homework_done' as const, label: dayPlan?.homework ? `交付作业：${dayPlan.homework}` : '交付今日作业' },
    { key: 'feedback_done' as const, label: '反馈与互评' },
  ];

  const doneCount = steps.filter((s) => Boolean(myCheckin?.[s.key])).length;
  const allDone = doneCount === steps.length;

  const reportText = useMemo(() => {
    if (!currentMember || !myCheckin) return '';
    const note = myCheckin.journal_note.trim() || '已完成今日刻意练习。';
    return [
      `【${SQUAD_INFO.unit} · ${SQUAD_INFO.className}】${selectedDate} 打卡`,
      `战友：${currentMember.name}（${currentMember.role_label}）`,
      `今日科目：${dayPlan ? `${dayPlan.title}｜${dayPlan.topic}` : '自主刻意练习'}`,
      `状态：出勤${myCheckin.attended ? '✅' : '⬜'}｜作业${myCheckin.homework_done ? '✅' : '⬜'}｜宣言${myCheckin.declaration_done ? '✅' : '⬜'}｜专注 ${myCheckin.focus_minutes} 分钟`,
      `今日心得：${note}`,
    ].join('\n');
  }, [currentMember, myCheckin, dayPlan, selectedDate]);

  const copyReport = async () => {
    await navigator.clipboard.writeText(reportText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <button
        onClick={() => setActiveTab('today')}
        className="text-xs font-bold flex items-center gap-1"
        style={{ color: 'var(--text-muted)' }}
      >
        <ArrowLeft className="w-3.5 h-3.5" /> 回今日
      </button>

      <div className="card-luxury p-4 sm:p-5">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-base font-black">今日打卡</h2>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => e.target.value && setSelectedDate(e.target.value)}
            className="rounded-lg px-2 py-1 text-[11px] font-bold border outline-none"
            style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          />
        </div>
        <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
          {allDone ? '四项都完成了，收工。' : `还差 ${steps.length - doneCount} 项，一项一项来。`}
        </div>
      </div>

      <div className="card-luxury p-4 sm:p-5 space-y-2">
        {steps.map((s) => {
          const checked = Boolean(myCheckin?.[s.key]);
          return (
            <button
              key={s.key}
              onClick={() => currentMember && myCheckin && upsertCheckin(currentMember.id, selectedDate, { [s.key]: !myCheckin[s.key] })}
              className="w-full text-left rounded-xl px-3.5 py-3.5 border flex items-center gap-3"
              style={{
                background: checked ? 'var(--plus-bg)' : 'var(--bg-surface-3)',
                borderColor: checked ? 'var(--plus)' : 'var(--border-subtle)',
              }}
            >
              {checked ? (
                <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: 'var(--plus)' }} />
              ) : (
                <Circle className="w-5 h-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
              )}
              <span className="text-sm font-bold min-w-0 flex-1 truncate">{s.label}</span>
            </button>
          );
        })}

        <button
          onClick={() => currentMember && myCheckin && upsertCheckin(currentMember.id, selectedDate, { declaration_done: !myCheckin.declaration_done })}
          className="w-full text-left rounded-xl px-3.5 py-3.5 border flex items-center gap-3"
          style={{
            background: myCheckin?.declaration_done ? 'var(--gold-bg)' : 'var(--bg-surface-3)',
            borderColor: myCheckin?.declaration_done ? 'var(--gold)' : 'var(--border-subtle)',
          }}
        >
          {myCheckin?.declaration_done ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: 'var(--gold)' }} />
          ) : (
            <Circle className="w-5 h-5 shrink-0" style={{ color: 'var(--text-muted)' }} />
          )}
          <span className="text-sm font-bold min-w-0 flex-1 truncate">宣言晨读（可选）</span>
        </button>
      </div>

      <div className="card-luxury p-4 sm:p-5">
        <div className="text-sm font-extrabold mb-1">今天一句话（可选）</div>
        <div className="text-[11px] mb-2" style={{ color: 'var(--text-muted)' }}>
          一个认知、一个卡点都行，写完自动存云端。
        </div>
        <textarea
          rows={3}
          value={myCheckin?.journal_note || ''}
          onChange={(e) => currentMember && myCheckin && upsertCheckin(currentMember.id, selectedDate, { journal_note: e.target.value })}
          placeholder="今天最大的收获或卡点..."
          className="w-full rounded-xl p-3 text-sm outline-none border resize-none"
          style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
        />
        <button
          onClick={copyReport}
          className="mt-2.5 w-full py-2.5 rounded-xl text-xs font-extrabold border flex items-center justify-center gap-1.5"
          style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)', color: 'var(--gold-hi)' }}
        >
          {copied ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--plus)' }} /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? '已复制，去群里粘贴' : '复制打卡文案发群'}
        </button>
      </div>

      {allDone ? (
        <div className="rounded-2xl px-4 py-3.5 border flex items-center gap-2.5" style={{ background: 'var(--plus-bg)', borderColor: 'var(--plus)' }}>
          <PartyPopper className="w-5 h-5 shrink-0" style={{ color: 'var(--plus)' }} />
          <div className="min-w-0">
            <div className="text-sm font-extrabold" style={{ color: 'var(--plus)' }}>
              今日闭环完成
            </div>
            <div className="text-[11px] mt-0.5" style={{ color: 'var(--plus)' }}>
              全班 {members.length} 人里你是第 {allDone ? '一' : '几'} 批收工的，明天继续。
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => {
            if (!currentMember || !myCheckin) return;
            upsertCheckin(currentMember.id, selectedDate, {
              attended: true,
              input_done: true,
              homework_done: true,
              feedback_done: true,
            });
          }}
          className="w-full py-3.5 rounded-2xl text-sm font-black btn-skin-primary"
        >
          全部标记完成
        </button>
      )}

      <div className="text-center text-[11px] pb-2" style={{ color: 'var(--text-muted)' }}>
        今天 {getTodayDateKey()} · 只补你还没做的
      </div>
    </div>
  );
};
