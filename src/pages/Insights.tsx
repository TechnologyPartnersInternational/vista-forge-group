import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Search, ChevronDown, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/layout/Layout";
import InsightCard from "@/components/InsightCard";
import CtaBand from "@/components/CtaBand";
import { api } from "@/lib/api";
import { insights as staticInsights } from "@/data/insights";
import heroBg from "@/assets/Projects/insights-hero-bg.png";
import PageSEO from "@/seo/PageSEO";
import { PAGE_SEO } from "@/seo/seo.config";
import Breadcrumbs from "@/seo/Breadcrumbs";
import { LOCALE, tr } from "@/i18n";

// ── Filter constants ────────────────────────────────────────────────────────
const TYPE_FILTERS = ["All", "Article", "Issues", "Story", "News"] as const;
type TypeFilter = (typeof TYPE_FILTERS)[number];

const CATEGORY_CHIPS = [
  "Environmental Planning",
  "Compliance Monitoring",
  "Air Quality & Emissions",
  "Remediation",
  "Laboratory Services",
  "Climate & Sustainability",
];

const ALL_CATEGORIES = [
  ...CATEGORY_CHIPS,
  "Laboratory & Marine Science",
  "Site Assessment",
  "Laboratory Quality",
  "Waste Management",
  "Social & Health Impact",
  "Geophysical & Engineering",
];

// Placeholder image per insight type (used in the featured section)
const TYPE_IMAGES: Record<string, string> = {
  Article: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200",
  Issues:  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200",
  Story:   "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200",
  News:    "https://images.unsplash.com/photo-1493934558415-9d19f0b2b4d2?auto=format&fit=crop&q=80&w=1200",
};

