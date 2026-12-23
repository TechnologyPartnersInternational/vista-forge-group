import { useState, useMemo, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, Clock, Share, Check, User, 
  MessageSquare, ArrowRight, Calendar, Loader2 
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import Layout from "@/components/layout/Layout";
import { api } from "@/lib/api";
import { insights as staticInsights } from "@/data/insights";
import InsightCard from "@/components/InsightCard";
import CtaBand from "@/components/CtaBand";
import PageSEO from "@/seo/PageSEO";
import { SITE_NAME, SITE_URL, clampDescription } from "@/seo/seo.config";
import Breadcrumbs from "@/seo/Breadcrumbs";
import { JsonLd, localUrl } from "@/seo/JsonLd";
import { LOCALE, isTranslated, monthYear, tr } from "@/i18n";

const InsightDetail = () => {
  const { id } = useParams();
  const [copied, setCopied] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Scroll to top and simulate loading transition on navigation
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 400);
    return () => clearTimeout(timer);
  }, [id]);

  // Fetch insight from API
  const { data: apiInsight, isLoading } = useQuery({
    queryKey: ["insight", id],
    queryFn: () => api.getInsightById(id!),
    enabled: !!id,
    retry: 1,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  // Fetch all insights for related section
  const { data: apiAllInsights } = useQuery({
    queryKey: ["insights"],
    queryFn: api.getInsights,
    retry: 1,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  // Effective insight data
  const insight = useMemo(() => {
    return apiInsight || staticInsights.find((i) => i.id === id);
  }, [apiInsight, id]);

  // Effective all insights
  const allInsights = useMemo(() => {
    if (!apiAllInsights || apiAllInsights.length === 0) return staticInsights;
    const apiIds = new Set(apiAllInsights.map(i => i.id));
    return [...apiAllInsights, ...staticInsights.filter(i => !apiIds.has(i.id))];
  }, [apiAllInsights]);

  if (!isLoading && !insight) {
    return (
      <Layout>
        <PageSEO title={`${tr("Article not found")} | ${SITE_NAME}`} description={tr("Article not found.")} noindex={true} />
        <div className="container-narrow section-padding text-center">
          <h1 className="text-2xl font-bold">{tr("Article not found")}</h1>
          <Link to="/insights" className="text-primary mt-4 inline-block underline">{tr("Back to insights")}</Link>
        </div>
      </Layout>
    );
  }

  const handleShare = async () => {
    // Clipboard access can be denied (or missing on non-HTTPS); only show
    // "Copied" when it actually worked.
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: window.location.href });
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user cancelled the share sheet or clipboard is unavailable */
    }
  };

  const categoryRelatedInsights = insight ? allInsights
    .filter((i) => i.category === insight.category && i.id !== insight.id)
    .slice(0, 4) : [];

  const fallbackInsights = allInsights
    .filter((i) => i.id !== id)
    .slice(0, 4);

  // Articles added in the admin panel have no French text until one is written.
  const englishOnly = !!insight && !isTranslated(insight.title);
  const hasRelated = categoryRelatedInsights.length > 0;
  const displayInsights = hasRelated ? categoryRelatedInsights : fallbackInsights;

  return (
    <Layout>
      {insight && (
        <>
          <PageSEO
            title={`${insight.title} | TPI`}
            description={clampDescription(insight.excerpt || tr("{title}: environmental insight from Technology Partners International (TPI), Nigeria.", { title: insight.title }))}
            keywords={`${insight.category}, environmental news Nigeria, TPI insights, ${insight.author?.name || 'TPI'}`}
            canonicalPath={`/insights/${insight.id}`}
            ogImage={insight.bannerImage}
            ogType="article"
            englishOnly={englishOnly}
          />
          <JsonLd
            data={{
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: insight.title,
              description: insight.excerpt,
              image: insight.bannerImage ? [insight.bannerImage] : undefined,
              datePublished: insight.date,
              author: {
                '@type': 'Organization',
                name: insight.author?.name || SITE_NAME,
              },
              publisher: {
                '@type': 'Organization',
                name: SITE_NAME,
                logo: {
                  '@type': 'ImageObject',
                  url: `${SITE_URL}/logo.png`,
                },
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': localUrl(`${SITE_URL}/insights/${insight.id}`),
              },
            }}
          />
        </>
      )}
      {/* ── Hero Section ─────────────────────────────────────────────────── */}
      <section className="bg-white pt-8 pb-12 px-4 md:px-10">
        <div className="w-full">
          <Link 
            to="/insights" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12 group"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm font-medium">{tr("Back to insights")}</span>
          </Link>

          {!insight || isTransitioning ? (
            <div className="animate-pulse">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-20 h-6 bg-mist rounded-full"></div>
                    <div className="w-24 h-6 bg-mist rounded"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="w-full h-10 bg-mist rounded"></div>
                    <div className="w-3/4 h-10 bg-mist rounded"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-4 bg-mist rounded"></div>
                    <div className="w-full h-4 bg-mist rounded"></div>
                    <div className="w-2/3 h-4 bg-mist rounded"></div>
                  </div>
                </div>
                <div className="relative aspect-[16/10] md:aspect-[6/3] rounded-[2rem] bg-mist"></div>
              </div>
              <div className="mt-16 pt-10 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-mist"></div>
                  <div className="space-y-2">
                    <div className="w-24 h-3 bg-mist rounded"></div>
                    <div className="w-32 h-5 bg-mist rounded"></div>
                  </div>
                </div>
                <div className="w-24 h-12 rounded-full bg-mist hidden md:block"></div>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Left Title Content */}
                <div className="space-y-8">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full border border-primary/10">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {tr(insight.type)}
                </span>
                <span className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  {tr("{time} read", { time: insight.readTime })}
                </span>
              </div>
              
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground leading-[1.15]">
                {insight.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {insight.excerpt}
              </p>
              {englishOnly && (
                <p className="text-sm font-medium text-primary">{tr("This article is available in English only.")}</p>
              )}
            </div>

            {/* Right Featured Image */}
            <div className="relative aspect-[16/10] md:aspect-[6/3] rounded-[2rem] overflow-hidden group shadow-2xl shadow-primary/5">
              <img 
                src={insight.bannerImage || "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80"} 
                alt={insight.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Hero Meta Bar moved to bottom of article */}
            </>
          )}
        </div>
      </section>

      {/* ── Content Grid ────────────────────────────────────────────────── */}
      <section className="bg-white py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative">
            
            {/* Left Content Column */}
            <div className="lg:col-span-8">
              {!insight || isTransitioning ? (
                <div className="animate-pulse space-y-6">
                  <div className="w-full h-4 bg-mist rounded"></div>
                  <div className="w-full h-4 bg-mist rounded"></div>
                  <div className="w-11/12 h-4 bg-mist rounded"></div>
                  <div className="w-full h-4 bg-mist rounded"></div>
                  <div className="w-4/5 h-4 bg-mist rounded"></div>
                  <div className="w-full h-64 bg-mist rounded-2xl my-8"></div>
                  <div className="w-full h-4 bg-mist rounded"></div>
                  <div className="w-full h-4 bg-mist rounded"></div>
                  <div className="w-3/4 h-4 bg-mist rounded"></div>
                </div>
              ) : (
                <>
                  <div className="prose prose-gray max-w-none prose-p:text-lg prose-p:leading-relaxed prose-p:text-foreground/80">
                {insight.content.split("\n\n").map((para, i) => {
                  if (para.startsWith("[IMG]") && para.endsWith("[/IMG]")) {
                    const url = para.slice(5, -6);
                    return <img key={i} src={url} alt={tr("Article visual")} className="w-full rounded-2xl my-8 object-cover shadow-md" />;
                  }
                  
                  const renderFormattedText = (text: string) => {
                    return text.split("\n").map((line, lineIdx) => {
                      const lineParts = line.split(/(\*\*.*?\*\*)/g).map((part, idx) => {
                        if (part.startsWith("**") && part.endsWith("**")) {
                          return <strong key={idx} className="font-bold text-foreground">{part.slice(2, -2)}</strong>;
                        }
                        return part;
                      });

                      const isBullet = line.trim().startsWith("•") || line.trim().startsWith("- ");

                      return (
                        <span key={lineIdx} className={isBullet ? "block pl-2 py-0.5" : ""}>
                          {lineParts}
                          {!isBullet && lineIdx !== text.split("\n").length - 1 && <br />}
                        </span>
                      );
                    });
                  };

                  if (para.startsWith("### ")) {
                    const lines = para.split("\n");
                    const headingText = lines[0].replace("### ", "");
                    const bodyText = lines.slice(1).join("\n");
                    return (
                      <div key={i}>
                        <h3 className="text-2xl font-bold text-foreground mt-12 mb-6">{headingText}</h3>
                        {bodyText && <p className="mb-6 last:mb-0">{renderFormattedText(bodyText)}</p>}
                      </div>
                    );
                  }

                  return <p key={i} className="mb-6 last:mb-0">{renderFormattedText(para)}</p>;
                })}
              </div>

                  <div className="mt-12 pt-12 border-t border-border">
                    <div className="flex flex-wrap gap-3">
                      {insight.category.split(",").map((tag, idx) => (
                        <span key={idx} className="px-4 py-2 bg-mist rounded-full text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                          {tr(tag.trim())}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Article Bottom Meta Bar (Moved from Hero) */}
                  <div className="mt-16 pt-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-mist border border-border shrink-0 flex items-center justify-center">
                        {insight.author?.image ? (
                          <img src={insight.author.image} alt={insight.author.name} className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-8 h-8 text-muted-foreground/40" />
                        )}
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">
                          {insight.author?.role || tr("Publication Team")}
                        </span>
                        <p className="text-lg font-bold text-foreground">
                          {insight.author?.name || tr("TPI Insights")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-8">
                      <div className="text-right hidden md:block">
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">{tr("Last updated")}</span>
                        <p className="text-sm font-bold text-foreground">
                          {insight.lastUpdated || insight.date ? monthYear(insight.lastUpdated || insight.date) : tr("Recently")}
                        </p>
                      </div>
                      <button 
                        onClick={handleShare}
                        className="flex items-center gap-3 px-8 py-3.5 rounded-full bg-white border border-border shadow-sm hover:border-primary transition-all group"
                      >
                        <AnimatePresence mode="wait">
                          {copied ? (
                            <motion.div
                              key="check"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                            >
                              <Check className="w-4 h-4 text-green-500" />
                            </motion.div>
                          ) : (
                            <Share className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                          )}
                        </AnimatePresence>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-foreground">
                          {copied ? tr("Copied") : tr("Share")}
                        </span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Right Sticky Sidebar */}
            <div className="lg:col-span-4 relative">
              {!insight || isTransitioning ? (
                <div className="animate-pulse space-y-8">
                  <div className="w-full h-64 bg-mist rounded-2xl"></div>
                  <div className="w-full h-24 bg-mist rounded-2xl"></div>
                </div>
              ) : (
                <div className="sticky top-32">
                <div className="p-8 rounded-2xl bg-primary text-white shadow-2xl shadow-primary/20 space-y-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                  <div className="relative z-10 space-y-6">
                    <div className="p-3 bg-white/10 w-fit rounded-xl">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2 leading-tight">{tr("Get in touch with our team")}</h4>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {tr("Speak to one of our experts about the technical insights shared in this publication.")}
                      </p>
                    </div>
                    <Link 
                      to="/contact"
                      className="flex items-center justify-between w-full px-6 py-4 rounded-xl bg-white text-primary font-bold text-sm hover:bg-silver transition-colors group"
                    >
                      {tr("Contact our experts")}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
                
                  <div className="mt-8 p-8 rounded-2xl border border-border bg-white shadow-sm space-y-4">
                    <div className="flex items-center gap-2 text-primary">
                      <Calendar className="w-4 h-4" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{tr("Date Published")}</span>
                    </div>
                    <p className="text-sm font-bold text-foreground">
                      {insight.date ? new Date(insight.date).toLocaleDateString(LOCALE, { day: 'numeric', month: 'long', year: 'numeric' }) : tr("Recently")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Insights Section ───────────────────────────────────── */}
      <section className="bg-white py-24 border-t border-border">
        <div className="w-full px-4 md:px-10">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
            <div className="space-y-4">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary block">{tr("Related Analysis")}</span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                {hasRelated ? tr("Explore more insights") : tr("More from TPI Insights")}
              </h2>
              {!hasRelated && (
                <p className="text-muted-foreground text-sm italic">
                  {tr("There are currently no direct related insights for this topic, but you might find these interesting.")}
                </p>
              )}
            </div>
            <Link 
              to="/insights" 
              className="px-8 py-3.5 rounded-full border border-border font-bold text-[11px] uppercase tracking-widest hover:bg-primary transition-all hover:text-white"
            >
              {tr("See all analysis")}
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayInsights.map((i) => (
              <InsightCard key={i.id} insight={i} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </Layout>
  );
};

export default InsightDetail;
