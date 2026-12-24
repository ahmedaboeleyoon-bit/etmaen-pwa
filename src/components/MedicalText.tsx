import React, { useMemo } from 'react';
import type { GlossaryTerm } from '../types';
import { BUILTIN_MEDICAL_GLOSSARY } from '../data/medicalGlossary';
import { EGYPTIAN_TRADE_DRUGS } from '../data/egyptianDrugs';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../i18n';

interface MedicalTextProps {
  text: string;
  extraGlossary?: GlossaryTerm[];
  onSelectTerm: (term: GlossaryTerm) => void;
  onSelectDrug?: (drugName: string, contextText?: string) => void;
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

/**
 * Matches genuine LTR spans inside Arabic medical text WITHOUT hijacking standalone
 * Arabic-context comparisons (`= 40`, `≥ 20 أسبوعاً`, `عمر > 50 سنة`), so Unicode Bidi
 * mirrors Arabic inequalities naturally while keeping English doses/equations intact.
 */
const BIDI_SAFE_LTR_REGEX = new RegExp(
  [
    // 1) Parenthesized pure Latin/numeric phrases with no Arabic inside e.g. (DKA), (pH < 7.0), (1g / 10ml)
    '\\((?=[^()\\u0600-\\u06FF]*[A-Za-z0-9])[^()\\u0600-\\u06FF]+\\)',
    // 2) Equations/comparisons WITH an explicit Latin or numeric+unit LHS e.g. pH < 7.3, SpO2 < 92%, 4g = 40 mL, BP >= 160/110 mmHg
    '(?:[A-Za-z][A-Za-z0-9+\\-/.]*|\\d+(?:[.,/]\\d+)?\\s*(?:%|°[CF]?|[A-Za-z]+(?:\\/[A-Za-z0-9]+)*))\\s*(?:<=|>=|<>|<|>|≤|≥|=)\\s*\\d+(?:[.,/]\\d+)?(?:\\s*[–-]\\s*\\d+(?:[.,/]\\d+)?)?(?:\\s*(?:%|°[CF]?|[A-Za-z]+(?:\\/[A-Za-z0-9]+)*))?(?:\\s+[A-Za-z][A-Za-z0-9+/\\-°\']*)*',
    // 3) Numeric ranges (with optional Latin units & trailing schedule e.g. 10–20, 70–140 mg/dL, 1–2 g/hr)
    '\\d+(?:[.,/]\\d+)?\\s*[–-]\\s*\\d+(?:[.,/]\\d+)?(?:\\s*(?:%|°[CF]?|[A-Za-z]+(?:\\/[A-Za-z0-9]+)*))?(?:\\s*(?:\\/|per)\\s*\\d*(?:\\s*[A-Za-z]+))?(?:\\s+[A-Za-z][A-Za-z0-9+/\\-°\']*)*',
    // 4) Number + unit / concentration / ratio + optional multi-word Latin continuation e.g. 500 mg q8h, 0.9% NaCl, 200 mg / 5 mL, 18G
    '\\d+(?:[.,/]\\d+)?(?:%|\\s*°[CF]?|\\s*[A-Za-z]+(?:\\/[A-Za-z0-9]+)*)(?:\\s*\\/\\s*\\d+(?:[.,/]\\d+)?\\s*[A-Za-z]+)?(?:\\s+[A-Za-z][A-Za-z0-9+/\\-°\']*)*',
    // 5) Blood pressure / fraction ratios e.g. 160/110, 90/60 mmHg
    '\\d+\\/\\d+(?:\\s*[A-Za-z/%]+)?',
    // 6) Multi-word Latin medical phrases + embedded doses e.g. Augmentin 1g BID, Acyclovir 10 mg/kg IV q8h
    '[A-Za-z][A-Za-z0-9+/\\-°\']*(?:(?:\\s+|\\s*[/\\-:+]\\s*)(?:[A-Za-z][A-Za-z0-9+/\\-°\']*|\\d+(?:[.,/]\\d+)?(?:\\s*[–-]\\s*\\d+(?:[.,/]\\d+)?)?(?:%|°[CF]?|[A-Za-z]+(?:\\/[A-Za-z0-9]+)*)?))*',
  ].join('|'),
  'g'
);

function renderBidiSafePlainText(chunk: string, keyPrefix: string, isEn: boolean): React.ReactNode {
  if (!chunk || isEn || !/[A-Za-z/%°–-]/.test(chunk)) {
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
        className="inline"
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

/**
 * Extracts a focused ~80-char context window centered around a tapped drug token
 * so the drug resolver sees its exact strength (`1g`, `250mg/5ml`, `15mg/5ml`, `0.1%`, `8mg/2ml`)
 * and route/form cues (`IV`, `IM`, `شراب`, `نقط`, `eye drops`, `Forte`) without bleeding across distant drugs.
 */
function extractDrugContextSnippet(fullText: string, matchStart: number, matchEnd: number): string {
  const beforeStart = Math.max(0, matchStart - 28);
  const afterEnd = Math.min(fullText.length, matchEnd + 64);
  return fullText.slice(beforeStart, afterEnd).replace(/\s+/g, ' ').trim();
}

type TokenNode =
  | { kind: 'term'; raw: string; entry: GlossaryTerm }
  | { kind: 'drug'; raw: string; contextText: string };

type Segment =
  | string
  | TokenNode
  | { kind: 'ltr_run'; items: Array<string | TokenNode> };

interface CompiledMatcher {
  lookupMap: Map<string, GlossaryTerm>;
  strictUpperTokens: Set<string>;
  drugSet: Set<string>;
  regex: RegExp | null;
}

const SHORT_ALL_CAPS_ACRONYM_RE = /^[A-Z]{2,4}$/;

function compileMatcher(highlightDrugs: boolean, extraGlossary?: GlossaryTerm[]): CompiledMatcher {
  const map = new Map<string, GlossaryTerm>();
  const strictUpperTokens = new Set<string>();
  const registerEntry = (item: GlossaryTerm) => {
    const cleanTerm = item.term.trim();
    const lower = cleanTerm.toLowerCase();
    map.set(lower, item);
    if (SHORT_ALL_CAPS_ACRONYM_RE.test(cleanTerm)) {
      strictUpperTokens.add(lower);
    }
    if (Array.isArray(item.aliases)) {
      for (const alias of item.aliases) {
        const cleanAlias = alias.trim();
        if (cleanAlias.length >= 2) {
          const aliasLow = cleanAlias.toLowerCase();
          if (!map.has(aliasLow)) {
            map.set(aliasLow, item);
            if (SHORT_ALL_CAPS_ACRONYM_RE.test(cleanAlias)) {
              strictUpperTokens.add(aliasLow);
            }
          }
        }
      }
    }
  };

  for (const item of BUILTIN_MEDICAL_GLOSSARY) {
    registerEntry(item);
  }
  if (extraGlossary) {
    for (const item of extraGlossary) {
      if (typeof item?.term === 'string' && item.term.trim()) {
        const lower = item.term.trim().toLowerCase();
        const existing = map.get(lower);
        // Preserve rich built-in clinicalNote if an LLM extra item omitted it
        registerEntry({
          ...item,
          term: item.term.trim(),
          clinicalNote: item.clinicalNote?.trim() || existing?.clinicalNote || '',
        });
      }
    }
  }

  const drugs = new Set<string>();
  const allTokens = new Set<string>();

  for (const [tokenKey, item] of map.entries()) {
    const clean = tokenKey.trim();
    if (clean.length >= 2) {
      allTokens.add(clean === item.term.trim().toLowerCase() ? item.term.trim() : clean);
    }
  }

  if (highlightDrugs) {
    for (const d of EGYPTIAN_TRADE_DRUGS) {
      const lower = d.toLowerCase();
      if (!map.has(lower)) {
        drugs.add(lower);
        allTokens.add(d);
      }
    }
  }

  // Sort strictly longest-first so multi-word brands (`Predsol Forte`, `Augmentin ES-600`,
  // `Concor Plus`, `Atorvastatin`, `Performa`) ALWAYS match before shorter prefixes (`Predsol`, `Ator`).
  const sortedTokens = Array.from(allTokens).sort((a, b) => b.length - a.length);
  if (sortedTokens.length === 0) {
    return { lookupMap: map, strictUpperTokens, drugSet: drugs, regex: null };
  }

  const pattern = sortedTokens.map(escapeRegExp).join('|');
  const regex = new RegExp(`(?<![A-Za-z0-9])(${pattern})(?![A-Za-z0-9])`, 'gi');
  return { lookupMap: map, strictUpperTokens, drugSet: drugs, regex };
}

// Module-level cached base matchers so <MedicalText> never recompiles tokens per mount
const BASE_MATCHER_WITH_DRUGS = compileMatcher(true);
const BASE_MATCHER_NO_DRUGS = compileMatcher(false);

const TRAILING_LTR_HEAD_RE =
  /(?:[A-Za-z0-9][A-Za-z0-9+/\-°'.]*)(?:\s+(?:[A-Za-z0-9][A-Za-z0-9+/\-°'.]*|[–-]))*(?:\s+|[\s/:+\-–]+)$/;

const LEADING_LTR_TAIL_RE =
  /^(?:\s*(?:<=|>=|<>|<|>|≤|≥|=)\s*\d+(?:[.,/]\d+)?(?:\s*[–-]\s*\d+(?:[.,/]\d+)?)?(?:\s*(?:%|°[CF]?|[A-Za-z]+(?:\/[A-Za-z0-9]+)*))?|\s*(?:[/:+\-–]\s*)?(?:\d+(?:[.,/]\d+)?(?:\s*[–-]\s*\d+(?:[.,/]\d+)?)?(?:\s*(?:%|°[CF]?|[A-Za-z]+(?:\/[A-Za-z0-9]+)*))|[A-Za-z][A-Za-z0-9+/\-°']*))+/;

const PURE_NON_ARABIC_BRIDGE_RE = /^[\sA-Za-z0-9.,/:+\-–%°'=<>≤≥]+$/;

/**
 * Automatically detects:
 * 1) Medical terms & English abbreviations -> tappable tokens opening the Glossary Bottom Sheet
 * 2) Egyptian trade-name & generic drugs -> tappable Rx tokens opening the Drug Safety & Exact Alternatives sheet
 *    (passing both the matched drug name AND surrounding ~80-char context snippet for exact SKU resolution)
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
  const { isEn, t } = useLanguage();
  const handleDrugTap = (onSelectDrug || openDrugByName) as (
    drugName: string,
    contextText?: string
  ) => void;

  const hasValidExtra = Boolean(
    extraGlossary && extraGlossary.some((g) => typeof g?.term === 'string' && g.term.trim().length >= 2)
  );

  const { lookupMap, strictUpperTokens, drugSet, regex } = useMemo(() => {
    if (!hasValidExtra) {
      return highlightDrugs ? BASE_MATCHER_WITH_DRUGS : BASE_MATCHER_NO_DRUGS;
    }
    return compileMatcher(highlightDrugs, extraGlossary);
  }, [hasValidExtra, extraGlossary, highlightDrugs]);

  const segments = useMemo<Segment[]>(() => {
    if (!regex || !text) return [text];
    const parts: Array<string | TokenNode> = [];
    let lastIndex = 0;
    const localRegex = new RegExp(regex.source, regex.flags);
    let match: RegExpExecArray | null;

    while ((match = localRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      const matchedRaw = match[0];
      const lower = matchedRaw.toLowerCase();
      const entry = lookupMap.get(lower);
      const isStrictUpperMiss =
        Boolean(entry) &&
        strictUpperTokens.has(lower) &&
        matchedRaw !== matchedRaw.toUpperCase();
      if (entry && !isStrictUpperMiss) {
        parts.push({ kind: 'term', raw: matchedRaw, entry });
      } else if (drugSet.has(lower)) {
        const contextText = extractDrugContextSnippet(text, match.index, localRegex.lastIndex);
        parts.push({ kind: 'drug', raw: matchedRaw, contextText });
      } else {
        parts.push(matchedRaw);
      }
      lastIndex = localRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }

    // In English LTR mode, the whole flow is already LTR — no need to wrap runs in extra Bidi isolates!
    if (isEn) {
      return parts;
    }

    // In Arabic RTL mode, coalesce contiguous LTR runs (glossary/drug tokens + adjacent English words,
    // doses, comparisons, and matching parentheses with no Arabic inside) into ONE dir="ltr" isolate
    // so expressions like `Augmentin 1g BID`, `pH < 7.0`, and `(DKA - Diabetic Ketoacidosis)` never reverse.
    const grouped: Segment[] = [];
    let i = 0;
    while (i < parts.length) {
      const cur = parts[i];
      if (typeof cur === 'string') {
        grouped.push(cur);
        i++;
        continue;
      }

      const runItems: Array<string | TokenNode> = [cur];
      // Absorb any immediately preceding Latin/numeric prefix (e.g. "Acute " before "GAS" in "(Acute GAS Tonsillopharyngitis)")
      const prevHeadCandidate = grouped[grouped.length - 1];
      if (typeof prevHeadCandidate === 'string') {
        const headMatch = TRAILING_LTR_HEAD_RE.exec(prevHeadCandidate);
        if (headMatch && headMatch[0].trim().length > 0 && /[A-Za-z]/.test(headMatch[0])) {
          const splitIdx = prevHeadCandidate.length - headMatch[0].length;
          grouped[grouped.length - 1] = prevHeadCandidate.slice(0, splitIdx);
          runItems.unshift(headMatch[0]);
        }
      }
      let j = i + 1;

      while (j < parts.length) {
        const next = parts[j];
        if (typeof next !== 'string') {
          runItems.push(next);
          j++;
          continue;
        }
        // If `next` bridges to another token with purely non-Arabic Latin/dose punctuation, absorb it
        if (
          j + 1 < parts.length &&
          typeof parts[j + 1] !== 'string' &&
          PURE_NON_ARABIC_BRIDGE_RE.test(next)
        ) {
          runItems.push(next);
          runItems.push(parts[j + 1]);
          j += 2;
          continue;
        }
        // Otherwise check if `next` begins with an English dose/comparison tail attached to the run
        const tail = LEADING_LTR_TAIL_RE.exec(next);
        if (tail && tail[0].trim().length > 0) {
          runItems.push(tail[0]);
          const remainder = next.slice(tail[0].length);
          parts[j] = remainder;
          if (!remainder) j++;
        }
        break;
      }

      // Absorb matching outer parentheses if immediately surrounding the entire LTR run
      const prevSeg = grouped[grouped.length - 1];
      const nextSeg = j < parts.length ? parts[j] : null;
      if (
        typeof prevSeg === 'string' &&
        prevSeg.endsWith('(') &&
        typeof nextSeg === 'string' &&
        nextSeg.startsWith(')')
      ) {
        grouped[grouped.length - 1] = prevSeg.slice(0, -1);
        runItems.unshift('(');
        runItems.push(')');
        parts[j] = nextSeg.slice(1);
        if (!parts[j]) j++;
      }

      if (runItems.length === 1 && typeof runItems[0] !== 'string') {
        grouped.push(runItems[0]);
      } else {
        grouped.push({ kind: 'ltr_run', items: runItems });
      }
      i = j;
    }

    return grouped;
  }, [text, regex, lookupMap, strictUpperTokens, drugSet, isEn]);

  const renderTokenButton = (tok: TokenNode, key: React.Key) => {
    const bidiProps = isEn ? {} : { dir: 'ltr' as const, style: { unicodeBidi: 'isolate' as const } };

    if (tok.kind === 'drug') {
      return (
        <button
          key={key}
          type="button"
          data-sound="term"
          onClick={(e) => {
            e.stopPropagation();
            handleDrugTap(tok.raw, tok.contextText);
          }}
          {...bidiProps}
          className={
            onDarkHero
              ? 'inline font-medium text-emerald-200 underline decoration-dotted decoration-emerald-200/90 underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer'
              : 'inline font-medium text-emerald-700 dark:text-emerald-400 underline decoration-dotted decoration-emerald-600/85 dark:decoration-emerald-400/85 underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer'
          }
          title={t(
            `${tok.raw} — اضغط لفحص الأمان والبدائل بنفس التركيز`,
            `${tok.raw} — Tap for safety & exact-strength alternatives`
          )}
        >
          {tok.raw}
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
          {...bidiProps}
          className="inline text-inherit underline decoration-dotted decoration-black/80 dark:decoration-slate-200/80 underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer"
          title={t(`${tok.entry.term} — اضغط للشرح`, `${tok.entry.term} — Tap for definition`)}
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
        {...bidiProps}
        className={
          onDarkHero
            ? 'inline text-inherit underline decoration-dotted decoration-white/80 underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer'
            : 'inline text-inherit underline decoration-dotted decoration-black/80 dark:decoration-slate-200/80 underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer'
        }
        title={t(`${tok.entry.term} — اضغط للشرح`, `${tok.entry.term} — Tap for definition`)}
      >
        {tok.raw}
      </button>
    );
  };

  return (
    <span className={className}>
      {segments.map((seg, i) => {
        if (typeof seg === 'string') {
          return (
            <React.Fragment key={i}>{renderBidiSafePlainText(seg, `s${i}`, isEn)}</React.Fragment>
          );
        }
        if (seg.kind === 'ltr_run') {
          return (
            <span key={i} dir="ltr" style={{ unicodeBidi: 'isolate' }} className="inline">
              {seg.items.map((item, j) =>
                typeof item === 'string' ? (
                  <React.Fragment key={`t${j}`}>{item}</React.Fragment>
                ) : (
                  renderTokenButton(item, `b${j}`)
                )
              )}
            </span>
          );
        }
        return renderTokenButton(seg, i);
      })}
    </span>
  );
};
