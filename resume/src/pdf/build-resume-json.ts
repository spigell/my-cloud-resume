import { Data } from '../data/common/types';

type WorkKey = keyof Data['work'];

export interface BuildResumeJsonOptions {
  data: Data;
  lang: string;
  version?: string;
  workKeys?: WorkKey[];
  certificateKeys?: (keyof Data['certificates'])[];
  languages?: { language: string; fluency: string }[];
  // Keep at most this many highlights per job (most important first in the
  // data); the stack line is always kept. The website and HeadHunter resumes
  // always show every highlight.
  maxHighlights?: number;
}

const isStackLine = (highlight: string): boolean =>
  /^(Stack|Стек):/.test(highlight);

const limitHighlights = (
  highlights: string[] | undefined,
  maxHighlights: number | undefined,
): string[] | undefined => {
  if (!highlights || maxHighlights === undefined) {
    return highlights;
  }
  const bullets = highlights.filter((h) => !isStackLine(h));
  const stack = highlights.filter(isStackLine);
  return [...bullets.slice(0, maxHighlights), ...stack];
};

// The PDF must stay within two pages, so the oldest roles (yandex,
// rostelecom, restream) are left out here; the website and HeadHunter
// resumes keep every role.
const defaultWorkKeys: WorkKey[] = [
  'uspio',
  'trading_startup',
  'amarkets',
  'gaijin',
  'equilibrium',
];

const defaultCertificateKeys: Array<keyof Data['certificates']> = [
  'cka',
  'cks',
];

export const buildResumeJson = ({
  data,
  lang,
  version = 'v0.0.1',
  workKeys = defaultWorkKeys,
  certificateKeys = defaultCertificateKeys,
  languages,
  maxHighlights,
}: BuildResumeJsonOptions): string => {
  const work = workKeys
    .map((key) => data.work[key])
    .filter((entry): entry is Data['work'][keyof Data['work']] =>
      Boolean(entry),
    )
    .map((entry) => ({
      ...entry,
      highlights: limitHighlights(entry.highlights, maxHighlights),
    }));

  const certificates = certificateKeys
    .map((key) => data.certificates[key])
    .filter(
      (entry): entry is Data['certificates'][keyof Data['certificates']] =>
        Boolean(entry),
    );

  const languageEntries =
    languages ??
    [data.languages.russian, data.languages.english].filter(
      (langEntry): langEntry is Data['languages'][keyof Data['languages']] =>
        Boolean(langEntry),
    );

  const payload = {
    meta: {
      version,
      'x-lang': lang,
    },
    basics: data.basics,
    work,
    certificates,
    languages: languageEntries,
  };

  return JSON.stringify(payload, null, 2);
};
