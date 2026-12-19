import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import catalog from "./src/data/works.json";

// Give shared links and reloads real entry points on GitHub Pages.
function pagesRoutes(): Plugin {
  return {
    name: "pages-routes",
    apply: "build",
    closeBundle() {
      const html = readFileSync("dist/index.html", "utf8");
      const root = "https://shenshenxianzhou-debug.github.io/shen-portfolio/";
      const routes = [
        ["about", "关于沈现周"],
        ["portfolio", "摄影作品"],
        ["films", "影片"],
        ["contact", "联系沈现周"],
        ...catalog.works.map((work) => [`work/photo/${work.id}`, work.title]),
        ...catalog.films_keep.map((_, i) => {
          const id = String(i + 1).padStart(2, "0");
          return [`work/film/${id}`, `影片 ${id}`];
        }),
      ];
      for (const [path, title] of routes) {
        const page = html
          .replaceAll(`"${root}"`, `"${root}${path}/"`)
          .replace("<title>灵活的左撇子", `<title>${title} · 灵活的左撇子`)
          .replace(
            'property="og:title" content="灵活的左撇子"',
            `property="og:title" content="${title} · 灵活的左撇子"`,
          );
        mkdirSync(`dist/${path}`, { recursive: true });
        writeFileSync(`dist/${path}/index.html`, page);
      }
      copyFileSync("dist/index.html", "dist/404.html");
    },
  };
}

export default defineConfig({
  base: "/shen-portfolio/",
  plugins: [react(), tailwindcss(), pagesRoutes()],
  build: {
    assetsDir: "static",
    emptyOutDir: true,
  },
});
