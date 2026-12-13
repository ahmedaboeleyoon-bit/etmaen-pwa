import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function loadTsExports(relPath, customModules = {}) {
  const fullPath = path.join(ROOT, relPath);
  const src = fs.readFileSync(fullPath, 'utf8');
  const compiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  const mod = { exports: {} };
  const fn = new vm.Script(compiled.outputText, { filename: fullPath });
  const context = vm.createContext({
    module: mod,
    exports: mod.exports,
    require: (id) => {
      if (id in customModules) return customModules[id];
      return {};
    },
    console,
  });
  fn.runInContext(context);
  return mod.exports;
}

function clampText(str, maxLen = 1350) {
  const cleaned = String(str || '')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  return cleaned.slice(0, maxLen - 1).trimEnd() + '…';
}

function extractKeywords(text, extra = []) {
  const combined = `${text} ${extra.join(' ')}`;
  const eng = (combined.match(/[A-Za-z][A-Za-z0-9+/.-]{1,}/g) || []).map((w) =>
    w.toLowerCase()
  );
  const uniq = Array.from(new Set(eng));
  return uniq.slice(0, 28);
}

function summarizeStations(t) {
  const s = t.stations;
  if (!s) {
    const cardsTxt = (t.cards || [])
      .map((c) => `${c.title}: ${c.content} ${(c.bullets || []).join(' | ')} ${c.pearl || ''}`)
      .join(' ; ');
    return clampText(`${t.summary} — ${cardsTxt}`);
  }

  const parts = [];
  if (s.station2?.whatHappens) {
    parts.push(`الآلية: ${s.station2.whatHappens}`);
  }
  if (s.station2?.redFlags?.length) {
    parts.push(`علامات الخطر: ${s.station2.redFlags.map((r) => r.text).join(' | ')}`);
  }
  if (s.station3?.labs?.length) {
    const crit = s.station3.labs.find((l) => l.isCritical);
    const labsShort = s.station3.labs
      .slice(0, 4)
      .map((l) => `${l.name}: ${l.expectedHere}`)
      .join(' | ');
    parts.push(`التحاليل: ${labsShort}${crit?.redFlagReveal ? ` (تحذير: ${crit.redFlagReveal.slice(0, 200)})` : ''}`);
  }
  if (s.station4?.erRx?.length) {
    parts.push(
      `الاستقبال: ${s.station4.erRx
        .map((r) => `${r.drug} (${r.dose}${r.egpPrice ? ` | السعر: ${r.egpPrice}` : ''})`)
        .join(' ; ')}`
    );
  }
  if (s.station4?.homeRx?.length) {
    parts.push(
      `المنزل: ${s.station4.homeRx
        .map((r) => `${r.drug} (${r.dose}${r.egpPrice ? ` | ${r.egpPrice}` : ''})`)
        .join(' ; ')}`
    );
  }
  if (s.station4?.neverDo?.length) {
    parts.push(`ممنوعات: ${s.station4.neverDo.map((n) => n.text).join(' | ')}`);
  }
  if (s.goldenRule) {
    parts.push(`القاعدة الذهبية: ${s.goldenRule}`);
  }

  return clampText(parts.join(' • '), 1400);
}

