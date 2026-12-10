import React, { useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Camera,
  CheckCircle2,
  FlaskConical,
  ImagePlus,
  Loader2,
  ShieldAlert,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import type { LabEcgAnalysis } from '../types';
import { analyzeLabOrEcgImage } from '../lib/gemini';
import { useApp } from '../context/AppContext';
import { MedicalText } from './MedicalText';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';

/**
 * Compresses image on client side via Canvas before sending to Gemini Vision
 * so it uploads fast even on weak Egyptian hospital mobile data.
 */
async function compressImageToBase64(file: File): Promise<{ base64: string; mimeType: string; previewUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('تعذر قراءة الصورة.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('تنسيق الصورة غير مدعوم.'));
      img.onload = () => {
        const maxDim = 1024;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('تعذر معالجة الصورة.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        const base64 = dataUrl.split(',')[1] || '';
        resolve({ base64, mimeType: 'image/jpeg', previewUrl: dataUrl });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const LabEcgReaderView: React.FC = () => {
  const { prefs, openGlossaryTerm } = useApp();
  const liquidEnabled = prefs.liquidGlass !== false;
  const [scanType, setScanType] = useState<'lab' | 'ecg'>('lab');
  const [clinicalContext, setClinicalContext] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageData, setImageData] = useState<{ base64: string; mimeType: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LabEcgAnalysis | null>(null);

  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const galleryInputRef = useRef<HTMLInputElement | null>(null);

  const onSelectFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setResult(null);
    try {
      const compressed = await compressImageToBase64(file);
      setPreviewUrl(compressed.previewUrl);
      setImageData({ base64: compressed.base64, mimeType: compressed.mimeType });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء تجهيز الصورة.');
    } finally {
      e.target.value = '';
    }
  };

  const handleAnalyze = async () => {
    if (!imageData || loading) return;
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeLabOrEcgImage({
        imageBase64: imageData.base64,
        mimeType: imageData.mimeType,
        scanType,
        clinicalContext,
      });
      setResult(analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر تحليل الصورة، حاول مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const statusBadge = (status: LabEcgAnalysis['abnormalValues'][0]['status']) => {
    switch (status) {
      case 'critical':
        return { text: 'حرج جداً', cls: 'bg-rose-500 text-white' };
      case 'high':
        return { text: 'مرتفع ↑', cls: 'bg-amber-500/20 text-amber-800 dark:text-amber-200' };
      case 'low':
        return { text: 'منخفض ↓', cls: 'bg-sky-500/20 text-sky-800 dark:text-sky-200' };
      default:
        return { text: 'طبيعي ✓', cls: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' };
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Coming Soon Banner */}
      <div className="lg-card-quiet ios-card-amber rounded-[22px] px-4 py-3 flex items-center justify-between gap-2.5 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <span className="font-semibold text-slate-800 dark:text-slate-100 leading-5">
            قراءة التحاليل ورسم القلب بالكاميرا — جاري تجهيزها للتشغيل الكامل قريباً.
          </span>
        </div>
        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-400/35 shrink-0">
          سيتوفر قريباً
        </span>
      </div>

      {/* Privacy Warning Banner */}
      <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-amber-900 dark:text-amber-200">
        <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
        <span>
          <strong>للخصوصية الطبية:</strong> غطِّ اسم المريض ورقمه القومي قبل تصوير ورقة التحليل أو رسم القلب.
        </span>
      </div>

      {/* Main Upload & Type Selector Card */}
      <section className="ios-card-quiet p-4 space-y-3.5">
        {liquidEnabled ? (
          <GlassTabs
            aria-label="نوع الفحص"
            size="md"
            value={scanType}
            onValueChange={setScanType}
            highlightClassName={
              scanType === 'lab'
                ? 'bg-cyan-500/22 dark:bg-cyan-500/32 ring-1 ring-inset ring-cyan-500/45'
                : 'bg-violet-500/22 dark:bg-violet-500/32 ring-1 ring-inset ring-violet-500/45'
            }
            className="w-full [&_button]:flex-1"
            options={[
              {
                value: 'lab',
                label: (
                  <span className={scanType === 'lab' ? 'text-cyan-800 dark:text-cyan-100' : ''}>
                    تحليل معملي (Lab)
                  </span>
                ),
                icon: <FlaskConical className="text-cyan-600 dark:text-cyan-300" aria-hidden="true" />,
              },
              {
                value: 'ecg',
                label: (
                  <span className={scanType === 'ecg' ? 'text-violet-800 dark:text-violet-100' : ''}>
                    رسم قلب (ECG)
                  </span>
                ),
                icon: <Activity className="text-violet-600 dark:text-violet-300" aria-hidden="true" />,
              },
            ]}
          />
        ) : (
          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-slate-100 dark:bg-slate-900/70">
            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setScanType('lab')}
              className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                scanType === 'lab'
                  ? 'bg-gradient-to-l from-cyan-600 to-sky-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <FlaskConical className="w-3.5 h-3.5" />
              <span>تحليل معملي (Lab)</span>
            </button>

            <button
              type="button"
              data-sound="soft-tap"
              onClick={() => setScanType('ecg')}
              className={`py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                scanType === 'ecg'
                  ? 'bg-gradient-to-l from-violet-600 to-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>رسم قلب (ECG)</span>
            </button>
          </div>
        )}

        {/* Hidden Camera & Gallery Inputs */}
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={onSelectFile}
          className="hidden"
        />
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          onChange={onSelectFile}
          className="hidden"
        />

        <div className="grid grid-cols-2 gap-2.5">
          {liquidEnabled ? (
            <>
              <GlassButton
                material="clear"
                size="md"
                icon={<Camera className="text-cyan-600 dark:text-cyan-400" aria-hidden="true" />}
                iconPosition="start"
                data-sound="soft-tap"
                onClick={() => cameraInputRef.current?.click()}
                className="w-full text-xs font-bold !px-3"
              >
                تصوير بالكاميرا
              </GlassButton>
              <GlassButton
                material="clear"
                size="md"
                icon={<ImagePlus className="text-indigo-500" aria-hidden="true" />}
                iconPosition="start"
                data-sound="soft-tap"
                onClick={() => galleryInputRef.current?.click()}
                className="w-full text-xs font-bold !px-3"
              >
                اختيار من الاستوديو
              </GlassButton>
            </>
          ) : (
            <>
              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => cameraInputRef.current?.click()}
                className="ios-btn-subtle py-3 text-xs border border-cyan-400/25"
              >
                <Camera className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>تصوير بالكاميرا</span>
              </button>

              <button
                type="button"
                data-sound="soft-tap"
                onClick={() => galleryInputRef.current?.click()}
                className="ios-btn-subtle py-3 text-xs"
              >
                <ImagePlus className="w-4 h-4 text-indigo-500" />
                <span>اختيار من الاستوديو</span>
              </button>
            </>
          )}
        </div>

        {previewUrl && (
          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-black/20">
            <img
              src={previewUrl}
              alt="معاينة التحليل أو رسم القلب"
              className="w-full max-h-52 object-contain mx-auto"
            />
          </div>
        )}

        <input
          type="text"
          value={clinicalContext}
          onChange={(e) => setClinicalContext(e.target.value)}
          placeholder="ملاحظة إكلينيكية اختيارية (مثلاً: شاب 25 سنة بنهجان وقيء)..."
          className="w-full rounded-2xl bg-slate-50 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-700/70 px-3.5 py-2.5 text-xs"
        />

        {liquidEnabled ? (
          <GlassButton
            material="tinted"
            size="lg"
            icon={
              loading ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles aria-hidden="true" />
              )
            }
            iconPosition="start"
            disabled={!imageData || loading}
            data-sound="card-nav"
            onClick={handleAnalyze}
            className="w-full bg-cyan-600 text-white text-sm font-bold disabled:opacity-45"
          >
            {loading ? 'جاري قراءة الصورة وتفسيرها...' : 'اقرأ وفسّر الصورة الآن'}
          </GlassButton>
        ) : (
          <button
            type="button"
            disabled={!imageData || loading}
            data-sound="card-nav"
            onClick={handleAnalyze}
            className="ios-btn-primary w-full py-3.5 text-sm disabled:opacity-45"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>جاري قراءة الصورة وتفسيرها...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>اقرأ وفسّر الصورة الآن</span>
              </>
            )}
          </button>
        )}

        {error && (
          <div className="rounded-xl bg-rose-500/15 border border-rose-400/30 p-3 text-xs text-rose-800 dark:text-rose-200 leading-6">
            {error}
          </div>
        )}
      </section>

      {/* Structured Clinical Interpretation Results */}
      {result && (
        <section className="ios-card p-5 space-y-4 animate-fade-in">
          <div>
            <div className="text-[11px] font-bold text-cyan-700 dark:text-cyan-300 flex items-center gap-1.5 mb-1">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>تفسير القراءة الإكلينيكية</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {result.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-6 mt-1">
              <MedicalText text={result.summary} onSelectTerm={openGlossaryTerm} />
            </p>
          </div>

          {result.abnormalValues.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                القيم والملاحظات المرصودة:
              </div>
              {result.abnormalValues.map((item, idx) => {
                const badge = statusBadge(item.status);
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-white/80 dark:bg-slate-900/65 border border-slate-200/75 dark:border-slate-800 p-3 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span dir="ltr" className="font-bold text-slate-900 dark:text-white">
                        {item.parameter}: {item.value}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badge.cls}`}>
                        {badge.text}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-5">
                      <MedicalText text={item.note} onSelectTerm={openGlossaryTerm} />
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {result.likelyCauses.length > 0 && (
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                أهم الأسباب المحتملة (DDx):
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-300 leading-6">
                {result.likelyCauses.map((c, idx) => (
                  <li key={idx}>
                    <MedicalText text={c} onSelectTerm={openGlossaryTerm} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.nextErSteps.length > 0 && (
            <div className="rounded-xl bg-emerald-50/85 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/40 p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>الخطوة الجاية في الاستقبال:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-700 dark:text-slate-200 leading-6">
                {result.nextErSteps.map((st, idx) => (
                  <li key={idx}>
                    <MedicalText text={st} onSelectTerm={openGlossaryTerm} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.redFlags.length > 0 && (
            <div className="rounded-xl bg-rose-50/85 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-800/40 p-3.5 space-y-1">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>علامات خطر (استدعِ النائب فوراً إذا وجدت):</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-rose-900 dark:text-rose-200 leading-6">
                {result.redFlags.map((rf, idx) => (
                  <li key={idx}>
                    <MedicalText text={rf} onSelectTerm={openGlossaryTerm} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
