"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  THEME_STORAGE_KEY,
  type ResolvedTheme,
  type ThemePreference,
  resolveThemePreference,
} from "@/lib/theme";

type ThemeContextValue = {
  preference: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setPreference: (theme: ThemePreference) => void;
  cyclePreference: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const PREFERENCE_ORDER: ThemePreference[] = ["system", "light", "dark"];

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [preference, setPreferenceState] = useState<ThemePreference>("system");
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");

  useEffect(() => {
    const storedPreference = window.localStorage.getItem(
      THEME_STORAGE_KEY,
    ) as ThemePreference | null;
    if (
      storedPreference === "light" ||
      storedPreference === "dark" ||
      storedPreference === "system"
    ) {
      setPreferenceState(storedPreference);
    }
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const updateTheme = () => {
      const nextResolved = resolveThemePreference(
        preference,
        mediaQuery.matches ? "dark" : "light",
      );

      setResolvedTheme(nextResolved);
      document.documentElement.dataset.theme = nextResolved;
    };

    updateTheme();
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);

    const handleChange = () => updateTheme();
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [preference]);

  const value: ThemeContextValue = {
    preference,
    resolvedTheme,
    setPreference: setPreferenceState,
    cyclePreference: () => {
      const currentIndex = PREFERENCE_ORDER.indexOf(preference);
      const nextPreference =
        PREFERENCE_ORDER[(currentIndex + 1) % PREFERENCE_ORDER.length];
      setPreferenceState(nextPreference);
    },
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
