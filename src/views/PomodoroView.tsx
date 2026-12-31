import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCamp } from '../lib/store';
import { SQUAD_INFO } from '../data/campData';
import { soundEngine, type AmbientKind } from '../lib/audio';
import { MemberAvatar } from '../components/MemberAvatar';
import type { FocusMode } from '../types';

const PRESETS: Record<FocusMode, { label: string; focusMin: number; breakMin: number; desc: string }> = {
  pomodoro: { label: '25 分钟', focusMin: 25, breakMin: 5, desc: '日常练习 / 读书笔记 / 思维模型' },
  deep: { label: '45 分钟', focusMin: 45, breakMin: 10, desc: '大课作业 / 文稿深度打磨' },
  speech: { label: '3 分钟', focusMin: 3, breakMin: 1, desc: '脱稿背诵 / 视频录制冲刺' },
  custom: { label: '自定义', focusMin: 15, breakMin: 3, desc: '按个人节奏设定时长' },
};

const AMBIENTS: Array<{ id: AmbientKind; label: string }> = [
  { id: 'off', label: '静音' },
  { id: 'rain', label: '细雨' },
  { id: 'fireplace', label: '暖炉' },
  { id: 'forest', label: '林风' },
  { id: 'tick', label: '滴答' },
];

/**
 * 专注页 · 极简版
 * 打开就是 25 分钟，一个大表盘、一个开始按钮；其他模式与排行榜都收起来。
 */
