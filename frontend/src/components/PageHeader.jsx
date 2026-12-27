import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

/** Consistent inner-page banner with breadcrumb. */
export default function PageHeader({ title, highlight, description, crumb }) {
  return (
    <section className="relative overflow-hidden bg-emerald-900">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-gold/10 blur-[80px]" />
      </div>
      <svg viewBox="0 0 900 200" className="absolute inset-x-0 bottom-0 w-full opacity-15" preserveAspectRatio="none" aria-hidden="true">
        <polyline points="0,170 180,130 360,145 540,90 720,105 900,40" fill="none" stroke="#D9A82E" strokeWidth="4" />
      </svg>
      <div className="container-x relative py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] font-medium text-emerald-200">
          <Link to="/" className="hover:text-gold">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-emerald-100">{crumb || title}</span>
        </nav>
        <h1 className="animate-rise mt-5 max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
          {title} {highlight && <span className="text-gold">{highlight}</span>}
        </h1>
        {description && <p className="animate-rise mt-4 max-w-2xl text-base leading-relaxed text-emerald-200 [animation-delay:120ms] sm:text-lg">{description}</p>}
      </div>
    </section>
  );
}
