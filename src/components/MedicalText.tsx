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
  plainInline?: boolean;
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
    // 2) Comparisons / equations including spaced ranges e.g. pH < 7.3, HCO3 < 15 - 18, = 2.9 mEq/L, >= 90/60 mmHg
    '(?:[A-Za-z][A-Za-z0-9+\\-/.]*\\s*)?(?:<=|>=|<>|<|>|≤|≥|=)\\s*\\d+(?:[.,/]\\d+)?(?:\\s*[–-]\\s*\\d+(?:[.,/]\\d+)?)?(?:\\s*[A-Za-z/%°]+(?:\\/[A-Za-z0-9]+)*)?',
    // 3) Numeric ranges with optional Latin units e.g. 70 - 140 mg/dL, 3.5 - 5.2 mEq/L, 15 mg/kg/dose, 0.9%, 18G
    '\\d+(?:[.,/]\\d+)?\\s*[–-]\\s*\\d+(?:[.,/]\\d+)?(?:\\s*(?:%|°[CF]?|[A-Za-z]+(?:\\/[A-Za-z0-9]+)*))?',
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
  | { kind: 'drug'; raw: string }
  | { kind: 'ltr_group'; token: { kind: 'term'; raw: string; entry: GlossaryTerm } | { kind: 'drug'; raw: string }; prefix: string; suffix: string };

const LEADING_COMPARISON_RE =
  /^\s*(?:<=|>=|<>|<|>|≤|≥|=)\s*\d+(?:[.,/]\d+)?(?:\s*[–-]\s*\d+(?:[.,/]\d+)?)?(?:\s*[A-Za-z/%°]+(?:\/[A-Za-z0-9]+)*)?/;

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
  plainInline = false,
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

    // Group any Glossary/Drug token with an adjacent comparison (e.g. `pH < 7.0`, `K+ = 2.9 mEq/L`)
    // and matching parentheses `(pH < 7.0)` / `(DKA)` into a single isolated LTR unit so RTL never reverses `<` or `>`.
    const grouped: Segment[] = [];
    for (let idx = 0; idx < parts.length; idx++) {
      const cur = parts[idx];
      if (typeof cur !== 'string' && (cur.kind === 'term' || cur.kind === 'drug')) {
        let prefix = '';
        let suffix = '';
        const prev = grouped[grouped.length - 1];
        const next = parts[idx + 1];
        let nextStr = typeof next === 'string' ? next : null;

        if (nextStr) {
          const cmpMatch = LEADING_COMPARISON_RE.exec(nextStr);
          if (cmpMatch) {
            suffix += cmpMatch[0];
            nextStr = nextStr.slice(cmpMatch[0].length);
          }
        }

        if (typeof prev === 'string' && prev.endsWith('(') && nextStr !== null && nextStr.startsWith(')')) {
          prefix = '(';
          suffix += ')';
          grouped[grouped.length - 1] = prev.slice(0, -1);
          nextStr = nextStr.slice(1);
        }

        if (suffix || prefix) {
          if (nextStr !== null) {
            parts[idx + 1] = nextStr;
          }
          grouped.push({ kind: 'ltr_group', token: cur, prefix, suffix });
          continue;
        }
      }
      grouped.push(cur);
    }

    return grouped;
  }, [text, regex, lookupMap, drugSet]);

  const renderTokenButton = (
    tok: { kind: 'term'; raw: string; entry: GlossaryTerm } | { kind: 'drug'; raw: string },
    key: React.Key
  ) => {
    if (tok.kind === 'drug') {
      if (plainInline) {
        return (
          <button
            key={key}
            type="button"
            data-sound="term"
            onClick={(e) => {
              e.stopPropagation();
              handleDrugTap(tok.raw);
            }}
            dir="ltr"
            style={{ unicodeBidi: 'isolate' }}
            className="inline font-normal text-inherit hover:text-emerald-600 dark:hover:text-emerald-300 underline decoration-dotted decoration-emerald-500/35 underline-offset-4 transition-colors cursor-pointer"
            title={`${tok.raw} — اضغط لفحص الأمان والبدائل`}
          >
            {tok.raw}
          </button>
        );
      }
      return (
        <button
          key={key}
          type="button"
          data-sound="term"
          onClick={(e) => {
            e.stopPropagation();
            handleDrugTap(tok.raw);
          }}
          dir="ltr"
          style={{ unicodeBidi: 'isolate' }}
          className={
            onDarkHero
              ? 'inline-flex items-baseline gap-0.5 mx-0.5 px-1.5 py-[0.5px] rounded-md bg-white/20 text-white font-semibold text-[0.93em] hover:bg-white/30 active:scale-95 transition cursor-pointer'
              : 'inline-flex items-baseline gap-0.5 mx-0.5 px-1.5 py-[0.5px] rounded-md bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-300 font-semibold text-[0.93em] hover:bg-emerald-500/20 active:scale-95 transition cursor-pointer'
          }
          title={`${tok.raw} — اضغط لفحص الأمان والبدائل الاقتصادية`}
        >
          <span className="text-[9px] font-bold opacity-75">Rx</span>
          <span>{tok.raw}</span>
        </button>
      );
    }
    if (plainInline) {
      return (
        <button
          key={key}
          type="button"
          data-sound="term"
          onClick={(e) => {
            e.stopPropagation();
            onSelectTerm(tok.entry);
          }}
          dir="ltr"
          style={{ unicodeBidi: 'isolate' }}
          className="inline font-normal text-inherit hover:text-sky-600 dark:hover:text-sky-300 underline decoration-dotted decoration-slate-400/45 dark:decoration-slate-500/50 underline-offset-4 transition-colors cursor-pointer"
          title={`${tok.entry.term} — اضغط للشرح`}
        >
          {tok.raw}
        </button>
      );
    }
    return (
      <button
        key={key}
        type="button"
        data-sound="term"
        onClick={(e) => {
          e.stopPropagation();
          onSelectTerm(tok.entry);
        }}
        dir="ltr"
        style={{ unicodeBidi: 'isolate' }}
        className={
          onDarkHero
            ? 'inline mx-0.5 px-1.5 py-[0.5px] rounded bg-white/20 text-white font-semibold underline decoration-dotted decoration-white/75 underline-offset-4 hover:bg-white/30 active:opacity-80 transition cursor-pointer'
            : 'inline mx-0.5 px-1 rounded bg-cyan-500/10 dark:bg-cyan-400/10 text-cyan-700 dark:text-cyan-300 font-medium underline decoration-dotted decoration-cyan-500/60 underline-offset-4 hover:bg-cyan-500/20 active:opacity-80 transition cursor-pointer'
        }
        title={`${tok.entry.term} — اضغط للشرح`}
      >
        {tok.raw}
      </button>
    );
  };

  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (typeof seg === 'string') {
          return <React.Fragment key={i}>{renderBidiSafePlainText(seg, `s${i}`)}</React.Fragment>;
        }
        if (seg.kind === 'ltr_group') {
          return (
            <span key={i} dir="ltr" style={{ unicodeBidi: 'isolate' }} className="inline">
              {seg.prefix}
              {renderTokenButton(seg.token, `g${i}`)}
              {seg.suffix}
            </span>
          );
        }
        return renderTokenButton(seg, i);
      })}
    </span>
  );
};
