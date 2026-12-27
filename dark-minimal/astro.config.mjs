// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

import react from "@astrojs/react";

// Vercel hosts the app at the origin. The two local previews use a subdirectory.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export default defineConfig({
  site: productionHost ? `https://${productionHost}` : "http://localhost:4321",
  base: process.env.VERCEL === "1" || productionHost ? "/" : "/dark-minimal/",
  trailingSlash: "always",
  integrations: [tailwind(), react()],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
        "@components": "/src/components",
      },
    },
  },
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  server: {
    host: true,
    port: 4321,
  },
});
