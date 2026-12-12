import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "everything-jpn",
    compatibilityDate: "2025-01-12",
    entrypoint: "src/index.ts",
  },
});
