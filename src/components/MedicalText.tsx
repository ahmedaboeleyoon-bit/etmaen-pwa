import React, { useMemo } from 'react';
import type { GlossaryTerm } from '../types';
import { BUILTIN_MEDICAL_GLOSSARY } from '../data/medicalGlossary';
import { EGYPTIAN_TRADE_DRUGS } from '../data/egyptianDrugs';
import { useApp } from '../context/AppContext';

interface MedicalTextProps {
  text: string;
  extraGlossary?: GlossaryTerm[];
  onSelectTerm: (term: GlossaryTerm) => void;
  onSelectDrug?: (drugName: string) => void;
  highlightDrugs?: boolean;
  onDarkHero?: boolean;
  className?: string;
}

export const Ltr: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <span dir="ltr" style={{ unicodeBidi: 'isolate' }} className={className}>
    {children}
  </span>
);

const BIDI_SAFE_LTR_REGEX = new RegExp(
  [
    // 1) Parenthesized Latin/numeric phrases with no Arabic inside e.g. (DKA), (pH < 7.0)
    '\\((?=[^()\\u0600-\\u06FF]*[A-Za-z0-9])[^()\\u0600-\\u06FF]+\\)',
    // 2) Comparisons / equations e.g. pH < 7.3, = 2.9 mEq/L, >= 90/60 mmHg
    '(?:[A-Za-z][A-Za-z0-9+\\-/.]*\\s*)?(?:<=|>=|<>|<|>|≤|≥|=)\\s*\\d+(?:[.,/–-]\\d+)?(?:\\s*[A-Za-z/%°]+(?:\\/[A-Za-z0-9]+)*)?',
    // 3) Blood-pressure/fraction ratios e.g. 90/60 mmHg or numbers with percentages/Latin units e.g. 15 mg/kg/dose, 0.9%, 18G
    '\\d+(?:[.,/–-]\\d+)*(?:%|\\s*°[CF]?|\\s+[A-Za-z]+(?:\\/[A-Za-z0-9]+)*|[A-Za-z]+(?:\\/[A-Za-z0-9]+)*)',
    '\\d+\\/\\d+(?:\\s*[A-Za-z/%]+)?',
    // 4) Standalone Latin medical words/acronyms (multi-word sequences kept together cleanly)
    '[A-Za-z][A-Za-z0-9+/\\-°\']*(?:\\s+[A-Za-z][A-Za-z0-9+/\\-°\']*)*',
  ].join('|'),
  'g'
);

