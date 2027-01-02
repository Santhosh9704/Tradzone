import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site.js';

/** Tradzone official logo (golden lotus + upward arrow). The image is preserved as supplied. */
export default function Logo({ dark = false, compact = false }) {
  const logoSrc = siteConfig.logoMark || siteConfig.logo;
  const hasLogo = Boolean(logoSrc);
  return (
    <Link to="/" className="inline-flex shrink-0 items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-teal-950 ring-1 ring-gold/40">
        {hasLogo ? (
          <img
            src={logoSrc}
            alt="TradZone Trading Institute logo"
            width="128"
            height="128"
            className="block h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
        ) : (
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gold text-sm font-bold text-teal-900">
            TZ
          </span>
        )}
      </span>
      {!compact && (
        <span className="leading-none">
          <span className={`block font-display text-[20px] font-bold tracking-wide ${dark ? 'text-cream-50' : 'text-teal-900'}`}>
            TRAD<span className="text-gold">ZONE</span>
          </span>
          <span className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.26em] ${dark ? 'text-cream-200/70' : 'text-ink-600'}`}>
            Trading Institute
          </span>
        </span>
      )}
    </Link>
  );
}
