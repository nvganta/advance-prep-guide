'use client';

import { useApp } from '@/lib/context';
import { uiStrings } from '@/lib/i18n';
import { Day } from '@/lib/types';
import SessionCard from './SessionCard';

interface DayContentProps {
  day: Day;
}

export default function DayContent({ day }: DayContentProps) {
  const { language } = useApp();
  const strings = uiStrings[language];

  return (
    <div className="lang-transition">
      {/* Day header */}
      <div className="mb-6">
        <h2 className="font-sans text-lg sm:text-xl font-bold text-foreground mb-1">
          {strings.dayLabel} {day.id}: {day.title}
        </h2>
        <p className="text-sm text-foreground-muted italic leading-relaxed">
          {day.theme}
        </p>
      </div>

      {/* Sessions */}
      {day.sessions.length > 0 ? (
        <div className="space-y-4">
          {day.sessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-border-light rounded-xl bg-surface">
          <p className="font-sans text-foreground-muted text-sm">
            {strings.comingSoon}
          </p>
        </div>
      )}
    </div>
  );
}
