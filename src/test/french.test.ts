import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import fr from "@/i18n/fr.json";

const root = path.resolve(__dirname, "../..");
const dictionary = fr as Record<string, string>;
type Preset = { __TPI_I18N__?: { lang: "en" | "fr"; dict?: Record<string, string> } };

describe("French site", () => {
  beforeEach(() => {
    vi.resetModules();
    (globalThis as Preset).__TPI_I18N__ = { lang: "fr", dict: dictionary };
  });
  afterEach(() => {
    delete (globalThis as Preset).__TPI_I18N__;
    vi.resetModules();
  });

  it("has a French text for every string passed to tr()", () => {
    const missing: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(file);
        else if (/\.tsx?$/.test(entry.name) && !/test/.test(dir)) {
          for (const m of fs.readFileSync(file, "utf8").matchAll(/\btr\(\s*("(?:[^"\\]|\\.)*")/g)) {
            const text = JSON.parse(m[1]);
            if (!(text in dictionary) && !file.includes(`i18n${path.sep}index.ts`)) missing.push(`${entry.name}: ${text}`);
          }
        }
      }
    };
    walk(path.join(root, "src"));
    expect(missing).toEqual([]);
  });

  it("translates every service, project, article and FAQ in the code", async () => {
    vi.doUnmock("@/i18n");
    const { isTranslated } = await import("@/i18n");
    const { services, industries } = await import("@/data/services");
    const { projects } = await import("@/data/projects");
    const { insights } = await import("@/data/insights");
    const faqs = await import("@/seo/faqData");
    const texts = [
      ...services.flatMap((s) => [s.title, s.shortDesc, ...s.subServices.flatMap((x) => [x.title, x.shortDesc, x.fullDesc, ...x.highlights])]),
      ...industries.map((i) => i.title),
      ...projects.flatMap((p) => [p.title, p.summary, p.problem, p.approach, p.result]),
      ...insights.flatMap((i) => [i.title, i.excerpt]),
      ...Object.values(faqs).flat().flatMap((f) => [f.question, f.answer]),
    ].filter((t): t is string => !!t);
    expect(texts.length).toBeGreaterThan(300);
    // Long texts are looked up line by line, so check each line.
    const untranslated = texts.flatMap((t) => (isTranslated(t) ? [] : t.split("\n").map((l) => l.trim()).filter((l) => l && !isTranslated(l))));
    expect(untranslated).toEqual([]);
  });

  it("keeps the values that filters and links depend on in English", async () => {
    const { projects } = await import("@/data/projects");
    const { insights } = await import("@/data/insights");
    const { services } = await import("@/data/services");
    expect(insights.every((i) => ["Article", "Issues", "Story", "News"].includes(i.type))).toBe(true);
    expect(projects.every((p) => ["ongoing", "completed"].includes(p.status))).toBe(true);
    expect(services.map((s) => s.slug)).toContain("waste-management");
  });

  it("gives every page a unique French title and description of a displayable length", async () => {
    const { buildRouteMetas } = await import("@/seo/routeMeta");
    const routes = buildRouteMetas();
    expect(new Set(routes.map((r) => r.title)).size).toBe(routes.length);
    expect(new Set(routes.map((r) => r.description)).size).toBe(routes.length);
    for (const r of routes) {
      expect(r.title.length, `${r.path} title: ${r.title}`).toBeLessThanOrEqual(65);
      expect(r.description.length, `${r.path} description`).toBeLessThanOrEqual(165);
      expect(r.title, r.path).not.toMatch(/ in Nigeria|Services in/);
      expect(JSON.stringify(r.jsonLd), r.path).toContain("https://www.tpigrp.com/fr");
    }
  });

  it("maps a page to its address in the other language", async () => {
    const { langFromPath, pathInLang } = await import("@/i18n");
    expect(pathInLang("fr", "/")).toBe("/fr");
    expect(pathInLang("fr", "/contact")).toBe("/fr/contact");
    expect(pathInLang("en", "/contact")).toBe("/contact");
    expect(langFromPath("/fr")).toBe("fr");
    expect(langFromPath("/fr/contact")).toBe("fr");
    expect(langFromPath("/france")).toBe("en");
  });
});
