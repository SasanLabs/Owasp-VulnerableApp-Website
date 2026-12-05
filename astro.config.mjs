// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// Deployed as a GitHub Pages *project* site (not a custom domain), so pages
// are served under /Owasp-VulnerableApp-Website/ and every internal link
// needs that prefix. Astro adds it automatically wherever `base` is used
// (e.g. `import.meta.env.BASE_URL`) and in its own generated links.
//
// If the project later moves to a custom domain (a `public/CNAME` file),
// change `base` back to "/" and update the workflow accordingly.
export default defineConfig({
  site: "https://sasanlabs.github.io",
  base: "/",
  // TODO: Uncomment the following line when deploying to GitHub Pages. 
  // For now I'm using / for local testing and importing pngs from the public folder.
  // When deploying to GitHub Pages, the base URL will be /Owasp-VulnerableApp-Website/ and the images will be imported from the public folder.
  // base: "/Owasp-VulnerableApp-Website",
  integrations: [
    icon({
      include: {
        "simple-icons": ["github", "youtube", "x"],
      },
    }),
  ],
});
