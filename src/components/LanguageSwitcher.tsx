import { useLocation } from "react-router-dom";
import { Globe } from "lucide-react";
import { LANG, pathInLang, rememberLang, type Lang } from "@/i18n";

const other: Lang = LANG === "fr" ? "en" : "fr";
// Written in the language it leads to, so the person who needs it can read it.
const label = other === "fr" ? "Voir cette page en français" : "View this page in English";

/** Globe link to the same page in the other language. Remembers the choice. */
const LanguageSwitcher = ({ className = "", fullName = false }: { className?: string; fullName?: boolean }) => {
  const { pathname, search, hash } = useLocation();
  return (
    // A plain link, not a router Link: the language is fixed per page load.
    <a
      href={pathInLang(other, pathname) + search + hash}
      hrefLang={other}
      lang={other}
      aria-label={label}
      title={label}
      onClick={() => rememberLang(other)}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap font-semibold transition-colors ${className}`}
    >
      <Globe className="w-5 h-5 shrink-0" aria-hidden="true" />
      {fullName ? (other === "fr" ? "Français" : "English") : other.toUpperCase()}
    </a>
  );
};

export default LanguageSwitcher;
