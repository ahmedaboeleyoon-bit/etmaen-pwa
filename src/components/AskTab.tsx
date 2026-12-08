import React, { useState } from 'react';
import {
  BookOpen,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileText,
  Loader2,
  MessageSquareHeart,
  Search,
  Send,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SnowDrift } from './SnowDrift';
import { PaywallGate } from './PaywallGate';
import { TopicStudyModal } from './TopicStudyModal';
import { LabEcgReaderView } from './LabEcgReaderView';
import { OsceSimulatorView } from './OsceSimulatorView';
import { RxTemplatesView } from './RxTemplatesView';
import { ProceduresLibraryView } from './ProceduresLibraryView';
import { GEMINI_MODEL, generateOrFetchTopic } from '../lib/gemini';
import { ROTATIONS, type Topic } from '../types';

type AskToolId = 'gemini' | 'reader' | 'osce' | 'rx' | 'procedures';

const ASK_TOOLS: Array<{
  id: AskToolId;
  label: string;
  Icon: React.FC<{ className?: string }>;
}> = [
  { id: 'gemini', label: 'اسأل Gemini', Icon: Sparkles },
  { id: 'reader', label: 'تحاليل و ECG', Icon: Camera },
  { id: 'osce', label: 'محاكي OSCE', Icon: MessageSquareHeart },
  { id: 'rx', label: 'روشتات (40)', Icon: FileText },
  { id: 'procedures', label: 'مهارات الإيد', Icon: ClipboardCheck },
];

const QUICK_SUGGESTIONS = [
  'Hypertensive Emergency',
  'Hyperkalemia',
  'Anaphylaxis',
  'Upper GI Bleeding (UGIB)',
  'Febrile Seizures',
  'Postpartum Hemorrhage (PPH)',
];

