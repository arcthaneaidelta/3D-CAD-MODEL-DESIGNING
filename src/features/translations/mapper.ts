import { CandidateAnswers } from '../../types';

export interface TranslatedRow {
  labelHu: string;
  valueHu: string;
  labelDe: string;
  valueDe: string;
  labelEn: string;
  valueEn: string;
}

const START_MAP = {
  immediately: {
    hu: 'Azonnal tudok kezdeni',
    de: 'Sofort verfügbar',
    en: 'Immediately',
  },
  two_weeks: {
    hu: '2 héten belül',
    de: 'Innerhalb von 2 Wochen',
    en: 'Within 2 weeks',
  },
  one_month: {
    hu: '1 hónapon belül',
    de: 'Innerhalb von 1 Monat',
    en: 'Within 1 month',
  },
  flexible: {
    hu: 'Rugalmas, megbeszélés szerint',
    de: 'Flexibel nach Absprache',
    en: 'Flexible by arrangement',
  },
};

const SCHEDULE_MAP = {
  day_shift: { hu: 'Nappali műszak', de: 'Tagschicht', en: 'Day shift' },
  night_shift: { hu: 'Éjszakai műszak', de: 'Nachtschicht', en: 'Night shift' },
  rotating_shifts: { hu: 'Több műszakos munkarend', de: 'Schichtarbeit', en: 'Rotating shifts' },
  flexible: { hu: 'Rugalmas munkarend', de: 'Flexibel', en: 'Flexible schedule' },
};

const EMP_TYPE_MAP = {
  full_time: { hu: 'Teljes munkaidő', de: 'Vollzeit', en: 'Full-time' },
  part_time: { hu: 'Részmunkaidő', de: 'Teilzeit', en: 'Part-time' },
  both: { hu: 'Teljes és részmunkaidő is', de: 'Vollzeit oder Teilzeit', en: 'Full-time or part-time' },
};

const TRANSPORT_MAP = {
  yes_car: { hu: 'Igen, saját autóval rendelkezem', de: 'Ja, eigenes Fahrzeug vorhanden', en: 'Yes, own car' },
  yes_license: { hu: 'Jogosítványom van, autóm nincs', de: 'Führerschein vorhanden, kein eigenes Auto', en: 'Driving license, no car' },
  no: { hu: 'Nincs saját közlekedési eszközöm', de: 'Kein eigenes Fahrzeug', en: 'No own transport' },
};

const EXP_YEARS_MAP = {
  '0': { hu: 'Nincs korábbi tapasztalat', de: 'Keine Berufserfahrung', en: 'No prior experience' },
  '1_2': { hu: '1–2 év tapasztalat', de: '1–2 Jahre Berufserfahrung', en: '1–2 years' },
  '3_5': { hu: '3–5 év tapasztalat', de: '3–5 Jahre Berufserfahrung', en: '3–5 years' },
  '5_plus': { hu: '5+ év tapasztalat', de: 'Über 5 Jahre Berufserfahrung', en: '5+ years' },
};

const LANG_LEVEL_MAP = {
  none: { hu: 'Nem beszélem', de: 'Keine Kenntnisse', en: 'None' },
  basic: { hu: 'Alapfok (A1–A2)', de: 'Grundkenntnisse (A1–A2)', en: 'Basic (A1–A2)' },
  intermediate: { hu: 'Középfok (B1–B2)', de: 'Gute Kenntnisse (B1–B2)', en: 'Intermediate (B1–B2)' },
  fluent: { hu: 'Felsőfok (C1)', de: 'Fließend (C1)', en: 'Fluent (C1)' },
};

const YES_NO_MAP = {
  yes: { hu: 'Igen', de: 'Ja', en: 'Yes' },
  no: { hu: 'Nem', de: 'Nein', en: 'No' },
  in_progress: { hu: 'Folyamatban', de: 'In Ausbildung', en: 'In progress' },
  unsure: { hu: 'Még nem döntöttem el', de: 'Noch unentschieden', en: 'Undecided' },
};

