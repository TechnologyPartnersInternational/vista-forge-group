// ─── Site language ───────────────────────────────────────────────────────────
// English is served at "/", French at "/fr". The language is fixed for the life
// of the page: switching goes to the other URL. That lets data modules localise
// themselves once, on import, and gives search engines a real page per language.
//
// Text stays in English in the code: tr("Contact") looks it up in fr.json and
// falls back to the English when there is no translation. main.tsx registers the
// dictionary before the app (and its data modules) is imported; the build script
// scripts/seo-pages.mjs does the same through globalThis.__TPI_I18N__.

export type Lang = "en" | "fr";
type Dictionary = Record<string, string>;

const preset = (globalThis as { __TPI_I18N__?: { lang: Lang; dict?: Dictionary } }).__TPI_I18N__;

export const langFromPath = (pathname: string): Lang => (/^\/fr(\/|$)/.test(pathname) ? "fr" : "en");

export const LANG: Lang =
  preset?.lang ?? (typeof location === "undefined" ? "en" : langFromPath(location.pathname));

/** Router basename and URL prefix for the current language. */
export const LANG_PREFIX = LANG === "fr" ? "/fr" : "";
export const LOCALE = LANG === "fr" ? "fr-FR" : "en-GB";

let dictionary: Dictionary = preset?.dict ?? {};
export const setDictionary = (dict: Dictionary) => {
  dictionary = dict;
};

/** Translate a string, filling {placeholders} from `vars`. */
export function tr(text: string, vars?: Record<string, string | number>): string {
  const out = (LANG === "en" ? undefined : dictionary[text]) ?? text;
  return vars ? out.replace(/\{(\w+)\}/g, (m, key) => (key in vars ? String(vars[key]) : m)) : out;
}

let frenchTexts: Set<string> | undefined;
/** Whether an already localised text is French. CMS items added later may not be. */
export const isTranslated = (shown: string) => {
  if (LANG === "en") return true;
  frenchTexts ??= new Set(Object.values(dictionary));
  return frenchTexts.has(shown);
};

/** "2026-09-23" or "October 2026" as a month and year in the page's language. */
export function monthYear(value: string): string {
  const date = new Date(/^[A-Za-z]+ \d{4}$/.test(value) ? `1 ${value}` : value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(LOCALE, { month: "long", year: "numeric" });
}

// Values the code compares or uses as keys, never shows directly: they stay in
// English here and are passed through tr() where they are displayed.
const RAW_KEYS = new Set([
  "id", "_id", "slug", "type", "status", "category", "service", "industry",
  "image", "heroImage", "bannerImage", "galleryImages", "src", "href", "url", "date", "keywords", "brochure",
]);

const localizeText = (text: string) => {
  const whole = tr(text);
  if (whole !== text || !text.includes("\n")) return whole;
  // Long CMS text is translated line by line, so editing one paragraph in
  // English does not lose the translation of the others.
  return text
    .split("\n")
    .map((line) => {
      const core = line.trim();
      return core ? line.replace(core, () => tr(core)) : line;
    })
    .join("\n");
};

/** Translate every visible string in a plain data structure. */
export function localize<T>(value: T): T {
  if (LANG === "en" || value == null) return value;
  if (typeof value === "string") return localizeText(value) as T;
  if (Array.isArray(value)) return value.map((v) => localize(v)) as T;
  if (Object.getPrototypeOf(value) === Object.prototype && !("$$typeof" in (value as object))) {
    return Object.fromEntries(
      Object.entries(value as object).map(([k, v]) => [k, RAW_KEYS.has(k) ? v : localize(v)]),
    ) as T;
  }
  return value;
}

/** The same page in another language, for the current or a given app path. */
export const pathInLang = (lang: Lang, appPath: string) => {
  const path = appPath.startsWith("/") ? appPath : `/${appPath}`;
  return lang === "fr" ? (path === "/" ? "/fr" : `/fr${path}`) : path;
};

/** Remember an explicit choice, so location detection never overrides it. */
export const rememberLang = (lang: Lang) => {
  document.cookie = `tpi_lang=${lang}; Path=/; Max-Age=31536000; SameSite=Lax`;
};
