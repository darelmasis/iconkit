import React from "react";
import { Badge, Button, Tooltip } from "quickit-ui";
import { THEME_OPTIONS } from "../lib/catalog";
import { getIconComponent } from "../lib/getIconComponent";
import type { ThemePreference } from "../types/catalog";

interface SiteHeaderProps {
  themePreference: ThemePreference;
  onThemeChange: (theme: ThemePreference) => void;
}

export function SiteHeader({ themePreference, onThemeChange }: SiteHeaderProps) {
  const BrandIcon = React.useMemo(() => getIconComponent("grid-round"), []);
  const SunIcon = React.useMemo(() => getIconComponent("sun"), []);
  const MoonIcon = React.useMemo(() => getIconComponent("moon"), []);
  const DisplayIcon = React.useMemo(() => getIconComponent("display"), []);
  const selectedThemeLabel = themePreference === "light"
    ? "Claro"
    : themePreference === "dark" ? "Oscuro" : "Sistema";
  const SelectedThemeIcon = themePreference === "light"
    ? SunIcon
    : themePreference === "dark" ? MoonIcon : DisplayIcon;

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/85 backdrop-blur-xl dark:border-neutral-800/80 dark:bg-[#101114]/85">
      <div className="mx-auto flex h-16 max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a className="flex items-center gap-2 font-semibold tracking-tight" href="#" aria-label="iconkit inicio">
          <span className="grid size-8 place-items-center rounded-lg bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
            <React.Suspense fallback={null}>
              <BrandIcon iconStyle="whiteboard" variant="semibold" size={18} aria-hidden="true" />
            </React.Suspense>
          </span>
          <span>iconkit</span>
          <Badge variant="soft" color="neutral" size="sm" className="hidden px-1.5 py-0.5 font-mono text-[0.625rem] sm:inline-flex">
            0.1.0
          </Badge>
        </a>

        <div className="flex items-center gap-3">
          <nav className="flex items-center gap-1 text-sm text-neutral-600 dark:text-neutral-400" aria-label="Navegación principal">
            <a className="rounded-md px-2.5 py-1.5 font-medium transition hover:bg-neutral-100 hover:text-neutral-950 dark:hover:bg-neutral-800 dark:hover:text-neutral-50" href="#catalog">Explorar</a>
            <a className="hidden rounded-md px-2.5 py-1.5 transition hover:bg-neutral-100 hover:text-neutral-950 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 sm:block" href="#usage">Guía</a>
            <a
              className="hidden rounded-md px-2.5 py-1.5 transition hover:bg-neutral-100 hover:text-neutral-950 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 md:block"
              href="https://npmjs.com/package/iconkit"
              target="_blank"
              rel="noreferrer"
            >
              npm
            </a>
          </nav>

          <div className="group/theme relative" role="group" aria-label="Preferencia de tema">
            <Button
              variant="soft"
              color="primary"
              size="sm"
              active
              activeMotion={true}
              shape="square"
              aria-label={`Tema actual: ${selectedThemeLabel}`}
            >
              <React.Suspense fallback={null}>
                <SelectedThemeIcon
                  className="shrink-0"
                  iconStyle="whiteboard"
                  variant="semibold"
                  size={16}
                  aria-hidden="true"
                />
              </React.Suspense>
            </Button>

            <div className="absolute right-0 top-full z-50 mt-2 hidden min-w-0 flex-col gap-1 rounded-lg border border-neutral-200 bg-white p-1 dark:border-neutral-700 dark:bg-neutral-900 group-hover/theme:flex group-focus-within/theme:flex">
              {THEME_OPTIONS.filter(({ value }) => value !== themePreference).map(({ value, label, icon }) => {
                const ThemeIcon = icon === "sun"
                  ? SunIcon
                  : icon === "moon" ? MoonIcon : DisplayIcon;

                return (
                  <Tooltip key={value} content={label} placement="left" usePortal={false} className="!shadow-none">
                    <Button
                      variant="ghost"
                      color="neutral"
                      size="sm"
                      activeMotion={false}
                      aria-label={`Cambiar a tema ${label.toLocaleLowerCase("es-MX")}`}
                      className="!min-w-9 h-9 w-9 justify-center rounded-md p-2"
                      onClick={() => onThemeChange(value)}
                    >
                      <React.Suspense fallback={null}>
                        <ThemeIcon
                          className="shrink-0"
                          iconStyle="whiteboard"
                          variant="semibold"
                          size={16}
                          aria-hidden="true"
                        />
                      </React.Suspense>
                    </Button>
                  </Tooltip>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
