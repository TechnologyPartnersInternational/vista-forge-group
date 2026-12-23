import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";

// Vercel serves dist/404.html, with a real 404 status, for any URL that isn't a
// file or a known route (see the rewrites in vercel.json). Making it a copy of
// the app shell lets React render the styled NotFound page, while search
// engines get a true 404 instead of a "soft 404".
const spaNotFoundPage = (): Plugin => ({
  name: "spa-404-page",
  apply: "build",
  closeBundle() {
    const dist = path.resolve(__dirname, "dist");
    fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"));
    // Fallback for app routes without a file of their own (/projects/:id,
    // /insights/:id, /admin/*); vercel.json rewrites to it. It is separate from
    // index.html because that file carries the homepage's canonical URL, and it
    // is referenced as "/app-shell": with "cleanUrls", a rewrite to a path
    // ending in .html returns a 404.
    fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "app-shell.html"));
  },
});

// main.tsx loads the app with a dynamic import (so the French texts can be in
// place first). Preload that chunk, so it isn't discovered one round trip late.
const preloadApp = (): Plugin => ({
  name: "preload-app",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler(_html, { bundle }) {
      const app = Object.values(bundle ?? {}).find(
        (c) => c.type === "chunk" && c.moduleIds.some((id) => id.endsWith("/src/bootstrap.tsx")),
      );
      if (app?.type !== "chunk") throw new Error("preload-app: bootstrap chunk not found");
      return [app.fileName, ...app.imports].map((file) => ({
        tag: "link",
        attrs: { rel: "modulepreload", crossorigin: true, href: `/${file}` },
        injectTo: "head" as const,
      }));
    },
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  plugins: [react(), preloadApp(), spaNotFoundPage()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
