import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { useLanguage } from './i18n';
import { SnowCanvas } from './components/SnowCanvas';
import { LiquidGlassDefs } from './components/LiquidGlassDefs';
import { Header } from './components/Header';
import { FloatingDock } from './components/FloatingDock';
import { TodayTab } from './components/TodayTab';
import { GlossaryBottomSheet } from './components/GlossaryBottomSheet';
import { DrugSafetyBottomSheet } from './components/DrugSafetyBottomSheet';
import { WelcomeReassuranceSplash } from './components/WelcomeReassuranceSplash';
import { AlarmRingingModal } from './components/AlarmRingingModal';
import { DynamicToast } from './components/DynamicToast';
import { TabSkeleton } from './components/SkeletonCards';

const AskTab = lazy(() =>
  import('./components/AskTab').then((m) => ({ default: m.AskTab }))
);
const ReviewTab = lazy(() =>
  import('./components/ReviewTab').then((m) => ({ default: m.ReviewTab }))
);
const SettingsTab = lazy(() =>
  import('./components/SettingsTab').then((m) => ({ default: m.SettingsTab }))
);
const OnboardingModal = lazy(() =>
  import('./components/OnboardingModal').then((m) => ({ default: m.OnboardingModal }))
);
const SharedChatPage = lazy(() =>
  import('./components/SharedChatPage').then((m) => ({ default: m.SharedChatPage }))
);

function extractShareTokenFromPath(): string | null {
  if (typeof window === 'undefined') return null;
  const m = window.location.pathname.match(/^\/share\/([a-zA-Z0-9-]+)\/?$/);
  return m?.[1] || null;
}

const TabFallback: React.FC = () => <TabSkeleton />;

const EtmaenShell: React.FC = () => {
  const { dir } = useLanguage();
  const {
    activeTab,
    activeTool,
    openTool,
    prefs,
    activeGlossaryTerm,
    closeGlossaryTerm,
    activeDrug,
    activeDrugContext,
    closeDrugSheet,
    isAnyModalOpen,
    alarmRinging,
    stopAlarmAndOpenToday,
    snoozeAlarmFiveMinutes,
  } = useApp();

  const [shareToken, setShareToken] = useState<string | null>(() => extractShareTokenFromPath());

  useEffect(() => {
    const onPop = () => setShareToken(extractShareTokenFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const handleExitShareToAskMe = useCallback(() => {
    try {
      window.history.pushState({}, '', '/');
    } catch {
      // ignore
    }
    setShareToken(null);
    openTool('gemini');
  }, [openTool]);

  const isFocusedClinicalChat = !shareToken && activeTab === 'ask' && activeTool === 'gemini';
  const isFocusedRxReader = !shareToken && activeTab === 'ask' && activeTool === 'rx';

  // Idle-warm the 3 secondary tab JS chunks (never touches the 4.5MB drug JSON) so tab switching is 0ms instant
  useEffect(() => {
    const warmTabs = () => {
      void import('./components/AskTab').catch(() => {});
      void import('./components/ReviewTab').catch(() => {});
      void import('./components/SettingsTab').catch(() => {});
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(warmTabs, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(warmTabs, 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      dir={dir}
      className={`relative min-h-[100dvh] overflow-x-clip ${
        isFocusedClinicalChat || isFocusedRxReader || shareToken
          ? 'bg-[#F8FAFC] dark:bg-[#0F172A] etmaen-focused-surface'
          : ''
      }`}
    >
      {/* Hoist cascade layer order ahead of React 19 precedence="default" Liquid Glass styles */}
      <style href="etmaen-layer-order" precedence="reset">
        {'@layer properties, theme, base, components, app-components, utilities;'}
      </style>

      {/* Shared hidden SVG optical definitions for Apple Liquid Glass */}
      <LiquidGlassDefs />

      {/* Layer z-0: Realistic Canvas 2D hexagonal snowfall (disabled behind focused clinical chat, Rx reader, and shared view for distraction-free reading) */}
      <SnowCanvas
        enabled={prefs.snowEnabled && !isFocusedClinicalChat && !isFocusedRxReader && !shareToken}
        paused={isAnyModalOpen}
        darkMode={prefs.theme !== 'light'}
      />

      {/* Public Read-Only Shared Chat View (/share/[share_token]) */}
      {shareToken ? (
        <Suspense fallback={<TabFallback />}>
          <SharedChatPage shareToken={shareToken} onTryAskMe={handleExitShareToAskMe} />
        </Suspense>
      ) : (
        <>
          {/* Layer z-10+: All readable UI content sits cleanly above snowfall */}
          <div className="relative z-10 min-h-[100dvh] flex flex-col">
            <Header />

            <main
              className={`flex-1 w-full mx-auto px-4 pt-2 ${
                isFocusedClinicalChat
                  ? 'max-w-[740px] lg:max-w-[1060px] pb-6'
                  : isFocusedRxReader
                    ? 'max-w-[680px] pb-32'
                    : 'max-w-md pb-32'
              }`}
            >
              {activeTab === 'today' && <TodayTab />}
              {activeTab !== 'today' && (
                <Suspense fallback={<TabFallback />}>
                  {activeTab === 'ask' && <AskTab />}
                  {activeTab === 'review' && <ReviewTab />}
                  {activeTab === 'settings' && <SettingsTab />}
                </Suspense>
              )}
            </main>
          </div>

          {/* Floating Frosted-Glass Pill Dock (Hidden inside focused full-height Ask Me chat so fixed composer has full bottom room) */}
          {!isFocusedClinicalChat && <FloatingDock />}

          {/* Daily Welcome Reassurance Splash (manual close, 1 message/day) */}
          <WelcomeReassuranceSplash />

          {/* First-Time 3-Step Onboarding Modal (Only after Welcome Splash finishes) */}
          <Suspense fallback={null}>
            <OnboardingModal />
          </Suspense>

          {/* Full-Screen Loud In-App Alarm Ringing Modal */}
          <AlarmRingingModal
            open={alarmRinging}
            alarmTime={prefs.alarmTime}
            onStopAndStudy={stopAlarmAndOpenToday}
            onSnooze={snoozeAlarmFiveMinutes}
          />
        </>
      )}

      {/* Interactive Medical Glossary Bottom Sheet */}
      <GlossaryBottomSheet term={activeGlossaryTerm} onClose={closeGlossaryTerm} />

      {/* Interactive Drug Safety & Egyptian Economic Alternatives Bottom Sheet */}
      <DrugSafetyBottomSheet
        drug={activeDrug}
        contextText={activeDrugContext ?? undefined}
        onClose={closeDrugSheet}
      />

      {/* Apple Dynamic Island Floating Glass Toast */}
      <DynamicToast />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <EtmaenShell />
    </AppProvider>
  );
};

export default App;
