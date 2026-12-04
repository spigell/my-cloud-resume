import * as data from '../data/common/sre-support-engineer-en';
import { buildResumeJson } from './build-resume-json';
// Keep the PDF within two pages: yandex and rostelecom are website/HH only.
const workKeys = [
  'uspio',
  'trading_startup',
  'amarkets',
  'gaijin',
  'equilibrium',
] as const;

const jsonData = buildResumeJson({
  data: data.data,
  lang: 'en',
  workKeys: [...workKeys],
});

console.log(jsonData);
