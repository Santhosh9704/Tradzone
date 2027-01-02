import { siteConfig } from './site.js';
import { courseLevels } from '../data/courses.js';
import { faqs } from '../data/faqs.js';

/**
 * Central SEO configuration shared by the React app (runtime <head> updates)
 * and the post-build script (static per-route HTML, sitemap.xml, robots.txt).
 * Pure ESM with no browser-only APIs so it can be imported in Node too.
 */

const envSiteUrl =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.VITE_SITE_URL) ||
  '';

/** Canonical production origin (no trailing slash). Apex tradzone.in redirects to www. */
export const SITE_URL = (envSiteUrl || 'https://www.tradzone.in').replace(/\/+$/, '');
export const SITE_NAME = 'TradZone';
export const SITE_LEGAL_NAME = 'TradZone Trading Institute';
export const DEFAULT_OG_IMAGE_PATH = '/og-image.png';
export const DEFAULT_OG_IMAGE = `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`;
export const DEFAULT_OG_IMAGE_ALT =
  'TradZone Trading Institute — structured stock market education, online and classroom courses';

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const INDEX_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const NOINDEX_ROBOTS = 'noindex, follow';

/** Per-route metadata. Order here drives sitemap generation. */
export const PAGE_SEO = {
  '/': {
    title: 'Stock Market Courses in Tiruvallur & Online | TradZone',
    description:
      'Stock market courses in Tiruvallur and online for Chennai and Tamil Nadu — beginner to advanced training in technical analysis, fundamental analysis, F&O and risk management.',
    heading: 'Master the Markets.',
    intro:
      'TradZone Trading Institute offers structured stock market education through online instructor-led classes for learners in Chennai, Tiruvallur and across Tamil Nadu, and offline classroom training at its Tiruvallur (Thiruvallur) centre. Learn market fundamentals, chart reading, technical and fundamental analysis, futures and options concepts and risk management — step by step, without tips or return promises.',
    pageType: 'WebPage',
    changeFrequency: 'weekly',
    priority: '1.0',
  },
  '/about': {
    title: 'About TradZone | Stock Market Education Institute',
    description:
      'Learn about TradZone, a stock market education institute in Tiruvallur, Tamil Nadu, offering structured online and classroom courses for beginners to advanced learners.',
    heading: 'About TradZone',
    intro:
      'TradZone is a stock market education institute in Tiruvallur (Thiruvallur), Tamil Nadu, built to help everyday learners — beginners, students and aspiring traders in Chennai, Tiruvallur and across Tamil Nadu — understand financial markets through structured, practical teaching. Our philosophy is honest education: no tips, no assured returns, and risk awareness from day one.',
    pageType: 'AboutPage',
    crumb: 'About Us',
    changeFrequency: 'monthly',
    priority: '0.8',
  },
  '/courses': {
    title: 'Stock Market Courses: Beginner to Advanced | TradZone',
    description:
      'Explore TradZone stock market courses online or in Tiruvallur: Beginner fundamentals (NSE, BSE, demat), Intermediate technical & fundamental analysis, Advanced futures & options and risk management.',
    heading: 'Stock Market Courses',
    intro:
      'TradZone courses follow a connected three-level pathway — Beginner, Intermediate and Advanced — covering 15 core topics from market fundamentals and chart reading to futures and options concepts with disciplined risk management. Courses are available online for learners in Chennai and across Tamil Nadu, and in the classroom at our Tiruvallur centre.',
    pageType: 'CollectionPage',
    crumb: 'Courses',
    changeFrequency: 'weekly',
    priority: '0.9',
  },
  '/learning-methods': {
    title: 'Online & Classroom Stock Market Classes | TradZone',
    description:
      'Compare TradZone learning methods: online instructor-led stock market classes for learners in Chennai, Tiruvallur and across Tamil Nadu, or classroom training at our Tiruvallur centre.',
    heading: 'Learning Methods',
    intro:
      'One structured curriculum, two ways to learn. TradZone offers online instructor-led stock market classes for learners in Chennai, Tiruvallur and across Tamil Nadu, with interactive teaching and market-related demonstrations, and offline classroom training at our Tiruvallur (Thiruvallur) centre with face-to-face guidance and practical chart work.',
    pageType: 'WebPage',
    crumb: 'Learning Methods',
    changeFrequency: 'monthly',
    priority: '0.8',
  },
  '/why-tradzone': {
    title: 'Why TradZone | Structured, Honest Market Education',
    description:
      'Why choose TradZone in Tiruvallur, Tamil Nadu: structured Beginner to Advanced learning, practical chart examples, risk-management education and honest teaching with no tips or assured returns.',
    heading: 'Why TradZone',
    intro:
      'TradZone is built on structure, not shortcuts. Based in Tiruvallur, Tamil Nadu, with online classes for learners in Chennai and across the state, our teaching is beginner-friendly, follows a clear Beginner → Intermediate → Advanced pathway, uses practical chart examples, and treats risk management and responsible market learning as core disciplines.',
    pageType: 'WebPage',
    crumb: 'Why TradZone',
    changeFrequency: 'monthly',
    priority: '0.8',
  },
  '/faqs': {
    title: 'Stock Market Education FAQs | TradZone',
    description:
      'Answers to common questions about TradZone stock market courses: beginners, online vs classroom classes in Tiruvallur and Chennai, course topics, fees enquiries, certificates and disclaimers.',
    heading: 'Frequently Asked Questions',
    intro:
      'Answers to common questions about TradZone stock market education — getting started, course levels, online and offline classes in Tiruvallur and for learners in Chennai and across Tamil Nadu, fees and batch enquiries, certificates and our educational disclaimer.',
    pageType: 'FAQPage',
    crumb: 'FAQs',
    changeFrequency: 'monthly',
    priority: '0.7',
  },
  '/contact': {
    title: 'Contact TradZone | Enquire About Stock Market Courses',
    description:
      'Enquire about TradZone stock market courses, fees and batches in Tiruvallur, Chennai or online across Tamil Nadu. Send an enquiry, message us on WhatsApp or call us directly.',
    heading: 'Contact TradZone',
    intro:
      'Enquire about TradZone stock market courses, fees and batches in Tiruvallur or online for learners in Chennai and across Tamil Nadu. Send an enquiry through the contact form, message us on WhatsApp or call us directly — we will share the applicable fee and batch details for the course and learning mode you are interested in.',
    pageType: 'ContactPage',
    crumb: 'Contact Us',
    changeFrequency: 'monthly',
    priority: '0.9',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | TradZone',
    description:
      'How TradZone collects, uses and protects personal information submitted through enquiry forms and this website.',
    heading: 'Privacy Policy',
    intro:
      'How TradZone collects, uses and protects the personal information you share through enquiry forms and this website.',
    pageType: 'WebPage',
    crumb: 'Privacy Policy',
    changeFrequency: 'yearly',
    priority: '0.3',
  },
  '/terms': {
    title: 'Terms & Conditions | TradZone',
    description:
      'Terms governing use of the TradZone website and stock market education services, including educational and financial-risk disclaimers.',
    heading: 'Terms & Conditions',
    intro:
      'The terms that govern use of the TradZone website and stock market education services, including our educational and financial-risk disclaimers.',
    pageType: 'WebPage',
    crumb: 'Terms & Conditions',
    changeFrequency: 'yearly',
    priority: '0.3',
  },
};

