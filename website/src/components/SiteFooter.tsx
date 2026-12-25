export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#101114]">
      <div className="mx-auto flex max-w-[1520px] flex-col items-start gap-2 px-4 py-6 text-xs text-neutral-500 dark:text-neutral-400 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3 sm:px-6 lg:px-8">
        <span className="font-medium text-neutral-800 dark:text-neutral-100">iconkit</span>
        <span>SVG originales · 17 estilos · Componentes para React</span>
        <a className="transition-colors hover:text-neutral-950 dark:hover:text-neutral-50" href="#catalog">
          Volver al catálogo ↑
        </a>
      </div>
    </footer>
  );
}
