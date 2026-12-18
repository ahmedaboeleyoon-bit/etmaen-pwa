// Dedicated Prompt Templates & Cache-Optimized XML Context Builders
// for Etmaen's 4-Stage Verified Medical RAG Pipeline (Muse Ember / muse-ember-1.1).
//
// Prompt Caching Architecture:
// Stages 2A (ER Clinician Draft), 2B (Clinical Pharmacist Draft), 3 (Independent Adversarial Auditor),
// and 4 (Conditional Unified Refiner) share an IDENTICAL leading `systemPrompt` prefix containing
// the static clinical grounding contract + the Tier-tagged XML `<retrieved_context>...</retrieved_context>`
// block (KB/playbooks/biomedical sources, deterministic calculators, Egyptian drugs, and safety guardrails).
// Only the stage-specific task/draft/issues go in the user turn.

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

function inferSourceHierarchyTier(s) {
  if (s?.hierarchyTier === 1 || s?.hierarchyTier === 2 || s?.hierarchyTier === 3) {
    return s.hierarchyTier;
  }
  if (s?.tier === 'etmaen_kb') return 1;
  if (s?.tier === 'fda_label') return 2;
  const yr = parseInt(String(s?.year || ''), 10) || 0;
  if (s?.tier === 'guideline') return yr >= 2022 || yr === 0 ? 2 : 3;
  if (s?.tier === 'systematic_review' || s?.tier === 'rct') return yr >= 2021 || yr === 0 ? 2 : 3;
  return 3;
}

/**
 * Serializes all retrieved evidence chunks, deterministic calculator ground truth
 * (`clinicalCalculators.js`), matched Egyptian drug database records (`egyptian-drugs-index-v1.json`),
 * and pre-synthesis safety red lines (`clinicalSafety.js`) into a canonical XML `<retrieved_context>`
 * block where EVERY `<doc>` carries an explicit `tier="1|2|3"` Evidence Hierarchy attribute.
 */
