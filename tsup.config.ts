import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/core/IconBase.tsx",
    "src/core/icon.types.ts",
    "src/styles/icon-variants.ts",
    "src/icons/generated/**/*.tsx",
    "src/icons/static/**/*.tsx",
    "src/styles/generated/**/*.ts",
    "src/styles/generated/**/*.tsx",
  ],
  bundle: false,
  format: ["esm"],
  // Declarations are generated from the catalog after tsup completes.
  // tsup's worker-per-entry declaration build exhausts memory for this catalog.
  dts: false,
  clean: true,
  sourcemap: false,
  external: ["react"],
});
