import React from "react";
import { Button, Card, Range } from "quickit-ui";
import { exportName, titleCase } from "../lib/catalog";
import { useClipboard } from "../hooks/useClipboard";
import {
  getIconComponent,
  resolveIconStyle,
  resolveIconVariant,
} from "../lib/getIconComponent";
import type { ThemeController } from "../types/catalog";

interface IconPreviewPanelProps {
  activeStyle: string;
  selectedName: string;
  selectedVariants: string[];
  resolvedVariant: string;
  resolvedTheme: ThemeController["resolvedTheme"];
  mobileDetailsOpen: boolean;
  onCloseMobileDetails: () => void;
  onVariantChange: (variant: string) => void;
}

const VARIANT_SLOT_COUNT = 4;
const VARIANT_SLOT_LABELS = ["Thin", "Light", "Regular", "Solid"];

function preferredVariantSlot(variant: string) {
  if (variant === "thin" || variant.endsWith("-thin")) return 0;
  if (variant === "light" || variant.endsWith("-light")) return 1;
  if (variant === "regular" || variant.endsWith("-regular")) return 2;
  if (variant === "solid" || variant.endsWith("-solid")) return 3;
  if (variant === "default" || variant.includes("semibold")) return 2;
  return 2;
}

function variantSlotsFor(variants: string[]) {
  const slots = Array<string | null>(VARIANT_SLOT_COUNT).fill(null);
  const rankedVariants = [...variants].sort((first, second) => {
    const slotDifference = preferredVariantSlot(first) - preferredVariantSlot(second);
    if (slotDifference !== 0) return slotDifference;
    if (first === "regular") return -1;
    if (second === "regular") return 1;
    return first.localeCompare(second);
  });

  for (const variant of rankedVariants) {
    const availableSlots = slots
      .map((slot, index) => slot ? -1 : index)
      .filter((index) => index >= 0);
    if (availableSlots.length === 0) break;
    const preferredSlot = preferredVariantSlot(variant);
    const nearestSlot = availableSlots.reduce(
      (closest, index) => Math.abs(index - preferredSlot) < Math.abs(closest - preferredSlot) ? index : closest,
      availableSlots[0] ?? 0,
    );
    slots[nearestSlot] = variant;
  }

  return slots;
}

function closestAvailableVariantIndex(requestedIndex: number, slots: Array<string | null>) {
  const availableIndexes = slots
    .map((variant, index) => variant ? index : -1)
    .filter((index) => index >= 0);

  return availableIndexes.reduce(
    (closest, index) => Math.abs(index - requestedIndex) < Math.abs(closest - requestedIndex) ? index : closest,
    availableIndexes[0] ?? 0,
  );
}

