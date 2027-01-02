import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { buildJsonLd, getPageSeo, serializeJsonLd } from '../config/seo.js';

/**
 * Keeps <head> in sync for the active route: title, description, canonical,
 * robots, Open Graph/Twitter tags and schema.org JSON-LD. Metadata lives in
 * `src/config/seo.js` so the build-time static pages and the SPA stay in sync.
 *
 * Optional (title, description) overrides are still supported for legacy calls.
 */
export default function useSEO(title, description) {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getPageSeo(pathname, title, description);
    document.title = seo.title;

    const setMeta = (attr, key, value) => {
      if (!value) return;
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', seo.robots);
    setMeta('property', 'og:type', seo.ogType);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.canonical || `${window.location.origin}${seo.path}`);
    setMeta('property', 'og:image', seo.ogImage);
    setMeta('property', 'og:image:alt', seo.ogImageAlt);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', seo.ogImage);
    setMeta('name', 'twitter:image:alt', seo.ogImageAlt);

    const existingCanonical = document.head.querySelector('link[rel="canonical"]');
    if (seo.canonical) {
      const link = existingCanonical || document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', seo.canonical);
      if (!existingCanonical) document.head.appendChild(link);
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    const jsonLdText = serializeJsonLd(buildJsonLd(seo.path));
    let jsonLd = document.head.querySelector('script#seo-jsonld');
    if (!jsonLd) {
      jsonLd = document.createElement('script');
      jsonLd.type = 'application/ld+json';
      jsonLd.id = 'seo-jsonld';
      document.head.appendChild(jsonLd);
    }
    jsonLd.textContent = jsonLdText;

    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname, title, description]);
}
