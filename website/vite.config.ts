import { readFile } from "node:fs/promises";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

interface Catalog {
  [style: string]: {
    count: number;
    icons: Record<string, string[]>;
  };
}

const catalogPath = new URL("./src/generated/catalog.json", import.meta.url);

function iconCatalogPlugin(): Plugin {
  return {
    name: "iconkit-catalog",
    configureServer(server) {
      server.middlewares.use("/iconkit", async (request, response, next) => {
        if (new URL(request.url ?? "/", "http://localhost").pathname !== "/catalog.json") {
          next();
          return;
        }
        try {
          response.setHeader("Content-Type", "application/json; charset=utf-8");
          response.end(await readFile(catalogPath));
        } catch (error) {
          next(error as Error);
        }
      });
    },
    async generateBundle() {
      const catalog = JSON.parse(await readFile(catalogPath, "utf8")) as Catalog;
      this.emitFile({
        type: "asset",
        fileName: "iconkit/catalog.json",
        source: JSON.stringify(catalog),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), iconCatalogPlugin()],
  // `iconkit` is linked from the parent directory during local development.
  // Keep React resolved from this application so the app and the library do
  // not render with separate React instances.
  resolve: {
    // Keep the local `file:..` dependency under website/node_modules. Otherwise
    // Vite resolves the junction to the repository root and sends the large
    // generated SVG modules through the React/Babel source transform.
    preserveSymlinks: true,
    dedupe: ["react", "react-dom"],
  },
});
