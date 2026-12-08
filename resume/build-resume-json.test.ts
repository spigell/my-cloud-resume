import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildResumeJson } from './src/pdf/build-resume-json';
import type { Data } from './src/data/common/types';

// Synthetic, non-personal data: only the shape matters for these tests.
const highlights = [
  'First highlight',
  'Second highlight',
  'Stack: Tool A, Tool B',
  'Third highlight',
  'Fourth highlight',
];

const data: Data = {
  basics: {
    // Name is a literal union of the real names; the tests do not need it.
    name: 'Example Person' as unknown as Data['basics']['name'],
    label: 'Example label',
    email: 'person@example.com',
    website: 'https://example.com',
    summary: 'Example summary',
    profiles: [],
  },
  languages: {
    english: { language: 'English', fluency: 'Fluent' },
  },
  work: {
    example: {
      name: 'Example Company',
      position: 'Engineer',
      startDate: '2020-01-01',
      summary: 'Example work summary',
      highlights,
    },
  },
  skills: [],
  education: {
    institution: 'Example University',
    url: 'https://example.com',
    area: 'Example area',
    studyType: 'Example degree',
    startDate: '2010-01-01',
    endDate: '2014-01-01',
  },
  certificates: {},
};

const buildHighlights = (maxHighlights?: number): string[] => {
  const json = JSON.parse(
    buildResumeJson({
      data,
      lang: 'en',
      workKeys: ['example'],
      certificateKeys: [],
      maxHighlights,
    }),
  );
  return json.work[0].highlights;
};

test('keeps only the first N ordinary highlights and the stack line', () => {
  assert.deepEqual(buildHighlights(2), [
    'First highlight',
    'Second highlight',
    'Stack: Tool A, Tool B',
  ]);
});

test('keeps every highlight when no limit is given', () => {
  assert.deepEqual(buildHighlights(), highlights);
});
