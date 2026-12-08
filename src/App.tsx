import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { SnowCanvas } from './components/SnowCanvas';
import { Header } from './components/Header';
import { FloatingDock } from './components/FloatingDock';
import { TodayTab } from './components/TodayTab';
import { AskTab } from './components/AskTab';
import { ReviewTab } from './components/ReviewTab';
import { SettingsTab } from './components/SettingsTab';
import { GlossaryBottomSheet } from './components/GlossaryBottomSheet';
import { DrugSafetyBottomSheet } from './components/DrugSafetyBottomSheet';
import { WelcomeReassuranceSplash } from './components/WelcomeReassuranceSplash';
import { AlarmRingingModal } from './components/AlarmRingingModal';

const EtmaenShell: React.FC = () => {
  const {
    activeTab,
    prefs,
    activeGlossaryTerm,
    closeGlossaryTerm,
    activeDrug,
    closeDrugSheet,
    alarmRinging,
    stopAlarmAndOpenToday,
    snoozeAlarmFiveMinutes,
  } = useApp();

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Layer z-0: Realistic Canvas 2D hexagonal snowfall behind all cards */}
      <SnowCanvas enabled={prefs.snowEnabled} darkMode={prefs.theme === 'dark'} />

      {/* Layer z-10+: All readable UI content sits cleanly above snowfall */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 w-full max-w-md mx-auto px-4 pt-2 pb-32">
          {activeTab === 'today' && <TodayTab />}
          {activeTab === 'ask' && <AskTab />}
          {activeTab === 'review' && <ReviewTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </main>
      </div>

      {/* Floating Frosted-Glass Pill Dock (4 icons only) */}
      <FloatingDock />

      {/* Interactive Medical Glossary Bottom Sheet */}
      <GlossaryBottomSheet term={activeGlossaryTerm} onClose={closeGlossaryTerm} />

      {/* Interactive Drug Safety & Egyptian Economic Alternatives Bottom Sheet */}
      <DrugSafetyBottomSheet drug={activeDrug} onClose={closeDrugSheet} />

      {/* 5-Second Welcome Reassurance Splash */}
      <WelcomeReassuranceSplash />

      {/* Full-Screen Loud In-App Alarm Ringing Modal */}
      <AlarmRingingModal
        open={alarmRinging}
        alarmTime={prefs.alarmTime}
        onStopAndStudy={stopAlarmAndOpenToday}
        onSnooze={snoozeAlarmFiveMinutes}
      />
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
