import React from 'react';
import { Layers, LayoutGrid, Settings, Sun, type LucideIcon } from 'lucide-react';
import type { SoundType, TabId } from '../types';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';
import { SnowDrift } from './SnowDrift';
import { GlassLens } from '@/components/liquid-glass';

const DOCK_ITEMS: Array<{
  id: TabId;
  labelAr: string;
  labelEn: string;
  sound: SoundType;
  Icon: LucideIcon;
}> = [
  { id: 'today', labelAr: 'اليوم', labelEn: 'Today', sound: 'dock-today', Icon: Sun },
  { id: 'ask', labelAr: 'أدواتي', labelEn: 'Tools', sound: 'dock-ask', Icon: LayoutGrid },
  { id: 'review', labelAr: 'المراجعة', labelEn: 'Review', sound: 'dock-review', Icon: Layers },
  { id: 'settings', labelAr: 'الإعدادات', labelEn: 'Settings', sound: 'dock-settings', Icon: Settings },
];

export const FloatingDock: React.FC = () => {
  const { activeTab, setActiveTab, setActiveTool, prefs, dueReviews, isPremiumUnlocked } = useApp();
  const { isEn, dir, t } = useLanguage();
  const dueCount = isPremiumUnlocked ? dueReviews.length : 0;
  const liquidEnabled = prefs.liquidGlass !== false;
  const activeIndex = Math.max(
    0,
    DOCK_ITEMS.findIndex((item) => item.id === activeTab)
  );

  return (
    <>
      {/* Smooth Bottom Fade Vignette so scrolling cards melt seamlessly behind the Liquid Glass dock */}
      <div
        aria-hidden="true"
        className="fixed bottom-0 inset-x-0 h-32 pointer-events-none z-20 lg-bottom-vignette"
      />

      <nav
        aria-label={t('التنقل الرئيسي', 'Main navigation')}
        className="fixed bottom-0 inset-x-0 z-30 pointer-events-none px-4 safe-bottom"
      >
        <div className="max-w-sm mx-auto pb-2 pointer-events-auto">
          <div className="lg-dock px-2 py-1.5">
            {/* Organic SVG snowdrift resting naturally on top of the Apple Liquid Glass dock */}
            <SnowDrift enabled={prefs.snowEnabled} variant="dock" />

            <div
              role="radiogroup"
              aria-label={t('أقسام التطبيق', 'App sections')}
              data-glass-host={liquidEnabled ? '' : undefined}
              className="relative isolate grid grid-cols-4 gap-1 z-10"
            >
              {/* Official WebGL2 Traveling Optical Magnifying Lens (or CSS fallback when Liquid Glass is OFF) */}
              {liquidEnabled ? (
                <GlassLens key={dir} value={activeTab} orientation="horizontal" />
              ) : (
                <div
                  aria-hidden="true"
                  style={
                    isEn
                      ? {
                          width: 'calc((100% - 12px) / 4)',
                          left: '0px',
                          transform: `translate3d(calc(${activeIndex} * (100% + 4px)), 0, 0)`,
                        }
                      : {
                          width: 'calc((100% - 12px) / 4)',
                          right: '0px',
                          transform: `translate3d(calc(-${activeIndex} * (100% + 4px)), 0, 0)`,
                        }
                  }
                  className="pointer-events-none absolute top-0 bottom-0 rounded-full lg-dock-lens"
                />
              )}

              {DOCK_ITEMS.map(({ id, labelAr, labelEn, sound, Icon }) => {
                const isActive = activeTab === id;
                const label = t(labelAr, labelEn);
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    data-sound={sound}
                    onClick={() => {
                      if (id === 'ask' && activeTab === 'ask') {
                        setActiveTool('hub');
                      }
                      setActiveTab(id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative min-h-[50px] flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-full transition-colors duration-150 ease-out [[data-glass-moving]_&]:transition-none outline-none select-none active:scale-95 ${
                      isActive
                        ? 'text-sky-700 dark:text-sky-200 [[data-glass-traveling]_&]:text-slate-500 dark:[[data-glass-traveling]_&]:text-slate-400'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {liquidEnabled && isActive && (
                      <span
                        aria-hidden="true"
                        data-glass-highlight=""
                        className="absolute inset-0 rounded-full bg-white/92 dark:bg-[#163055]/92 ring-1 ring-inset ring-white/95 dark:ring-sky-300/20 shadow-[0_2px_10px_-3px_rgba(15,23,42,0.14)] [[data-glass-moving]_&]:opacity-0"
                      />
                    )}

                    <div className="relative z-20">
                      <Icon
                        aria-hidden={true}
                        className={`w-5 h-5 transition-transform duration-150 ease-out ${
                          isActive ? 'scale-105 stroke-[2.3]' : 'stroke-[1.9]'
                        }`}
                      />
                      {id === 'review' && dueCount > 0 && (
                        <span className="absolute -top-1.5 -end-2 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm tabular-nums">
                          {dueCount}
                        </span>
                      )}
                    </div>
                    <span
                      className={`relative z-20 text-[11px] leading-tight ${
                        isActive ? 'font-extrabold' : 'font-semibold'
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
