import React, { useMemo, useState } from 'react';
import { Check, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../i18n';
import type {
  ChatMessageRecord,
  ClarificationAnswerSelection,
  ClarificationQuestionItem,
  GeneralMedicalAnswer,
} from '../types';

interface ClarificationCardProps {
  message: ChatMessageRecord;
  answer: GeneralMedicalAnswer;
  disabled?: boolean;
  readOnly?: boolean;
  onSubmit?: (
    messageId: string,
    selections: ClarificationAnswerSelection[],
    summaryLabels: string[]
  ) => void;
  onSkip?: (messageId: string) => void;
}

const NONE_OPTION_RE = /^(?:لا\s*توجد|لا\s*يوجد|بدون|none\b|no\s+)/i;

function formatCustomInputValue(q: ClarificationQuestionItem, raw: string, isEn: boolean): string {
  const clean = raw.trim();
  if (!clean) return '';
  if (/وزن|weight/i.test(q.label) && /^\d+(?:[.,]\d+)?$/.test(clean)) {
    return `${clean.replace(',', '.')} ${isEn ? 'kg' : 'كجم'}`;
  }
  return clean;
}

function formatSummaryChip(q: ClarificationQuestionItem, val: string, isEn: boolean): string {
  if (/^(?:لا\s*توجد|none)$/i.test(val) && /علامات\s*خطر|خطورة|red\s*flag/i.test(q.label)) {
    return isEn ? 'No red flags' : 'لا توجد علامات خطرة';
  }
  return val;
}

export const ClarificationCard: React.FC<ClarificationCardProps> = ({
  message,
  answer,
  disabled = false,
  readOnly = false,
  onSubmit,
  onSkip,
}) => {
  const { isEn, t } = useLanguage();
  const questions = answer.questions || [];
  const status = answer.clarification_status || 'pending';

  const initialSelections = useMemo(() => {
    const pills: Record<string, string[]> = {};
    const inputs: Record<string, string> = {};
    for (const saved of answer.clarification_answers || []) {
      const q = questions.find((item) => item.id === saved.id);
      if (!q || !saved.value) continue;
      if (q.type === 'multi_select') {
        pills[q.id] = saved.value.split(/[،,]/).map((s) => s.trim()).filter(Boolean);
      } else if (q.type === 'pills_with_input' && !q.options.includes(saved.value)) {
        inputs[q.id] = saved.value;
      } else {
        pills[q.id] = [saved.value];
      }
    }
    return { pills, inputs };
  }, [answer.clarification_answers, questions]);

  const [selectedMap, setSelectedMap] = useState<Record<string, string[]>>(initialSelections.pills);
  const [inputMap, setInputMap] = useState<Record<string, string>>(initialSelections.inputs);

  // Collapsed read-only summary strip after submission or skip
  if (status === 'submitted' || status === 'skipped' || readOnly) {
    const summaryItems = answer.clarification_summary || [];
    if (status === 'submitted' && summaryItems.length > 0) {
      return (
        <div
          data-response-type="clarification_summary"
          className="rounded-xl bg-[#F8FAFC] dark:bg-[#1E293B]/75 border border-[#E2E8F0] dark:border-[#334155] px-3.5 py-2 text-[12.5px] text-[#475569] dark:text-[#94A3B8] leading-[1.65] flex items-start gap-2 animate-fade-in"
        >
          <Check
            className="w-3.5 h-3.5 text-[#334155] dark:text-[#CBD5E1] shrink-0 mt-1"
            aria-hidden="true"
          />
          <div dir="auto" className="min-w-0">
            <span className={`font-semibold text-[#0F172A] dark:text-[#F1F5F9] ${isEn ? 'mr-1.5' : 'ml-1.5'}`}>
              {t('البيانات المحددة:', 'Selected details:')}
            </span>
            <span>{summaryItems.join(' • ')}</span>
          </div>
        </div>
      );
    }

    return (
      <div
        data-response-type="clarification_summary"
        className="rounded-xl bg-[#F8FAFC] dark:bg-[#1E293B]/50 border border-[#E2E8F0] dark:border-[#334155] px-3.5 py-1.5 text-[12px] text-[#64748B] dark:text-[#94A3B8] animate-fade-in"
      >
        {t(
          'تم التخطي — عرض خطة عامة بناءً على المعطيات المتاحة',
          'Skipped — showing a general plan based on available details'
        )}
      </div>
    );
  }

  const handleToggleOption = (q: ClarificationQuestionItem, option: string) => {
    if (disabled) return;
    if (q.type === 'multi_select') {
      setSelectedMap((prev) => {
        const curr = prev[q.id] || [];
        const isAlreadySelected = curr.includes(option);
        if (isAlreadySelected) {
          return { ...prev, [q.id]: curr.filter((o) => o !== option) };
        }
        // Exclusive none-option behavior for clean ER triage UX
        if (NONE_OPTION_RE.test(option)) {
          return { ...prev, [q.id]: [option] };
        }
        return {
          ...prev,
          [q.id]: [...curr.filter((o) => !NONE_OPTION_RE.test(o)), option],
        };
      });
      return;
    }

    // single_select or pills_with_input pill tap
    setSelectedMap((prev) => {
      const curr = prev[q.id] || [];
      const next = curr[0] === option ? [] : [option];
      return { ...prev, [q.id]: next };
    });
    if (q.type === 'pills_with_input') {
      setInputMap((prev) => ({ ...prev, [q.id]: '' }));
    }
  };

  const handleInputChange = (q: ClarificationQuestionItem, value: string) => {
    if (disabled) return;
    setInputMap((prev) => ({ ...prev, [q.id]: value }));
    if (value.trim()) {
      setSelectedMap((prev) => ({ ...prev, [q.id]: [] }));
    }
  };

  const hasAnySelection = questions.some(
    (q) => (selectedMap[q.id]?.length || 0) > 0 || Boolean(inputMap[q.id]?.trim())
  );

  const handleConfirmSubmit = () => {
    if (disabled || !hasAnySelection) return;
    const selections: ClarificationAnswerSelection[] = [];
    const summaryLabels: string[] = [];

    for (const q of questions) {
      const customVal = formatCustomInputValue(q, inputMap[q.id] || '', isEn);
      const picked = selectedMap[q.id] || [];

      if (q.type === 'pills_with_input' && customVal) {
        selections.push({ id: q.id, label: q.label, value: customVal });
        summaryLabels.push(formatSummaryChip(q, customVal, isEn));
      } else if (picked.length > 0) {
        const joined = picked.join(isEn ? ', ' : '، ');
        selections.push({ id: q.id, label: q.label, value: joined });
        summaryLabels.push(formatSummaryChip(q, joined, isEn));
      }
    }

    if (selections.length === 0) return;
    onSubmit?.(message.id, selections, summaryLabels);
  };

  return (
    <section
      data-response-type="clarification_card"
      aria-label={t('توضيح بيانات الحالة', 'Clarify case details')}
      className="rounded-2xl bg-white dark:bg-[#1E293B] border border-[#E2E8F0] dark:border-[#334155] p-4 space-y-4 shadow-xs animate-fade-in"
    >
      {/* Header */}
      <div className="flex items-start gap-2">
        <SlidersHorizontal
          className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p
          dir="auto"
          className="text-[14px] font-bold text-[#0F172A] dark:text-[#F1F5F9] leading-[1.6]"
        >
          {answer.intro ||
            t(
              'لتدقيق الجرعة والخطة بأعلى دقة، حدد التالي:',
              'To tailor the dose & plan accurately, please specify:'
            )}
        </p>
      </div>

      {/* High-Impact Clinical Questions (Max 3) */}
      <div className="space-y-4">
        {questions.slice(0, 3).map((q) => {
          const picked = selectedMap[q.id] || [];
          const customInput = inputMap[q.id] || '';

          return (
            <div key={q.id} className="space-y-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  dir="auto"
                  className="text-[13px] font-semibold text-[#334155] dark:text-[#CBD5E1]"
                >
                  {q.label}
                </span>
                {q.type === 'multi_select' && (
                  <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {t('(اختيار متعدد)', '(Multi-select)')}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {q.options.map((option) => {
                  const isSelected = picked.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      data-sound="soft-tap"
                      disabled={disabled}
                      aria-pressed={isSelected}
                      onClick={() => handleToggleOption(q, option)}
                      className={`px-3 py-1.5 rounded-full text-[12.5px] border transition-colors cursor-pointer disabled:opacity-50 ${
                        isSelected
                          ? 'bg-[#0F172A] dark:bg-[#F1F5F9] border-[#0F172A] dark:border-[#F1F5F9] text-white dark:text-[#0F172A] font-semibold'
                          : 'bg-[#F8FAFC] dark:bg-[#0F172A] border-[#E2E8F0] dark:border-[#334155] text-[#334155] dark:text-[#CBD5E1] hover:border-[#94A3B8] dark:hover:border-[#64748B] font-medium'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {q.type === 'pills_with_input' && (
                <div className="pt-0.5">
                  <input
                    type="text"
                    inputMode={
                      /وزن|سكر|rbs|weight|glucose/i.test(q.label) &&
                      !/ضغط|bp|blood\s*pressure/i.test(q.label)
                        ? 'decimal'
                        : 'text'
                    }
                    disabled={disabled}
                    value={customInput}
                    onChange={(e) => handleInputChange(q, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && hasAnySelection && !disabled) {
                        e.preventDefault();
                        handleConfirmSubmit();
                      }
                    }}
                    placeholder={
                      q.input_placeholder ||
                      t('أو اكتب القيمة الدقيقة...', 'Or enter exact value...')
                    }
                    aria-label={q.label}
                    className="w-full sm:max-w-[260px] rounded-xl bg-[#F8FAFC] dark:bg-[#0F172A] border border-[#CBD5E1] dark:border-[#475569] px-3 py-1.5 text-[12.5px] text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#475569] dark:focus:border-[#94A3B8] transition-colors"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Action Row */}
      <div className="pt-2 border-t border-[#E2E8F0]/80 dark:border-[#334155]/80 flex items-center justify-between gap-2 flex-wrap">
        <button
          type="button"
          data-sound="soft-tap"
          disabled={disabled || !hasAnySelection}
          onClick={handleConfirmSubmit}
          className="px-4 py-2 rounded-xl bg-[#0F172A] dark:bg-[#F1F5F9] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed text-white dark:text-[#0F172A] text-[13px] font-bold transition-opacity cursor-pointer"
        >
          {t('تأكيد وعرض الخطة الدقيقة', 'Confirm & Show Tailored Plan')}
        </button>

        <button
          type="button"
          data-sound="soft-tap"
          disabled={disabled}
          onClick={() => onSkip?.(message.id)}
          className="px-2 py-1.5 text-[12.5px] font-medium text-[#64748B] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F1F5F9] hover:underline underline-offset-4 transition-colors cursor-pointer disabled:opacity-50"
        >
          {t('تخطي وجاوب بشكل عام', 'Skip & answer generally')}
        </button>
      </div>
    </section>
  );
};
