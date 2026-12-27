import { Link } from 'react-router-dom';
import { ArrowRight, Check, BarChart3 } from 'lucide-react';
import Reveal from './Reveal.jsx';

export default function CourseCard({ course, index = 0 }) {
  return (
    <Reveal delay={index * 110} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-emerald-100 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
        {/* Top header panel with emerald background */}
        <div className="relative bg-emerald-900 px-7 pt-7 overflow-hidden">
          <BarChart3 className="absolute -bottom-4 -right-3 h-28 w-28 text-white/10 transition duration-500 group-hover:scale-110" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-900">{course.step}</span>
            <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-900">{course.level}</span>
          </div>
          <h3 className="mt-5 font-display text-[22px] font-bold leading-snug text-white">{course.title}</h3>
          <p className="mt-1.5 text-sm text-gold-light">{course.tagline}</p>
        </div>

        <div className="flex flex-1 flex-col px-7 py-6">
          <p className="text-[15px] leading-relaxed text-ink-700">{course.description}</p>

          <h4 className="mt-7 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">Key Topics</h4>
          <ul className="mt-3 space-y-2.5">
            {course.topics.map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm font-medium text-ink-600">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/10">
                  <Check className="h-3 w-3 text-gold-dark" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <p className="mt-7 rounded-xl bg-emerald-50 px-4 py-3 text-[13px] leading-relaxed text-emerald-800">
            <span className="font-bold text-emerald-900">Ideal for:</span> {course.idealFor}
          </p>

          <Link
            to={`/contact?course=${encodeURIComponent(course.title)}`}
            className="btn-primary mt-7 w-full !py-3"
            aria-label={`Enquire about ${course.title}`}
          >
            Enquire About Course <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
