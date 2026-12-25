import { Badge, Card } from "quickit-ui";

const IMPORT_LEVELS = [
  {
    label: "Flexible",
    title: "Selecciona estilo y variante como props",
    code: 'import { AddIcon, HouseIcon, AirplayIcon } from "iconkit";',
    detail: "Útil cuando una pantalla cambia entre familias visuales. El bundler elimina los iconos que no importas.",
  },
  {
    label: "Por estilo",
    title: "Fija una familia visual",
    code: 'import { AddIcon, HouseIcon, AirplayIcon } from "iconkit/classic";',
    detail: "Classic queda fijo; conserva la prop variant para elegir el grosor disponible.",
  },
  {
    label: "Recomendado",
    title: "Fija estilo y variante",
    code: 'import { AddIcon, HouseIcon, AirplayIcon } from "iconkit/classic/regular";',
    detail: "La ruta más precisa: incorpora únicamente los SVG exactos importados y no necesita props de estilo ni variante.",
  },
];

export function UsageGuide() {
  return (
    <section id="usage" className="scroll-mt-20 border-t border-neutral-200 py-12 sm:py-16 dark:border-neutral-800">
      <div className="mb-7 max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
          Una instalación · tres niveles de precisión
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Importa según el control que necesitas.</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-600 dark:text-neutral-300">
          Instala <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-[0.8em] dark:bg-neutral-800">iconkit</code> una sola vez. Las rutas son exports del mismo paquete, no paquetes adicionales de npm.
        </p>
      </div>

      <div className="mb-3 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300">
        <span className="font-medium text-neutral-950 dark:text-white">Instala una vez:</span>{" "}
        <code className="font-mono text-xs">npm install iconkit</code>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        {IMPORT_LEVELS.map(({ label, title, code, detail }) => (
          <Card key={label} color="neutral" className="min-w-0 !shadow-none">
            <Card.Body className="min-w-0 space-y-4 p-5">
              <div className="flex items-center gap-2">
                <Badge color="neutral" variant={label === "Recomendado" ? "soft" : "outline"} className="px-2 py-0.5 font-mono text-[10px]">{label}</Badge>
                <h3 className="text-sm font-medium">{title}</h3>
              </div>
              <pre className="overflow-x-auto rounded bg-neutral-100 px-3 py-2.5 text-xs text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">
                <code className="whitespace-pre-wrap break-words">{code}</code>
              </pre>
              <p className="text-xs leading-5 text-neutral-600 dark:text-neutral-300">{detail}</p>
            </Card.Body>
          </Card>
        ))}
      </div>
    </section>
  );
}
