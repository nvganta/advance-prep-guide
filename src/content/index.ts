import { Day, FinalQuizQuestion, Language, Session } from '@/lib/types';
import { day1Sessions as day1En } from './en/day1/sessions';
import { day2Sessions as day2En } from './en/day2/sessions';
import { day3Sessions as day3En } from './en/day3/sessions';
import { day4Sessions as day4En } from './en/day4/sessions';
import { day5Sessions as day5En } from './en/day5/sessions';
import { day1Sessions as day1Te } from './te/day1/sessions';
import { day2Sessions as day2Te } from './te/day2/sessions';
import { day3Sessions as day3Te } from './te/day3/sessions';
import { day4Sessions as day4Te } from './te/day4/sessions';
import { day5Sessions as day5Te } from './te/day5/sessions';
import { day1Sessions as day1Hi } from './hi/day1/sessions';
import { day2Sessions as day2Hi } from './hi/day2/sessions';
import { day3Sessions as day3Hi } from './hi/day3/sessions';
import { day4Sessions as day4Hi } from './hi/day4/sessions';
import { day5Sessions as day5Hi } from './hi/day5/sessions';
import { finalQuizQuestions as quizEn } from './en/final-quiz';
import { finalQuizQuestions as quizTe } from './te/final-quiz';
import { finalQuizQuestions as quizHi } from './hi/final-quiz';
import { dayThemes } from '@/lib/i18n';

const dayTitles: Record<Language, string[]> = {
  en: [
    'Understanding AI',
    'How Machines Learn',
    'AI in Practice',
    'Classroom Applications',
    'Ethics, Governance, and Capstone',
  ],
  te: [
    'AI ని అర్థం చేసుకోవడం',
    'యంత్రాలు ఎలా నేర్చుకుంటాయి',
    'AI ఆచరణలో',
    'తరగతి గది అప్లికేషన్లు',
    'నీతి, పాలన మరియు క్యాప్‌స్టోన్',
  ],
  hi: [
    'AI को समझना',
    'मशीनें कैसे सीखती हैं',
    'AI व्यवहार में',
    'कक्षा में उपयोग',
    'नैतिकता, शासन और कैपस्टोन',
  ],
};

const sessionsByLang: Record<Language, Session[][]> = {
  en: [day1En, day2En, day3En, day4En, day5En],
  te: [day1Te, day2Te, day3Te, day4Te, day5Te],
  hi: [day1Hi, day2Hi, day3Hi, day4Hi, day5Hi],
};

const quizByLang: Record<Language, FinalQuizQuestion[]> = {
  en: quizEn,
  te: quizTe,
  hi: quizHi,
};

export function getDays(language: Language): Day[] {
  const titles = dayTitles[language];
  const themes = dayThemes[language];
  const sessions = sessionsByLang[language];

  return sessions.map((daySessions, i) => ({
    id: i + 1,
    title: titles[i],
    theme: themes[i],
    sessions: daySessions,
  }));
}

export function getFinalQuiz(language: Language): FinalQuizQuestion[] {
  return quizByLang[language];
}
