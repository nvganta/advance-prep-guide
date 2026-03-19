'use client';

import { useState } from 'react';
import { useApp } from '@/lib/context';
import { uiStrings } from '@/lib/i18n';
import { QuickCheckQuestion } from '@/lib/types';

interface QuickCheckProps {
  questions: QuickCheckQuestion[];
}

export default function QuickCheck({ questions }: QuickCheckProps) {
  const { language } = useApp();
  const strings = uiStrings[language];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const question = questions[currentIndex];
  if (!question) return null;

  const isCorrect = selectedOption === question.correctIndex;
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setShowResult(true);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setShowResult(false);
  };

  const handleTryAgain = () => {
    setSelectedOption(null);
    setShowResult(false);
  };

  return (
    <div className="mt-8 border border-border rounded-xl p-5 sm:p-6 bg-surface">
      <h3 className="font-sans text-base font-semibold text-foreground mb-1">
        {strings.quickCheckHeading}
      </h3>
      <p className="font-sans text-xs text-foreground-muted mb-5">
        {currentIndex + 1} / {questions.length}
      </p>

      <p className="text-base leading-relaxed mb-5 text-foreground">
        {question.question}
      </p>

      <div className="space-y-2.5 mb-5">
        {question.options.map((option, i) => {
          let optionStyle = 'border-border hover:border-accent/40 hover:bg-accent/5';
          if (selectedOption === i && !showResult) {
            optionStyle = 'border-accent bg-accent/10';
          }
          if (showResult && i === question.correctIndex) {
            optionStyle = 'border-correct bg-correct-bg';
          }
          if (showResult && selectedOption === i && !isCorrect) {
            optionStyle = 'border-incorrect bg-incorrect-bg';
          }

          return (
            <button
              key={i}
              onClick={() => {
                if (!showResult) setSelectedOption(i);
              }}
              disabled={showResult}
              className={`w-full text-left p-3.5 rounded-lg border-2 transition-all text-sm leading-relaxed ${optionStyle} ${
                showResult ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span className="font-sans font-medium text-foreground-muted mr-2">
                {String.fromCharCode(65 + i)}.
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {!showResult && (
        <button
          onClick={handleCheckAnswer}
          disabled={selectedOption === null}
          className={`font-sans text-sm font-medium px-5 py-2.5 rounded-lg transition-all ${
            selectedOption === null
              ? 'bg-border text-foreground-muted cursor-not-allowed'
              : 'bg-accent text-white hover:bg-accent-hover cursor-pointer'
          }`}
        >
          {strings.checkAnswer}
        </button>
      )}

      {showResult && (
        <div className={`rounded-lg p-4 mb-4 ${isCorrect ? 'bg-correct-bg' : 'bg-incorrect-bg'}`}>
          <p className={`font-sans text-sm font-semibold mb-2 ${isCorrect ? 'text-correct' : 'text-incorrect'}`}>
            {isCorrect ? strings.correct : strings.incorrect}
          </p>
          <p className="text-sm leading-relaxed text-foreground">
            {question.explanation}
          </p>
        </div>
      )}

      {showResult && (
        <div className="flex gap-3 mt-4">
          {!isCorrect && (
            <button
              onClick={handleTryAgain}
              className="font-sans text-sm font-medium px-5 py-2.5 rounded-lg border border-border text-foreground-muted hover:text-foreground hover:border-foreground-muted transition-all cursor-pointer"
            >
              {strings.tryAgain}
            </button>
          )}
          {!isLastQuestion && (
            <button
              onClick={handleNext}
              className="font-sans text-sm font-medium px-5 py-2.5 rounded-lg bg-accent text-white hover:bg-accent-hover transition-all cursor-pointer"
            >
              {strings.nextQuestion}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
