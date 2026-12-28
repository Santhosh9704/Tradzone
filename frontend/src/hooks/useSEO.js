import { useEffect } from 'react';

/** Sets unique title, meta description and Open Graph tags per page. */
export default function useSEO(title, description) {
  useEffect(() => {
    document.title = !title
      ? 'TradZone — Master the Markets | Stock Market Education'
      : /trad\s*zone/i.test(title)
        ? title.replace(/\bTradzone\b/g, 'TradZone')
        : `${title} | TradZone`;
    const setMeta = (selector, attr, value) => {
      if (!value) return;
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    if (description) {
      setMeta('meta[name="description"]', 'content', description);
      setMeta('meta[property="og:description"]', 'content', description);
      setMeta('meta[property="og:title"]', 'content', document.title);
      setMeta('meta[name="twitter:description"]', 'content', description);
    }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [title, description]);
}
