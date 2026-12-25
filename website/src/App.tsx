import { Badge, QuickitProvider } from "quickit-ui";
import { CatalogWorkspace } from "./components/CatalogWorkspace";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { UsageGuide } from "./components/UsageGuide";
import { useCatalogBrowser } from "./hooks/useCatalogBrowser";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const browser = useCatalogBrowser();
  const { themePreference, setThemePreference, resolvedTheme } = useTheme();

  return (
    <QuickitProvider
      theme={resolvedTheme}
      lang="es"
      focusRing
      pressEffect="transform"
      ripple={false}
      customScrollbar={false}
      radius="sm"
    >
      <div className="min-h-screen overflow-x-hidden bg-[#fcfcfd] text-neutral-950 dark:bg-[#101114] dark:text-neutral-50">
        <SiteHeader themePreference={themePreference} onThemeChange={setThemePreference} />

        <main className="mx-auto max-w-[1520px] px-4 sm:px-6 lg:px-8">
          <section className="border-x border-b border-neutral-200/80 px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 dark:border-neutral-800/90">
            <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.62fr)]">
              <div className="max-w-3xl">
                <Badge variant="soft" color="neutral" className="px-2.5 py-1 text-[11px] font-medium">
                  Biblioteca SVG para React
                </Badge>
                <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-[-0.045em] text-neutral-950 sm:text-5xl lg:text-[3.6rem] lg:leading-[1.04] dark:text-white">
                  Encuentra el icono preciso, sin comprometer tu interfaz.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg dark:text-neutral-300">
                  Explora familias visuales, compara variantes y copia un import ligero listo para producción.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href="#catalog" className="inline-flex h-10 items-center justify-center rounded-lg bg-neutral-950 px-4 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:outline-white">
                    Explorar iconos
                  </a>
                  <a href="#usage" className="inline-flex h-10 items-center justify-center rounded-lg px-3 text-sm font-medium text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white">
                    Ver guía de uso
                  </a>
                </div>
              </div>

              <div className="iconkit-code-card min-w-0 rounded-2xl border border-neutral-200/90 bg-white/90 p-5 backdrop-blur sm:p-6 dark:border-neutral-700/90 dark:bg-neutral-900/85">
                <div className="flex items-center justify-between gap-4 border-b border-neutral-100 pb-4 dark:border-neutral-800">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="iconkit-code-dot bg-[#ff5f57]" />
                    <span className="iconkit-code-dot bg-[#febc2e]" />
                    <span className="iconkit-code-dot bg-[#28c840]" />
                  </div>
                  <span className="font-mono text-[11px] text-neutral-400">AddButton.tsx</span>
                </div>
                <pre className="mt-5 overflow-x-auto font-mono text-[12px] leading-6 text-neutral-700 dark:text-neutral-200"><code className="whitespace-pre-wrap break-words"><span className="text-violet-600 dark:text-violet-400">import</span>{" { AddIcon } "}<span className="text-violet-600 dark:text-violet-400">from</span>{' "iconkit/jelly/regular";'}{"\n\n"}<span className="text-violet-600 dark:text-violet-400">export function</span>{" AddButton() {"}{"\n  "}<span className="text-violet-600 dark:text-violet-400">return</span>{" ("}{"\n    <"}<span className="text-sky-600 dark:text-sky-400">AddIcon</span>{" size={20} />"}{"\n  );\n}"}</code></pre>
                <p className="mt-5 border-t border-neutral-100 pt-4 text-xs leading-5 text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                  Importación exacta: solo se entrega el SVG que usas, sin instalar paquetes por estilo.
                </p>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-neutral-200 bg-neutral-200/80 dark:border-neutral-800 dark:bg-neutral-800">
              <div className="bg-white/90 px-4 py-3.5 dark:bg-neutral-900/90 sm:px-5">
                <p className="text-lg font-semibold tracking-tight sm:text-xl">{browser.styles.length || "—"}</p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">Estilos</p>
              </div>
              <div className="bg-white/90 px-4 py-3.5 dark:bg-neutral-900/90 sm:px-5">
                <p className="text-lg font-semibold tracking-tight sm:text-xl">{browser.catalog ? browser.distinctIconCount.toLocaleString("es-MX") : "—"}</p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">Componentes</p>
              </div>
              <div className="bg-white/90 px-4 py-3.5 dark:bg-neutral-900/90 sm:px-5">
                <p className="text-lg font-semibold tracking-tight sm:text-xl">{browser.catalog ? browser.svgCount.toLocaleString("es-MX") : "—"}</p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">Variantes SVG</p>
              </div>
            </div>
          </section>

          <CatalogWorkspace browser={browser} resolvedTheme={resolvedTheme} />
          <UsageGuide />
        </main>

        <SiteFooter />
      </div>
    </QuickitProvider>
  );
}
