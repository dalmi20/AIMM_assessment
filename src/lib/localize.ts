import questionsFr from '@/data/questionnaire.json';
import questionsEn from '@/data/questionnaire.en.json';
import type { Language } from '@/lib/i18n';

// The French questionnaire is the reference: answers, skip rules and exports
// are keyed by its texts. The English file mirrors it entry for entry and is
// only used for display.

interface QuestionKey {
  dimension: string;
  indicator: string;
  question: string;
}

const keyOf = (q: QuestionKey) => `${q.dimension}|${q.indicator}|${q.question}`;

const EN_BY_KEY = new Map(questionsFr.map((q, i) => [keyOf(q), questionsEn[i]]));
const DIMENSIONS_EN = new Map(
  questionsFr.map((q, i) => [q.dimension, questionsEn[i].dimension])
);
const ROLES_EN = new Map(questionsFr.map((q, i) => [q.role, questionsEn[i].role]));

const JOB_TITLES_EN: Record<string, string> = {
  "Chargé d'affaires": 'Business manager',
  'Contrôleur FAT Élec': 'FAT inspector (Electrical)',
  'Contrôleur FAT Méca': 'FAT inspector (Mechanical)',
  'Contrôleur Méca': 'Mechanical inspector',
  'Responsable de contrôle opérationnel': 'Operational control manager',
  'Chef de projet': 'Project manager',
  "Assistant chargé d'affaires": 'Business manager assistant',
  'Responsable de production': 'Production manager',
  "Responsable d'achat": 'Purchasing manager',
};

export function localizeQuestion<T extends QuestionKey & { options: string[] }>(
  q: T,
  lang: Language
): QuestionKey & { options: string[] } {
  const translated = lang === 'en' ? EN_BY_KEY.get(keyOf(q)) : undefined;
  return translated ?? q;
}

export function localizeAnswer<
  T extends QuestionKey & { selectedOption: number; selectedText: string }
>(answer: T, lang: Language): QuestionKey & { selectedText: string } {
  const translated = lang === 'en' ? EN_BY_KEY.get(keyOf(answer)) : undefined;
  if (!translated) return answer;
  return {
    dimension: translated.dimension,
    indicator: translated.indicator,
    question: translated.question,
    selectedText: translated.options[answer.selectedOption] ?? answer.selectedText,
  };
}

export function localizeDimension(name: string, lang: Language): string {
  return (lang === 'en' && DIMENSIONS_EN.get(name)) || name;
}

export function localizeRole(role: string, lang: Language): string {
  return (lang === 'en' && ROLES_EN.get(role)) || role;
}

// Custom job titles typed by the user have no translation and are shown as entered
export function localizeJobTitle(title: string, lang: Language): string {
  return (lang === 'en' && JOB_TITLES_EN[title]) || title;
}
