import path from "node:path";
import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  resolve: {
    alias: {
      "@shared/shell": path.join(projectRoot, "src/shared/shell/index.ts"),
      "@features": path.join(projectRoot, "src/features/index.tsx"),
      "@styles": path.join(projectRoot, "src/styles"),
    },
  },
  plugins: [react()],
});
