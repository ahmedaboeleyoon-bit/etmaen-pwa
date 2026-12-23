import type { RxTemplate } from '../types';
import type { AppLanguage } from '../i18n';
import { RX_CATEGORIES } from './rxTemplates';
import { RX_TEMPLATES_EN_PART1, type RxTemplateTranslation } from './rxTemplatesEnPart1';
import { RX_TEMPLATES_EN_PART2 } from './rxTemplatesEnPart2';

export type RxCategory = (typeof RX_CATEGORIES)[number];
export type { RxTemplateTranslation };

export const RX_TEMPLATES_EN: Record<string, RxTemplateTranslation> = {
  ...RX_TEMPLATES_EN_PART1,
  ...RX_TEMPLATES_EN_PART2,
};

const RX_CATEGORY_EN_MAP: Record<RxCategory, string> = {
  'طوارئ وإنعاش': 'Emergency & Resuscitation',
  'صدر وأنف وأذن': 'Pulmonology & ENT',
  'جهاز هضمي وكبد': 'GI & Hepatology',
  'باطنة وقلب وغدد': 'Internal Med, Cardio & Endo',
  'مسالك وكلى': 'Urology & Nephrology',
  'أطفال وحديثي الولادة': 'Pediatrics & NICU',
  'جراحة وعظام وجلدية': 'Surgery, Ortho & Derm',
  'نساء وتوليد': 'OB/GYN',
};

export const RX_CATEGORY_EN: Record<RxCategory, string> & Record<string, string> = RX_CATEGORY_EN_MAP;

export function getLocalizedRxTemplate(rx: RxTemplate, lang: AppLanguage): RxTemplate {
  if (lang === 'ar') return rx;
  const tr = RX_TEMPLATES_EN[rx.id];
  if (!tr) return rx;

  return {
    ...rx,
    title: tr.title,
    complaint: tr.complaint,
    prescription: rx.prescription.map((item, idx) => {
      const trItem = tr.prescription[idx];
      if (!trItem) return item;
      const merged = {
        ...item,
        drug: trItem.drug,
        dose: trItem.dose,
        duration: trItem.duration,
      };
      if (trItem.egpNote !== undefined) {
        merged.egpNote = trItem.egpNote;
      } else {
        delete merged.egpNote;
      }
      return merged;
    }),
    alternatives: tr.alternatives !== undefined ? tr.alternatives : rx.alternatives,
    neverDo: tr.neverDo,
    disposition: tr.disposition,
    patientAdvice: tr.patientAdvice,
    redFlags: tr.redFlags,
  };
}