const NOT_FOUND_SEO = {
  title: 'Page Not Found | TradZone',
  description: 'The page you are looking for does not exist on TradZone.',
  heading: 'Page Not Found',
  intro: 'The page you are looking for does not exist on TradZone.',
};

export function normalizePath(pathname = '/') {
  if (!pathname) return '/';
  let p = String(pathname).split('?')[0].split('#')[0];
  if (!p.startsWith('/')) p = `/${p}`;
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p || '/';
}

export function absoluteUrl(pathname = '/') {
  const p = normalizePath(pathname);
  return p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`;
}

/** Returns resolved SEO metadata for a pathname (with optional legacy overrides). */
export function getPageSeo(pathname = '/', titleOverride, descriptionOverride) {
  const path = normalizePath(pathname);
  const entry = PAGE_SEO[path];
  const base = entry || NOT_FOUND_SEO;

  let title = titleOverride || base.title;
  if (titleOverride) {
    if (!/trad\s*zone/i.test(title)) title = `${title} | ${SITE_NAME}`;
    title = title.replace(/\bTradzone\b/g, SITE_NAME);
  }

  return {
    path,
    entry,
    title,
    description: descriptionOverride || base.description,
    canonical: entry ? absoluteUrl(path) : null,
    robots: entry ? INDEX_ROBOTS : NOINDEX_ROBOTS,
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    ogImageAlt: DEFAULT_OG_IMAGE_ALT,
  };
}

function cleanedSocialUrls() {
  return Object.values(siteConfig.socialLinks || {})
    .filter(Boolean)
    .map((url) => String(url).split('?')[0]);
}

function organizationNode() {
  return {
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: SITE_LEGAL_NAME,
    alternateName: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}${siteConfig.logo}`,
    image: DEFAULT_OG_IMAGE,
    description: siteConfig.description,
    slogan: `${siteConfig.tagline}.`,
    telephone: '+917904759527',
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 6, Thandhai Periyar Street, Oil Mill, Rajivpuram',
      addressLocality: siteConfig.city,
      addressRegion: 'Tamil Nadu',
      postalCode: '602001',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 13.1223282,
      longitude: 79.9137112,
    },
    areaServed: [
      { '@type': 'City', name: siteConfig.city },
      { '@type': 'City', name: 'Chennai' },
      { '@type': 'AdministrativeArea', name: 'Tamil Nadu' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'Stock Market Fundamentals',
      'Technical Analysis',
      'Candlestick Patterns',
      'Fundamental Analysis',
      'Futures and Options',
      'Risk Management',
    ],
    sameAs: cleanedSocialUrls(),
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: siteConfig.description,
    publisher: { '@id': ORG_ID },
    inLanguage: 'en-IN',
  };
}

