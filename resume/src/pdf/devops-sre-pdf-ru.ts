import * as ru from '../data/common/sre-devops-ru';
import { buildResumeJson } from './build-resume-json';

// Russian text runs longer than English, so the oldest PDF role
// (equilibrium) is also left out, and each job shows only its first five
// highlights, to keep the PDF within two pages.
const jsonData = buildResumeJson({
  data: ru.data,
  lang: 'ru',
  workKeys: ['uspio', 'trading_startup', 'amarkets', 'gaijin'],
  maxHighlights: 5,
});

console.log(jsonData);
