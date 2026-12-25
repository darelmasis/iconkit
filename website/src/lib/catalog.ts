import type { ThemeOption } from "../types/catalog";

export const PAGE_SIZE = 48;
export const THEME_STORAGE_KEY = "iconkit-theme";

export const THEME_OPTIONS: ThemeOption[] = [
  { value: "light", label: "Claro", icon: "sun" },
  { value: "dark", label: "Oscuro", icon: "moon" },
  { value: "system", label: "Sistema", icon: "system" },
];

export const STYLE_DESCRIPTIONS: Record<string, string> = {
  brands: "Logotipos y marcas",
  chisel: "Contornos esculpidos",
  classic: "La familia clásica",
  duotone: "Doble intensidad",
  etch: "Grabado geométrico",
  graphite: "Trazos de grafito",
  jelly: "Formas suaves",
  mosaic: "Geometría modular",
  notdog: "Trazos expresivos",
  pixel: "Estética pixel",
  sharp: "Cortes precisos",
  "sharp-duotone": "Precisión en dos tonos",
  slab: "Remates contundentes",
  thumbprint: "Trazos orgánicos",
  utility: "Esenciales cotidianos",
  vellum: "Formas artesanales",
  whiteboard: "Pizarra y boceto",
};

export function titleCase(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function exportName(name: string) {
  const result = titleCase(name).replace(/\s/g, "");
  return `${/^\d/.test(result) ? "Icon" : ""}${result}Icon`;
}

export function componentName(name: string) {
  return exportName(name);
}

export function defaultVariant(variants: string[]) {
  if (variants.includes("regular")) return "regular";
  if (variants.includes("default")) return "default";
  return variants[0] ?? "";
}
