import { Helmet } from 'react-helmet-async';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  THEME_COLOR,
  AUTHOR,
} from './seo.config';
import { LANG, pathInLang } from '@/i18n';

interface PageSEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: string;
  noindex?: boolean;
  /** Content has no French version: the French page points to the English one. */
  englishOnly?: boolean;
}

/**
 * Reusable per-page SEO component.
 * Renders <title>, meta description, keywords, canonical, OG, Twitter, robots, author, theme-color.
 */
const PageSEO = ({
  title,
  description,
  keywords,
  canonicalPath,
  ogImage,
  ogType = 'website',
  noindex = false,
  englishOnly = false,
}: PageSEOProps) => {
  const canonicalUrl = canonicalPath ? `${SITE_URL}${pathInLang(englishOnly ? 'en' : LANG, canonicalPath)}` : undefined;
  const image = ogImage || DEFAULT_OG_IMAGE;

  return (
    <Helmet>
      {/* Primary */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {/* Keywords are only maintained in English */}
      {keywords && LANG === 'en' && <meta name="keywords" content={keywords} />}
      <meta name="author" content={AUTHOR} />
      <meta name="theme-color" content={THEME_COLOR} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'} />

      {/* Canonical */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      {/* The same page in each language */}
      {canonicalPath && !noindex && !englishOnly && <link rel="alternate" hrefLang="en" href={`${SITE_URL}${canonicalPath}`} />}
      {canonicalPath && !noindex && !englishOnly && <link rel="alternate" hrefLang="fr" href={`${SITE_URL}${pathInLang('fr', canonicalPath)}`} />}
      {canonicalPath && !noindex && !englishOnly && <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}${canonicalPath}`} />}

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:locale" content={LANG === 'fr' ? 'fr_FR' : 'en_NG'} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@TPI_Nigeria" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default PageSEO;
