import React from 'react';
import { ArrowRight, BarChart3, BookMarked, CalendarDays, MessageSquareHeart } from 'lucide-react';
import { useCamp } from '../lib/store';

const ITEMS = [
  { id: 'calendar' as const, icon: CalendarDays, title: '作战月历', desc: '看整个月的排课、大课红线和周目标' },
  { id: 'declaration' as const, icon: BookMarked, title: '特种兵宣言', desc: '晨读提词器，15 句逐句背' },
  { id: 'reflections' as const, icon: MessageSquareHeart, title: '感想与卡点墙', desc: '写复盘、抛卡点、看战友怎么解' },
  { id: 'stats' as const, icon: BarChart3, title: '战绩与韧性', desc: '热力图、排行榜、自己的长期曲线' },
];

/**
 * 更多页 · 把"复盘类"功能收在这里，避免打开就被数据淹没
 */
export const MoreView: React.FC = () => {
  const { setActiveTab } = useCamp();

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <div>
        <h2 className="text-base font-black">更多</h2>
        <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
          今天的学习不在这里，这里是想复盘的时候才点进来
        </div>
      </div>

      <div className="space-y-2.5">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="w-full text-left rounded-2xl px-4 py-3.5 border flex items-center gap-3 transition-all hover:border-[var(--gold)]"
              style={{ background: 'var(--bg-surface-3)', borderColor: 'var(--border-subtle)' }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'var(--gold-bg)', color: 'var(--gold-hi)' }}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-extrabold truncate">{item.title}</div>
                <div className="text-[11px] mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                  {item.desc}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            </button>
          );
        })}
      </div>
    </div>
  );
};
