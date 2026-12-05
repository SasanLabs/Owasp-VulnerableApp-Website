// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// GitHub Pages project site: https://suj018300.github.io/Owasp-VulnerableApp-Website/
export default defineConfig({
  site: "https://suj018300.github.io",
  base: "/Owasp-VulnerableApp-Website",
  integrations: [
    icon({
      include: {
        "simple-icons": ["github", "youtube", "x"],
      },
    }),
  ],
});
