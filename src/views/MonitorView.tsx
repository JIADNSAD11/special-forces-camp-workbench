import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckSquare,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Link2,
  Megaphone,
  Pencil,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Square,
} from 'lucide-react';
import { generateRandomAccessKey, useCamp } from '../lib/store';
import { SQUAD_INFO } from '../data/campData';
import { MemberAvatar } from '../components/MemberAvatar';

/**
 * 班级页 · 只回答一个问题：今天谁还没做
 * 明细、代勾、密钥、话术都在下面，不挡在开头
 */
export const MonitorView: React.FC = () => {
  const {
    members,
    scheduleDays,
    selectedDate,
    getCheckin,
    upsertCheckin,
    checkins,
    currentMember,
    isCadre,
    cloudStatus,
    listAllMemberKeys,
    updateMemberKey,
  } = useCamp();

  const [copiedId, setCopiedId] = useState<string>('');
  const [memberKeys, setMemberKeys] = useState<Record<string, string>>({});
  const [loadingKeys, setLoadingKeys] = useState<boolean>(false);
  const [showAllKeys, setShowAllKeys] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [resettingId, setResettingId] = useState<string>('');
  const [keyNotice, setKeyNotice] = useState<string>('');
  const [showRoster, setShowRoster] = useState<boolean>(true);
  const [showKeys, setShowKeys] = useState<boolean>(false);
  const [showScripts, setShowScripts] = useState<boolean>(false);
  const [editingScript, setEditingScript] = useState<string>('');
  const [scriptDraft, setScriptDraft] = useState<Record<string, string>>({});

  const loadKeys = async () => {
    if (!isCadre) return;
    setLoadingKeys(true);
    try {
      const res = await listAllMemberKeys();
      if (res.ok) setMemberKeys(res.keys);
      else if (res.error) setKeyNotice(res.error);
    } finally {
      setLoadingKeys(false);
    }
  };

  useEffect(() => {
    if (isCadre) loadKeys();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCadre, cloudStatus, members.length]);

  const cleanBaseUrl = () => {
    const u = new URL(window.location.href);
    u.searchParams.delete('key');
    return u.toString();
  };
  const magicUrl = (key: string) => {
    const u = new URL(window.location.href);
    u.searchParams.set('key', key);
    return u.toString();
  };

  const copyMemberInvite = async (memberId: string, name: string) => {
    const k = memberKeys[memberId];
    if (!k) return;
    const text = [
      `【${SQUAD_INFO.unit} · ${SQUAD_INFO.className}】你的专属作战台登录密钥 🔑`,
      `战友：${name}`,
      `专属 KEY：${k}`,
      `点开自动登录：${magicUrl(k)}`,
      `也可以打开 ${cleanBaseUrl()} 手动输入 KEY`,
    ].join('\n');
    await navigator.clipboard.writeText(text);
    setCopiedId(`dm_${memberId}`);
    setKeyNotice(`已复制「${name}」的私发话术`);
    setTimeout(() => setCopiedId(''), 2200);
  };

  const copyMemberLink = async (memberId: string) => {
    const k = memberKeys[memberId];
    if (!k) return;
    await navigator.clipboard.writeText(magicUrl(k));
    setCopiedId(`link_${memberId}`);
    setKeyNotice('已复制一键直登链接');
    setTimeout(() => setCopiedId(''), 2200);
  };

  const copyAllKeys = async () => {
    const lines = [
      `【${SQUAD_INFO.className}】全班 ${members.length} 人登录 KEY（仅班委留存）`,
      `网址：${cleanBaseUrl()}`,
      '',
      ...members.map((m, i) => `${i + 1}. ${m.name}（${m.role_label}）：${memberKeys[m.id] || '未分配'}`),
    ];
    await navigator.clipboard.writeText(lines.join('\n'));
    setCopiedId('all_keys');
    setKeyNotice(`已复制 ${members.length} 人 KEY 表`);
    setTimeout(() => setCopiedId(''), 2200);
  };

  const resetKey = async (memberId: string, name: string) => {
    if (!window.confirm(`确认重置「${name}」的 KEY？旧 KEY 立即失效。`)) return;
    setResettingId(memberId);
    try {
      const fresh = generateRandomAccessKey();
      const res = await updateMemberKey(memberId, fresh);
      if (res.ok && res.accessKey) {
        setMemberKeys((prev) => ({ ...prev, [memberId]: res.accessKey! }));
        setRevealedIds((prev) => ({ ...prev, [memberId]: true }));
        setKeyNotice(`已为「${name}」重置：${res.accessKey}`);
      } else {
        setKeyNotice(res.error || '重置失败');
      }
    } finally {
      setResettingId('');
    }
  };

  const todayPlan = useMemo(
    () => scheduleDays.find((d) => d.date_key === selectedDate) || null,
    [scheduleDays, selectedDate]
  );

  const rows = useMemo(
    () =>
      members.map((m) => {
        const ck = getCheckin(m.id, selectedDate);
        const totalAttend = checkins.filter((c) => c.member_id === m.id && c.attended).length;
        return { member: m, ck, totalAttend };
      }),
    [members, selectedDate, getCheckin, checkins]
  );

  const missingAttend = rows.filter((r) => !r.ck.attended);
  const missingHw = rows.filter((r) => !r.ck.homework_done);
  const doneAll = rows.filter((r) => r.ck.attended && r.ck.homework_done);
  const monitorName = members.find((m) => m.role === 'monitor')?.name || '班长';
  const deputyName = members.find((m) => m.role === 'deputy')?.name || '副班长';

  const copyNudge = async () => {
    const text = [
      `【${SQUAD_INFO.className}】${selectedDate} 晚间进度 ⏰`,
      `✅ 已完成出勤+作业：${doneAll.length}/${members.length} 人`,
      missingAttend.length ? `📌 未出勤：${missingAttend.map((r) => `@${r.member.name}`).join(' ')}` : '🎉 全员已出勤',
      missingHw.length
        ? `📝 未交作业（${todayPlan?.homework || '今日作业'}）：${missingHw.map((r) => `@${r.member.name}`).join(' ')}\n先交一版保不断链，不扣分是底线。`
        : '🏆 全员作业已交付',
    ].join('\n');
    await navigator.clipboard.writeText(text);
    setCopiedId('nudge');
    setTimeout(() => setCopiedId(''), 2200);
  };

  const templates = [
    {
      id: 'morning',
      title: '08:00 今日任务卡',
      body: [
        `早安【${SQUAD_INFO.unit} · ${SQUAD_INFO.className}】🔥`,
        `今日：${selectedDate}`,
        todayPlan ? `主题：${todayPlan.title}｜${todayPlan.topic}` : '主题：保持每日刻意练习节奏',
        `作业：${todayPlan?.homework || '特种兵日记'}`,
        todayPlan?.is_big_class ? '🚨 今天是大课作业高压日，漏交 -10 分，优先交付。' : '口令：先出勤打卡，再留 40 分钟输出。',
      ].join('\n'),
    },
    {
      id: 'evening',
      title: '19:30 催交播报',
      body: [
        `【${SQUAD_INFO.className}】${selectedDate} 晚间播报 ⏰`,
        `✅ 双完成：${doneAll.length}/${members.length} 人`,
        missingAttend.length ? `📌 未出勤：${missingAttend.map((r) => `@${r.member.name}`).join(' ')}` : '🎉 全员出勤',
        missingHw.length ? `📝 未交作业：${missingHw.map((r) => `@${r.member.name}`).join(' ')}` : '🏆 全员已交',
      ].join('\n'),
    },
    {
      id: 'bigclass',
      title: '大课红线提醒',
      body: [
        `🚨【${SQUAD_INFO.className}·大课提醒】`,
        `作业：${todayPlan?.topic || '大课作业'} 即将截单`,
        missingHw.length ? `还差：${missingHw.map((r) => `@${r.member.name}`).join(' ')}` : '全班已提交',
        `卡壳随时私聊我或 ${deputyName}。`,
      ].join('\n'),
    },
  ];

  const copyTpl = async (id: string, fallback: string) => {
    const text = scriptDraft[id] ?? fallback;
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2200);
  };

  const Toggle = ({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) => (
    <button
      onClick={onClick}
      className="px-2 py-1 rounded-md border text-[10px] font-bold flex items-center gap-1 whitespace-nowrap"
      style={{
        background: on ? 'var(--plus-bg)' : 'var(--bg-surface)',
        borderColor: on ? 'var(--plus)' : 'var(--border-subtle)',
        color: on ? 'var(--plus)' : 'var(--text-muted)',
      }}
    >
      {on ? <CheckSquare className="w-3 h-3" /> : <Square className="w-3 h-3" />}
      {label}
    </button>
  );

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* ① 今天谁没做 */}
      <div className="card-luxury p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="min-w-0">
            <div className="text-base font-black flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" style={{ color: 'var(--gold)' }} />
              班级 · {selectedDate}
            </div>
            <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {currentMember?.name}（{currentMember?.role_label}）· 只列没做的
            </div>
          </div>
          <button
            onClick={copyNudge}
            className="px-3 py-2 rounded-xl text-[11px] font-extrabold border flex items-center gap-1 whitespace-nowrap shrink-0"
            style={{ background: 'var(--gold-bg)', borderColor: 'var(--border-strong)', color: 'var(--gold-hi)' }}
          >
            {copiedId === 'nudge' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedId === 'nudge' ? '已复制' : '复制催交'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-xl px-2 py-2 text-center" style={{ background: 'var(--bg-surface-3)' }}>
            <div className="text-xl font-black" style={{ color: missingAttend.length ? 'var(--minus)' : 'var(--plus)' }}>
              {missingAttend.length}
            </div>
            <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>未出勤</div>
          </div>
          <div className="rounded-xl px-2 py-2 text-center" style={{ background: 'var(--bg-surface-3)' }}>
            <div className="text-xl font-black" style={{ color: missingHw.length ? 'var(--minus)' : 'var(--plus)' }}>
              {missingHw.length}
            </div>
            <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>未交作业</div>
          </div>
          <div className="rounded-xl px-2 py-2 text-center" style={{ background: 'var(--bg-surface-3)' }}>
            <div className="text-xl font-black" style={{ color: 'var(--plus)' }}>
              {doneAll.length}
            </div>
            <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>全做完</div>
          </div>
        </div>

        {(missingAttend.length > 0 || missingHw.length > 0) && (
          <div className="mt-3 space-y-2">
            {missingAttend.length > 0 && (
              <div className="text-[11px] leading-relaxed">
                <span className="font-bold" style={{ color: 'var(--minus)' }}>未出勤：</span>
                <span style={{ color: 'var(--text-secondary)' }}>{missingAttend.map((r) => r.member.name).join(' · ')}</span>
              </div>
            )}
            {missingHw.length > 0 && (
              <div className="text-[11px] leading-relaxed">
                <span className="font-bold" style={{ color: 'var(--gold-hi)' }}>未交作业：</span>
                <span style={{ color: 'var(--text-secondary)' }}>{missingHw.map((r) => r.member.name).join(' · ')}</span>
              </div>
            )}
          </div>
        )}
        {(missingAttend.length === 0 && missingHw.length === 0) && (
          <div className="mt-3 text-[11px] font-bold" style={{ color: 'var(--plus)' }}>
            今天全班都做完了，可以收工。
          </div>
        )}
      </div>

      {/* ② 全员明细（可收起） */}
      <div className="card-luxury p-4 sm:p-5">
        <button onClick={() => setShowRoster((v) => !v)} className="w-full flex items-center justify-between">
          <span className="text-sm font-extrabold">全班 {members.length} 人明细 / 代勾</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${showRoster ? 'rotate-180' : ''}`} style={{ color: 'var(--text-muted)' }} />
        </button>

        {showRoster && (
          <div className="mt-3 space-y-1.5">
            {rows.map(({ member, ck, totalAttend }) => {
              const risk = !ck.attended || !ck.homework_done;
              return (
                <div
                  key={member.id}
                  className="rounded-xl px-2.5 py-1.5 flex items-center gap-2"
                  style={{ background: 'var(--bg-surface-3)' }}
                >
                  <MemberAvatar member={member} size="xs" />
                  <div className="min-w-0 flex-1 flex items-center gap-1.5">
                    <span className="text-[13px] font-bold truncate">{member.name}</span>
                    {risk && <AlertTriangle className="w-3 h-3 shrink-0" style={{ color: 'var(--minus)' }} />}
                    <span className="text-[10px] shrink-0" style={{ color: 'var(--text-muted)' }}>
                      {ck.focus_minutes}m / {totalAttend}天
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <Toggle on={ck.attended} label="勤" onClick={() => upsertCheckin(member.id, selectedDate, { attended: !ck.attended })} />
                    <Toggle on={ck.homework_done} label="业" onClick={() => upsertCheckin(member.id, selectedDate, { homework_done: !ck.homework_done })} />
                    <Toggle on={ck.declaration_done} label="言" onClick={() => upsertCheckin(member.id, selectedDate, { declaration_done: !ck.declaration_done })} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ③ 密钥库（收起） */}
      <div className="card-luxury p-4 sm:p-5">
        <button onClick={() => setShowKeys((v) => !v)} className="w-full flex items-center justify-between">
          <span className="text-sm font-extrabold flex items-center gap-1.5">
            <KeyRound className="w-4 h-4" style={{ color: 'var(--gold)' }} />
            登录 KEY 库（一人一密）
          </span>
          <ChevronDown className={`w-4 h-4 transition-transform ${showKeys ? 'rotate-180' : ''}`} style={{ color: 'var(--text-muted)' }} />
        </button>

        {showKeys && (
          <div className="mt-3 space-y-2">
            {!isCadre ? (
              <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                仅班长（{monitorName}）与副班长（{deputyName}）可查看，自己的 KEY 在个人资料里改。
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowAllKeys((v) => !v)}
                    className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold border flex items-center gap-1"
                    style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-surface-3)' }}
                  >
                    {showAllKeys ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {showAllKeys ? '隐藏' : '显示全部'}
                  </button>
                  <button
                    onClick={copyAllKeys}
                    className="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold border flex items-center gap-1"
                    style={{ background: 'var(--gold-bg)', borderColor: 'var(--border-strong)', color: 'var(--gold-hi)' }}
                  >
                    {copiedId === 'all_keys' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedId === 'all_keys' ? '已复制' : '复制 KEY 表'}
                  </button>
                </div>
                {keyNotice && (
                  <div className="rounded-lg px-2.5 py-1.5 text-[11px] font-bold" style={{ background: 'var(--gold-bg)', color: 'var(--gold-hi)' }}>
                    {keyNotice}
                  </div>
                )}
                {members.map((m) => {
                  const k = memberKeys[m.id] || '';
                  const visible = showAllKeys || !!revealedIds[m.id];
                  return (
                    <div key={m.id} className="rounded-xl px-2.5 py-2 flex items-center gap-2" style={{ background: 'var(--bg-surface-3)' }}>
                      <MemberAvatar member={m} size="xs" />
                      <span className="text-[13px] font-bold truncate w-16 shrink-0">{m.name}</span>
                      <code className="text-[11px] font-mono font-bold flex-1 min-w-0 truncate" style={{ color: 'var(--gold-hi)' }}>
                        {loadingKeys && !k ? '读取中...' : visible ? k || '未分配' : `${SQUAD_INFO.keyPrefix}-••••`}
                      </code>
                      <button onClick={() => setRevealedIds((p) => ({ ...p, [m.id]: !p[m.id] }))} className="p-1 shrink-0" style={{ color: 'var(--text-muted)' }}>
                        {visible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        disabled={!k}
                        onClick={() => copyMemberInvite(m.id, m.name)}
                        className="p-1 shrink-0"
                        title="复制私发话术"
                        style={{ color: copiedId === `dm_${m.id}` ? 'var(--plus)' : 'var(--gold)' }}
                      >
                        {copiedId === `dm_${m.id}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <button disabled={!k} onClick={() => copyMemberLink(m.id)} className="p-1 shrink-0" title="复制直登链接" style={{ color: 'var(--text-muted)' }}>
                        {copiedId === `link_${m.id}` ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--plus)' }} /> : <Link2 className="w-3.5 h-3.5" />}
                      </button>
                      <button disabled={resettingId === m.id} onClick={() => resetKey(m.id, m.name)} className="p-1 shrink-0" title="重置 KEY" style={{ color: 'var(--text-muted)' }}>
                        <RefreshCw className={`w-3.5 h-3.5 ${resettingId === m.id ? 'animate-spin' : ''}`} />
                      </button>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}
      </div>

      {/* ④ 发群话术（收起） */}
      <div className="card-luxury p-4 sm:p-5">
        <button onClick={() => setShowScripts((v) => !v)} className="w-full flex items-center justify-between">
          <span className="text-sm font-extrabold flex items-center gap-1.5">
            <Megaphone className="w-4 h-4" style={{ color: 'var(--gold)' }} />
            发群话术（自动填好名单）
          </span>
          <ChevronDown className={`w-4 h-4 transition-transform ${showScripts ? 'rotate-180' : ''}`} style={{ color: 'var(--text-muted)' }} />
        </button>

        {showScripts && (
          <div className="mt-3 space-y-2.5">
            {templates.map((tpl) => {
              const editing = editingScript === tpl.id;
              const body = scriptDraft[tpl.id] ?? tpl.body;
              return (
                <div key={tpl.id} className="rounded-xl p-3 border" style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-surface-3)' }}>
                  <div className="flex items-center justify-between mb-1.5 gap-2">
                    <span className="text-[11px] font-extrabold">{tpl.title}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          if (editing) {
                            setEditingScript('');
                          } else {
                            setScriptDraft((p) => (p[tpl.id] ? p : { ...p, [tpl.id]: tpl.body }));
                            setEditingScript(tpl.id);
                          }
                        }}
                        className="text-[11px] font-bold flex items-center gap-1"
                        style={{ color: editing ? 'var(--plus)' : 'var(--text-muted)' }}
                      >
                        {editing ? <Check className="w-3 h-3" /> : <Pencil className="w-3 h-3" />}
                        {editing ? '完成' : '修改'}
                      </button>
                      {editing && scriptDraft[tpl.id] && (
                        <button
                          onClick={() => setScriptDraft((p) => { const n = { ...p }; delete n[tpl.id]; return n; })}
                          className="text-[10px] font-bold flex items-center gap-1"
                          style={{ color: 'var(--text-muted)' }}
                          title="恢复默认话术"
                        >
                          <RotateCcw className="w-3 h-3" />
                          还原
                        </button>
                      )}
                      <button
                        onClick={() => copyTpl(tpl.id, tpl.body)}
                        className="text-[11px] font-bold flex items-center gap-1"
                        style={{ color: copiedId === tpl.id ? 'var(--plus)' : 'var(--gold-hi)' }}
                      >
                        {copiedId === tpl.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {copiedId === tpl.id ? '已复制' : '复制'}
                      </button>
                    </div>
                  </div>
                  {editing ? (
                    <textarea
                      rows={6}
                      value={body}
                      onChange={(e) => setScriptDraft((p) => ({ ...p, [tpl.id]: e.target.value }))}
                      className="w-full rounded-lg p-2 text-[11px] leading-relaxed outline-none font-sans resize-y"
                      style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                  ) : (
                    <pre className="text-[11px] leading-relaxed whitespace-pre-wrap font-sans m-0" style={{ color: 'var(--text-secondary)' }}>
                      {body}
                    </pre>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
