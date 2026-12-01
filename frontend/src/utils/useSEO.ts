import { useEffect } from 'react';

interface SEOProps {
  title: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: string;
  keywords?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, any> | Array<Record<string, any>>;
}

const DEFAULT_DESCRIPTION =
  'Browse the Pure Protocol catalog, compare product details, and find shipping, order tracking, and customer support information.';
const DEFAULT_IMAGE = 'https://pureprotocols.com/logo-v2.png';
const BASE_URL = 'https://pureprotocols.com';
const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

const truncateDescription = (desc: string): string => {
  const cleaned = desc.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= 158) return cleaned;
  const sliced = cleaned.slice(0, 155);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 30 ? sliced.slice(0, lastSpace) : sliced) + '...';
};

const normalizeCanonical = (canonical?: string): string => {
  const raw = canonical
    ? canonical.startsWith('http')
      ? canonical
      : `${BASE_URL}${canonical.startsWith('/') ? '' : '/'}${canonical}`
    : `${BASE_URL}${window.location.pathname}`;

  try {
    const parsed = new URL(raw);
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return raw.split(/[?#]/)[0];
  }
};

export const useSEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  image = DEFAULT_IMAGE,
  type = 'website',
  keywords,
  noIndex = false,
  jsonLd,
}: SEOProps) => {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    // 1. Document Title
    const formattedTitle = /\bpure\s*protocol\b/i.test(title)
      ? title
      : `${title} | PureProtocol Store`;
    document.title = formattedTitle;

    // Sanitize description length to stay within search engine snippet limits
    const sanitizedDescription = truncateDescription(description);

    // Helper to update or create meta tag
    const setMetaTag = (attr: string, key: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Standard Meta Tags & Robots Directive
    setMetaTag('name', 'description', sanitizedDescription);
    setMetaTag('name', 'robots', noIndex ? 'noindex, nofollow' : DEFAULT_ROBOTS);
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    } else {
      const keywordsMeta = document.querySelector('meta[name="keywords"]');
      if (keywordsMeta) {
        keywordsMeta.remove();
      }
    }

    const fullCanonical = normalizeCanonical(canonical);

    // 3. Open Graph
    setMetaTag('property', 'og:title', formattedTitle);
    setMetaTag('property', 'og:description', sanitizedDescription);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:image', image);
    setMetaTag('property', 'og:url', fullCanonical);

    // 4. Twitter Card (standardized on name="twitter:*")
    document.querySelectorAll('meta[property^="twitter:"]').forEach((el) => el.remove());
    setMetaTag('name', 'twitter:title', formattedTitle);
    setMetaTag('name', 'twitter:description', sanitizedDescription);
    setMetaTag('name', 'twitter:image', image);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:url', fullCanonical);

    // 5. Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', fullCanonical);

    // 6. Dynamic JSON-LD Structured Data
    const SCRIPT_ID = 'dynamic-json-ld';
    let scriptTag = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (jsonLdString) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = SCRIPT_ID;
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = jsonLdString;
    } else if (scriptTag) {
      scriptTag.remove();
    }

    return () => {
      const existingScript = document.getElementById(SCRIPT_ID);
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [title, description, canonical, image, type, keywords, noIndex, jsonLdString]);
};

export default useSEO;
