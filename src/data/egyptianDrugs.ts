import { EGYPTIAN_DRUG_FORMULARY } from './egyptianDrugFormulary';

/**
 * Automatically derives all primary trade names & aliases from the Egyptian Drug Formulary
 * plus extra ER staples so every drug inside cards & Rx templates renders as a tappable Rx badge.
 */
const extraTradeNames = [
  'Dextrose',
  'Zyloric',
  'Colchicine',
  'Allopurinol',
  'Spasmomen',
  'Maalox',
  'Gaviscon',
  'Betadine',
  'Tetanus Toxoid',
  'Diphenhydramine',
  'Biperiden',
  'Diazepam',
  'Morphine',
  'Tenecteplase',
  'Streptokinase',
  'Sedonase',
  'Hydralazine',
  'Amoxicillin',
  'Cefixime',
  'Suprax',
  'Ximacef',
  'Tavanic',
  'Levofloxacin',
  'Congestal',
  'Comtrex',
];

const set = new Set<string>(extraTradeNames);
for (const entry of EGYPTIAN_DRUG_FORMULARY) {
  set.add(entry.name);
  for (const alias of entry.aliases) {
    set.add(alias);
  }
}

export const EGYPTIAN_TRADE_DRUGS: string[] = Array.from(set);
