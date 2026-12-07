// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// GitHub Pages project site: https://sasanlabs.github.io/Owasp-VulnerableApp-Website/
export default defineConfig({
  site: "https://sasanlabs.github.io",
  base: "/Owasp-VulnerableApp-Website",
  integrations: [
    icon({
      include: {
        "simple-icons": ["github", "linkedin", "youtube"],
      },
    }),
  ],
});
