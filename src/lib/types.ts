export type Language = 'en' | 'te' | 'hi';

export interface QuickCheckQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Session {
  id: number;
  title: string;
  programmeRef: string;
  description: string;
  body: string[];
  whyItMatters: {
    heading: string;
    content: string[];
  };
  quickCheck: QuickCheckQuestion[];
}

export interface Day {
  id: number;
  title: string;
  theme: string;
  sessions: Session[];
}

export interface FinalQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  dayRef: number;
}

export interface UIStrings {
  appName: string;
  subtitle: string;
  dayLabel: string;
  sessionLabel: string;
  whyItMattersHeading: string;
  quickCheckHeading: string;
  checkAnswer: string;
  correct: string;
  incorrect: string;
  nextQuestion: string;
  tryAgain: string;
  footer: string;
  prepFor: string;
  readingTime: string;
  minutes: string;
  comingSoon: string;
  selectDay: string;
  finalQuizTab: string;
  finalQuizTitle: string;
  finalQuizDescription: string;
  finalQuizScore: string;
  finalQuizRestart: string;
  finalQuizComplete: string;
  finalQuizFromDay: string;
}
