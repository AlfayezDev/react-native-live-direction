import type { Language } from './translations';

// Arabic has six plural categories; the noun phrase changes shape, not just the number.
// Intl.PluralRules is not available on this Hermes build, so classify manually.
function category(count: number): 'zero' | 'one' | 'two' | 'few' | 'many' | 'other' {
  if (count === 0) return 'zero';
  if (count === 1) return 'one';
  if (count === 2) return 'two';
  const mod100 = count % 100;
  if (mod100 >= 3 && mod100 <= 10) return 'few';
  if (mod100 >= 11 && mod100 <= 99) return 'many';
  return 'other';
}

const projects: Record<string, string> = {
  zero: 'لا توجد مشاريع مطابقة',
  one: 'مشروع واحد مطابق',
  two: 'مشروعان مطابقان',
  few: '{n} مشاريع مطابقة',
  many: '{n} مشروعًا مطابقًا',
  other: '{n} مشروع مطابق',
};

export function matchingProjects(count: number, language: Language) {
  if (language === 'en') return count === 1 ? '1 matching project' : `${count} matching projects`;
  return projects[category(count)].replace('{n}', String(count));
}
