"use client";

import { useTheme } from "@/components/providers/theme-provider";

const LABELS = {
  light: "Light",
  dark: "Dark",
  system: "System",
} as const;

export function ThemeToggle() {
  const { preference, resolvedTheme, cyclePreference } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={cyclePreference}
      aria-label={`Theme preference is ${LABELS[preference]}. Current theme is ${resolvedTheme}.`}
    >
      <span>{LABELS[preference]}</span>
      <small>{resolvedTheme}</small>
    </button>
  );
}
