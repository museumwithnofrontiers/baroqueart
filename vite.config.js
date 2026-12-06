import vue from "@vitejs/plugin-vue"
import { defineViewerConfig } from "@museumwnf/viewer-core/vite"
import { defineConfig } from "vite"

const viewerConfig = defineViewerConfig({
  dataPackage: "@museumwnf/baroqueart-data",
  plugins: [vue()],
  // The build's 404.html is the site itself, so an old baroqueart.museumwnf.org
  // address reaches src/legacyAddresses.js once that host points here.
  notFoundPage: true,
})

export default defineConfig({
  base: process.env.BASE_PATH ?? "/",
  // GitHub Pages serves the site under /<repo>/; the deploy workflow sets
  // BASE_PATH accordingly. Local dev and root deployments use /.
  ...viewerConfig,
})
