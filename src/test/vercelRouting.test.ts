import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildRouteMetas } from "@/seo/routeMeta";

type Condition = { type: string; key: string; value?: string };

const root = path.resolve(__dirname, "../..");
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8")) as {
  cleanUrls: boolean;
  redirects: { source: string; destination: string; permanent: boolean; has?: Condition[]; missing?: Condition[] }[];
  rewrites: { source: string; destination: string }[];
};
const oldAddresses = vercel.redirects.filter((r) => !r.has);
const languageRules = vercel.redirects.filter((r) => r.has);
const live = new Set(["/", ...buildRouteMetas().map((r) => r.path)]);

const matches = (source: string, url: string) =>
  new RegExp(`^${source.replace(/:[A-Za-z]+/g, "[^/]+")}$`).test(url);

describe("vercel routing", () => {
  it("never rewrites to a .html path, which 404s when cleanUrls is on", () => {
    expect(vercel.cleanUrls).toBe(true);
    for (const r of vercel.rewrites) expect(r.destination, r.source).not.toMatch(/\.html$/);
  });

  it("serves every sitemap page from its own file or a rewrite", () => {
    const xml = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
    const urls = [...xml.matchAll(/<loc>https:\/\/www\.tpigrp\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
    expect(urls.length).toBeGreaterThan(50);
    for (const url of urls) {
      const served =
        live.has(url) ||
        fs.existsSync(path.join(root, "public", url)) ||
        vercel.rewrites.some((r) => matches(r.source, url));
      expect(served, url).toBe(true);
    }
  });

  it("forwards old addresses straight to live pages, permanently", () => {
    for (const r of oldAddresses) {
      expect(r.permanent, r.source).toBe(true);
      expect(live.has(r.destination), `${r.source} -> ${r.destination}`).toBe(true);
      expect(live.has(r.source), `${r.source} is a live page`).toBe(false);
    }
  });

  it("serves the French version of every page that has a rewrite", () => {
    for (const r of vercel.rewrites.filter((r) => !/^\/(fr\/|admin|tpi-admin)/.test(r.source))) {
      expect(vercel.rewrites, r.source).toContainEqual({ source: `/fr${r.source}`, destination: "/fr-shell" });
    }
  });

  it("sends visitors to French only temporarily, and never after they chose a language", () => {
    expect(languageRules.length).toBeGreaterThan(0);
    for (const r of languageRules) {
      // A permanent redirect would be cached and lock the visitor in.
      expect(r.permanent, r.source).toBe(false);
      expect(r.destination).toMatch(/^\/fr(\/|$)/);
      const choseFrench = r.has!.some((c) => c.type === "cookie" && c.key === "tpi_lang" && c.value === "fr");
      const waitsForChoice = r.missing?.some((c) => c.type === "cookie" && c.key === "tpi_lang" && !c.value);
      expect(choseFrench || waitsForChoice, r.source).toBe(true);
    }
    // Old addresses must be forwarded before any language rule applies.
    expect(vercel.redirects.slice(0, oldAddresses.length)).toEqual(oldAddresses);
  });

  it("applies the language rules to every public page and nothing else", () => {
    const sources = new Set(languageRules.map((r) => r.source));
    expect(languageRules).toHaveLength(sources.size * 3); // chose French, French-speaking country, mixed country
    const covered = new RegExp(
      `^(${[...sources].map((src) => src.replace(/:page/, "").replace(/:rest\+/, ".+")).join("|")})$`,
    );
    for (const url of live) expect(covered.test(url), url).toBe(true);
    for (const url of ["/fr/contact", "/api/contact", "/admin/projects", "/tpi-admin-portal", "/assets/x.js", "/sitemap.xml"]) {
      expect(covered.test(url), url).toBe(false);
    }
  });
});
