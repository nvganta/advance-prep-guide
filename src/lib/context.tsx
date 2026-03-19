'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Language } from './types';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  activeDay: number;
  setActiveDay: (day: number) => void;
  expandedSession: number | null;
  setExpandedSession: (id: number | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [activeDay, setActiveDay] = useState(1);
  const [expandedSession, setExpandedSession] = useState<number | null>(null);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        activeDay,
        setActiveDay,
        expandedSession,
        setExpandedSession,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
