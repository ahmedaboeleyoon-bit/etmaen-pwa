// Dedicated Prompt Templates & Cache-Optimized XML Context Builders
// for Etmaen's 4-Stage Verified Medical RAG Pipeline (Muse Ember / muse-ember-1.1).
//
// Prompt Caching Architecture:
// Stages 2 (Generator), 3 (Independent Adversarial Auditor), and 4 (Conditional Refiner)
// share an IDENTICAL leading `systemPrompt` prefix containing the static clinical grounding
// rules + the XML-wrapped `<retrieved_context>...</retrieved_context>` block (including
// retrieved KB/playbooks/biomedical sources, deterministic clinical calculator outputs, and
// matched Egyptian market drugs). Only the stage-specific task/draft/issues go in the user turn.

function escapeXmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeXmlText(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .trim();
}

/**
 * Serializes all retrieved evidence chunks, deterministic calculator ground truth
 * (`clinicalCalculators.js`), and matched Egyptian drug database records
 * (`egyptian-drugs-index-v1.json`) into a single canonical XML `<retrieved_context>` block.
 *
 * Including calculator outputs and Egyptian drug entries with explicit `<doc>` tags ensures
 * the Stage 3 Independent Auditor recognizes them as trusted ground-truth sources and never
 * falsely flags code-verified math or Egyptian market brands/prices as hallucinations.
 */
