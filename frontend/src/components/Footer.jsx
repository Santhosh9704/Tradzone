import { Link } from 'react-router-dom';
import { Instagram, Youtube, Linkedin, Send, Mail, Phone, MapPin, ShieldAlert, ArrowUpRight } from 'lucide-react';
import Logo from './Logo.jsx';
import { siteConfig, mapsLink, mapsDirectionsLink } from '../config/site.js';

const pageLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/learning-methods', label: 'Learning Methods' },
  { to: '/why-tradzone', label: 'Why TradZone' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact Us' },
];

const courseLinks = [
  'Stock Market Fundamentals',
  'Technical Analysis',
  'Candlestick Patterns',
  'Fundamental Analysis',
  'Futures & Options Concepts',
  'Risk Management',
];

function Social({ href, label, Icon }) {
  const active = Boolean(href);
  if (active) {
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={label}
        className="grid h-10 w-10 place-items-center rounded-full border border-cream-200/10 bg-white/5 text-cream-100 transition hover:border-orange hover:bg-orange hover:text-teal-950">
        <Icon className="h-[18px] w-[18px]" />
      </a>
    );
  }
  // Placeholder: icon shown but not clickable until a real URL is configured.
  return (
    <span role="img" aria-label={`${label} — link coming soon`} title="Link coming soon"
      className="grid h-10 w-10 cursor-not-allowed select-none place-items-center rounded-full border border-cream-200/10 bg-white/5 text-cream-200/50">
      <Icon className="h-[18px] w-[18px] opacity-60" aria-hidden="true" />
    </span>
  );
}

export default function Footer() {
  const { socialLinks, email, phoneDisplay, phoneHref, addressLines, tagline } = siteConfig;
  const hasSocials = Object.values(socialLinks).some(Boolean);

  return (
    <footer className="relative overflow-hidden bg-teal-950 text-cream-200">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-dark absolute inset-0 opacity-40" />
        <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-orange/10 blur-[110px]" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[110px]" />
      </div>

      <div className="relative">
        <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream-200/70">
              TradZone Trading Institute helps beginners, students and aspiring
              traders in Tiruvallur, Chennai and across Tamil Nadu build structured market
              knowledge - online and in the classroom.
            </p>
            {hasSocials && (
              <div className="mt-6 flex gap-3">
                <Social href={socialLinks.instagram} label="Instagram" Icon={Instagram} />
                <Social href={socialLinks.youtube} label="YouTube" Icon={Youtube} />
                <Social href={socialLinks.linkedin} label="LinkedIn" Icon={Linkedin} />
                <Social href={socialLinks.telegram} label="Telegram" Icon={Send} />
              </div>
            )}
          </div>

          <nav aria-label="Explore">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-cream-50">Explore</h3>
            <span className="mt-2.5 block h-0.5 w-8 rounded-full bg-orange" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-sm">
              {pageLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="group inline-flex items-center gap-1 text-cream-200/75 transition hover:text-orange-300">
                    {l.label} <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Course topics">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-cream-50">Course Topics</h3>
            <span className="mt-2.5 block h-0.5 w-8 rounded-full bg-orange" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-sm">
              {courseLinks.map((t) => (
                <li key={t}><Link to="/courses" className="text-cream-200/75 transition hover:text-orange-300">{t}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-cream-50">Get in Touch</h3>
            <span className="mt-2.5 block h-0.5 w-8 rounded-full bg-orange" aria-hidden="true" />
            <ul className="mt-5 space-y-3.5 text-sm text-cream-200/75">
              {phoneDisplay ? (
                <li><a href={phoneHref || '#'} className="flex gap-3 transition hover:text-orange-300"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{phoneDisplay}</a></li>
              ) : (
                <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Phone number coming soon — please use the enquiry form.</li>
              )}
              {email ? (
                <li><a href={`mailto:${email}`} className="flex gap-3 transition hover:text-orange-300"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{email}</a></li>
              ) : (
                <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Email coming soon — please use the enquiry form.</li>
              )}
              <li className="flex gap-3">
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition hover:text-orange-300"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>
                    {addressLines.length ? addressLines.join(', ') : 'Classroom address to be announced - enquire for details.'}
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </span>
                </a>
              </li>
              {mapsDirectionsLink() && (
                <li className="flex gap-3">
                  <a
                    href={mapsDirectionsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Get directions to TradZone on Google Maps"
                    className="flex items-start gap-3 text-sm font-semibold text-orange-300 transition hover:underline"
                  >
                    <span className="mt-0.5 shrink-0">→</span>
                    Get Directions
                  </a>
                </li>
              )}
            </ul>
            <Link to="/contact" className="btn-primary mt-6 !py-2.5">Enquire Now <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>

      {/* Tagline band */}
      <div className="relative border-t border-cream-200/10 bg-teal-900/60">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="font-display text-lg font-bold tracking-wide text-gold-light">
            {tagline}<span className="text-orange-400">.</span>
          </p>
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cream-200/50">
            <span className="h-1.5 w-1.5 rounded-full bg-bull" /> Stock Market Education
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="relative border-t border-cream-200/10">
        <div className="container-x flex gap-3 py-6 text-[12.5px] leading-relaxed text-cream-200/65">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
          <p>
            <strong className="text-cream-100">Educational disclaimer:</strong> TradZone provides stock market education only.
            We do not offer investment advice, tips, or portfolio management, and we do not promise guaranteed profits,
            passive income or assured returns. Market participation involves risk, including possible loss of capital.
            Please read our{' '}
            <Link to="/privacy-policy" className="underline decoration-orange/60 hover:text-orange-300">Privacy Policy</Link>,{' '}
            <Link to="/terms" className="underline decoration-orange/60 hover:text-orange-300">Terms &amp; Conditions</Link> and risk disclosures before enrolling.
          </p>
        </div>
      </div>

      <div className="relative border-t border-cream-200/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-[13px] text-cream-200/55 sm:flex-row">
          <p>© {new Date().getFullYear()} TradZone Trading Institute. All rights reserved.</p>
          <p className="flex gap-5">
            <Link to="/privacy-policy" className="transition hover:text-orange-300">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-orange-300">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
