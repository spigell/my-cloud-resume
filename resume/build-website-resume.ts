import fs from 'fs';
import path from 'path';
import Handlebars from 'handlebars';
import { Data, Skill } from './src/data/common/types';

const getArgValue = (flags: string[]): string | undefined => {
  let result: string | undefined;

  for (let i = 0; i < process.argv.length; i += 1) {
    if (flags.includes(process.argv[i])) {
      const nextValue = process.argv[i + 1];
      if (!nextValue || nextValue.startsWith('-')) {
        throw new Error(`Missing value for ${process.argv[i]}`);
      }
      result = nextValue;
    }
  }

  return result;
};

const variantFlag = getArgValue(['--variant', '-v']);
const variant = variantFlag ?? process.env.RESUME_VARIANT ?? 'sre-devops-en';

if (!/^[a-z0-9-]+$/.test(variant)) {
  throw new Error(`Invalid resume variant "${variant}"`);
}

const dataPath = path.join(__dirname, 'src/data/common', `${variant}.ts`);

if (!fs.existsSync(dataPath)) {
  throw new Error(`Resume data file not found for variant "${variant}"`);
}

const data: Data = require(dataPath).data as Data;

const templateSource = fs.readFileSync(
  path.join(__dirname, 'src/website/resume.hbs'),
  'utf8',
);
const artifactDir = path.join(__dirname, 'artifacts');
const variantOutputFileName = `resume-${variant}.html`;
const variantOutputPath = path.join(artifactDir, variantOutputFileName);
const canonicalOutputPath = path.join(artifactDir, 'resume.html');

fs.mkdirSync(artifactDir, { recursive: true });

Handlebars.registerHelper('nl2br', (text: string) => {
  return new Handlebars.SafeString(
    Handlebars.escapeExpression(text).replace(/\n/g, '<br />'),
  );
});

Handlebars.registerHelper('formatDateRange', (start: string, end?: string) => {
  return end ? `${start} - ${end}` : start;
});

Handlebars.registerHelper('join', (arr: Skill['keywords'], sep: string) =>
  arr.join(sep),
);

const template = Handlebars.compile(templateSource);

const [firstName, ...rest] = data.basics.name.split(' ');
const lastName = rest.join(' ');

const summaryHtml = data.basics.summary
  .split('\n')
  .map((l: string) => l.trim())
  .filter(Boolean)
  .join('<br />');

const workLogos: Record<string, string> = {
  amarkets: 'logo-amarkets',
  gaijin: 'logo-gaijin-ent',
  yandex: 'logo-yandex-cloud',
  rostelecom: 'logo-rtk',
  restream: 'logo-rtk',
};

const certificateLogos: Record<string, string> = {
  cka: 'logo-cka',
  cks: 'logo-cks',
  rhce: 'logo-rhce',
};

const certificatesArray = Object.entries(data.certificates).map(
  ([key, value]) => ({
    ...value,
    logoClass: certificateLogos[key] || undefined,
  }),
);

const workArray = Object.entries(data.work).map(([key, value]) => ({
  ...value,
  summaryHtml: value.summary
    .split('\n')
    .map((l: string) => l.trim())
    .filter(Boolean)
    .join('<br />'),
  logoClass: workLogos[key] || undefined,
}));

// Search engines and link previews show these. The description comes from
// basics.description when a variant sets one, otherwise from the label and
// the first sentence of the summary, cut to about 160 characters.
const pageTitle = `${data.basics.name}, ${data.basics.label}`;
const truncate = (text: string, max: number): string => {
  if (text.length <= max) {
    return text;
  }
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};
const firstSentence = data.basics.summary.split(/(?<=\.)\s/)[0] ?? '';
const metaDescription = truncate(
  data.basics.description ?? `${data.basics.label}. ${firstSentence}`,
  160,
);
const canonicalUrl = `${data.basics.website.replace(/\/$/, '')}/resume.html`;

const html = template({
  ...data,
  firstName,
  lastName,
  workArray,
  summaryHtml,
  certificatesArray,
  pageTitle,
  metaDescription,
  canonicalUrl,
});

fs.writeFileSync(variantOutputPath, html);
console.log(`Generated ${variantOutputPath}`);

if (variant === 'sre-devops-en') {
  fs.writeFileSync(canonicalOutputPath, html);
  console.log(`Generated ${canonicalOutputPath}`);
}
