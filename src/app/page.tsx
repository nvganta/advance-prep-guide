'use client';

import { useApp } from '@/lib/context';
import { getDays, getFinalQuiz } from '@/content';
import Header from '@/components/Header';
import DayTabs from '@/components/DayTabs';
import DayContent from '@/components/DayContent';
import FinalQuiz from '@/components/FinalQuiz';
import Footer from '@/components/Footer';

export default function Home() {
  const { language, activeDay } = useApp();
  const days = getDays(language);
  const currentDay = days.find((d) => d.id === activeDay);
  const quizQuestions = getFinalQuiz(language);

  return (
    <>
      <Header />
      <DayTabs days={days} />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 py-8">
          {activeDay === 0 ? (
            <FinalQuiz questions={quizQuestions} />
          ) : (
            currentDay && <DayContent day={currentDay} />
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
