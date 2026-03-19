'use client';

import { useApp } from '@/lib/context';
import { uiStrings } from '@/lib/i18n';

export default function Footer() {
  const { language } = useApp();
  const strings = uiStrings[language];

  return (
    <footer className="mt-auto border-t border-border py-8">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <p className="font-sans text-xs text-foreground-muted">
          {strings.footer}
        </p>
      </div>
    </footer>
  );
}
