import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://nerdgeral.pages.dev",
  output: "static",
  integrations: [sitemap()]
});
