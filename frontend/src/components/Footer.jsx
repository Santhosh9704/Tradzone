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
        className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-emerald-200 transition hover:bg-gold hover:text-emerald-900">
        <Icon className="h-[18px] w-[18px]" />
      </a>
    );
  }
  // Placeholder: icon shown but not clickable until a real URL is configured.
  return (
    <span aria-label={label} title="Link coming soon"
      className="grid h-10 w-10 place-items-center rounded-full bg-white/5 text-emerald-300 cursor-not-allowed select-none transition">
      <Icon className="h-[18px] w-[18px] opacity-60" aria-hidden="true" />
    </span>
  );
}

export default function Footer() {
  const { socialLinks, email, phoneDisplay, phoneHref, addressLines, tagline } = siteConfig;
  const hasSocials = Object.values(socialLinks).some(Boolean);

  return (
    <footer className="bg-emerald-900 text-emerald-100">
      <div className="bg-emerald-gradient">
        <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-emerald-200">
              TradZone is a stock market education institute helping beginners, students and aspiring
              traders build structured market knowledge — online and in the classroom.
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
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-emerald-100">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {pageLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex items-center gap-1 transition hover:text-gold">
                    {l.label} <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Course topics">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-emerald-100">Course Topics</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {courseLinks.map((t) => (
                <li key={t}><Link to="/courses" className="transition hover:text-gold">{t}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-emerald-100">Get in Touch</h3>
            <ul className="mt-5 space-y-3.5 text-sm">
              {phoneDisplay ? (
                <li><a href={phoneHref || '#'} className="flex gap-3 hover:text-gold"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{phoneDisplay}</a></li>
              ) : (
                <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Phone number coming soon — please use the enquiry form.</li>
              )}
              {email ? (
                <li><a href={`mailto:${email}`} className="flex gap-3 hover:text-gold"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{email}</a></li>
              ) : (
                <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />Email coming soon — please use the enquiry form.</li>
              )}
              <li className="flex gap-3">
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View TradZone location on Google Maps"
                  className="flex items-start gap-3 hover:text-gold transition"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{addressLines.length ? addressLines.join(', ') : 'Classroom address to be announced — enquire for details.'}</span>
                </a>
              </li>
              {mapsDirectionsLink() && (
                <li className="flex gap-3">
                  <a
                    href={mapsDirectionsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Get directions to TradZone on Google Maps"
                    className="flex items-start gap-3 text-sm text-gold hover:underline transition"
                  >
                    <span className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold">→</span>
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
      <div className="bg-emerald-950 border-t border-emerald-800">
        <div className="container-x py-6 text-center">
          <p className="font-display text-lg font-bold tracking-wide text-gold-light">
            {tagline}
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-emerald-800 bg-emerald-900">
        <div className="container-x flex gap-3 py-6 text-[12.5px] leading-relaxed text-emerald-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
          <p>
            <strong className="text-emerald-100">Educational disclaimer:</strong> TradZone provides stock market education only.
            We do not offer investment advice, tips, or portfolio management, and we do not promise guaranteed profits,
            passive income or assured returns. Market participation involves risk, including possible loss of capital.
            Please read our{' '}
            <Link to="/privacy-policy" className="underline hover:text-gold">Privacy Policy</Link>,{' '}
            <Link to="/terms" className="underline hover:text-gold">Terms &amp; Conditions</Link> and risk disclosures before enrolling.
          </p>
        </div>
      </div>

      <div className="border-t border-emerald-800 bg-emerald-950">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-[13px] text-emerald-200 sm:flex-row">
          <p>© {new Date().getFullYear()} TradZone. All rights reserved.</p>
          <p className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold">Terms &amp; Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
