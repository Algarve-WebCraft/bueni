// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en-GB" } },
    }),
  ],
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
    routing: { prefixDefaultLocale: false },
  },
  image: {
    breakpoints: [240, 320, 480, 640, 750, 828, 1080, 1280, 1668, 2048, 2560],
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Cinzel",
      cssVariable: "--ff-cinzel",
      weights: [500, 600],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Newsreader",
      cssVariable: "--ff-newsreader",
      weights: [400],
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
      fallbacks: ["serif"],
      options: {
        experimental: {
          variableAxis: { opsz: [["6", "72"]] },
        },
      },
    },
  ],
});
