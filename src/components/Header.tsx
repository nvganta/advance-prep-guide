'use client';

import { useApp } from '@/lib/context';
import { uiStrings } from '@/lib/i18n';
import { Language } from '@/lib/types';

const languages: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'hi', label: 'हिंदी' },
];

export default function Header() {
  const { language, setLanguage } = useApp();
  const strings = uiStrings[language];

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="font-sans text-xl font-bold tracking-tight text-foreground">
            {strings.appName}
          </h1>
          <p className="font-sans text-xs text-foreground-muted mt-0.5">
            {strings.subtitle}
          </p>
        </div>
        <div className="flex items-center gap-1 bg-border-light rounded-lg p-1">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`font-sans text-xs px-3 py-1.5 rounded-md transition-all ${
                language === lang.code
                  ? 'bg-accent text-white font-medium shadow-sm'
                  : 'text-foreground-muted hover:text-foreground hover:bg-surface'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
