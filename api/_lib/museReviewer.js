// Optional Secondary Clinical Peer-Reviewer powered by Meta's Muse Ember (muse-ember-1.1).
// Role: STRICT PEER-REVIEWER ONLY — NEVER generates primary answers and NEVER replaces gemini-4-hydrogen.
// Non-blocking: skips cleanly if MUSE_EMBER_API_KEY is unset, billing is inactive (HTTP 402), or request times out.

import { safeParseJsonText } from './museEmberClient.js';

const META_CHAT_COMPLETIONS_URL = 'https://api.meta.ai/v1/chat/completions';
const MUSE_EMBER_MODEL = 'muse-ember-1.1';
const REVIEW_TIMEOUT_MS = 5500;

/**
 * Runs a fast clinical peer-review pass on gemini-4-hydrogen's structured draft answer.
 * Only flags/fixes genuine high-stakes dosing, frequency, contraindication, or garbled-text errors.
 */
export async function runMuseEmberPeerReview({
  apiKey,
  cleanQuestion,
  params = {},
  verifiedCalculations = [],
  draft,
  timeoutMs = REVIEW_TIMEOUT_MS,
}) {
  const key = String(apiKey || '').trim();
  if (!key || !draft || !Array.isArray(draft.summary_points) || draft.summary_points.length === 0) {
    return { status: 'skipped', reason: 'not_configured', model: MUSE_EMBER_MODEL };
  }

  const calcText = verifiedCalculations.length
    ? verifiedCalculations.map((c) => `- ${c.title}: ${c.result}`).join('\n')
    : 'None';

  const patientSummary = [
    params.weightKg ? `Weight: ${params.weightKg} kg` : null,
    params.ageMonths !== null && params.ageMonths !== undefined ? `Age: ${params.ageMonths} months` : null,
    params.isNeonate ? 'Neonate (<=28d)' : null,
    params.isPregnant ? 'Pregnant' : null,
    params.isLactating ? 'Lactating' : null,
    params.hasRenalImpairment ? 'Renal impairment' : null,
  ]
    .filter(Boolean)
    .join(', ');

  const draftCompact = {
    title: draft.title,
    directAnswer: draft.directAnswer,
    red_flags: (draft.red_flags || []).slice(0, 3),
    summary_points: (draft.summary_points || []).slice(0, 5).map((p, idx) => ({
      index: idx,
      heading: p.heading || '',
      text: p.text || '',
    })),
  };

  const systemPrompt = `You are a strict secondary clinical peer-reviewer auditing a draft medical response produced for doctors in Egypt.
Audit ONLY for real critical clinical errors:
1. Wrong adult/pediatric dosing, frequency (e.g., Ceftriaxone q12h for non-meningitis/appendicitis instead of q24h or single pre-op dose), route, or unit.
2. Missed fatal contraindications (Ceftriaxone in neonates <=28d, Ibuprofen <6m/dehydration/varicella, Aspirin in children, KCl IV push, teratogens in pregnancy, IV push of nebulized epinephrine).
3. Garbled Arabic-English corrupted words (e.g., "تresping").
Do NOT rewrite stylistic choices if medically accurate.
Return ONLY valid JSON:
{
  "approved": true or false,
  "reviewSummary": "short 5-10 word Arabic confirmation or summary of fix",
  "pointFixes": [
    { "index": 0, "correctedText": "corrected Arabic medical text for that step ONLY if a critical error was found" }
  ],
  "addedRedFlag": ""
}`;

  const userPrompt = `Doctor query: ${cleanQuestion}
Patient context: ${patientSummary || 'Unspecified'}
Code-verified deterministic calculations (ground truth):
${calcText}

Draft to review:
${JSON.stringify(draftCompact)}`;

  const effectiveTimeout = Math.max(2500, Math.min(REVIEW_TIMEOUT_MS, Number(timeoutMs) || REVIEW_TIMEOUT_MS));
  const controller = new AbortController();
  let timer;
  try {
    timer = setTimeout(() => controller.abort(), effectiveTimeout);
    const res = await fetch(META_CHAT_COMPLETIONS_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: MUSE_EMBER_MODEL,
        temperature: 0.0,
        max_tokens: 550,
        reasoning_effort: 'minimal',
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (res.status === 402) {
      await res.body?.cancel?.().catch(() => {});
      return { status: 'skipped', reason: 'billing_not_configured', model: MUSE_EMBER_MODEL };
    }
    if (!res.ok) {
      await res.body?.cancel?.().catch(() => {});
      return { status: 'skipped', reason: `http_${res.status}`, model: MUSE_EMBER_MODEL };
    }

    const data = await res.json();
    const rawContent = data?.choices?.[0]?.message?.content;
    const content =
      typeof rawContent === 'string'
        ? rawContent
        : Array.isArray(rawContent)
          ? rawContent.map((c) => (typeof c?.text === 'string' ? c.text : '')).join('')
          : '';
    const parsed = safeParseJsonText(content);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { status: 'skipped', reason: 'malformed_json', model: MUSE_EMBER_MODEL };
    }

    const approved = parsed.approved !== false;
    const pointFixes = Array.isArray(parsed.pointFixes)
      ? parsed.pointFixes.filter(
          (f) =>
            f &&
            Number.isInteger(f.index) &&
            f.index >= 0 &&
            f.index < draft.summary_points.length &&
            typeof f.correctedText === 'string' &&
            f.correctedText.trim().length >= 8
        )
      : [];
    const addedRedFlag =
      typeof parsed.addedRedFlag === 'string' && parsed.addedRedFlag.trim().length >= 4
        ? parsed.addedRedFlag.trim()
        : '';

    return {
      status: approved && pointFixes.length === 0 && !addedRedFlag ? 'approved' : 'refined',
      model: MUSE_EMBER_MODEL,
      reviewSummary:
        typeof parsed.reviewSummary === 'string' && parsed.reviewSummary.trim()
          ? parsed.reviewSummary.trim()
          : 'مراجعة سريرية ثانية للجرعات والأمان الدوائي',
      pointFixes,
      addedRedFlag,
    };
  } catch (err) {
    return {
      status: 'skipped',
      reason: err && err.name === 'AbortError' ? 'timeout' : 'network_error',
      model: MUSE_EMBER_MODEL,
    };
  } finally {
    clearTimeout(timer);
  }
}
