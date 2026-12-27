import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site.js';

/** Tradzone official logo (golden lotus + upward arrow, emerald background). */
export default function Logo({ dark = false, compact = false }) {
  const hasLogo = Boolean(siteConfig.logo);
  return (
    <Link to="/" className="inline-flex items-center gap-3 shrink-0" aria-label="TradZone — Home">
      <span className={`relative grid h-11 w-11 place-items-center rounded-2xl overflow-hidden ${dark ? 'bg-emerald-900' : 'bg-emerald-50'}`}>
        {hasLogo ? (
          <img
            src={siteConfig.logo}
            alt="TradZone logo"
            className="h-8 w-8 object-contain block"
            loading="eager"
            decoding="async"
          />
        ) : (
          <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-emerald-900">
            TZ
          </span>
        )}
      </span>
      {!compact && (
        <span className="leading-none">
          <span className={`block font-display text-[20px] font-bold tracking-wide ${dark ? 'text-white' : 'text-ink'}`}>
            TRAD<span className="text-gold-dark">ZONE</span>
          </span>
          <span className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.28em] ${dark ? 'text-emerald-300' : 'text-ink-400'}`}>
            Trading Institute
          </span>
        </span>
      )}
    </Link>
  );
}