export function IconPreviewPanel({
  activeStyle,
  selectedName,
  selectedVariants,
  resolvedVariant,
  resolvedTheme,
  mobileDetailsOpen,
  onCloseMobileDetails,
  onVariantChange,
}: IconPreviewPanelProps) {
  const [previewSize, setPreviewSize] = React.useState(72);
  const [previewColor, setPreviewColor] = React.useState("#262626");
  const [previewColorCustomized, setPreviewColorCustomized] = React.useState(false);
  const resolvedPreviewColor = previewColorCustomized
    ? previewColor
    : resolvedTheme === "dark" ? "#f5f5f5" : "#262626";
  const { copied, copyError, copyText } = useClipboard();
  const SelectedIcon = selectedName ? getIconComponent(selectedName) : null;
  const CloseIcon = React.useMemo(() => getIconComponent("close"), []);
  const CopyIcon = React.useMemo(() => getIconComponent("copy"), []);
  const CheckIcon = React.useMemo(() => getIconComponent("check"), []);
  const variantSlots = variantSlotsFor(selectedVariants);
  const selectedVariantIndex = Math.max(0, variantSlots.indexOf(resolvedVariant));

  const selectedExport = selectedName ? exportName(selectedName) : "";
  const importCode = selectedName
    ? `import { ${selectedExport} } from "iconkit/${activeStyle}/${resolvedVariant}";`
    : "";
  const usageCode = selectedName ? `<${selectedExport} size={${previewSize}} />` : "";

  return (
    <aside
      className={`min-w-0 border-t border-neutral-200 bg-[#fafafa] p-4 xl:sticky xl:top-20 xl:self-start xl:border-t-0 xl:border-l sm:p-5 dark:border-neutral-800 dark:bg-[#121316] ${mobileDetailsOpen ? "block" : "hidden xl:block"}`}
      aria-label="Personalizar icono"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">Inspector</p>
          <h3 className="mt-1 font-semibold">Vista previa</h3>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">Ajusta y copia una importación lista.</p>
        </div>
        <Button
          variant="ghost"
          color="neutral"
          size="sm"
          shape="square"
          className="xl:hidden"
          aria-label="Cerrar vista previa"
          onClick={onCloseMobileDetails}
        >
          <React.Suspense fallback={null}>
            <CloseIcon iconStyle="whiteboard" variant="semibold" size={16} aria-hidden="true" />
          </React.Suspense>
        </Button>
      </div>

      {selectedName && selectedVariants.length > 0 ? (
        <div className="space-y-5">
          <Card color="neutral" className="iconkit-preview-grid relative grid h-44 place-items-center overflow-hidden rounded-xl !shadow-none">
            {SelectedIcon && (
              <React.Suspense fallback={null}>
                <SelectedIcon
                  iconStyle={resolveIconStyle(activeStyle)}
                  variant={resolveIconVariant(resolvedVariant)}
                  size={previewSize}
                  color={resolvedPreviewColor}
                  aria-hidden="true"
                />
              </React.Suspense>
            )}
            <span className="absolute bottom-2 right-2 rounded bg-white/80 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-neutral-500 backdrop-blur dark:bg-neutral-950/80 dark:text-neutral-400">
              {previewSize} × {previewSize}
            </span>
          </Card>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h4 className="truncate text-base font-semibold tracking-tight">{titleCase(selectedName)}</h4>
              <p className="mt-1 truncate font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                {selectedExport}
              </p>
            </div>
            <Button
              variant="outline"
              color="neutral"
              size="sm"
              shape="square"
              aria-label="Copiar import"
              onClick={() => copyText("import", importCode)}
            >
              <React.Suspense fallback={null}>
                {copied === "import"
                  ? <CheckIcon iconStyle="whiteboard" variant="semibold" size={15} aria-hidden="true" />
                  : <CopyIcon iconStyle="whiteboard" variant="semibold" size={15} aria-hidden="true" />}
              </React.Suspense>
            </Button>
          </div>

          <div className="space-y-2.5 border-y border-neutral-200 py-4 dark:border-neutral-800">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">Variante</span>
              <span className="text-neutral-500 dark:text-neutral-400">{selectedVariants.length} de {VARIANT_SLOT_COUNT} disponibles</span>
            </div>
            <Range
              min={0}
              max={VARIANT_SLOT_COUNT - 1}
              step={1}
              value={selectedVariantIndex}
              color="neutral"
              showValueTooltip={false}
              aria-label={`Variante: ${titleCase(resolvedVariant)}`}
              aria-describedby="variant-slider-description"
              onValueChange={(value) => {
                if (typeof value !== "number") return;
                const slotIndex = closestAvailableVariantIndex(value, variantSlots);
                const variant = variantSlots[slotIndex];
                if (variant) onVariantChange(variant);
              }}
            />
            <div className="grid grid-cols-4 gap-1" id="variant-slider-description">
              {variantSlots.map((variant, index) => {
                const isSelected = variant === resolvedVariant;
                const slotLabel = variant ? titleCase(variant) : VARIANT_SLOT_LABELS[index];
                return (
                  <div
                    key={variant ?? `disabled-${index}`}
                    className={`min-w-0 text-center ${variant ? "" : "opacity-45"}`}
                    aria-disabled={!variant}
                    aria-label={`${slotLabel}${variant ? "" : ": no disponible"}`}
                  >
                    <span
                      className={`mx-auto mb-1 block size-1.5 rounded-full ${isSelected ? "bg-neutral-950 dark:bg-white" : variant ? "bg-neutral-400 dark:bg-neutral-500" : "bg-neutral-200 dark:bg-neutral-700"}`}
                      aria-hidden="true"
                    />
                    <span className={`block truncate text-[10px] font-medium ${isSelected ? "text-neutral-950 dark:text-white" : "text-neutral-500 dark:text-neutral-400"}`}>
                      {slotLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="size-range" className="font-medium">Tamaño</label>
              <span className="tabular-nums text-neutral-500 dark:text-neutral-400">{previewSize}px</span>
            </div>
            <Range
              id="size-range"
              min={16}
              max={128}
              step={4}
              value={previewSize}
              color="neutral"
              showValueTooltip={false}
              aria-label="Tamaño de vista previa"
              onValueChange={(value) => {
                if (typeof value === "number") setPreviewSize(value);
              }}
            />
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <label htmlFor="icon-color" className="text-xs font-medium">Color de vista</label>
            <div className="flex items-center gap-2">
              <input
                id="icon-color"
                className="size-8 cursor-pointer rounded-lg border border-neutral-300 bg-transparent p-0.5 dark:border-neutral-700"
                type="color"
                value={resolvedPreviewColor}
                onChange={(event) => {
                  setPreviewColor(event.target.value);
                  setPreviewColorCustomized(true);
                }}
              />
              <span className="font-mono text-[11px] uppercase text-neutral-500 dark:text-neutral-400">
                {resolvedPreviewColor}
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#171717] text-[#f5f5f5]">
            <div className="flex items-center justify-between border-b border-[#333333] px-3 py-2">
              <span className="text-[10px] font-medium uppercase tracking-wide text-[#a3a3a3]">Importación React</span>
              <Button
                variant="ghost"
                color="light"
                size="sm"
                onClick={() => copyText("usage", `${importCode}\n\n${usageCode}`)}
              >
                <React.Suspense fallback={null}>
                  {copied === "usage"
                    ? <CheckIcon iconStyle="whiteboard" variant="semibold" size={13} aria-hidden="true" />
                    : <CopyIcon iconStyle="whiteboard" variant="semibold" size={13} aria-hidden="true" />}
                </React.Suspense>
                {copied === "usage" ? "Copiado" : "Copiar"}
              </Button>
            </div>
            <pre className="overflow-x-auto p-3 text-[11px] leading-5">
              <code>
                {importCode}{"\n\n"}&lt;{selectedExport} size={`{${previewSize}}`} /&gt;
              </code>
            </pre>
            {copyError && (
              <p className="border-t border-[#333333] px-3 py-2 text-xs text-[#d4d4d4]" role="status">
                {copyError}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="grid min-h-56 place-items-center text-center text-sm text-neutral-500 dark:text-neutral-400">
          Selecciona un icono para ver sus opciones.
        </div>
      )}
    </aside>
  );
}
