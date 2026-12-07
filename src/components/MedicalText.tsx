import React, { useMemo } from 'react';
import type { GlossaryTerm } from '../types';
import { BUILTIN_MEDICAL_GLOSSARY } from '../data/medicalGlossary';
import { EGYPTIAN_TRADE_DRUGS } from '../data/egyptianDrugs';

interface MedicalTextProps {
  text: string;
  extraGlossary?: GlossaryTerm[];
  onSelectTerm: (term: GlossaryTerm) => void;
  highlightDrugs?: boolean;
  className?: string;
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
 * 1) Medical terms & English abbreviations -> tappable cyan tokens opening the Glossary Bottom Sheet
 * 2) Egyptian trade-name drugs (when highlightDrugs is true) -> clean emerald Rx pill badges
 */
export const MedicalText: React.FC<MedicalTextProps> = ({
  text,
  extraGlossary,
  onSelectTerm,
  highlightDrugs = true,
  className,
}) => {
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
        // Glossary terms take priority so tappable medical terms always remain tappable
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
          return <React.Fragment key={i}>{seg}</React.Fragment>;
        }
        if (seg.kind === 'drug') {
          return (
            <span
              key={i}
              dir="ltr"
              className="inline-flex items-center gap-1 mx-0.5 px-2 py-[1px] rounded-full bg-emerald-500/15 dark:bg-emerald-400/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/35 font-semibold text-[0.92em] align-baseline"
              title="اسم تجاري / دواء متداول في مصر"
            >
              <span className="text-[9px] font-extrabold uppercase tracking-tight text-emerald-600 dark:text-emerald-300 opacity-85">
                Rx
              </span>
              <span>{seg.raw}</span>
            </span>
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
            className="inline-flex items-baseline mx-0.5 px-1.5 py-[1px] rounded-lg bg-cyan-500/15 dark:bg-cyan-400/15 text-cyan-800 dark:text-cyan-200 font-semibold border-b border-dashed border-cyan-500/60 hover:bg-cyan-500/25 active:scale-95 transition-all cursor-pointer"
            title={`${seg.entry.term} — اضغط للشرح`}
          >
            {seg.raw}
          </button>
        );
      })}
    </span>
  );
};
