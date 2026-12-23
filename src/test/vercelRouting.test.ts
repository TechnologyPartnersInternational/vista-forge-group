import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildRouteMetas } from "@/seo/routeMeta";

const root = path.resolve(__dirname, "../..");
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8")) as {
  cleanUrls: boolean;
  redirects: { source: string; destination: string; permanent: boolean }[];
  rewrites: { source: string; destination: string }[];
};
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
    for (const r of vercel.redirects) {
      expect(r.permanent, r.source).toBe(true);
      expect(live.has(r.destination), `${r.source} -> ${r.destination}`).toBe(true);
      expect(live.has(r.source), `${r.source} is a live page`).toBe(false);
    }
  });
});
