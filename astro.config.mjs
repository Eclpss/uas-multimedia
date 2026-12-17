import { defineConfig } from "astro/config";

// Inline all CSS into the HTML = zero render-blocking requests
export default defineConfig({
  build: { inlineStylesheets: "always" },
  compressHTML: true,
});