function breadcrumbNode(path, entry) {
  const url = absoluteUrl(path);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: entry.crumb || entry.heading, item: url },
    ],
  };
}

function faqEntities() {
  return faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  }));
}

function courseListNode() {
  const url = absoluteUrl('/courses');
  return {
    '@type': 'ItemList',
    '@id': `${url}#course-list`,
    name: 'TradZone Stock Market Courses',
    numberOfItems: courseLevels.length,
    itemListElement: courseLevels.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Course',
        '@id': `${url}#${c.id}`,
        name: `${c.title} — ${c.level}`,
        description: `${c.tagline} ${c.description}`,
        url,
        inLanguage: 'en-IN',
        provider: { '@id': ORG_ID },
      },
    })),
  };
}

function contactPointNode() {
  return {
    '@type': 'ContactPoint',
    '@id': `${SITE_URL}/#contact`,
    contactType: 'customer service',
    telephone: '+917904759527',
    email: siteConfig.email,
    areaServed: 'IN',
    availableLanguage: 'English',
  };
}

/** Builds the schema.org JSON-LD graph for a route. */
export function buildJsonLd(pathname = '/') {
  const path = normalizePath(pathname);
  const entry = PAGE_SEO[path];
  const seo = getPageSeo(path);
  const url = absoluteUrl(path);
  const nodes = [organizationNode(), websiteNode(), contactPointNode()];

  if (!entry) {
    nodes.push({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': WEBSITE_ID },
      inLanguage: 'en-IN',
    });
  } else {
    const pageNode = {
      '@type': entry.pageType || 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      inLanguage: 'en-IN',
    };
    if (path === '/') {
      pageNode.primaryImageOfPage = { '@type': 'ImageObject', url: DEFAULT_OG_IMAGE };
    }
    if (path === '/courses') {
      pageNode.mainEntity = { '@id': `${url}#course-list` };
    }
    if (path === '/faqs') {
      pageNode.mainEntity = faqEntities();
    }
    if (path === '/contact') {
      pageNode.mainEntity = { '@id': `${SITE_URL}/#contact` };
    }
    nodes.push(pageNode);
    if (path !== '/') nodes.push(breadcrumbNode(path, entry));
    if (path === '/courses') nodes.push(courseListNode());
  }

  return { '@context': 'https://schema.org', '@graph': nodes };
}

