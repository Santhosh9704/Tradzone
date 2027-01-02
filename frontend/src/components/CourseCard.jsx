import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal.jsx';

export default function CourseCard({ course, index = 0 }) {
  return (
    <Reveal delay={index * 110} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-cream-50 shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-lift">
        {/* Deep-teal header panel */}
        <div className="relative overflow-hidden bg-teal-900 px-7 pb-7 pt-7">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-gold/15 blur-2xl" />
            {/* Mini market motif */}
            <svg viewBox="0 0 120 80" className="absolute -bottom-1 right-3 h-20 w-28 opacity-70 transition duration-500 group-hover:scale-105">
              <line x1="8" y1="56" x2="10" y2="32" stroke="#21B889" strokeWidth="2" />
              <rect x="8" y="38" width="8" height="18" rx="1.5" fill="#21B889" />
              <line x1="34" y1="50" x2="36" y2="24" stroke="#FF6A1F" strokeWidth="2" />
              <rect x="34" y="30" width="8" height="16" rx="1.5" fill="#FF6A1F" />
              <line x1="60" y1="44" x2="62" y2="16" stroke="#21B889" strokeWidth="2" />
              <rect x="60" y="22" width="8" height="18" rx="1.5" fill="#21B889" />
              <line x1="86" y1="34" x2="88" y2="8" stroke="#D9A82E" strokeWidth="2" />
              <rect x="86" y="12" width="8" height="18" rx="1.5" fill="#D9A82E" />
              <polyline points="4,64 34,52 62,42 96,20 116,10" fill="none" stroke="#F3D27A" strokeWidth="1.5" strokeLinecap="round" opacity=".8" />
            </svg>
          </div>

          <div className="relative flex items-center justify-between gap-2">
            <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-teal-900">
              {course.step}
            </span>
            <span className="rounded-full bg-orange px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-teal-950">
              {course.level}
            </span>
          </div>

          <h3 className="relative mt-5 max-w-[85%] font-display text-[22px] font-bold leading-snug text-cream-50">
            {course.title}
          </h3>
          <p className="relative mt-2 max-w-[88%] text-sm leading-relaxed text-cream-200/70">
            {course.tagline}
          </p>
        </div>

        <div className="flex flex-1 flex-col px-7 py-6">
          <p className="text-[15px] leading-relaxed text-ink-600">{course.description}</p>

          <h4 className="mt-7 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-700">Key Topics</h4>
          <ul className="mt-3 space-y-2.5">
            {course.topics.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm font-medium text-ink-700">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-bull/15">
                  <Check className="h-3 w-3 text-bull-dark" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <p className="mb-7 mt-7 rounded-xl border border-line bg-cream-100 px-4 py-3 text-[13px] leading-relaxed text-ink-600">
            <span className="font-bold text-teal-900">Ideal for:</span> {course.idealFor}
          </p>

          <Link
            to={`/contact?course=${encodeURIComponent(course.title)}`}
            className="btn-primary mt-auto w-full !py-3"
            aria-label={`Enquire About Course — ${course.title}`}
          >
            Enquire About Course <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