export const PomodoroView: React.FC = () => {
  const {
    pomodoroTaskTitle,
    setPomodoroTaskTitle,
    pomodoroRequestedMode,
    clearPomodoroRequestedMode,
    logFocusSession,
    focusSessions,
    members,
    currentMember,
    selectedDate,
    checkins,
    getCheckin,
    setActiveTab,
  } = useCamp();

  const [mode, setMode] = useState<FocusMode>('pomodoro');
  const [phase, setPhase] = useState<'focus' | 'break'>('focus');
  const [customMin, setCustomMin] = useState<number>(15);
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [ambient, setAmbient] = useState<AmbientKind>('off');
  const [volume, setVolume] = useState<number>(0.25);
  const [finishedMsg, setFinishedMsg] = useState<string>('');
  const [showMore, setShowMore] = useState<boolean>(false);
  const [showSide, setShowSide] = useState<boolean>(false);

  const totalSeconds = useMemo(() => {
    if (phase === 'break') return PRESETS[mode].breakMin * 60;
    return (mode === 'custom' ? customMin : PRESETS[mode].focusMin) * 60;
  }, [mode, phase, customMin]);

  useEffect(() => {
    if (pomodoroRequestedMode) {
      setRunning(false);
      setPhase('focus');
      setMode(pomodoroRequestedMode);
      setSecondsLeft((pomodoroRequestedMode === 'custom' ? customMin : PRESETS[pomodoroRequestedMode].focusMin) * 60);
      clearPomodoroRequestedMode();
    }
  }, [pomodoroRequestedMode, customMin, clearPomodoroRequestedMode]);

  useEffect(() => () => soundEngine.stopAmbient(), []);

  useEffect(() => {
    if (running && ambient !== 'off') soundEngine.setAmbient(ambient, volume);
    else if (!running) soundEngine.stopAmbient();
  }, [running, ambient, volume]);

  const completedRef = useRef(false);

  useEffect(() => {
    if (!running) return;
    completedRef.current = false;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          if (!completedRef.current) {
            completedRef.current = true;
            setRunning(false);
            soundEngine.stopAmbient();
            soundEngine.playCompletionChime();
            if (phase === 'focus') {
              const mins = Math.max(1, Math.round(totalSeconds / 60));
              logFocusSession(mode, pomodoroTaskTitle || '特种兵刻意练习', mins, selectedDate);
              setFinishedMsg(`完成 ${mins} 分钟，已记入今日专注`);
              if ('Notification' in window && Notification.permission === 'granted') {
                new Notification(`${SQUAD_INFO.className} · 专注完成！`, {
                  body: `已完成 ${mins} 分钟「${pomodoroTaskTitle}」，休息一下。`,
                });
              }
            } else {
              setFinishedMsg('休息结束，随时开始下一轮');
            }
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase, mode, totalSeconds, pomodoroTaskTitle, logFocusSession, selectedDate]);

  const switchMode = (nextMode: FocusMode) => {
    setRunning(false);
    setPhase('focus');
    setMode(nextMode);
    setFinishedMsg('');
    setSecondsLeft((nextMode === 'custom' ? customMin : PRESETS[nextMode].focusMin) * 60);
  };

  const toggleRun = () => {
    if (!running && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
    if (secondsLeft === 0) setSecondsLeft(totalSeconds);
    setFinishedMsg('');
    setRunning((r) => !r);
  };

  const handleReset = () => {
    setRunning(false);
    setFinishedMsg('');
    setSecondsLeft(totalSeconds);
  };

  const handleManualComplete = async () => {
    setRunning(false);
    soundEngine.stopAmbient();
    const elapsedMin = Math.max(
      1,
      Math.round((totalSeconds - secondsLeft) / 60) || (mode === 'custom' ? customMin : PRESETS[mode].focusMin)
    );
    await logFocusSession(mode, pomodoroTaskTitle || '特种兵刻意练习', elapsedMin, selectedDate);
    soundEngine.playCompletionChime();
    setFinishedMsg(`已记入 ${elapsedMin} 分钟专注`);
    setSecondsLeft(totalSeconds);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const progress = totalSeconds > 0 ? 1 - secondsLeft / totalSeconds : 0;
  const radius = 122;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const isFinal30s = mode === 'speech' && phase === 'focus' && secondsLeft <= 30 && secondsLeft > 0;

  const myToday = currentMember ? getCheckin(currentMember.id, selectedDate) : null;

  const focusRanking = useMemo(
    () =>
      members
        .map((m) => {
          const mins = checkins
            .filter((c) => c.member_id === m.id && c.date_key === selectedDate)
            .reduce((acc, c) => acc + (c.focus_minutes || 0), 0);
          return { member: m, mins };
        })
        .sort((a, b) => b.mins - a.mins),
    [members, checkins, selectedDate]
  );

  const myRecent = useMemo(
    () => focusSessions.filter((f) => f.member_id === currentMember?.id).slice(0, 5),
    [focusSessions, currentMember]
  );

  const primaryModes: FocusMode[] = ['pomodoro', 'deep'];

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* 模式：只留两个主选项，「更多模式」折叠 */}
      <div className="grid grid-cols-2 gap-2">
        {primaryModes.map((k) => {
          const active = mode === k;
          return (
            <button
              key={k}
              onClick={() => switchMode(k)}
              className="rounded-2xl py-2.5 border text-center"
              style={{
                background: active ? 'var(--gold-bg)' : 'var(--bg-surface-3)',
                borderColor: active ? 'var(--gold)' : 'var(--border-subtle)',
              }}
            >
              <div className="text-sm font-extrabold" style={{ color: active ? 'var(--gold-hi)' : 'var(--text-primary)' }}>
                {PRESETS[k].label}
              </div>
              <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {k === 'pomodoro' ? '日常练习' : '大课深潜'}
              </div>
            </button>
          );
        })}
      </div>

      <button
        onClick={() => setShowMore((v) => !v)}
        className="w-full text-[11px] font-bold flex items-center justify-center gap-1 py-1"
        style={{ color: 'var(--text-muted)' }}
      >
        更多模式 / 白噪音
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showMore ? 'rotate-180' : ''}`} />
      </button>

      {showMore && (
        <div className="card-luxury p-3.5 space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {(['speech', 'custom'] as FocusMode[]).map((k) => (
              <button
                key={k}
                onClick={() => switchMode(k)}
                className="rounded-xl py-2 border text-[11px] font-bold"
                style={{
                  background: mode === k ? 'var(--gold-bg)' : 'var(--bg-surface-3)',
                  borderColor: mode === k ? 'var(--gold)' : 'var(--border-subtle)',
                  color: mode === k ? 'var(--gold-hi)' : 'var(--text-secondary)',
                }}
              >
                {PRESETS[k].label}
              </button>
            ))}
            <button
              onClick={() => {
                setRunning(false);
                setPhase(phase === 'focus' ? 'break' : 'focus');
                setSecondsLeft((phase === 'focus' ? PRESETS[mode].breakMin : mode === 'custom' ? customMin : PRESETS[mode].focusMin) * 60);
              }}
              className="rounded-xl py-2 border text-[11px] font-bold"
              style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              {phase === 'focus' ? '切休息' : '切专注'}
            </button>
          </div>

          {mode === 'custom' && (
            <div className="flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
              自定义
              <input
                type="number"
                min={1}
                max={120}
                value={customMin}
                onChange={(e) => {
                  const v = Math.max(1, Math.min(120, Number(e.target.value) || 15));
                  setCustomMin(v);
                  if (!running && phase === 'focus') setSecondsLeft(v * 60);
                }}
                className="w-16 rounded-lg px-2 py-1 text-center font-bold border outline-none"
                style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              />
              分钟
            </div>
          )}

          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold flex items-center gap-1 mr-1" style={{ color: 'var(--text-muted)' }}>
              {ambient === 'off' ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              白噪音
            </span>
            {AMBIENTS.map((a) => (
              <button
                key={a.id}
                onClick={() => setAmbient(a.id)}
                className="px-2.5 py-1 rounded-lg text-[11px] font-bold border"
                style={{
                  background: ambient === a.id ? 'var(--gold-bg)' : 'var(--bg-surface)',
                  borderColor: ambient === a.id ? 'var(--gold)' : 'var(--border-subtle)',
                  color: ambient === a.id ? 'var(--gold-hi)' : 'var(--text-secondary)',
                }}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 表盘 + 开始 */}
      <div className="card-luxury p-4 sm:p-5 flex flex-col items-center">
        <div className="relative w-60 h-60 sm:w-72 sm:h-72 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 280 280">
            <circle cx="140" cy="140" r={radius} fill="none" stroke="var(--border-subtle)" strokeWidth="8" />
            <circle
              cx="140"
              cy="140"
              r={radius}
              fill="none"
              stroke={isFinal30s ? 'var(--minus)' : phase === 'break' ? 'var(--plus)' : 'var(--gold)'}
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 0.5s linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <div className="text-[11px] font-bold tracking-[0.2em] uppercase mb-1" style={{ color: 'var(--gold)' }}>
              {phase === 'focus' ? PRESETS[mode].label : '休息'}
            </div>
            <div className="text-5xl sm:text-6xl font-black tracking-wider font-mono" style={{ color: isFinal30s ? 'var(--minus)' : 'var(--text-primary)' }}>
              {mm}:{ss}
            </div>
            <div className="text-[11px] mt-2 line-clamp-1 max-w-[180px]" style={{ color: 'var(--text-muted)' }}>
              {pomodoroTaskTitle || PRESETS[mode].desc}
            </div>
          </div>
        </div>

        <input
          value={pomodoroTaskTitle}
          onChange={(e) => setPomodoroTaskTitle(e.target.value)}
          placeholder="这一轮做什么？可留空"
          className="mt-4 w-full rounded-xl px-3.5 py-2.5 text-sm border outline-none text-center"
          style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
        />

        <button
          onClick={toggleRun}
          className="mt-3 w-full py-4 rounded-2xl text-base font-black flex items-center justify-center gap-2 btn-skin-primary"
        >
          {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {running ? '暂停' : '开始专注'}
        </button>

        <div className="mt-2 flex items-center gap-4 text-[11px] font-bold" style={{ color: 'var(--text-muted)' }}>
          <button onClick={handleReset} className="flex items-center gap-1 hover:opacity-80">
            <RotateCcw className="w-3.5 h-3.5" /> 重置
          </button>
          <button onClick={handleManualComplete} className="flex items-center gap-1 hover:opacity-80" style={{ color: 'var(--plus)' }}>
            <CheckCircle2 className="w-3.5 h-3.5" /> 直接记入完成
          </button>
        </div>

        {finishedMsg && (
          <div className="mt-3 w-full rounded-xl px-3 py-2.5 text-xs font-bold flex items-center gap-2" style={{ background: 'var(--plus-bg)', color: 'var(--plus)' }}>
            <Sparkles className="w-4 h-4 shrink-0" />
            <span className="flex-1">{finishedMsg}</span>
            <button onClick={() => setActiveTab('checkin')} className="font-black flex items-center gap-0.5 whitespace-nowrap">
              去打卡 <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="mt-3 text-[11px]" style={{ color: 'var(--text-muted)' }}>
          今日已专注 {myToday?.focus_minutes || 0} 分钟
        </div>
      </div>

      {/* 排行榜/记录：默认收起 */}
      <button
        onClick={() => setShowSide((v) => !v)}
        className="w-full text-[11px] font-bold flex items-center justify-center gap-1 py-1"
        style={{ color: 'var(--text-muted)' }}
      >
        看看别人今天专注了多少
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showSide ? 'rotate-180' : ''}`} />
      </button>

      {showSide && (
        <div className="card-luxury p-4 space-y-2">
          {focusRanking.slice(0, 6).map((item, idx) => (
            <div key={item.member.id} className="rounded-xl px-3 py-2 flex items-center justify-between" style={{ background: 'var(--bg-surface-3)' }}>
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[11px] font-black w-4 shrink-0" style={{ color: idx === 0 ? 'var(--gold)' : 'var(--text-muted)' }}>
                  {idx + 1}
                </span>
                <MemberAvatar member={item.member} size="xs" />
                <span className="text-sm font-bold truncate">{item.member.name}</span>
              </div>
              <span className="text-xs font-black shrink-0" style={{ color: item.mins > 0 ? 'var(--gold-hi)' : 'var(--text-muted)' }}>
                {item.mins} 分钟
              </span>
            </div>
          ))}

          {myRecent.length > 0 && (
            <div className="pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-[11px] font-bold mb-1.5" style={{ color: 'var(--text-muted)' }}>
                我的最近记录
              </div>
              {myRecent.map((s) => (
                <div key={s.id} className="flex items-center justify-between text-[11px] py-0.5" style={{ color: 'var(--text-secondary)' }}>
                  <span className="truncate">{s.task_title}</span>
                  <span className="shrink-0 font-bold" style={{ color: 'var(--plus)' }}>+{s.minutes}m</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="text-center text-[11px] pb-2" style={{ color: 'var(--text-muted)' }}>
        专注结束会自动记入今日云端，回来打个卡就闭环了
      </div>
    </div>
  );
};
