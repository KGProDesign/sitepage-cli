// @ts-check
import { defineConfig } from "astro/config";

// public/_headers sends a Content-Security-Policy with style-src 'self' and no 'unsafe-inline'.
// Astro inlines small stylesheets into <style> elements by default, which that policy blocks, so
// every stylesheet is written to its own file under /_astro/ instead. For the same reason, use
// classes only: no style attributes and no inline scripts.
export default defineConfig({
  build: { inlineStylesheets: "never" },
});
