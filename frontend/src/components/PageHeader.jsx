import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** Consistent inner-page banner with breadcrumb and market line art. */
export default function PageHeader({ title, highlight, description, crumb }) {
  return (
    <section className="relative overflow-hidden bg-teal-900">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="grid-dark grid-mask absolute inset-0 opacity-70" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-orange/15 blur-[90px]" />
        <div className="absolute -left-24 top-0 h-64 w-64 rounded-full bg-gold/10 blur-[100px]" />
      </div>

      {/* Market line art */}
      <svg viewBox="0 0 900 220" className="absolute inset-x-0 bottom-0 h-full w-full opacity-20" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="0,190 150,150 300,165 450,105 600,125 760,62 900,30" fill="none" stroke="#FF6A1F" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        {[140, 330, 520, 715].map((x, i) => (
          <g key={x} opacity={0.55}>
            <line x1={x + 10} y1={180 - i * 26} x2={x + 10} y2={105 - i * 26} stroke={i % 2 === 0 ? '#21B889' : '#FF6A1F'} strokeWidth="2" />
            <rect x={x} y={140 - i * 26} width="20" height="38" rx="2" fill={i % 2 === 0 ? '#21B889' : '#FF6A1F'} />
          </g>
        ))}
      </svg>

      <div className="container-x relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-medium text-cream-200/70">
          <Link to="/" className="transition hover:text-orange-300">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-cream-100">{crumb || title}</span>
        </nav>
        <h1 className="animate-rise mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-cream-50 sm:text-5xl">
          {title} {highlight && <span className="text-orange-400">{highlight}</span>}
        </h1>
        {description && (
          <p className="animate-rise mt-4 max-w-2xl text-base leading-relaxed text-cream-200/75 [animation-delay:120ms] sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