function main() {
  const pedRaw = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'src/data/pediatricsCurriculum.json'), 'utf8')
  );
  const { EXTRA_SEED_TOPICS } = loadTsExports('src/data/extraSeedTopics.ts');
  const { TOPIC_STATIONS_MAP } = loadTsExports('src/data/topicStationsMap.ts');
  const pedStub = { PEDIATRICS_CURRICULUM_TOPICS: [] };
  const { SEED_TOPICS } = loadTsExports('src/data/seedTopics.ts', {
    './extraSeedTopics': { EXTRA_SEED_TOPICS },
    './topicStationsMap': { TOPIC_STATIONS_MAP },
    './pediatricsCurriculum': pedStub,
  });
  const { RX_TEMPLATES } = loadTsExports('src/data/rxTemplates.ts');
  const { EGYPTIAN_DRUG_FORMULARY } = loadTsExports('src/data/egyptianDrugFormulary.ts');
  const { PROCEDURES_DATA } = loadTsExports('src/data/proceduresData.ts');

  const kb = [];

  // 0) Curated Egyptian ER & Clinic Playbooks (65 verified high-yield Egyptian hospital protocols — Source of Truth #1)
  const playbooksPath = path.join(ROOT, 'api/_data/egyptian-er-playbooks.json');
  if (fs.existsSync(playbooksPath)) {
    const playbooks = JSON.parse(fs.readFileSync(playbooksPath, 'utf8'));
    for (const pb of playbooks) {
      kb.push({
        id: pb.id,
        kind: pb.kind || 'playbook',
        title: pb.title,
        rotation: pb.rotation || 'emergency',
        keywords: Array.isArray(pb.keywords) ? pb.keywords : [],
        summary: clampText(pb.summary, 260),
        clinicalText: clampText(pb.clinicalText, 1600),
        sourceLabel: pb.sourceLabel || 'بروتوكول اطمئن للاستقبال المصري',
      });
    }
  }

  // 1) Verified Pediatrics Curriculum Days (highest priority for peds)
  for (const t of pedRaw) {
    const clinicalText = summarizeStations(t);
    kb.push({
      id: `kb-${t.id}`,
      kind: 'topic',
      title: t.dayNumber ? `${t.title} (يوم ${t.dayNumber} أطفال)` : t.title,
      rotation: t.rotation || 'pediatrics',
      keywords: extractKeywords(`${t.title} ${t.summary} ${t.slug}`, ['pediatrics', 'egypt']),
      summary: clampText(t.summary, 240),
      clinicalText,
      sourceLabel: `منهج اطمئن للأطفال — يوم ${t.dayNumber || ''}`.trim(),
    });
  }

  // 2) Core Seed & Extra Seed Topics across all 5 rotations
  for (const t of SEED_TOPICS) {
    const clinicalText = summarizeStations(t);
    kb.push({
      id: `kb-${t.id}`,
      kind: 'topic',
      title: t.title,
      rotation: t.rotation,
      keywords: extractKeywords(`${t.title} ${t.summary} ${t.slug}`),
      summary: clampText(t.summary, 240),
      clinicalText,
      sourceLabel: 'بروتوكول اطمئن السريري المُدقّق',
    });
  }

  // 3) 76 Audited Egyptian Clinic & ER Rx Templates
  for (const rx of RX_TEMPLATES) {
    const drugsLine = (rx.prescription || [])
      .map((p) => `${p.drug}: ${p.dose} (${p.duration})`)
      .join(' | ');
    const altsLine = rx.alternatives?.length ? ` • البدائل: ${rx.alternatives.join(' | ')}` : '';
    const neverLine = rx.neverDo?.length ? ` • ممنوعات: ${rx.neverDo.join(' | ')}` : '';
    const dispLine = rx.disposition ? ` • القرار: ${rx.disposition}` : '';
    const text = clampText(
      `الشكوى: ${rx.complaint} • الروشتة: ${drugsLine}${altsLine}${neverLine}${dispLine} • نصائح: ${(rx.patientAdvice || []).join(' ')} • Red Flags: ${(rx.redFlags || []).join(' | ')}`,
      1450
    );
    kb.push({
      id: `kb-${rx.id}`,
      kind: 'rx',
      title: rx.title,
      rotation: rx.rotation,
      keywords: extractKeywords(`${rx.title} ${rx.category} ${rx.complaint} ${drugsLine}`),
      summary: clampText(rx.complaint, 220),
      clinicalText: text,
      sourceLabel: `أرشيف روشتات اطمئن المُدقّق — ${rx.category}`,
    });
  }

  // 4) Curated Egyptian Drug Safety Formulary (Pregnancy / Lactation / Renal / HTN)
  for (const d of EGYPTIAN_DRUG_FORMULARY) {
    const alts = (d.economicAlternatives || []).map((a) => `${a.name} (${a.note})`).join(' | ');
    const safety = d.safety || {};
    const text = clampText(
      `المادة الفعالة: ${d.activeIngredient} • البدائل: ${(d.aliases || []).join(', ')} • الجرعة: ${d.standardDose} • الحمل: [${safety.pregnancy?.level}] ${safety.pregnancy?.note} • الرضاعة: [${safety.lactation?.level}] ${safety.lactation?.note} • الكلى: [${safety.renal?.level}] ${safety.renal?.note} • الضغط: [${safety.hypertension?.level}] ${safety.hypertension?.note} • بدائل اقتصادية: ${alts}`,
      1150
    );
    kb.push({
      id: `kb-${d.id}`,
      kind: 'formulary',
      title: `${d.name} (${d.activeIngredient})`,
      rotation: 'all',
      keywords: extractKeywords(`${d.name} ${d.activeIngredient} ${(d.aliases || []).join(' ')} ${d.category}`),
      summary: clampText(d.standardDose, 220),
      clinicalText: text,
      sourceLabel: 'دليل أمان الأدوية والبدائل الاقتصادية في مصر — اطمئن',
    });
  }

  // 5) Practical Procedures
  for (const p of PROCEDURES_DATA) {
    const text = clampText(
      `الخطوات: ${(p.steps || []).join(' ')} • أخطاء قاتلة: ${(p.pitfalls || []).join(' | ')}`,
      1200
    );
    kb.push({
      id: `kb-${p.id}`,
      kind: 'procedure',
      title: p.title,
      rotation: p.rotation,
      keywords: extractKeywords(`${p.title} ${p.subtitle}`),
      summary: clampText(p.subtitle, 220),
      clinicalText: text,
      sourceLabel: 'مكتبة مهارات الإيد — اطمئن',
    });
  }

  const outDir = path.join(ROOT, 'api/_data');
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, 'etmaen-kb.json');
  fs.writeFileSync(outFile, JSON.stringify(kb, null, 2), 'utf8');

  const stat = fs.statSync(outFile);
  const byKind = kb.reduce((acc, item) => {
    acc[item.kind] = (acc[item.kind] || 0) + 1;
    return acc;
  }, {});

  console.log('KB_BUILD_OK:', outFile, 'size:', stat.size, 'bytes | totalEntries:', kb.length, '| breakdown:', byKind);
}

main();