// ── Page ────────────────────────────────────────────────────────────────────
const Insights = () => {
  const [typeFilter,    setTypeFilter]    = useState<TypeFilter>("All");
  const [activeCat,     setActiveCat]     = useState<string | null>(null);
  const [showAllCats,   setShowAllCats]   = useState(false);
  const [showMoreMobile, setShowMoreMobile] = useState(false);
  const [searchTerm,    setSearchTerm]    = useState("");
  const [searchOpen,    setSearchOpen]    = useState(false);

  // Fetch insights from API
  const { data: apiInsights, isLoading } = useQuery({
    queryKey: ["insights"],
    queryFn: api.getInsights,
    retry: 1,
  });

  // Blend API data with static data, sorted by date (newest first)
  const insightsData = useMemo(() => {
    let combined;
    if (!apiInsights || apiInsights.length === 0) {
      combined = [...staticInsights];
    } else {
      const apiIds = new Set(apiInsights.map(i => i.id));
      combined = [...apiInsights, ...staticInsights.filter(i => !apiIds.has(i.id))];
    }
    return combined.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [apiInsights]);

  const visibleCats = showAllCats ? ALL_CATEGORIES : CATEGORY_CHIPS;

  const featured = insightsData.find((i) => i.featured) || insightsData[0];
  // Exclude the featured article so it isn't shown twice side by side.
  const latestFour = insightsData.filter((i) => i.id !== featured?.id).slice(0, 4);

  const filtered = useMemo(
    () =>
      insightsData
        .filter((ins) => {
          const matchType  = typeFilter === "All" || ins.type === typeFilter;
          const matchCat   = !activeCat || ins.category === activeCat;
          const matchSearch =
            !searchTerm ||
            ins.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            ins.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tr(ins.category).toLowerCase().includes(searchTerm.toLowerCase());
          return matchType && matchCat && matchSearch;
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [insightsData, typeFilter, activeCat, searchTerm]
  );

  return (
    <Layout>
      <PageSEO
        title={PAGE_SEO.insights.title}
        description={PAGE_SEO.insights.description}
        keywords={PAGE_SEO.insights.keywords}
        canonicalPath={PAGE_SEO.insights.canonicalPath}
      />
      <Breadcrumbs items={[{ label: tr("Insights"), path: '/insights' }]} />
      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="px-4 md:px-10 pt-8 pb-6 bg-mist">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full rounded-[2rem] overflow-hidden"
          style={{ minHeight: "340px" }}
        >
          <img
            src={heroBg}
            alt={tr("TPI Insights")}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />

          <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-14 py-16 md:py-20 max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-1.5 self-start mb-5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold backdrop-blur-sm"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {tr("Knowledge Hub")}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4"
            >
              {tr("Expert Perspectives,")}{" "}
              <br className="hidden md:block" />
              {tr("Regulatory Clarity")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-sm md:text-base text-white/80 leading-relaxed mb-8 max-w-lg"
            >
              {tr("Technical articles, regulatory issues, field stories and news from TPI's environmental and laboratory specialists across Nigeria and West Africa.")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <a
                href="#insights-grid"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/30"
              >
                {tr("Explore Insights")} <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── Filter Bar ─────────────────────────────────────────────────────── */}
      <section
        id="insights-grid"
        className="px-4 md:px-10 pt-6 pb-4 bg-mist z-30 border-b border-border/50"
      >
        <div className="flex flex-col gap-3">
          {/* Row 1: Type tabs + Search */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-wrap">
              {TYPE_FILTERS.map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200
                    ${
                      typeFilter === type
                        ? "bg-primary text-white shadow-sm shadow-primary/30"
                        : "bg-white text-foreground border border-border hover:border-primary/40"
                    }`}
                >
                  {tr(type)}
                </button>
              ))}
              {isLoading && <Loader2 className="w-4 h-4 animate-spin text-primary ml-2" />}
            </div>

            {/* Search */}
            <div className="relative flex items-center flex-shrink-0">
              <button
                onClick={() => setSearchOpen((v) => !v)}
                className="p-2 rounded-full hover:bg-white transition-colors text-muted-foreground hover:text-primary"
              >
                <Search className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {searchOpen && (
                  <motion.input
                    key="search"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 180, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    type="text"
                    placeholder={tr("Search insights...")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="absolute right-8 bg-white border border-border rounded-full px-3 py-1.5 text-xs outline-none focus:border-primary text-foreground placeholder:text-muted-foreground overflow-hidden"
                    autoFocus
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Row 2: Category chips */}
          <div className="flex items-center gap-2 flex-wrap">
            {activeCat && (
              <button
                onClick={() => setActiveCat(null)}
                className="text-xs text-muted-foreground hover:text-primary underline underline-offset-2 transition-colors flex-shrink-0"
              >
                {tr("Clear")}
              </button>
            )}

            {visibleCats.map((cat, i) => {
              const hiddenOnMobile = i >= 2 && !showMoreMobile;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCat(activeCat === cat ? null : cat)}
                  title={tr(cat)}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium
                    transition-all duration-200 max-w-[200px] overflow-hidden flex-shrink-0
                    ${hiddenOnMobile ? "hidden sm:flex" : ""}
                    ${
                      activeCat === cat
                        ? "bg-primary text-white"
                        : "bg-white text-foreground border border-border hover:border-primary/50 hover:text-primary"
                    }`}
                >
                  {activeCat === cat && <span className="flex-shrink-0">✓</span>}
                  <span className="truncate">{tr(cat)}</span>
                </button>
              );
            })}

            {/* Mobile Show more */}
            <button
              onClick={() => setShowMoreMobile((v) => !v)}
              className="sm:hidden flex items-center gap-1 px-3 py-1 text-xs font-semibold text-primary border border-primary/30 rounded-full hover:bg-primary/5 transition-all duration-200 flex-shrink-0"
            >
              {showMoreMobile ? tr("Less") : tr("+{n} more", { n: visibleCats.length - 2 })}
              <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${showMoreMobile ? "rotate-180" : ""}`} />
            </button>

            {/* Desktop See all */}
            <button
              onClick={() => setShowAllCats((v) => !v)}
              className="hidden sm:flex items-center gap-1 px-3 py-1 text-xs font-semibold text-primary border border-primary/30 rounded-full hover:bg-primary/5 transition-all duration-200 flex-shrink-0"
            >
              {showAllCats ? tr("Show Less") : tr("...See all")}
              <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${showAllCats ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>
      </section>

      {/* ── Featured + Latest Insights ─────────────────────────────────────── */}
      <section className="bg-white px-4 md:px-10 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Left: Featured big card */}
          {featured && (
            <Link
              to={`/insights/${featured.id}`}
              className="group relative block rounded-[1.25rem] overflow-hidden min-h-[360px] lg:min-h-[420px] shadow-md hover:shadow-xl transition-shadow duration-500"
            >
              <img
                src={featured.bannerImage || TYPE_IMAGES[featured.type]}
                alt={featured.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />

              {/* Featured badge */}
              {featured.featured && (
                <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-primary text-white text-[10px] font-bold uppercase tracking-widest">
                    {tr("Featured")}
                </span>
              )}

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary/80 mb-2 block">
                  {tr(featured.type)} · {tr(featured.category)}
                </span>
                <h2 className="text-xl md:text-2xl font-bold text-white leading-snug mb-3 group-hover:text-gold transition-colors duration-300 line-clamp-3">
                  {featured.title}
                </h2>
                <p className="text-sm text-white/70 line-clamp-2 mb-4">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 group-hover:text-gold transition-colors">
                  {tr("Read more")} <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          )}

          {/* Right: Latest Insights list */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              {tr("Latest Insights")}
            </h2>
            <div className="flex flex-col divide-y divide-border/60">
              {latestFour.map((ins) => (
                <Link
                  key={ins.id}
                  to={`/insights/${ins.id}`}
                  className="group flex flex-col gap-1 py-4 hover:bg-mist/30 transition-colors px-1 -mx-1 rounded-md"
                >
                  <h3 className="text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
                    {ins.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-primary/70">
                      {tr(ins.type)}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="text-[10px] text-muted-foreground">
                      {ins.readTime}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="text-[10px] text-muted-foreground">
                      {new Date(ins.date).toLocaleDateString(LOCALE, { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── All Insights Grid ──────────────────────────────────────────────── */}
      <section className="px-4 md:px-10 py-12 bg-white">
        <p className="text-sm text-muted-foreground mb-6">
          {tr("Showing")}{" "}
          <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? tr("insight") : tr("insights")}
          {activeCat && (
            <>
              {" "}{tr("in")}{" "}
              <span className="font-semibold text-primary">{activeCat}</span>
            </>
          )}
        </p>

        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            <motion.div
              key="grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10"
            >
              {filtered.map((insight, i) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                  className="h-auto min-h-[380px] sm:h-[420px]"
                >
                  <InsightCard insight={insight} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{tr("No insights found")}</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                {tr("Try adjusting your filters or search term.")}
              </p>
              <button
                onClick={() => { setTypeFilter("All"); setActiveCat(null); setSearchTerm(""); }}
                className="mt-6 px-5 py-2 rounded-full bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {tr("Reset Filters")}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <CtaBand />
    </Layout>
  );
};

export default Insights;
