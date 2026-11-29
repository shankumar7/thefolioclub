import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// FOLIO_BASE_PATH is set by The Folio Club's CI so the build works from its sub-folder.
export default defineConfig({
  base: process.env.FOLIO_BASE_PATH ? `${process.env.FOLIO_BASE_PATH}/` : "./",
  plugins: [vue()],
});
