"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type NarutoThemeContextType = {
  isNarutoTheme: boolean;
  setIsNarutoTheme: (isNarutoTheme: boolean) => void;
};

const NarutoThemeContext = createContext<NarutoThemeContextType | undefined>(undefined);

export function NarutoThemeProvider({ children }: { children: ReactNode }) {
  const [isNarutoTheme, setIsNarutoThemeState] = useState<boolean>(() => {
     if (typeof window === 'undefined') {
      return false;
    }
    const saved = localStorage.getItem("naruto-theme");
    return saved !== null ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem("naruto-theme", JSON.stringify(isNarutoTheme));
  }, [isNarutoTheme]);

  const setIsNarutoTheme = (value: boolean) => {
    setIsNarutoThemeState(value);
  }

  return (
    <NarutoThemeContext.Provider value={{ isNarutoTheme, setIsNarutoTheme }}>
      {children}
    </NarutoThemeContext.Provider>
  );
}

export function useNarutoTheme() {
  const context = useContext(NarutoThemeContext);
  if (context === undefined) {
    throw new Error("useNarutoTheme must be used within a NarutoThemeProvider");
  }
  return context;
}
