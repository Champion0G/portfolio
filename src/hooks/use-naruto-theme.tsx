"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type NarutoThemeContextType = {
  isNarutoTheme: boolean;
  setIsNarutoTheme: (isNarutoTheme: boolean) => void;
};

const NarutoThemeContext = createContext<NarutoThemeContextType | undefined>(undefined);

export function NarutoThemeProvider({ children }: { children: ReactNode }) {
  const [isNarutoTheme, setIsNarutoThemeState] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem("naruto-theme");
    if (saved !== null) {
      setIsNarutoThemeState(JSON.parse(saved));
    }
  }, []);


  useEffect(() => {
    if(isMounted) {
      localStorage.setItem("naruto-theme", JSON.stringify(isNarutoTheme));
    }
  }, [isNarutoTheme, isMounted]);

  const setIsNarutoTheme = (value: boolean) => {
    setIsNarutoThemeState(value);
  }

  if (!isMounted) {
    return null;
  }

  const value = {
    isNarutoTheme,
    setIsNarutoTheme,
  }

  return (
    <NarutoThemeContext.Provider value={value}>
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
