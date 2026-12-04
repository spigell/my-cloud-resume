import * as data from '../data/common/sre-support-engineer-ru';
import { buildResumeJson } from './build-resume-json';
// Keep the PDF within two pages: yandex, rostelecom and equilibrium are
// website/HH only (Russian text runs longer than English).
const workKeys = ['uspio', 'trading_startup', 'amarkets', 'gaijin'] as const;

const jsonData = buildResumeJson({
  data: data.data,
  lang: 'ru',
  workKeys: [...workKeys],
});

console.log(jsonData);
