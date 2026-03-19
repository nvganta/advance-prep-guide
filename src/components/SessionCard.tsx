'use client';

import { useApp } from '@/lib/context';
import { uiStrings } from '@/lib/i18n';
import { Session } from '@/lib/types';
import QuickCheck from './QuickCheck';

interface SessionCardProps {
  session: Session;
}

export default function SessionCard({ session }: SessionCardProps) {
  const { language, expandedSession, setExpandedSession } = useApp();
  const strings = uiStrings[language];
  const isExpanded = expandedSession === session.id;

  const readingTime = Math.ceil(
    session.body.join(' ').split(/\s+/).length / 200
  );

  const toggleExpanded = () => {
    setExpandedSession(isExpanded ? null : session.id);
  };

  return (
    <article className="border border-border rounded-xl bg-surface overflow-hidden transition-all">
      <button
        onClick={toggleExpanded}
        className="w-full text-left p-5 sm:p-6 cursor-pointer group"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="font-sans text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                {strings.sessionLabel} {session.id}
              </span>
              <span className="font-sans text-xs text-foreground-muted">
                {readingTime} {strings.minutes} {strings.readingTime}
              </span>
            </div>
            <h3 className="font-sans text-base sm:text-lg font-semibold text-foreground leading-snug mb-1">
              {session.title}
            </h3>
            <p className="text-sm text-foreground-muted leading-relaxed">
              {session.description}
            </p>
            <p className="font-sans text-xs text-foreground-muted mt-2 opacity-70">
              {strings.prepFor} {session.id}: {session.programmeRef.split(': ').slice(1).join(': ')}
            </p>
          </div>
          <div className="flex-shrink-0 mt-1">
            <svg
              className={`w-5 h-5 text-foreground-muted transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="px-5 sm:px-6 pb-6 border-t border-border-light pt-6 lang-transition">
          {/* Core Concept */}
          <div className="prose max-w-none">
            {session.body.map((paragraph, i) => (
              <p key={i} className="text-base leading-[1.8] text-foreground">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Why This Matters */}
          <div className="mt-8 bg-surface-warm border border-accent/20 rounded-xl p-5 sm:p-6">
            <h3 className="font-sans text-base font-semibold text-accent mb-3">
              {strings.whyItMattersHeading}
            </h3>
            <div className="prose max-w-none">
              {session.whyItMatters.content.map((paragraph, i) => (
                <p key={i} className="text-sm leading-[1.8] text-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Quick Check */}
          {session.quickCheck.length > 0 && (
            <QuickCheck questions={session.quickCheck} />
          )}
        </div>
      )}
    </article>
  );
}