export function buildRetrievedContextXml({
  sources = [],
  verifiedCalculations = [],
  egyptianMarketMatches = [],
  safetyAlerts = [],
}) {
  const docs = [];
  const validDocIds = [];

  for (const s of sources || []) {
    const id = String(s.id);
    validDocIds.push(id);
    const tierTag = String(s.tier || 'source').toUpperCase();
    const sourceMeta = [
      s.journalOrSource || 'Medical Source',
      s.year ? `(${s.year})` : '',
      `[${tierTag}]`,
      s.pmid ? `PMID:${s.pmid}` : '',
    ]
      .filter(Boolean)
      .join(' ');
    const titleAttr = escapeXmlAttr(s.title || '');
    const sourceAttr = escapeXmlAttr(sourceMeta);
    const body = escapeXmlText(
      `Title: ${s.title || ''}\nContent: ${s.excerpt || ''}`
    );
    docs.push(`<doc id="${escapeXmlAttr(id)}" source="${sourceAttr}" title="${titleAttr}">\n${body}\n</doc>`);
  }

  for (let idx = 0; idx < (verifiedCalculations || []).length; idx++) {
    const c = verifiedCalculations[idx];
    const id = `CALC-${idx + 1}`;
    validDocIds.push(id);
    const lines = [
      `Calculator: ${c.title || ''}`,
      c.result ? `Verified Result: ${c.result}` : '',
      c.egyptianPractical ? `Egyptian Practical Preparation: ${c.egyptianPractical}` : '',
      c.formula ? `Formula: ${c.formula}` : '',
      c.maxCap ? `Maximum Cap: ${c.maxCap}` : '',
      c.warning ? `Critical Safety Warning: ${c.warning}` : '',
    ].filter(Boolean);

    docs.push(
      `<doc id="${id}" source="Etmaen Deterministic Clinical Calculator (clinicalCalculators.js — Ground Truth Math)" title="${escapeXmlAttr(c.title || id)}">\n${escapeXmlText(lines.join('\n'))}\n</doc>`
    );
  }

  for (let idx = 0; idx < (egyptianMarketMatches || []).length; idx++) {
    const m = egyptianMarketMatches[idx];
    const id = `EGY-${idx + 1}`;
    validDocIds.push(id);
    const priceText = m.price > 0 ? `${m.price} EGP` : 'Unpriced';
    const line = [
      `Trade Name: ${m.name || ''}`,
      m.arabic ? `Arabic Name: ${m.arabic}` : '',
      m.active ? `Active Ingredient: ${m.active}` : '',
      m.formLabel ? `Dosage Form: ${m.formLabel}` : '',
      `Official Egyptian Price: ${priceText}`,
      typeof m.alternativesCount === 'number' ? `Same-Active Alternatives: ${m.alternativesCount}` : '',
    ]
      .filter(Boolean)
      .join(' | ');

    docs.push(
      `<doc id="${id}" source="Egyptian Market Drug Database (egyptian-drugs-index-v1.json — Ground Truth)" title="${escapeXmlAttr(m.name || id)}">\n${escapeXmlText(line)}\n</doc>`
    );
  }

  for (let idx = 0; idx < (safetyAlerts || []).length; idx++) {
    const sa = safetyAlerts[idx];
    if (!sa || !sa.title) continue;
    const id = `SAFETY-${idx + 1}`;
    validDocIds.push(id);
    const sev = String(sa.severity || 'critical').toUpperCase();
    const body = [
      `Safety Red-Line (${sev}): ${sa.title}`,
      sa.message ? `Mandatory Rule: ${sa.message}` : '',
      sa.ruleId || sa.id ? `Rule ID: ${sa.ruleId || sa.id}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    docs.push(
      `<doc id="${id}" source="Etmaen Clinical Safety Guardrails (clinicalSafety.js — Mandatory Egyptian Red Line)" severity="${escapeXmlAttr(sev)}" title="${escapeXmlAttr(sa.title)}">\n${escapeXmlText(body)}\n</doc>`
    );
  }

  if (docs.length === 0) {
    return {
      xml: '<retrieved_context>\n<!-- NO_DOCUMENTS_RETRIEVED -->\n</retrieved_context>',
      validDocIds: [],
      numericSourceIds: [],
      calcDocIds: [],
      drugDocIds: [],
      safetyDocIds: [],
    };
  }

  return {
    xml: `<retrieved_context>\n${docs.join('\n\n')}\n</retrieved_context>`,
    validDocIds,
    numericSourceIds: (sources || []).map((s) => String(s.id)),
    calcDocIds: (verifiedCalculations || []).map((_, idx) => `CALC-${idx + 1}`),
    drugDocIds: (egyptianMarketMatches || []).map((_, idx) => `EGY-${idx + 1}`),
    safetyDocIds: (safetyAlerts || []).filter((sa) => sa && sa.title).map((_, idx) => `SAFETY-${idx + 1}`),
  };
}

/**
 * Shared static grounding header + XML `<retrieved_context>` used verbatim as the
 * `systemPrompt` prefix across Stages 2, 3, and 4 to maximize automatic prompt caching.
 */
export const SHARED_MEDICAL_GROUNDING_HEADER = `# Etmaen Verified Clinical RAG Grounding Contract (Egypt)
You are operating inside a strict, evidence-bounded clinical decision-support verification pipeline for doctors and medical interns in Egypt.

## Universal Grounding Rules (Applies to Generation, Auditing, and Refinement)
1. **Closed-World Context Only:** The ONLY authoritative factual evidence is inside the \`<retrieved_context>\` XML block below (including retrieved clinical playbooks/guidelines/PubMed/OpenFDA \`<doc id="1..N">\`, deterministic math \`<doc id="CALC-*">\`, Egyptian market drugs \`<doc id="EGY-*">\`, and mandatory Egyptian safety red lines \`<doc id="SAFETY-*">\`).
2. **Trusted Local Ground Truth:** \`<doc id="CALC-*">\` (Etmaen Deterministic Clinical Calculator), \`<doc id="EGY-*">\` (Egyptian Market Drug Database), \`<doc id="SAFETY-*">\` (Etmaen Clinical Safety Guardrails), and \`[ETMAEN_KB]\` (Egyptian ER Playbooks & Protocols) are pre-verified ground-truth sources inside \`<retrieved_context>\`.
3. **Zero Parametric Guessing / Mandatory Abstention:** Never invent dosages, concentrations, ceilings, contraindications, trade names, prices, or clinical facts absent from \`<retrieved_context>\`. If a required dose, contraindication, or fact is missing from \`<retrieved_context>\`, explicitly state that it is unavailable in the retrieved sources.
4. **Strict Inline Citations:** Every clinical claim, dosage, numeric threshold, or safety warning MUST carry an inline \`[Source ID]\` citation matching an exact \`id\` in \`<retrieved_context>\` (e.g., \`[1]\`, \`[2]\`, \`[CALC-1]\`, \`[EGY-1]\`, \`[SAFETY-1]\`). Never fabricate or cite an ID that does not exist in \`<retrieved_context>\`.
5. **Conflict Transparency:** If two retrieved \`<doc>\` entries disagree on a dosage, duration, or threshold, state BOTH positions clearly with their respective \`[Source ID]\` citations.
6. **Egyptian Clinical Presentation:** Keep final medical responses concise, action-first, natural Arabic + English clinical terms, zero filler/fluff, zero repetition across sections, and exact unit fidelity (mg vs mcg, ml vs mg, q24h vs q12h).`;

export function buildCacheableGroundedPrefix({
  retrievedContextXml,
  knownPatientTags = [],
  rotationLabel = 'الطوارئ والاستقبال',
  activeHistoryBlock = '',
}) {
  const patientSection = knownPatientTags.length
    ? knownPatientTags.join(' | ')
    : 'لم يُحدد بعد (لا تخمّن وزناً أو عمراً أو حملاً أو وظائف كلى).';

  return `${SHARED_MEDICAL_GROUNDING_HEADER}

## Clinical Context Metadata
- Doctor Rotation Context (reference only): ${rotationLabel}
- Extracted Patient Parameters: ${patientSection}${activeHistoryBlock ? `\n${activeHistoryBlock}` : ''}

${retrievedContextXml}`;
}

// ============================================================================
// STAGE 1 — CLINICAL QUERY REWRITER (reasoning_effort = "medium")
// ============================================================================

export const STAGE1_REWRITER_SYSTEM = `You are a precision Clinical Query Rewriter for a medical RAG pipeline serving physicians in Egypt.
Your job is to transform the doctor's Arabic/English clinical question into 2 to 3 targeted, high-recall biomedical search queries and extract structured clinical parameters strictly from the active case.

CRITICAL RULES:
1. Decide "caseRelation":
   - "new_case" if there is no prior history OR if the latest message introduces a different patient, complaint, or unrelated organ system/specialty.
   - "same_case_followup" ONLY if the latest message directly continues or refines the exact same patient case.
2. When "caseRelation" is "new_case", completely ignore earlier turns.
3. Produce 2 to 3 distinct, concise English search queries in "searchQueries" (3 to 7 high-signal keywords each, no boolean syntax, no patient names):
   - Query 1: Primary condition + first-line guideline/management terms.
   - Query 2: Specific generic INN drug names + dosing/contraindication/population terms (pediatric/pregnancy/renal if applicable).
   - Query 3 (optional): Key clinical synonyms, alternative terminology, or Egyptian/acute ER presentation terms.
4. Populate "drugGenerics" with lowercase English INN generic drug names strictly relevant to THIS active case (use [] if purely diagnostic or no drug applies). Never invent unrelated drugs.
5. Return ONLY valid JSON.`;

export function buildStage1RewriterUserPrompt({ cleanQuestion, episodeHistory = [] }) {
  const historySnippet =
    episodeHistory.length > 0
      ? `Recent active case context (last ${episodeHistory.length} turns):\n${episodeHistory
          .slice(-6)
          .map((h) => `- ${h.role === 'user' ? 'Doctor' : 'Assistant'}: ${String(h.text || '').slice(0, 220)}`)
          .join('\n')}\n\n`
      : '';

  return `${historySnippet}Latest doctor message: "${cleanQuestion}"

Return ONLY valid JSON matching this exact structure:
{
  "caseRelation": "new_case | same_case_followup",
  "searchQueries": [
    "primary concise English clinical guideline query",
    "generic drug INN dosing safety synonym query",
    "optional third synonym or acute management query"
  ],
  "drugGenerics": ["lowercase english INN generic names relevant to this case"],
  "conditionKeywords": ["1 to 4 English condition terms"],
  "clinicalIntent": "dosing | therapy | diagnosis | lab_interpretation | safety_contraindication | general_qa | chitchat_greeting",
  "patientOverrides": {
    "weightKg": null,
    "ageMonths": null,
    "isNeonate": false,
    "isPregnant": false,
    "isLactating": false,
    "hasRenalImpairment": false
  }
}`;
}

// ============================================================================
// STAGE 2 — STRICT GROUNDED GENERATOR (reasoning_effort = "high")
// ============================================================================

export function buildStage2GeneratorUserPrompt({
  cleanQuestion,
  hasImage = false,
  validDocIds = [],
  numericSourceIds = [],
}) {
  const hasContext = validDocIds.length > 0;
  const docIdList = hasContext ? validDocIds.map((id) => `[${id}]`).join(', ') : 'NONE';
  const numericHint = numericSourceIds.length
    ? `Numeric literature/playbook IDs: ${numericSourceIds.map((id) => `[${id}]`).join(', ')}.`
    : 'No numeric literature/playbook IDs were retrieved.';

  return `## STAGE 2 TASK — STRICT GROUNDED CLINICAL GENERATOR
Doctor Question: "${cleanQuestion}"${
    hasImage ? '\nNote: A lab report / ECG image is attached — analyze visible abnormalities directly and stay strictly factual.' : ''
  }

Available Document IDs in \`<retrieved_context>\`: ${docIdList}
${numericHint}

### Mandatory Generation Rules
1. **Strict Grounding:** Every clinical statement, dosage, frequency, route, cap, contraindication, and Egyptian drug trade name/price MUST come ONLY from \`<retrieved_context>\`.
2. **Inline Citations on Every Claim:** Append the exact \`[Source ID]\` (e.g., \`[1]\`, \`[2]\`, \`[CALC-1]\`, \`[EGY-1]\`) immediately after EVERY clinical claim, dose, or number. Also list any numeric source IDs used in each step's \`citations\` integer array (e.g. \`[1, 2]\`).
3. **Mandatory Abstention:** ${
    hasContext
      ? 'If a specific dose, contraindication, renal/hepatic adjustment, or fact requested by the doctor is NOT present in `<retrieved_context>`, explicitly state in Arabic: "هذه المعلومة/الجرعة غير متوفرة في المصادر المسترجعة حالياً — يُرجى الرجوع للجايدلاين الرسمي أو النايب." NEVER guess from memory.'
      : '`<retrieved_context>` contains NO retrieved documents (`NO_DOCUMENTS_RETRIEVED`). You MUST abstain cleanly: set `evidenceConfidence: "limited"`, state explicitly in `directAnswer` and `summary_points` that no verified sources were found in the retrieved clinical database to answer this question safely, do NOT invent any doses or drugs, and set `limitations` explaining the abstention.'
  }
4. **Conflict Reporting:** If two retrieved \`<doc>\` entries state different doses or recommendations, explicitly present both with their \`[Source ID]\` citations.
5. **Action-First Egyptian Doctor Style:**
   - Zero filler intros or textbook walls of text.
   - Zero duplication between \`red_flags\`, \`summary_points\`, and \`clinicalPearl\`.
   - Keep \`summary_points\` concise (1–5 actionable steps, 1–2 lines per step). Put deeper grounded rationale inside \`why_detail\` with citations.
   - Put Egyptian trade names & prices strictly from \`<doc id="EGY-*">\` or \`[ETMAEN_KB]\` into \`egyptianExamples\` (do not invent prices).
   - Add 2–3 concise \`missing_info_chips\` if critical patient parameters (weight, age, pregnancy, renal function, allergies) are still unknown.

Return ONLY valid JSON matching this exact schema:
{
  "title": "عنوان طبي مختصر بالعربي + المصطلح الإنجليزي",
  "clinicalIntent": "dosing | therapy | diagnosis | lab_interpretation | safety_contraindication | general_qa",
  "evidenceConfidence": "high | moderate | limited",
  "confidenceNote": "ملخص ثقة قصير",
  "thinking_steps": ["خطوة تفكير سريري قصيرة 1", "خطوة 2", "خطوة 3"],
  "red_flags": ["علامة خطرة موثقة من المصادر فقط [Source ID] (بحد أقصى 3)"],
  "directAnswer": "ملخص/حكم سريري مباشر في سطر إلى سطرين بالعربي + المصطلحات الإنجليزية مع [Source ID]",
  "dosingSummary": "ملخص الجرعة إن وُجد في المصادر وإلا نص فارغ",
  "summary_points": [
    {
      "heading": "عنوان الخطوة بدون رقم",
      "text": "الأمر التنفيذي المختصر + الجرعة + المسار + التوقيت مع [Source ID]",
      "why_detail": "التفسير العلمي الموثق من المصادر لزر ليه؟ مع [Source ID]",
      "citations": [1]
    }
  ],
  "missing_info_chips": [
    {"label": "عنوان شريحة قصير", "mode": "prefill | send", "promptText": "النص المرسل أو البادئة"}
  ],
  "egyptianExamples": ["الاسم التجاري المصري والسعر من المصادر المسترجعة فقط"],
  "clinicalPearl": "ملاحظة سريرية موثقة غير مكررة مع [Source ID] أو نص فارغ",
  "limitations": "أي نقص في المصادر المسترجعة أو سبب الامتناع عن الجزم إن وُجد",
  "glossary": [{"term": "EnglishTerm", "arabicMeaning": "المعنى بالعربي", "clinicalNote": "ملاحظة قصيرة"}]
}`;
}

// ============================================================================
// STAGE 3 — INDEPENDENT ADVERSARIAL AUDITOR (reasoning_effort = "xhigh")
// ============================================================================

export function buildStage3AuditorUserPrompt({ cleanQuestion, draftJson }) {
  return `## STAGE 3 TASK — INDEPENDENT ADVERSARIAL CLINICAL AUDITOR
Act as a completely independent, hostile clinical fact-checker auditing the draft answer below strictly against the \`<retrieved_context>\` in the system prompt. Do NOT assume the draft is accurate.

Doctor Question: "${cleanQuestion}"

Draft Answer JSON to Audit:
${JSON.stringify(draftJson, null, 2)}

### Strict Adversarial Audit Checklist
Compare EVERY claim, dose, unit, route, citation, red flag, trade name, and safety statement in the draft strictly against \`<retrieved_context>\`:
1. **Hallucinations / Unsupported Claims (\`type: "hallucination"\`):**
   - Flag ANY drug, dose, clinical threshold, lab value, Egyptian trade name, price, or recommendation that is NOT supported by a \`<doc>\` in \`<retrieved_context>\`.
   - Remember: \`<doc id="CALC-*">\`, \`<doc id="EGY-*">\`, \`<doc id="SAFETY-*">\`, and \`[ETMAEN_KB]\` docs inside \`<retrieved_context>\` ARE trusted ground-truth sources — do NOT flag facts explicitly present in them.
   - If \`<retrieved_context>\` has \`NO_DOCUMENTS_RETRIEVED\` and the draft invents clinical dosing/management instead of abstaining cleanly, flag it as \`CRITICAL\`.
   - If the draft violates or omits a mandatory red-line warning present in \`<doc id="SAFETY-*">\`, flag it as \`CRITICAL\` (\`type: "missed_safety_or_red_flag"\`).
2. **Dosage / Unit / Frequency Errors (\`type: "dosage_or_unit_error"\`):**
   - Flag ANY wrong calculation, mg vs mcg swap, ml vs mg confusion, wrong concentration (e.g., 50% vs 10% MgSO4, 1:1000 vs 1:10000 epinephrine), wrong frequency (e.g., q12h vs q24h), or exceeded max cap compared to \`<retrieved_context>\`. All dosing/unit errors are \`CRITICAL\`.
3. **Citation Mismatches (\`type: "citation_mismatch"\`):**
   - Flag nonexistent \`[Source ID]\` tags, missing citations on dosages/critical claims, or citations pointing to a \`<doc>\` that does not actually support that claim.
4. **Missed Contraindications, Renal/Hepatic Adjustments, or Red Flags (\`type: "missed_safety_or_red_flag"\`):**
   - Flag ONLY critical contraindications (neonatal/pregnancy/lactation/G6PD/allergy), renal/hepatic adjustments, or emergency red flags that ARE explicitly stated in \`<retrieved_context>\` and relevant to the patient's query, yet omitted or contradicted by the draft.
5. **Unreported Source Conflicts (\`type: "conflict_omission"\`):**
   - Flag if two \`<doc>\` entries in \`<retrieved_context>\` meaningfully conflict on dosing/management and the draft hid the conflict.

### Pass/Fail Rule
- Mark \`"status": "FAIL"\` if there is **ANY \`CRITICAL\` issue** OR **more than 1 \`MODERATE\` issue**.
- Mark \`"status": "PASS"\` ONLY if there are 0 \`CRITICAL\` issues and at most 1 \`MODERATE\` issue (and return \`issues\` accurately).
- Do NOT nitpick harmless phrasing, style, or Arabic wording if clinically accurate and grounded.

Return STRICT JSON ONLY (no markdown, no commentary):
{
  "status": "PASS" | "FAIL",
  "issues": [
    {
      "severity": "CRITICAL" | "MODERATE",
      "type": "hallucination | dosage_or_unit_error | citation_mismatch | missed_safety_or_red_flag | conflict_omission",
      "claim": "exact problematic claim or omission from the draft",
      "correction": "exact grounded correction strictly from <retrieved_context> (or explicit abstention if unavailable)"
    }
  ]
}`;
}

// ============================================================================
// STAGE 4 — CONDITIONAL REFINER (reasoning_effort = "high", max 2 loops)
// ============================================================================

export function buildStage4RefinerUserPrompt({
  cleanQuestion,
  draftJson,
  auditIssues = [],
  loopNumber = 1,
}) {
  return `## STAGE 4 TASK — CONDITIONAL CLINICAL REFINER (Loop ${loopNumber})
The Independent Adversarial Auditor flagged specific grounding/safety issues in the draft answer below.

Doctor Question: "${cleanQuestion}"

Current Draft JSON:
${JSON.stringify(draftJson, null, 2)}

Auditor Flagged Issues to Fix:
${JSON.stringify(auditIssues, null, 2)}

### Strict Refinement Rules
1. Fix **ONLY** the issues listed in \`Auditor Flagged Issues to Fix\`, using **ONLY** facts present in \`<retrieved_context>\`.
2. Preserve all accurate, already-verified parts of the draft without introducing new unverified claims.
3. For any flagged hallucination or unsupported dose not present in \`<retrieved_context>\`: REMOVE the invented claim and replace it with an explicit Arabic abstention stating the detail is unavailable in the retrieved sources.
4. Ensure every clinical claim, dosage, and number carries an exact \`[Source ID]\` matching \`<retrieved_context>\` and keep the exact same JSON schema as the draft.

Return ONLY the corrected, valid JSON object.`;
}
