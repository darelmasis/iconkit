import React from "react";
import { Badge, Button, Card, Input } from "quickit-ui";
import { defaultVariant, STYLE_DESCRIPTIONS, titleCase } from "../lib/catalog";
import {
  getIconComponent,
  resolveIconStyle,
  resolveIconVariant,
} from "../lib/getIconComponent";
import type { CatalogBrowserState } from "../hooks/useCatalogBrowser";
import { IconPreviewPanel } from "./IconPreviewPanel";

interface CatalogWorkspaceProps {
  browser: CatalogBrowserState;
  resolvedTheme: "light" | "dark";
}

export function CatalogWorkspace({ browser, resolvedTheme }: CatalogWorkspaceProps) {
  const [mobileDetailsOpen, setMobileDetailsOpen] = React.useState(false);
  const searchRef = React.useRef<HTMLInputElement>(null);
  const SearchIcon = React.useMemo(() => getIconComponent("magnifying-glass"), []);
  const CloseIcon = React.useMemo(() => getIconComponent("close"), []);

  React.useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      event.preventDefault();
      searchRef.current?.focus();
    }

    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  return (
    <section id="catalog" className="scroll-mt-20 py-12 sm:py-16" aria-label="Explorar la biblioteca">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">Explorador</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Elige por intención, no por accidente.</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600 dark:text-neutral-300">
            Busca por nombre o variante, compara familias visuales y personaliza el icono antes de llevarlo a tu proyecto.
          </p>
        </div>
        <Badge
          variant="outline"
          color="neutral"
          className="w-fit px-2.5 py-1.5 font-mono text-[11px] tabular-nums"
          role="status"
          aria-live="polite"
        >
          {browser.activeCatalog
            ? `${Math.min(browser.visibleCount, browser.filteredIcons.length).toLocaleString("es-MX")} de ${browser.filteredIcons.length.toLocaleString("es-MX")} iconos`
            : "Cargando catálogo…"}
        </Badge>
      </div>

      <Card color="neutral" className="overflow-hidden !shadow-none">
        <div className="grid min-w-0 xl:grid-cols-[224px_minmax(0,1fr)_328px]">
          <aside className="min-w-0 border-b border-neutral-200 bg-neutral-50/70 p-3 xl:border-r xl:border-b-0 dark:border-neutral-800 dark:bg-neutral-950/30" aria-label="Estilos">
            <div className="mb-3 flex items-center justify-between px-2 pt-1">
              <div>
                <h3 className="text-sm font-semibold">Familias visuales</h3>
                <p className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">Elige un lenguaje gráfico</p>
              </div>
              <span className="font-mono text-[11px] tabular-nums text-neutral-500 dark:text-neutral-400">{browser.styles.length || "—"}</span>
            </div>

            <select
              className="block h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 xl:hidden"
              value={browser.activeStyle}
              aria-label="Seleccionar estilo de iconos"
              onChange={(event) => browser.setActiveStyle(event.target.value)}
            >
              {browser.styles.map((style) => {
                const iconCount = Object.keys(browser.catalog?.[style]?.icons ?? {}).length;
                return <option key={style} value={style}>{titleCase(style)} ({iconCount.toLocaleString("es-MX")})</option>;
              })}
            </select>

            <div className="hidden gap-0.5 xl:flex xl:max-h-[676px] xl:flex-col xl:overflow-y-auto xl:pr-1">
              {browser.styles.map((style) => {
                const iconCount = Object.keys(browser.catalog?.[style]?.icons ?? {}).length;
                const selected = style === browser.activeStyle;
                return (
                  <Button
                    key={style}
                    variant={selected ? "soft" : "ghost"}
                    color={selected ? "primary" : "neutral"}
                    size="sm"
                    align="left"
                    fullWidth
                    active={selected}
                    activeMotion={false}
                    aria-pressed={selected}
                    aria-label={`${titleCase(style)}, ${iconCount} iconos`}
                    className="h-11 min-w-0 justify-start rounded-lg px-2.5 text-left"
                    onClick={() => browser.setActiveStyle(style)}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{titleCase(style)}</span>
                      <span className="block truncate text-[10px] font-normal opacity-70">
                        {STYLE_DESCRIPTIONS[style] ?? "Familia de iconos"}
                      </span>
                    </span>
                    <span className="ml-auto pl-2 font-mono text-[10px] font-normal tabular-nums opacity-70">
                      {iconCount.toLocaleString("es-MX")}
                    </span>
                  </Button>
                );
              })}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="border-b border-neutral-200 p-4 sm:p-5 dark:border-neutral-800">
              <div className="flex flex-col gap-4">
                <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-lg font-semibold tracking-tight">{titleCase(browser.activeStyle)}</h3>
                      <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                      {STYLE_DESCRIPTIONS[browser.activeStyle] ?? "Estilo de iconos"}
                    </p>
                  </div>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Selecciona un icono para inspeccionarlo</p>
                </div>

                <div className="relative">

                  <Input
                    ref={searchRef}
                    leftElement={<SearchIcon size={16} />}
                    rightElement={!browser.query ? (
                      <kbd className="rounded border border-neutral-200 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
                        /
                      </kbd>
                    ) : undefined}
                    type="search"
                    color="neutral"
                    clearButton
                    value={browser.query}
                    placeholder={`Buscar iconos o variantes en ${titleCase(browser.activeStyle)}…`}
                    aria-label="Buscar iconos por nombre o variante"
                    onChange={(event) => browser.setQuery(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key !== "Escape" || !browser.query) return;
                      event.preventDefault();
                      browser.setQuery("");
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="p-3 sm:p-5">
              {browser.loadError ? (
                <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-neutral-300 px-5 text-center dark:border-neutral-700" role="alert">
                  <p className="font-medium">No se pudo cargar el catálogo</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300">{browser.loadError}</p>
                  <Button variant="outline" color="neutral" size="sm" onClick={() => window.location.reload()}>Volver a intentar</Button>
                </div>
              ) : browser.visibleIcons.length === 0 ? (
                <div className="flex min-h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-neutral-300 px-5 text-center dark:border-neutral-700">
                  <span className="grid size-12 place-items-center rounded-full bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-300">
                      <React.Suspense fallback={null}>
                        <SearchIcon iconStyle="whiteboard" variant="semibold" size={22} aria-hidden="true" />
                      </React.Suspense>
                  </span>
                  <div>
                    <h3 className="font-medium">No encontramos “{browser.query}”</h3>
                    <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">Prueba otra palabra, busca una variante o cambia de familia visual.</p>
                  </div>
                  <Button variant="outline" color="neutral" size="sm" onClick={() => browser.setQuery("")}>Limpiar búsqueda</Button>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2 min-[420px]:grid-cols-4 sm:grid-cols-5 lg:grid-cols-6 2xl:grid-cols-7" aria-live="polite">
                  {browser.visibleIcons.map(([name, variants]) => {
                    const variant = defaultVariant(variants);
                    const selected = browser.selectedName === name;
                    const Icon = getIconComponent(name);
                    return (
                      <Button
                        key={name}
                        variant={selected ? "soft" : "ghost"}
                        color={selected ? "primary" : "neutral"}
                        size="sm"
                        active={selected}
                        activeMotion={false}
                        aria-pressed={selected}
                        aria-label={`Ver ${name}, estilo ${browser.activeStyle}`}
                        className="!h-auto min-h-[108px] w-full flex-col gap-2 rounded-xl px-1.5 py-3 text-center [&>span]:w-full [&>span]:flex-col [&>span]:items-center"
                        onClick={() => {
                          browser.selectIcon(name, variant);
                          setMobileDetailsOpen(true);
                        }}
                      >
                        <span className="grid size-10 place-items-center rounded-lg bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">
                          <React.Suspense fallback={<span className="size-4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />}>
                            <Icon iconStyle={resolveIconStyle(browser.activeStyle)} variant={resolveIconVariant(variant)} size={24} aria-hidden="true" />
                          </React.Suspense>
                        </span>
                        <span className="w-full truncate text-[11px] font-medium">{name}</span>
                        <span className="text-[10px] font-normal opacity-70">
                          {variants.length > 1 ? `${variants.length} variantes` : titleCase(variant)}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              )}

              {browser.visibleCount < browser.filteredIcons.length && (
                <div className="mt-6 flex flex-col items-center gap-2 border-t border-neutral-100 pt-5 text-center dark:border-neutral-800">
                  <Button variant="outline" color="neutral" size="sm" className="rounded-lg" onClick={browser.loadMore}>Mostrar más iconos</Button>
                  <span className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                    {Math.min(browser.visibleCount, browser.filteredIcons.length).toLocaleString("es-MX")} de {browser.filteredIcons.length.toLocaleString("es-MX")}
                  </span>
                </div>
              )}
            </div>
          </div>

          <IconPreviewPanel
            activeStyle={browser.activeStyle}
            selectedName={browser.selectedName}
            selectedVariants={browser.selectedVariants}
            resolvedVariant={browser.resolvedVariant}
            resolvedTheme={resolvedTheme}
            mobileDetailsOpen={mobileDetailsOpen}
            onCloseMobileDetails={() => setMobileDetailsOpen(false)}
            onVariantChange={browser.setSelectedVariant}
          />
        </div>
      </Card>
    </section>
  );
}
