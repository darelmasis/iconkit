import React from "react";
import { defaultVariant, PAGE_SIZE } from "../lib/catalog";
import type { Catalog, IconEntry, StyleCatalog } from "../types/catalog";

export interface CatalogBrowserState {
  catalog: Catalog | null;
  activeCatalog: StyleCatalog | undefined;
  loadError: string;
  styles: string[];
  activeStyle: string;
  setActiveStyle: (style: string) => void;
  query: string;
  setQuery: (query: string) => void;
  visibleCount: number;
  loadMore: () => void;
  filteredIcons: IconEntry[];
  visibleIcons: IconEntry[];
  selectedName: string;
  selectedVariant: string;
  selectedVariants: string[];
  resolvedVariant: string;
  selectIcon: (name: string, variant: string) => void;
  setSelectedVariant: React.Dispatch<React.SetStateAction<string>>;
  distinctIconCount: number;
  svgCount: number;
}

export function useCatalogBrowser(): CatalogBrowserState {
  const [catalog, setCatalog] = React.useState<Catalog | null>(null);
  const [loadError, setLoadError] = React.useState("");
  const [activeStyle, setActiveStyleState] = React.useState("classic");
  const [query, setQueryState] = React.useState("");
  const [visibleCount, setVisibleCount] = React.useState(PAGE_SIZE);
  const [selectedName, setSelectedName] = React.useState("");
  const [selectedVariant, setSelectedVariant] = React.useState("");

  React.useEffect(() => {
    const controller = new AbortController();
    fetch("/iconkit/catalog.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Catalog request failed (${response.status})`);
        return response.json() as Promise<Catalog>;
      })
      .then((data) => {
        setCatalog(data);
        if (!data[activeStyle]) setActiveStyleState(Object.keys(data)[0] ?? "");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoadError(error instanceof Error ? error.message : "No se pudo cargar el catálogo.");
      });

    return () => controller.abort();
  }, []);

  const styles = React.useMemo(() => Object.keys(catalog ?? {}), [catalog]);
  const activeCatalog = catalog?.[activeStyle];
  const filteredIcons = React.useMemo(() => {
    if (!activeCatalog) return [];
    const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    return Object.entries(activeCatalog.icons).filter(([name, variants]) => {
      if (terms.length === 0) return true;
      const searchable = `${name} ${variants.join(" ")}`.toLocaleLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
  }, [activeCatalog, query]);
  const visibleIcons = filteredIcons.slice(0, visibleCount);
  const selectedVariants = selectedName
    ? activeCatalog?.icons[selectedName] ?? []
    : [];
  const resolvedVariant = selectedVariants.includes(selectedVariant)
    ? selectedVariant
    : defaultVariant(selectedVariants);
  const distinctIconCount = React.useMemo(
    () => new Set(Object.values(catalog ?? {}).flatMap((style) => Object.keys(style.icons))).size,
    [catalog],
  );
  const svgCount = React.useMemo(
    () => Object.values(catalog ?? {}).reduce((total, style) => total + style.count, 0),
    [catalog],
  );

  React.useEffect(() => {
    if (!activeCatalog) return;
    if (selectedName && activeCatalog.icons[selectedName]) return;

    const nextName = activeCatalog.icons.add
      ? "add"
      : Object.keys(activeCatalog.icons)[0];
    if (!nextName) {
      setSelectedName("");
      setSelectedVariant("");
      return;
    }

    setSelectedName(nextName);
    setSelectedVariant(defaultVariant(activeCatalog.icons[nextName]));
  }, [activeCatalog, selectedName]);

  const setActiveStyle = React.useCallback((style: string) => {
    setActiveStyleState(style);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const setQuery = React.useCallback((value: string) => {
    setQueryState(value);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const loadMore = React.useCallback(() => {
    setVisibleCount((count) => count + PAGE_SIZE);
  }, []);

  const selectIcon = React.useCallback((name: string, variant: string) => {
    setSelectedName(name);
    setSelectedVariant(variant);
  }, []);

  return {
    catalog,
    activeCatalog,
    loadError,
    styles,
    activeStyle,
    setActiveStyle,
    query,
    setQuery,
    visibleCount,
    loadMore,
    filteredIcons,
    visibleIcons,
    selectedName,
    selectedVariant,
    selectedVariants,
    resolvedVariant,
    selectIcon,
    setSelectedVariant,
    distinctIconCount,
    svgCount,
  };
}
