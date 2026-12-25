import type React from "react";

export interface StyleCatalog {
  count: number;
  icons: Record<string, string[]>;
}

export type Catalog = Record<string, StyleCatalog>;
export type ThemePreference = "light" | "dark" | "system";
export type ThemeIcon = "sun" | "moon" | "system";
export type IconEntry = [name: string, variants: string[]];

export interface ThemeOption {
  value: ThemePreference;
  label: string;
  icon: ThemeIcon;
}

export interface ThemeController {
  themePreference: ThemePreference;
  setThemePreference: React.Dispatch<React.SetStateAction<ThemePreference>>;
  resolvedTheme: Exclude<ThemePreference, "system">;
}