export const AskTab: React.FC = () => {
  const {
    prefs,
    topics,
    addOrUpdateTopic,
    isPremiumUnlocked,
    profile,
    srsList,
  } = useApp();

  const [activeTool, setActiveTool] = useState<AskToolId>('gemini');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cacheNotice, setCacheNotice] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const [filterText, setFilterText] = useState('');

  if (!isPremiumUnlocked) {
    return <PaywallGate featureName="اسألني (Gemini)" />;
  }

  const runQuery = async (rawInput: string) => {
    const q = rawInput.trim();
    if (!q || loading) return;

    setLoading(true);
    setError(null);
    setCacheNotice(null);

    try {
      const result = await generateOrFetchTopic({
        query: q,
        rotation: prefs.currentRotation,
        existingLocalTopics: topics,
        userId: profile.isLocalGuest ? undefined : profile.id,
      });

      addOrUpdateTopic(result.topic);
      setActiveTopic(result.topic);
      setQuery('');

      if (result.fromCache === 'local') {
        setCacheNotice('تم استرجاع الموضوع فوراً من الذاكرة المحلية (أوفلاين) بدون إعادة توليد.');
      } else if (result.fromCache === 'supabase') {
        setCacheNotice('تم استرجاع الموضوع من مكتبة Supabase وحفظه على جهازك للعمل أوفلاين.');
      } else {
        setCacheNotice(
          `تم توليد الموضوع بنجاح عبر ${GEMINI_MODEL} وحفظه في جهازك و Supabase للعمل أوفلاين في الاستقبال!`
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء توليد الموضوع.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runQuery(query);
  };

  const filteredTopics = topics.filter((t) => {
    if (!filterText.trim()) return true;
    const f = filterText.trim().toLowerCase();
    return t.title.toLowerCase().includes(f) || t.summary.toLowerCase().includes(f);
  });

  const srsTopicIds = new Set(srsList.map((s) => s.topicId));

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Clinical Toolkit Pill Selector (Wraps cleanly in 2 rows on mobile; keeps Floating Dock strictly 4 tabs) */}
      <div className="flex flex-wrap gap-1.5">
        {ASK_TOOLS.map(({ id, label, Icon }) => {
          const isActive = activeTool === id;
          return (
            <button
              key={id}
              type="button"
              data-sound="soft-tap"
              onClick={() => setActiveTool(id)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 inline-flex items-center gap-1.5 transition active:scale-95 ${
                isActive
                  ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
                  : 'bg-white/75 dark:bg-slate-800/75 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {activeTool === 'reader' && <LabEcgReaderView />}
      {activeTool === 'osce' && <OsceSimulatorView />}
      {activeTool === 'rx' && <RxTemplatesView />}
      {activeTool === 'procedures' && <ProceduresLibraryView />}

      {activeTool === 'gemini' && (
        <>
          {/* Ask Gemini Card */}
      <section className="ios-card p-5 overflow-visible">
        <SnowDrift enabled={prefs.snowEnabled} seed={0} />

        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/25 border border-cyan-400/35 flex items-center justify-center text-cyan-700 dark:text-cyan-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                اسألني عن أي حالة في الاستقبال
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                مدعوم بـ <code dir="ltr" className="font-semibold text-cyan-700 dark:text-cyan-300">{GEMINI_MODEL}</code> • يُحفظ تلقائياً أوفلاين
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="مثلاً: Hyperkalemia أو أزمة ربو أو تسمم حمل..."
              disabled={loading}
              className="w-full rounded-2xl bg-slate-50/90 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700/80 pr-4 pl-12 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              data-sound="soft-tap"
              aria-label="إرسال"
              className="absolute left-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-gradient-to-l from-cyan-600 to-sky-600 text-white flex items-center justify-center disabled:opacity-40 active:scale-95 transition shadow-sm"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </button>
          </div>

          {/* Quick suggestions */}
          <div className="flex flex-wrap gap-1.5">
            {QUICK_SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                disabled={loading}
                data-sound="soft-tap"
                onClick={() => runQuery(s)}
                dir="ltr"
                className="text-[11px] font-medium px-2.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 hover:bg-cyan-500/15 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/60 transition active:scale-95"
              >
                {s}
              </button>
            ))}
          </div>
        </form>

        {loading && (
          <div className="mt-3 rounded-2xl bg-cyan-50/90 dark:bg-cyan-950/40 border border-cyan-200/70 dark:border-cyan-800/50 p-3.5 flex items-center gap-3 text-xs text-cyan-900 dark:text-cyan-200">
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>
              جاري تجهيز الـ 4 كروت + الحالات الإكلينيكية + مراحل المراجعة + قاموس الاختصارات بصيغة JSON...
            </span>
          </div>
        )}

        {cacheNotice && (
          <div className="mt-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-3 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{cacheNotice}</span>
          </div>
        )}

        {error && (
          <div className="mt-3 rounded-2xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2 leading-6">
            <WifiOff className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </section>

      {/* Cached Offline & Saved Topics Library (Quiet clean list) */}
      <div>
        <div className="flex items-center justify-between gap-2 px-2 mb-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
            <Database className="w-3.5 h-3.5 text-cyan-500" />
            <span>المكتبة المحفوظة أوفلاين ({topics.length})</span>
          </div>
        </div>

        <section className="ios-card-quiet p-3.5 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="ابحث داخل المواضيع المحفوظة..."
              className="w-full rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800 pr-10 pl-3 py-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>

          <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
            {filteredTopics.map((topic) => {
              const rot = ROTATIONS.find((r) => r.id === topic.rotation);
              const inSrs = srsTopicIds.has(topic.id);
              return (
                <button
                  key={topic.id}
                  type="button"
                  data-sound="card-nav"
                  onClick={() => setActiveTopic(topic)}
                  className="w-full text-right py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 hover:opacity-90 active:scale-[0.99] transition"
                >
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold text-slate-400 flex items-center gap-1.5 mb-0.5">
                      <span className="text-cyan-700 dark:text-cyan-300">{rot?.shortLabel || 'عام'}</span>
                      {inSrs && <span>· في المراجعة</span>}
                      {topic.source === 'gemini' && <span>· Gemini</span>}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug truncate">
                      {topic.title}
                    </h4>
                  </div>
                  <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <TopicStudyModal topic={activeTopic} onClose={() => setActiveTopic(null)} />
        </>
      )}
    </div>
  );
};
