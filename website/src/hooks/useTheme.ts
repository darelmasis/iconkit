import React from "react";
import { THEME_STORAGE_KEY } from "../lib/catalog";
import type { ThemeController, ThemePreference } from "../types/catalog";

function getSavedThemePreference(): ThemePreference {
  try {
    const preference = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (preference === "light" || preference === "dark" || preference === "system") {
      return preference;
    }
  } catch (error) {
    console.error("Could not read the saved theme preference.", error);
  }
  return "system";
}

export function useTheme(): ThemeController {
  const [themePreference, setThemePreference] = React.useState<ThemePreference>(getSavedThemePreference);
  const [systemTheme, setSystemTheme] = React.useState<"light" | "dark">(() =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
  );
  const resolvedTheme = themePreference === "system" ? systemTheme : themePreference;

  React.useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, themePreference);
    } catch (error) {
      console.error("Could not save the theme preference.", error);
    }
  }, [themePreference]);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const updateSystemTheme = () => setSystemTheme(mediaQuery.matches ? "dark" : "light");
    updateSystemTheme();
    mediaQuery.addEventListener("change", updateSystemTheme);
    return () => mediaQuery.removeEventListener("change", updateSystemTheme);
  }, []);

  React.useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");
    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) themeColor.content = resolvedTheme === "dark" ? "#171717" : "#fafafa";
  }, [resolvedTheme]);

  return { themePreference, setThemePreference, resolvedTheme };
}
