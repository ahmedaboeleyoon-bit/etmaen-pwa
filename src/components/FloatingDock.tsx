import React from 'react';
import { Layers, LayoutGrid, Settings, Sun } from 'lucide-react';
import type { SoundType, TabId } from '../types';
import { useApp } from '../context/AppContext';
import { SnowDrift } from './SnowDrift';

const DOCK_ITEMS: Array<{
  id: TabId;
  label: string;
  sound: SoundType;
  Icon: React.FC<{ className?: string }>;
}> = [
  { id: 'today', label: 'اليوم', sound: 'dock-today', Icon: Sun },
  { id: 'ask', label: 'أدواتي', sound: 'dock-ask', Icon: LayoutGrid },
  { id: 'review', label: 'المراجعة', sound: 'dock-review', Icon: Layers },
  { id: 'settings', label: 'الإعدادات', sound: 'dock-settings', Icon: Settings },
];

export const FloatingDock: React.FC = () => {
  const { activeTab, setActiveTab, setActiveTool, prefs, dueReviews, isPremiumUnlocked } = useApp();
  const dueCount = isPremiumUnlocked ? dueReviews.length : 0;
  const activeIndex = Math.max(
    0,
    DOCK_ITEMS.findIndex((item) => item.id === activeTab)
  );

  return (
    <>
      {/* Smooth Bottom Fade Vignette so scrolling cards melt seamlessly behind the dock */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 inset-x-0 h-28 pointer-events-none z-20 bg-gradient-to-t from-[#e8f1fa] via-[#e8f1fa]/75 to-transparent dark:from-[#060f1d] dark:via-[#060f1d]/80 dark:to-transparent"
      />

      <nav
        aria-label="التنقل الرئيسي"
        className="fixed bottom-0 inset-x-0 z-30 pointer-events-none px-4 safe-bottom"
      >
        <div className="max-w-sm mx-auto pb-2 pointer-events-auto">
          <div className="ios-pill-dock px-2 py-1.5">
            {/* Organic SVG snowdrift resting naturally on top of the floating frosted-glass dock */}
            <SnowDrift enabled={prefs.snowEnabled} variant="dock" />

            <div className="relative grid grid-cols-4 gap-1 z-10">
              {/* Sliding Spring Glass Pill Indicator (RTL-aligned using right offset) */}
              <div
                aria-hidden="true"
                style={{
                  width: 'calc(25% - 4px)',
                  right: `calc(${activeIndex * 25}% + 2px)`,
                }}
                className="pointer-events-none absolute top-0 bottom-0 rounded-full bg-gradient-to-b from-cyan-500/20 to-sky-500/25 dark:from-cyan-400/25 dark:to-sky-500/20 border border-cyan-400/35 dark:border-cyan-300/25 shadow-inner transition-[right] duration-300 ease-[cubic-bezier(0.34,1.45,0.64,1)]"
              />

              {DOCK_ITEMS.map(({ id, label, sound, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    data-sound={sound}
                    onClick={() => {
                      if (id === 'ask' && activeTab === 'ask') {
                        setActiveTool('hub');
                      }
                      setActiveTab(id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative z-10 flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-full transition-colors duration-200 active:scale-95 ${
                      isActive
                        ? 'text-cyan-800 dark:text-cyan-200'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="relative">
                      <Icon
                        className={`w-5 h-5 transition-transform duration-200 ${
                          isActive ? 'scale-110 stroke-[2.3]' : 'stroke-[1.9]'
                        }`}
                      />
                      {id === 'review' && dueCount > 0 && (
                        <span className="absolute -top-1.5 -left-2 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                          {dueCount}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[11px] leading-tight ${
                        isActive ? 'font-bold' : 'font-medium'
                      }`}
                    >
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