function renderBidiSafePlainText(chunk: string, keyPrefix: string): React.ReactNode {
  if (!chunk || !/[A-Za-z<>=≤≥/]/.test(chunk)) {
    return chunk;
  }
  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  BIDI_SAFE_LTR_REGEX.lastIndex = 0;
  let m: RegExpExecArray | null;
  let count = 0;

  while ((m = BIDI_SAFE_LTR_REGEX.exec(chunk)) !== null) {
    if (m.index > lastIdx) {
      nodes.push(chunk.slice(lastIdx, m.index));
    }
    const token = m[0];
    nodes.push(
      <span
        key={`${keyPrefix}-b-${count++}`}
        dir="ltr"
        style={{ unicodeBidi: 'isolate' }}
        className="inline-block align-baseline"
      >
        {token}
      </span>
    );
    lastIdx = BIDI_SAFE_LTR_REGEX.lastIndex;
  }

  if (lastIdx < chunk.length) {
    nodes.push(chunk.slice(lastIdx));
  }
  return nodes;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

type Segment =
  | string
  | { kind: 'term'; raw: string; entry: GlossaryTerm }
  | { kind: 'drug'; raw: string };

/**
 * Automatically detects:
 * 1) Medical terms & English abbreviations -> tappable tokens opening the Glossary Bottom Sheet
 * 2) Egyptian trade-name drugs -> tappable Rx tokens opening the Drug Safety & Economic Alternatives sheet
 */
export const MedicalText: React.FC<MedicalTextProps> = ({
  text,
  extraGlossary,
  onSelectTerm,
  onSelectDrug,
  highlightDrugs = true,
  onDarkHero = false,
  className,
}) => {
  const { openDrugByName } = useApp();
  const handleDrugTap = onSelectDrug || openDrugByName;

  const { lookupMap, drugSet, regex } = useMemo(() => {
    const map = new Map<string, GlossaryTerm>();
    for (const item of BUILTIN_MEDICAL_GLOSSARY) {
      map.set(item.term.toLowerCase(), item);
    }
    if (extraGlossary) {
      for (const item of extraGlossary) {
        if (item?.term?.trim()) {
          map.set(item.term.trim().toLowerCase(), item);
        }
      }
    }

    const drugs = new Set<string>();
    const allTokens = new Set<string>();

    for (const item of map.values()) {
      const clean = item.term.trim();
      if (clean.length >= 2) allTokens.add(clean);
    }

    if (highlightDrugs) {
      for (const d of EGYPTIAN_TRADE_DRUGS) {
        const lower = d.toLowerCase();
        // Glossary terms take priority if identical
        if (!map.has(lower)) {
          drugs.add(lower);
          allTokens.add(d);
        }
      }
    }

    const sortedTokens = Array.from(allTokens).sort((a, b) => b.length - a.length);
    if (sortedTokens.length === 0) {
      return { lookupMap: map, drugSet: drugs, regex: null };
    }

    const pattern = sortedTokens.map(escapeRegExp).join('|');
    const builtRegex = new RegExp(`(?<![A-Za-z0-9])(${pattern})(?![A-Za-z0-9])`, 'gi');
    return { lookupMap: map, drugSet: drugs, regex: builtRegex };
  }, [extraGlossary, highlightDrugs]);

  const segments = useMemo<Segment[]>(() => {
    if (!regex || !text) return [text];
    const parts: Segment[] = [];
    let lastIndex = 0;
    regex.lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      const matchedRaw = match[0];
      const lower = matchedRaw.toLowerCase();
      const entry = lookupMap.get(lower);
      if (entry) {
        parts.push({ kind: 'term', raw: matchedRaw, entry });
      } else if (drugSet.has(lower)) {
        parts.push({ kind: 'drug', raw: matchedRaw });
      } else {
        parts.push(matchedRaw);
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }
    return parts;
  }, [text, regex, lookupMap, drugSet]);

  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (typeof seg === 'string') {
          return <React.Fragment key={i}>{renderBidiSafePlainText(seg, `s${i}`)}</React.Fragment>;
        }
        if (seg.kind === 'drug') {
          return (
            <button
              key={i}
              type="button"
              data-sound="term"
              onClick={(e) => {
                e.stopPropagation();
                handleDrugTap(seg.raw);
              }}
              dir="ltr"
              style={{ unicodeBidi: 'isolate' }}
              className={
                onDarkHero
                  ? 'inline-flex items-baseline gap-0.5 mx-0.5 px-1.5 py-[0.5px] rounded-md bg-white/20 text-white font-semibold text-[0.93em] hover:bg-white/30 active:scale-95 transition cursor-pointer'
                  : 'inline-flex items-baseline gap-0.5 mx-0.5 px-1.5 py-[0.5px] rounded-md bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-300 font-semibold text-[0.93em] hover:bg-emerald-500/20 active:scale-95 transition cursor-pointer'
              }
              title={`${seg.raw} — اضغط لفحص الأمان والبدائل الاقتصادية`}
            >
              <span className="text-[9px] font-bold opacity-75">Rx</span>
              <span>{seg.raw}</span>
            </button>
          );
        }
        return (
          <button
            key={i}
            type="button"
            data-sound="term"
            onClick={(e) => {
              e.stopPropagation();
              onSelectTerm(seg.entry);
            }}
            dir="ltr"
            style={{ unicodeBidi: 'isolate' }}
            className={
              onDarkHero
                ? 'inline mx-0.5 px-1.5 py-[0.5px] rounded bg-white/20 text-white font-semibold underline decoration-dotted decoration-white/75 underline-offset-4 hover:bg-white/30 active:opacity-80 transition cursor-pointer'
                : 'inline mx-0.5 px-1 rounded bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-700 dark:text-cyan-300 font-medium underline decoration-dotted decoration-cyan-500/60 underline-offset-4 hover:bg-cyan-500/20 active:opacity-80 transition cursor-pointer'
            }
            title={`${seg.entry.term} — اضغط للشرح`}
          >
            {seg.raw}
          </button>
        );
      })}
    </span>
  );
};
