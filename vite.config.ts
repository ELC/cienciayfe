import path from "node:path";
import { fileURLToPath } from "node:url";

import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const siteOrigin = "https://elc.github.io";
const base = process.env.VITE_BASE ?? "/";

export default defineConfig({
  base,
  define: {
    "import.meta.env.VITE_SITE_ORIGIN": JSON.stringify(siteOrigin),
  },
  resolve: {
    alias: {
      "@shared": path.join(projectRoot, "src/shared/index.ts"),
      "@features": path.join(projectRoot, "src/features/index.ts"),
      "@styles": path.join(projectRoot, "src/styles"),
    },
  },
  plugins: [
    tanstackStart({
      srcDirectory: "src",
      router: {
        entry: "app/router.ts",
        basepath: base,
        routesDirectory: "app/routes",
        generatedRouteTree: "app/routeTree.gen.ts",
      },
      // Crawled paths keep the base, so seeds carry it too and the sitemap
      // host is the bare origin.
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoStaticPathsDiscovery: false,
      },
      pages: [
        { path: base },
        { path: `${base}catalogo/random/`, sitemap: { exclude: true } },
      ],
      // GitHub Pages serves 404.html for unknown paths.
      spa: {
        enabled: true,
        prerender: { outputPath: "/404", crawlLinks: false },
      },
      sitemap: { host: siteOrigin },
    }),
    react(),
  ],
});
