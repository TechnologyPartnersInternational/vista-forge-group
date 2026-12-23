// ─── Static per-route HTML for search engines and link previews ──────────────
// Runs after `vite build` (see package.json "build"). The app is a single-page
// app, so without this every URL serves the homepage <head>. For each public
// route in src/seo/routeMeta.ts this writes dist/<route>/index.html: the built
// shell with that page's title, description, keywords, canonical URL, Open Graph
// and Twitter tags, JSON-LD, and a <noscript> summary with internal links.
//
// Tags carry data-rh="true", so react-helmet-async replaces them in the browser
// instead of duplicating them. Vercel serves these files ahead of the SPA
// rewrites in vercel.json (with "cleanUrls", /route serves route.html). No
// browser is needed, so this runs on any host, including Vercel's build.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const cacheDir = path.join(root, "node_modules", ".cache", "seo-pages");
fs.mkdirSync(cacheDir, { recursive: true });

const bundle = path.join(cacheDir, "routeMeta.mjs");
esbuild.buildSync({
  entryPoints: [path.join(root, "src/seo/routeMeta.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  jsx: "automatic",
  alias: { "@": path.join(root, "src") },
  outfile: bundle,
  logLevel: "error",
});
// The language is fixed when the module loads (see src/i18n/index.ts), so it is
// imported once per language.
const load = (lang, dict) => {
  globalThis.__TPI_I18N__ = { lang, dict };
  return import(`${pathToFileURL(bundle).href}?lang=${lang}&t=${Date.now()}`);
};
const dictionary = JSON.parse(fs.readFileSync(path.join(root, "src/i18n/fr.json"), "utf8"));
const site = { en: await load("en"), fr: await load("fr", dictionary) };
const { absoluteUrl, pathInLang, SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } = site.en;

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")}</script>`;

const shellPath = path.join(dist, "index.html");
if (!fs.existsSync(shellPath)) {
  console.error("seo-pages: dist/index.html not found; run vite build first.");
  process.exit(1);
}
const shell = fs.readFileSync(shellPath, "utf8");

// The French pages also need the French texts; fetch them alongside the app.
const frenchChunk = fs.readdirSync(path.join(dist, "assets")).find((f) => /^fr-[\w-]+\.js$/.test(f));
if (!frenchChunk) throw new Error("seo-pages: French text chunk not found in dist/assets");
const frenchShell = shell
  .replace('<html lang="en">', '<html lang="fr">')
  .replace('<meta name="language" content="en-NG" />', '<meta name="language" content="fr" />')
  .replace("</head>", `  <link rel="modulepreload" crossorigin href="/assets/${frenchChunk}">\n  </head>`);
if (!frenchShell.includes('<html lang="fr">')) throw new Error("seo-pages: could not set the page language");

function render(meta, lang = "en") {
  const fr = lang === "fr";
  const pageUrl = (p, l = lang) => `${SITE_URL}${/\.pdf$/.test(p) ? p : pathInLang(l, p)}`;
  const url = pageUrl(meta.path);
  const image = absoluteUrl(meta.image) || DEFAULT_OG_IMAGE;
  const head = [
    `<link data-rh="true" rel="canonical" href="${esc(url)}" />`,
    `<link data-rh="true" rel="alternate" hreflang="en" href="${esc(pageUrl(meta.path, "en"))}" />`,
    `<link data-rh="true" rel="alternate" hreflang="fr" href="${esc(pageUrl(meta.path, "fr"))}" />`,
    `<link data-rh="true" rel="alternate" hreflang="x-default" href="${esc(pageUrl(meta.path, "en"))}" />`,
    `<meta data-rh="true" property="og:type" content="website" />`,
    `<meta data-rh="true" property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta data-rh="true" property="og:title" content="${esc(meta.title)}" />`,
    `<meta data-rh="true" property="og:description" content="${esc(meta.description)}" />`,
    `<meta data-rh="true" property="og:image" content="${esc(image)}" />`,
    `<meta data-rh="true" property="og:image:width" content="1200" />`,
    `<meta data-rh="true" property="og:image:height" content="630" />`,
    `<meta data-rh="true" property="og:url" content="${esc(url)}" />`,
    `<meta data-rh="true" property="og:locale" content="${fr ? "fr_FR" : "en_NG"}" />`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image" />`,
    `<meta data-rh="true" name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta data-rh="true" name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta data-rh="true" name="twitter:image" content="${esc(image)}" />`,
    ...(meta.jsonLd ?? []).map(jsonLd),
  ].join("\n    ");

  // The English homepage keeps the fallback content already in index.html.
  const noscript = meta.h1 && `<noscript>
      <div>
        <h1>${esc(meta.h1)}</h1>
        <p>${esc(meta.summary)}</p>
        ${meta.points?.length ? `<ul>${meta.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
        <ul>${(meta.links ?? []).map((l) => `<li><a href="${esc(pageUrl(l.path))}">${esc(l.label)}</a></li>`).join("")}</ul>
        <p>Technology Partners International (TPI), Lagos, Nigeria. ${fr ? "E-mail :" : "Email:"} info@tpinigeria.com. <a href="${pageUrl("/contact")}">${fr ? "Contacter TPI" : "Contact TPI"}</a></p>
      </div>
    </noscript>`;

  let html = fr ? frenchShell : shell;
  const swap = (re, value, what) => {
    if (!re.test(html)) throw new Error(`seo-pages: could not find ${what} in dist/index.html`);
    html = html.replace(re, value);
  };
  swap(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`, "<title>");
  swap(
    /<meta data-rh="true" name="description" content="[^"]*" \/>/,
    `<meta data-rh="true" name="description" content="${esc(meta.description)}" />`,
    "meta description",
  );
  swap(
    /<meta data-rh="true" name="keywords" content="[^"]*" \/>/,
    // Keywords are only maintained in English.
    fr ? "" : `<meta data-rh="true" name="keywords" content="${esc(meta.keywords || "")}" />`,
    "meta keywords",
  );
  if (noscript) swap(/<noscript>[\s\S]*?<\/noscript>/, noscript, "<noscript> fallback");
  swap(/<\/head>/, `    ${head}\n  </head>`, "</head>");
  return html;
}

