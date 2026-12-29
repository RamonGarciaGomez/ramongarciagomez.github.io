// @ts-check
import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  // Vercel serves the site on www and redirects the bare domain to it.
  site: "https://www.ramongarciagomez.com",
  trailingSlash: "never",
  build: {
    format: "directory",
  },
  integrations: [mdx(), sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },
});
