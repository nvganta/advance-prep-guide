'use client';

import { useApp } from '@/lib/context';
import { uiStrings } from '@/lib/i18n';
import { Day } from '@/lib/types';

interface DayTabsProps {
  days: Day[];
}

export default function DayTabs({ days }: DayTabsProps) {
  const { language, activeDay, setActiveDay, setExpandedSession } = useApp();
  const strings = uiStrings[language];

  return (
    <div className="border-b border-border bg-surface">
      <div className="max-w-3xl mx-auto px-4">
        <div className="flex gap-1 overflow-x-auto py-2 -mb-px scrollbar-hide">
          {days.map((day) => (
            <button
              key={day.id}
              onClick={() => {
                setActiveDay(day.id);
                setExpandedSession(null);
              }}
              className={`font-sans text-sm whitespace-nowrap px-4 py-2 rounded-t-lg transition-all border-b-2 ${
                activeDay === day.id
                  ? 'border-accent text-accent font-medium bg-accent/5'
                  : 'border-transparent text-foreground-muted hover:text-foreground hover:border-border'
              }`}
            >
              <span className="font-medium">{strings.dayLabel} {day.id}</span>
              <span className="hidden sm:inline text-xs ml-2 opacity-75">{day.title}</span>
            </button>
          ))}
          {/* Final Quiz tab */}
          <button
            onClick={() => {
              setActiveDay(0);
              setExpandedSession(null);
            }}
            className={`font-sans text-sm whitespace-nowrap px-4 py-2 rounded-t-lg transition-all border-b-2 ${
              activeDay === 0
                ? 'border-accent text-accent font-medium bg-accent/5'
                : 'border-transparent text-foreground-muted hover:text-foreground hover:border-border'
            }`}
          >
            <span className="font-medium">{strings.finalQuizTab}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
