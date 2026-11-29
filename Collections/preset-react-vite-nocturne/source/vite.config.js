import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// FOLIO_BASE_PATH is set by The Folio Club's CI so the build works from its sub-folder.
export default defineConfig({
  base: process.env.FOLIO_BASE_PATH ? `${process.env.FOLIO_BASE_PATH}/` : "./",
  plugins: [react()],
});