let count = 0;
for (const [lang, { buildRouteMetas, homeMeta }] of Object.entries(site)) {
  const routes = buildRouteMetas();
  for (const meta of lang === "fr" ? [homeMeta, ...routes] : routes) {
    const dir = path.join(dist, ...pathInLang(lang, meta.path).split("/").filter(Boolean));
    const html = render(meta, lang);
    fs.mkdirSync(dir, { recursive: true });
    // route.html is what Vercel serves at /route with "cleanUrls"; route/index.html
    // covers hosts that resolve directory indexes instead.
    fs.writeFileSync(`${dir}.html`, html);
    fs.writeFileSync(path.join(dir, "index.html"), html);
    count++;
  }
}
fs.writeFileSync(shellPath, render(site.en.homeMeta));
// Fallback for French routes without a file of their own, like app-shell.html.
// It has no canonical URL, because it stands in for many pages.
const { title, description } = site.fr.homeMeta;
fs.writeFileSync(
  path.join(dist, "fr-shell.html"),
  frenchShell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(name="description" content=")[^"]*/, `$1${esc(description)}`),
);

// public/sitemap.xml lists the English pages; add each one's French version and
// tell search engines that the two belong together.
const sitemapPath = path.join(dist, "sitemap.xml");
let french = 0;
const sitemap = fs
  .readFileSync(sitemapPath, "utf8")
  .replace(/<urlset /, (tag) => `${tag}xmlns:xhtml="http://www.w3.org/1999/xhtml" `)
  .replace(/[ \t]*<url>[\s\S]*?<\/url>\r?\n?/g, (entry) => {
    const loc = entry.match(/<loc>([^<]*)<\/loc>/)[1];
    if (/\.\w+$/.test(loc.slice(SITE_URL.length))) return entry; // brochures are English only
    const frLoc = `${SITE_URL}${pathInLang("fr", loc.slice(SITE_URL.length) || "/")}`;
    const links = [["en", loc], ["fr", frLoc], ["x-default", loc]]
      .map(([l, href]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${href}" />`)
      .join("");
    french++;
    const withLinks = entry.replace("</loc>", `</loc>${links}`);
    return withLinks + withLinks.replace(`<loc>${loc}</loc>`, `<loc>${frLoc}</loc>`);
  });
fs.writeFileSync(sitemapPath, sitemap);
console.log(`seo-pages: wrote static HTML for ${count + 1} pages and ${french} French sitemap entries`);