export function mapAnswersToTranslations(answers: CandidateAnswers): TranslatedRow[] {
  return [
    {
      labelHu: 'Teljes név',
      valueHu: answers.fullName,
      labelDe: 'Vollständiger Name',
      valueDe: answers.fullName,
      labelEn: 'Full name',
      valueEn: answers.fullName,
    },
    {
      labelHu: 'Lakóhely',
      valueHu: answers.city,
      labelDe: 'Aktueller Wohnort',
      valueDe: answers.city,
      labelEn: 'Current city',
      valueEn: answers.city,
    },
    {
      labelHu: 'Munkába állás',
      valueHu: START_MAP[answers.startAvailability].hu,
      labelDe: 'Verfügbarkeit',
      valueDe: START_MAP[answers.startAvailability].de,
      labelEn: 'Availability',
      valueEn: START_MAP[answers.startAvailability].en,
    },
    {
      labelHu: 'Foglalkoztatás típusa',
      valueHu: EMP_TYPE_MAP[answers.employmentType].hu,
      labelDe: 'Beschäftigungsart',
      valueDe: EMP_TYPE_MAP[answers.employmentType].de,
      labelEn: 'Employment type',
      valueEn: EMP_TYPE_MAP[answers.employmentType].en,
    },
    {
      labelHu: 'Preferált munkarend',
      valueHu: SCHEDULE_MAP[answers.preferredSchedule].hu,
      labelDe: 'Bevorzugte Arbeitszeit',
      valueDe: SCHEDULE_MAP[answers.preferredSchedule].de,
      labelEn: 'Preferred schedule',
      valueEn: SCHEDULE_MAP[answers.preferredSchedule].en,
    },
    {
      labelHu: 'Szakmai tapasztalat',
      valueHu: EXP_YEARS_MAP[answers.yearsExperience].hu,
      labelDe: 'Berufserfahrung',
      valueDe: EXP_YEARS_MAP[answers.yearsExperience].de,
      labelEn: 'Work experience',
      valueEn: EXP_YEARS_MAP[answers.yearsExperience].en,
    },
    {
      labelHu: 'Korábbi munkakör',
      valueHu: answers.previousRole || 'Nincs megadva',
      labelDe: 'Frühere Tätigkeit',
      valueDe: answers.previousRole || 'Keine Angabe',
      labelEn: 'Previous role',
      valueEn: answers.previousRole || 'Not specified',
    },
    {
      labelHu: 'Német nyelvtudás',
      valueHu: LANG_LEVEL_MAP[answers.germanLevel].hu,
      labelDe: 'Deutschkenntnisse',
      valueDe: LANG_LEVEL_MAP[answers.germanLevel].de,
      labelEn: 'German proficiency',
      valueEn: LANG_LEVEL_MAP[answers.germanLevel].en,
    },
    {
      labelHu: 'Angol nyelvtudás',
      valueHu: LANG_LEVEL_MAP[answers.englishLevel].hu,
      labelDe: 'Englischkenntnisse',
      valueDe: LANG_LEVEL_MAP[answers.englishLevel].de,
      labelEn: 'English proficiency',
      valueEn: LANG_LEVEL_MAP[answers.englishLevel].en,
    },
    {
      labelHu: 'Saját közlekedés',
      valueHu: TRANSPORT_MAP[answers.ownTransport].hu,
      labelDe: 'Mobilität / Fahrzeug',
      valueDe: TRANSPORT_MAP[answers.ownTransport].de,
      labelEn: 'Own transport',
      valueEn: TRANSPORT_MAP[answers.ownTransport].en,
    },
    {
      labelHu: 'Szállásigény',
      valueHu: answers.needsAccommodation === 'yes' ? 'Szállásra van szükségem' : 'Nem szükséges szállás',
      labelDe: 'Unterkunft',
      valueDe: answers.needsAccommodation === 'yes' ? 'Erforderlich' : 'Nicht erforderlich',
      labelEn: 'Accommodation',
      valueEn: answers.needsAccommodation === 'yes' ? 'Required' : 'Not required',
    },
    {
      labelHu: 'Hosszú távú külföldi munka',
      valueHu: YES_NO_MAP[answers.longTermAbroad].hu,
      labelDe: 'Langfristige Beschäftigung',
      valueDe: YES_NO_MAP[answers.longTermAbroad].de,
      labelEn: 'Long-term availability',
      valueEn: YES_NO_MAP[answers.longTermAbroad].en,
    },
  ];
}

export function generateEmployerEmail(
  jobTitle: string,
  companyName: string,
  answers: CandidateAnswers,
  targetLang: 'de' | 'en'
): { subject: string; body: string } {
  const rows = mapAnswersToTranslations(answers);

  if (targetLang === 'de') {
    const lines = rows.map((r) => `- ${r.labelDe}: ${r.valueDe}`).join('\n');
    return {
      subject: `Neue Bewerbung – ${jobTitle} – EUROBRIDGE`,
      body: `Sehr geehrtes Team von ${companyName},\n\nüber EUROBRIDGE ist eine neue strukturierte Bewerbung für die Position "${jobTitle}" eingegangen.\n\nKandidatenübersicht (automatisch aus dem ungarischen Fragebogen übersetzt):\n${lines}\n\nKontaktdaten:\nE-Mail: ${answers.email}\nTelefon: ${answers.phone}\n\nMit freundlichen Grüßen\nIhr EUROBRIDGE Team (Demo-Vorschau)`,
    };
  }

  const lines = rows.map((r) => `- ${r.labelEn}: ${r.valueEn}`).join('\n');
  return {
    subject: `New Application – ${jobTitle} – EUROBRIDGE`,
    body: `Dear ${companyName} team,\n\nA new structured application for "${jobTitle}" has been submitted via EUROBRIDGE.\n\nCandidate Summary (translated from Hungarian questionnaire):\n${lines}\n\nContact Details:\nEmail: ${answers.email}\nPhone: ${answers.phone}\n\nBest regards,\nEUROBRIDGE Team (Demo Preview)`,
  };
}
