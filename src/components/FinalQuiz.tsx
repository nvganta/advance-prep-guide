'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/lib/context';
import { uiStrings } from '@/lib/i18n';
import { FinalQuizQuestion } from '@/lib/types';

interface FinalQuizProps {
  questions: FinalQuizQuestion[];
}

export default function FinalQuiz({ questions }: FinalQuizProps) {
  const { language } = useApp();
  const strings = uiStrings[language];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const total = questions.length;

  // Reset quiz when language changes
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setCompleted(false);
  }, [language]);

  if (total === 0) {
    return (
      <div className="lang-transition">
        <div className="mb-6">
          <h2 className="font-sans text-lg sm:text-xl font-bold text-foreground mb-1">
            {strings.finalQuizTitle}
          </h2>
        </div>
        <div className="text-center py-16 border border-border-light rounded-xl bg-surface">
          <p className="font-sans text-foreground-muted text-sm">
            {strings.comingSoon}
          </p>
        </div>
      </div>
    );
  }

  const question = questions[currentIndex];
  const progress = ((currentIndex + (showResult ? 1 : 0)) / total) * 100;

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setShowResult(true);
    if (selectedOption === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex === total - 1) {
      setCompleted(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setShowResult(false);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const percentage = Math.round((score / total) * 100);
    const isGood = percentage >= 70;

    return (
      <div className="lang-transition">
        <div className="mb-6">
          <h2 className="font-sans text-lg sm:text-xl font-bold text-foreground mb-1">
            {strings.finalQuizTitle}
          </h2>
          <p className="text-sm text-foreground-muted italic leading-relaxed">
            {strings.finalQuizDescription}
          </p>
        </div>

        <div className="border border-border rounded-xl bg-surface p-6 sm:p-8 text-center">
          <div className="mb-6">
            <p className="font-sans text-sm font-medium text-foreground-muted mb-2">
              {strings.finalQuizComplete}
            </p>
            <div className={`text-5xl font-bold font-sans mb-2 ${isGood ? 'text-correct' : 'text-accent'}`}>
              {score}/{total}
            </div>
            <p className="font-sans text-lg text-foreground-muted">
              {percentage}%
            </p>
          </div>

          {/* Score bar */}
          <div className="w-full max-w-xs mx-auto h-3 bg-border rounded-full overflow-hidden mb-8">
            <div
              className={`h-full rounded-full transition-all duration-500 ${isGood ? 'bg-correct' : 'bg-accent'}`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <button
            onClick={handleRestart}
            className="font-sans text-sm font-medium px-6 py-2.5 rounded-lg bg-accent text-white hover:bg-accent-hover transition-all cursor-pointer"
          >
            {strings.finalQuizRestart}
          </button>
        </div>
      </div>
    );
  }

  const isCorrect = selectedOption === question.correctIndex;

  return (
    <div className="lang-transition">
      <div className="mb-6">
        <h2 className="font-sans text-lg sm:text-xl font-bold text-foreground mb-1">
          {strings.finalQuizTitle}
        </h2>
        <p className="text-sm text-foreground-muted italic leading-relaxed">
          {strings.finalQuizDescription}
        </p>
      </div>

      {/* Progress bar */}
      <div className="w-full h-2 bg-border rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-accent rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="border border-border rounded-xl bg-surface p-5 sm:p-6">
        {/* Question header */}
        <div className="flex items-center justify-between mb-1">
          <p className="font-sans text-xs text-foreground-muted">
            {currentIndex + 1} / {total}
          </p>
          <span className="font-sans text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full">
            {strings.finalQuizFromDay} {question.dayRef}
          </span>
        </div>

        <p className="font-sans text-sm font-medium text-foreground-muted mb-5">
          {strings.finalQuizScore}: {score}
        </p>

        {/* Question */}
        <p className="text-base leading-relaxed mb-5 text-foreground">
          {question.question}
        </p>

        {/* Options */}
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

        {/* Check Answer button */}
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

        {/* Result */}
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

        {/* Next button */}
        {showResult && (
          <div className="mt-4">
            <button
              onClick={handleNext}
              className="font-sans text-sm font-medium px-5 py-2.5 rounded-lg bg-accent text-white hover:bg-accent-hover transition-all cursor-pointer"
            >
              {currentIndex === total - 1 ? strings.finalQuizComplete : strings.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
