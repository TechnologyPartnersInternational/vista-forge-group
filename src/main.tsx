import { LANG, setDictionary } from "@/i18n";
import "./index.css";

document.documentElement.lang = LANG;

// The French texts must be registered before the app is imported, because its
// data modules translate themselves on import (see src/i18n/index.ts).
const start = async () => {
  if (LANG === "fr") setDictionary((await import("./i18n/fr.json")).default);
  const { mount } = await import("./bootstrap");
  mount(document.getElementById("root")!);
};

start();