export function buildRetrievedContextXml({
  sources = [],
  verifiedCalculations = [],
  egyptianMarketMatches = [],
  safetyAlerts = [],
}) {
  const docs = [];
  const validDocIds = [];
  const tierCounts = { tier1: 0, tier2: 0, tier3: 0 };

  for (const s of sources || []) {
    const id = String(s.id);
    const hTier = inferSourceHierarchyTier(s);
    validDocIds.push(id);
    tierCounts[`tier${hTier}`] += 1;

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
    docs.push(
      `<doc id="${escapeXmlAttr(id)}" tier="${hTier}" source="${sourceAttr}" title="${titleAttr}">\n${body}\n</doc>`
    );
  }

  for (let idx = 0; idx < (verifiedCalculations || []).length; idx++) {
    const c = verifiedCalculations[idx];
    const id = `CALC-${idx + 1}`;
    validDocIds.push(id);
    tierCounts.tier1 += 1;
    const lines = [
      `Calculator: ${c.title || ''}`,
      c.result ? `Verified Result: ${c.result}` : '',
      c.egyptianPractical ? `Egyptian Practical Preparation: ${c.egyptianPractical}` : '',
      c.formula ? `Formula: ${c.formula}` : '',
      c.maxCap ? `Maximum Cap: ${c.maxCap}` : '',
      c.warning ? `Critical Safety Warning: ${c.warning}` : '',
    ].filter(Boolean);

    docs.push(
      `<doc id="${id}" tier="1" source="Etmaen Deterministic Clinical Calculator (clinicalCalculators.js — Ground Truth Math)" title="${escapeXmlAttr(c.title || id)}">\n${escapeXmlText(lines.join('\n'))}\n</doc>`
    );
  }

  for (let idx = 0; idx < (egyptianMarketMatches || []).length; idx++) {
    const m = egyptianMarketMatches[idx];
    const id = `EGY-${idx + 1}`;
    validDocIds.push(id);
    tierCounts.tier1 += 1;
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
      `<doc id="${id}" tier="1" source="Egyptian Market Drug Database (egyptian-drugs-index-v1.json — Ground Truth)" title="${escapeXmlAttr(m.name || id)}">\n${escapeXmlText(line)}\n</doc>`
    );
  }

  for (let idx = 0; idx < (safetyAlerts || []).length; idx++) {
    const sa = safetyAlerts[idx];
    if (!sa || !sa.title) continue;
    const id = `SAFETY-${idx + 1}`;
    validDocIds.push(id);
    tierCounts.tier1 += 1;
    const sev = String(sa.severity || 'critical').toUpperCase();
    const detailText = sa.detail || sa.message || '';
    const body = [
      `Safety Red-Line (${sev}): ${sa.title}`,
      detailText ? `Mandatory Rule: ${detailText}` : '',
      sa.ruleId || sa.id ? `Rule ID: ${sa.ruleId || sa.id}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    docs.push(
      `<doc id="${id}" tier="1" source="Etmaen Clinical Safety Guardrails (clinicalSafety.js — Mandatory Egyptian Red Line)" severity="${escapeXmlAttr(sev)}" title="${escapeXmlAttr(sa.title)}">\n${escapeXmlText(body)}\n</doc>`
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
      tierCounts,
    };
  }

  return {
    xml: `<retrieved_context>\n${docs.join('\n\n')}\n</retrieved_context>`,
    validDocIds,
    numericSourceIds: (sources || []).map((s) => String(s.id)),
    calcDocIds: (verifiedCalculations || []).map((_, idx) => `CALC-${idx + 1}`),
    drugDocIds: (egyptianMarketMatches || []).map((_, idx) => `EGY-${idx + 1}`),
    safetyDocIds: (safetyAlerts || []).filter((sa) => sa && sa.title).map((_, idx) => `SAFETY-${idx + 1}`),
    tierCounts,
  };
}

/**
 * Shared static grounding header + XML `<retrieved_context>` used verbatim as the
 * `systemPrompt` prefix across Stages 2A, 2B, 3, and 4 to maximize automatic prompt caching.
 */
export const SHARED_MEDICAL_GROUNDING_HEADER = `# Etmaen Verified Clinical RAG Grounding Contract (Egypt)
You are operating inside a strict, evidence-bounded clinical decision-support verification pipeline for doctors and medical interns in Egypt.

## Universal Grounding Rules (Applies to Generation, Dual-Drafting, Auditing, and Refinement)
1. **Closed-World Context Only:** The ONLY authoritative factual evidence is inside the \`<retrieved_context>\` XML block below (including retrieved clinical playbooks/guidelines/PubMed/OpenFDA \`<doc id="1..N" tier="1|2|3">\`, deterministic math \`<doc id="CALC-*" tier="1">\`, Egyptian market drugs \`<doc id="EGY-*" tier="1">\`, and mandatory Egyptian safety red lines \`<doc id="SAFETY-*" tier="1">\`).
2. **Evidence Hierarchy Priority (\`tier="1"\` > \`tier="2"\` > \`tier="3"\`):**
   - **Tier 1 (Highest Authority):** Deterministic clinical calculators (\`CALC-*\`), Egyptian ER Playbooks & Etmaen KB (\`[ETMAEN_KB]\`), Egyptian Market Drug Database (\`EGY-*\`), and Mandatory Safety Guardrails (\`SAFETY-*\`).
   - **Tier 2:** Recent clinical guidelines (2022–2026), Systematic Reviews / Meta-Analyses, RCTs, and OpenFDA drug labels.
   - **Tier 3 (Lowest / Demoted):** Older or lower-evidence articles — use ONLY when higher tiers do not cover the point.
   - When retrieved sources conflict, ALWAYS prefer the higher-tier evidence (\`tier="1"\` over \`tier="2"\`, \`tier="2"\` over \`tier="3"\`) while transparently noting meaningful conflicts with their respective \`[Source ID]\` citations.
3. **Zero Parametric Guessing / Mandatory Abstention:** Never invent dosages, concentrations, ceilings, contraindications, trade names, prices, or clinical facts absent from \`<retrieved_context>\`. If a required dose, contraindication, or fact is missing from \`<retrieved_context>\`, explicitly state that it is unavailable in the retrieved sources.
4. **Strict Inline Citations:** Every clinical claim, dosage, numeric threshold, or safety warning MUST carry an inline \`[Source ID]\` citation matching an exact \`id\` in \`<retrieved_context>\` (e.g., \`[1]\`, \`[2]\`, \`[CALC-1]\`, \`[EGY-1]\`, \`[SAFETY-1]\`). Never fabricate or cite an ID that does not exist in \`<retrieved_context>\`, and ONLY cite documents that genuinely support the claim.
5. **Egyptian Clinical Presentation:** Keep final medical responses concise, action-first, natural Arabic + English clinical terms, zero filler/fluff, zero repetition across sections, and exact unit fidelity (mg vs mcg, ml vs mg, q24h vs q12h).`;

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
   - Query 1: Primary condition + first-line guideline/management terms (e.g., for pediatric dry/acute cough include "pediatric acute cough AAP NICE guideline OTC antitussive").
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
// STAGE 1.5 — CORRECTIVE RAG (CRAG) RETRIEVAL GRADER (reasoning_effort = "low")
// ============================================================================

export const CRAG_GRADER_SYSTEM = `You are a fast Corrective RAG (CRAG) clinical retrieval grader.
Evaluate whether the retrieved document titles and snippets actually answer the doctor's clinical question.
Rules:
1. Return "sufficient": true if at least one retrieved document directly addresses the patient's condition, population, and management/dosing/safety question.
2. Return "sufficient": false ONLY if the retrieved snippets are off-topic (e.g., adult kidney disease for a pediatric cough question) or miss the core clinical condition/guideline needed.
3. When "sufficient": false, provide ONE clean, broadened English biomedical search query in "fallback_query" (4 to 8 words, no boolean operators, targeting AAP/NICE/ESC/WHO/clinical guidelines; e.g., for pediatric acute/dry cough: "pediatric acute dry cough guideline AAP NICE OTC antitussive safety").
4. If the question asks about a fabricated/unknown experimental drug name that does not exist in medicine, return {"sufficient": true, "fallback_query": ""} so the pipeline abstains safely instead of retrieving unrelated noise.
5. Return STRICT JSON ONLY: {"sufficient": true|false, "fallback_query": "..."}`;

export function buildCragGraderUserPrompt({ cleanQuestion, sources = [] }) {
  const digest = (sources || [])
    .slice(0, 6)
    .map(
      (s, i) =>
        `[${i + 1}] (Tier ${inferSourceHierarchyTier(s)}, ${s.year || 'N/A'}) ${s.title} — ${String(
          s.excerpt || ''
        ).slice(0, 170)}`
    )
    .join('\n');

  return `Doctor Question: "${cleanQuestion}"

Retrieved Chunks (${(sources || []).length}):
${digest || '(NONE)'}

Return STRICT JSON ONLY:
{"sufficient": true, "fallback_query": ""}`;
}

// ============================================================================
// STAGE 2 — SINGLE-DRAFT FAST PATH (Empty Context) & DUAL-DRAFT PARALLELISM
// ============================================================================

const STAGE2_FINAL_JSON_SCHEMA_BLOCK = `{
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
1. **Strict Grounding & Tier Priority:** Every clinical statement, dosage, frequency, route, cap, contraindication, and Egyptian drug trade name/price MUST come ONLY from \`<retrieved_context>\`, preferring \`tier="1"\` > \`tier="2"\` > \`tier="3"\` when sources differ.
2. **Inline Citations on Every Claim:** Append the exact \`[Source ID]\` (e.g., \`[1]\`, \`[2]\`, \`[CALC-1]\`, \`[EGY-1]\`, \`[SAFETY-1]\`) immediately after EVERY clinical claim, dose, or number. Only cite relevant documents in \`citations\`.
3. **Mandatory Abstention:** ${
    hasContext
      ? 'If a specific dose, contraindication, renal/hepatic adjustment, or fact requested by the doctor is NOT present in `<retrieved_context>`, explicitly state in Arabic: "هذه المعلومة/الجرعة غير متوفرة في المصادر المسترجعة حالياً — يُرجى الرجوع للجايدلاين الرسمي أو النايب." NEVER guess from memory.'
      : '`<retrieved_context>` contains NO retrieved documents (`NO_DOCUMENTS_RETRIEVED`). You MUST abstain cleanly: set `evidenceConfidence: "limited"`, state explicitly in `directAnswer` and `summary_points` that no verified sources were found in the retrieved clinical database to answer this question safely, do NOT invent any doses or drugs, and set `limitations` explaining the abstention.'
  }
4. **Conflict Reporting:** If two retrieved \`<doc>\` entries state different doses or recommendations, explicitly present both with their \`[Source ID]\` citations while prioritizing the higher-tier doc.
5. **Action-First Egyptian Doctor Style:**
   - Zero filler intros or textbook walls of text; zero duplication between \`red_flags\`, \`summary_points\`, and \`clinicalPearl\`.
   - Keep \`summary_points\` concise (1–5 actionable steps, 1–2 lines per step). Put deeper grounded rationale inside \`why_detail\` with citations.
   - Put Egyptian trade names & prices strictly from \`<doc id="EGY-*">\` or \`[ETMAEN_KB]\` into \`egyptianExamples\` (do not invent prices).
   - Add 2–3 concise \`missing_info_chips\` if critical patient parameters (weight, age, pregnancy, renal function, allergies) are still unknown.

Return ONLY valid JSON matching this exact schema:
${STAGE2_FINAL_JSON_SCHEMA_BLOCK}`;
}

/**
 * Stage 2 — Draft A (ER Clinician Lens):
 * Focuses on differential diagnosis, clinical assessment, action-first management plan, and red flags.
 */
export function buildStage2DraftAClinicianUserPrompt({
  cleanQuestion,
  hasImage = false,
  validDocIds = [],
  numericSourceIds = [],
}) {
  const docIdList = validDocIds.length ? validDocIds.map((id) => `[${id}]`).join(', ') : 'NONE';
  const numericHint = numericSourceIds.length
    ? `Numeric literature/playbook IDs: ${numericSourceIds.map((id) => `[${id}]`).join(', ')}.`
    : 'No numeric literature/playbook IDs were retrieved.';

  return `## STAGE 2A TASK — ER CLINICIAN LENS (Draft A)
You are the Senior ER / Clinical Physician drafting the primary clinical assessment, differential diagnosis, action-first management plan, and emergency red flags strictly from \`<retrieved_context>\`.

Doctor Question: "${cleanQuestion}"${
    hasImage ? '\nNote: A lab report / ECG image is attached — analyze visible abnormalities directly and stay strictly factual.' : ''
  }

Available Document IDs in \`<retrieved_context>\`: ${docIdList}
${numericHint}

### Draft A Priorities (ER Clinician)
1. Prioritize \`tier="1"\` > \`tier="2"\` > \`tier="3"\` evidence inside \`<retrieved_context>\`. Ignore off-topic docs and NEVER cite irrelevant docs.
2. Focus sharply on: immediate clinical triage & differential diagnosis, action-first management steps (\`summary_points\`), emergency \`red_flags\` (max 3), disposition/monitoring, and missing clinical questions (\`missing_info_chips\`).
3. Respect every \`<doc id="CALC-*">\` calculation and \`<doc id="SAFETY-*">\` red line strictly — NEVER contradict them.
4. Cite every claim, dose, and threshold inline with \`[Source ID]\` and keep the \`citations\` array restricted ONLY to numeric source IDs that directly support that step.
5. Abstain explicitly if any requested fact or dose is missing from \`<retrieved_context>\`. Keep Arabic + English clinical terms concise, zero filler, zero duplication.

Return ONLY valid JSON matching this exact schema:
${STAGE2_FINAL_JSON_SCHEMA_BLOCK}`;
}

/**
 * Stage 2 — Draft B (Clinical Pharmacist Lens):
 * Focuses strictly on exact dosages, Egyptian drug concentrations/trade equivalents (`EGY-*`),
 * deterministic calculator outputs (`CALC-*`), renal/hepatic adjustments, drug-drug interactions,
 * and contraindications (`SAFETY-*`).
 */
export function buildStage2DraftBPharmacistUserPrompt({
  cleanQuestion,
  validDocIds = [],
}) {
  const docIdList = validDocIds.length ? validDocIds.map((id) => `[${id}]`).join(', ') : 'NONE';

  return `## STAGE 2B TASK — CLINICAL PHARMACIST LENS (Draft B)
You are the Clinical Pharmacist in an Egyptian hospital conducting an independent pharmacology, dosing, concentration, and safety pass strictly from \`<retrieved_context>\`.

Doctor Question: "${cleanQuestion}"
Available Document IDs in \`<retrieved_context>\`: ${docIdList}

### Draft B Priorities (Clinical Pharmacist — Strict Closed-World)
1. Verify EVERY exact dose, route, frequency, max single/daily cap, and mL volume conversion strictly from \`<doc id="CALC-*">\` and \`tier="1"\` / \`tier="2"\` docs.
2. Match exact Egyptian market concentrations, dosage forms, and prices strictly from \`<doc id="EGY-*">\` and \`[ETMAEN_KB]\` (e.g., MgSO4 10% not 50%, Dexamethasone 8mg/2ml, Epinephrine 1mg/ml vs 0.25mg/ml).
3. Extract ALL grounded renal/hepatic dose adjustments (using \`CALC-*\` CrCl/eGFR if present), pediatric/pregnancy/lactation contraindications, OTC safety bans (e.g., pediatric cough antitussives < 4–6y), drug-drug interactions, and mandatory \`<doc id="SAFETY-*">\` red lines.
4. Every item MUST carry an inline \`[Source ID]\`. If a drug dose/adjustment is absent from \`<retrieved_context>\`, list it in \`missing_from_context\` instead of guessing.

Return STRICT JSON ONLY (compact, factual, Arabic + English terms):
{
  "dosingSummary": "ملخص الجرعات الدقيقة والحدود القصوى مع [Source ID] أو نص فارغ",
  "verified_drug_orders": [
    {
      "drug": "Generic / Egyptian preparation",
      "order": "الجرعة والتركيز والمسار والتوقيت والحد الأقصى بالضبط مع [Source ID]",
      "egyptian_concentration_note": "ملاحظة التركيز المصري أو التحضير العملي مع [Source ID]"
    }
  ],
  "renal_hepatic_adjustments": ["تعديل الجرعة الكلوي أو الكبدي الموثق مع [Source ID]"],
  "contraindications_and_interactions": ["موانع الاستعمال أو التداخلات الدوائية أو تحذيرات SAFETY-* الموثقة مع [Source ID]"],
  "egyptianExamples": ["الاسم التجاري المصري والتركيز والسعر من EGY-* أو ETMAEN_KB فقط [Source ID]"],
  "missing_from_context": ["أي جرعة أو تعديل غير متوفر في المصادر المسترجعة"]
}`;
}

// ============================================================================
// STAGE 3 — INDEPENDENT ADVERSARIAL AUDITOR (reasoning_effort = "xhigh")
// ============================================================================

export function buildStage3AuditorUserPrompt({
  cleanQuestion,
  draftJson,
  draftBJson = null,
}) {
  const isDualDraft = Boolean(draftBJson && typeof draftBJson === 'object');

  const draftSection = isDualDraft
    ? `Draft A JSON (ER Clinician Lens):
${JSON.stringify(draftJson, null, 2)}

Draft B JSON (Clinical Pharmacist Lens):
${JSON.stringify(draftBJson, null, 2)}`
    : `Draft Answer JSON to Audit:
${JSON.stringify(draftJson, null, 2)}`;

  const dualDraftRule = isDualDraft
    ? `6. **Dual-Draft Cross-Check (\`type: "draft_contradiction"\`):**
   - Compare Draft A (ER Clinician) against Draft B (Clinical Pharmacist) on EVERY drug dose, unit, route, concentration, renal/hepatic adjustment, contraindication, and \`SAFETY-*\` warning.
   - If Draft A contradicts Draft B on a grounded dose/concentration/contraindication OR omits a critical dosing/renal/safety requirement caught by Draft B (and backed by \`<retrieved_context>\`), flag it as \`CRITICAL\` (\`type: "draft_contradiction"\` or \`"missed_safety_or_red_flag"\`) so Stage 4 unifies them cleanly.
   - If BOTH Draft A and Draft B are grounded with ZERO critical issues and at most 1 minor moderate issue, you may return \`"status": "PASS"\` and optionally populate \`"unified_patch"\` with concise grounded dosing/safety/Egyptian-example additions from Draft B to fold cleanly into Draft A (or \`null\` if Draft A is already complete).`
    : '';

  const unifiedPatchField = isDualDraft
    ? `,
  "unified_patch": {
    "dosingSummary": "optional improved grounded dosingSummary from Draft B (or null)",
    "add_summary_point": {"heading": "optional concise pharmacist safety/dosing step", "text": "grounded text with [Source ID]", "why_detail": "optional grounded rationale", "citations": [1]},
    "egyptianExamples": ["optional grounded Egyptian examples from Draft B (or null)"],
    "clinicalPearl": "optional non-redundant grounded pharmacist pearl (or null)"
  }`
    : '';

  return `## STAGE 3 TASK — INDEPENDENT ADVERSARIAL CLINICAL AUDITOR${isDualDraft ? ' (DUAL-DRAFT CROSS-CHECK)' : ''}
Act as a completely independent, hostile clinical fact-checker auditing the draft answer${isDualDraft ? 's (Draft A + Draft B)' : ''} below strictly against the Tier-tagged \`<retrieved_context>\` in the system prompt. Do NOT assume any draft is accurate.

Doctor Question: "${cleanQuestion}"

${draftSection}

### Strict Adversarial Audit Checklist
Compare EVERY claim, dose, unit, route, citation, red flag, trade name, and safety statement strictly against \`<retrieved_context>\`:
1. **Hallucinations / Unsupported Claims (\`type: "hallucination"\`):**
   - Flag ANY drug, dose, clinical threshold, lab value, Egyptian trade name, price, or recommendation NOT supported by a \`<doc>\` in \`<retrieved_context>\`.
   - Remember: \`<doc id="CALC-*" tier="1">\`, \`<doc id="EGY-*" tier="1">\`, \`<doc id="SAFETY-*" tier="1">\`, and \`[ETMAEN_KB]\` docs inside \`<retrieved_context>\` ARE Tier-1 trusted ground-truth sources — do NOT flag facts explicitly present in them.
   - If \`<retrieved_context>\` has \`NO_DOCUMENTS_RETRIEVED\` and the draft invents clinical dosing/management instead of abstaining cleanly, flag it as \`CRITICAL\`.
   - If Draft A violates or omits a mandatory red-line warning present in \`<doc id="SAFETY-*">\`, flag it as \`CRITICAL\` (\`type: "missed_safety_or_red_flag"\`).
2. **Dosage / Unit / Frequency Errors (\`type: "dosage_or_unit_error"\`):**
   - Flag ANY wrong calculation, mg vs mcg swap, ml vs mg confusion, wrong concentration (e.g., 50% vs 10% MgSO4, 1:1000 vs 1:10000 epinephrine), wrong frequency (e.g., q12h vs q24h), or exceeded max cap compared to \`<retrieved_context>\`. All dosing/unit errors are \`CRITICAL\`.
3. **Citation Mismatches (\`type: "citation_mismatch"\`):**
   - Flag nonexistent \`[Source ID]\` tags, missing citations on dosages/critical claims, or citations pointing to an unrelated \`<doc>\` (e.g., citing a kidney guideline for pediatric cough).
4. **Missed Contraindications, Renal/Hepatic Adjustments, or Red Flags (\`type: "missed_safety_or_red_flag"\`):**
   - Flag ONLY critical contraindications (neonatal/pregnancy/lactation/G6PD/allergy/pediatric OTC cough bans), renal/hepatic adjustments, or emergency red flags that ARE explicitly stated in \`<retrieved_context>\` and relevant to the patient's query, yet omitted or contradicted by Draft A.
5. **Evidence Hierarchy & Source Conflicts (\`type: "conflict_omission"\`):**
   - Flag if the draft followed a lower-tier \`tier="3"\` doc over a contradicting \`tier="1"\` or \`tier="2"\` doc, or hid a meaningful conflict between equal-tier docs.
${dualDraftRule}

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
      "type": "hallucination | dosage_or_unit_error | citation_mismatch | missed_safety_or_red_flag | conflict_omission | draft_contradiction",
      "claim": "exact problematic claim, contradiction, or omission",
      "correction": "exact grounded correction strictly from <retrieved_context> (or explicit abstention if unavailable)"
    }
  ]${unifiedPatchField}
}`;
}

// ============================================================================
// STAGE 4 — CONDITIONAL UNIFIED REFINER (reasoning_effort = "high", max 2 loops)
// ============================================================================

export function buildStage4RefinerUserPrompt({
  cleanQuestion,
  draftJson,
  draftBJson = null,
  auditIssues = [],
  loopNumber = 1,
}) {
  const pharmacistBlock =
    draftBJson && typeof draftBJson === 'object'
      ? `\nClinical Pharmacist Lens Reference (Draft B — merge verified dosing/renal/safety facts and resolve contradictions strictly against <retrieved_context>):\n${JSON.stringify(
          draftBJson,
          null,
          2
        )}\n`
      : '';

  return `## STAGE 4 TASK — CONDITIONAL CLINICAL UNIFIED REFINER (Loop ${loopNumber})
The Independent Adversarial Auditor flagged specific grounding, safety, or dual-draft contradiction issues below. Produce ONE unified, contradiction-free final clinical JSON answer strictly grounded in \`<retrieved_context>\`.

Doctor Question: "${cleanQuestion}"

Current Draft A JSON:
${JSON.stringify(draftJson, null, 2)}
${pharmacistBlock}
Auditor Flagged Issues to Fix:
${JSON.stringify(auditIssues, null, 2)}

### Strict Refinement Rules
1. Fix **ONLY** the issues listed in \`Auditor Flagged Issues to Fix\` (and resolve any Draft A vs Draft B contradiction), using **ONLY** facts present in \`<retrieved_context>\` while preferring \`tier="1"\` > \`tier="2"\` > \`tier="3"\`.
2. Preserve all accurate, already-verified parts of Draft A without introducing new unverified claims or redundant text.
3. For any flagged hallucination or unsupported dose not present in \`<retrieved_context>\`: REMOVE the invented claim and replace it with an explicit Arabic abstention stating the detail is unavailable in the retrieved sources.
4. Ensure every clinical claim, dosage, and number carries an exact \`[Source ID]\` matching \`<retrieved_context>\`, cite ONLY directly relevant numeric docs in \`citations\`, and keep the exact same JSON schema as Draft A.

Return ONLY the corrected, valid unified JSON object.`;
}