export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Static <head> SEO block used by the post-build script for each route. */
export function buildHeadHtml(pathname = '/') {
  const seo = getPageSeo(pathname);
  const lines = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${esc(seo.robots)}" />`,
  ];
  if (seo.canonical) lines.push(`<link rel="canonical" href="${seo.canonical}" />`);
  lines.push(
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    ...(seo.canonical ? [`<meta property="og:url" content="${seo.canonical}" />`] : []),
    `<meta property="og:image" content="${seo.ogImage}" />`,
    '<meta property="og:image:type" content="image/png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${esc(seo.ogImageAlt)}" />`,
    '<meta property="og:locale" content="en_IN" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.ogImage}" />`,
    `<meta name="twitter:image:alt" content="${esc(seo.ogImageAlt)}" />`,
    '<meta name="geo.region" content="IN-TN" />',
    `<meta name="geo.placename" content="${esc(siteConfig.city)}" />`
  );

  const verification =
    typeof process !== 'undefined' && process.env && process.env.GOOGLE_SITE_VERIFICATION;
  if (verification) {
    lines.push(`<meta name="google-site-verification" content="${esc(verification)}" />`);
  }

  lines.push(
    `<script type="application/ld+json" id="seo-jsonld">${serializeJsonLd(
      buildJsonLd(pathname)
    )}</script>`
  );
  return lines.join('\n    ');
}

const navLinks = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/courses', 'Courses'],
  ['/learning-methods', 'Learning Methods'],
  ['/why-tradzone', 'Why TradZone'],
  ['/faqs', 'FAQs'],
  ['/contact', 'Contact Us'],
];

const listHtml = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

/** Semantic fallback content shown inside <noscript> (and indexable without JS). */
export function buildFallbackHtml(pathname = '/') {
  const path = normalizePath(pathname);
  const entry = PAGE_SEO[path] || NOT_FOUND_SEO;
  const parts = [`<h1>${esc(entry.heading)}</h1>`, `<p>${esc(entry.intro)}</p>`];

  if (path === '/' || path === '/courses') {
    parts.push('<h2>Stock Market Courses</h2>');
    for (const c of courseLevels) {
      parts.push(`<h3>${esc(c.level)}: ${esc(c.title)}</h3>`);
      parts.push(`<p>${esc(c.tagline)} ${esc(c.description)}</p>`);
      parts.push(listHtml(c.topics));
    }
  }
  if (path === '/' || path === '/learning-methods') {
    parts.push('<h2>Learning Methods</h2>');
    parts.push(
      '<p>Online instructor-led classes for learners in Chennai, Tiruvallur and across Tamil Nadu, with interactive learning and market-related demonstrations, or offline classroom training at our Tiruvallur centre with direct interaction and practical demonstrations.</p>'
    );
  }
  if (path === '/faqs') {
    parts.push('<h2>Questions and Answers</h2>');
    for (const f of faqs) {
      parts.push(`<h3>${esc(f.q)}</h3>`);
      parts.push(`<p>${esc(f.a)}</p>`);
    }
  }
  if (path === '/contact') {
    parts.push(
      `<p>Phone: <a href="${esc(siteConfig.phoneHref)}">${esc(siteConfig.phoneDisplay)}</a><br />Email: <a href="mailto:${esc(siteConfig.email)}">${esc(siteConfig.email)}</a><br />Address: ${esc(siteConfig.addressLines.join(' '))}</p>`
    );
    parts.push('<p><a href="/contact">Send an enquiry</a></p>');
  }

  parts.push('<h2>Explore TradZone</h2>');
  parts.push(
    `<nav aria-label="Site pages">${navLinks
      .map(([href, label]) => `<a href="${href}">${esc(label)}</a>`)
      .join(' · ')}</nav>`
  );
  parts.push(
    `<p>${esc(siteConfig.name)} is a stock market education institute. We provide education only — not investment advice, tips or assured returns. Trading and investing involve risk.</p>`
  );

  return parts.join('');
}
