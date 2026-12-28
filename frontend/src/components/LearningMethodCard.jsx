import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal.jsx';
import MethodIllustration from './MethodIllustration.jsx';

export default function LearningMethodCard({ mode, index = 0 }) {
  const Icon = mode.icon;
  const isDark = mode.dark;
  return (
    <Reveal delay={index * 120} className="h-full">
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-9 ${
          isDark
            ? 'border border-teal-700/60 bg-teal-900 text-cream-50'
            : 'border border-line bg-cream-50 text-teal-900'
        }`}
      >
        {isDark && (
          <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-orange/15 blur-3xl" aria-hidden="true" />
        )}

        <div className="relative flex items-center justify-between gap-4">
          <span
            className={`grid h-14 w-14 place-items-center rounded-2xl ${
              isDark ? 'bg-orange text-white' : 'bg-teal-900 text-gold'
            }`}
          >
            <Icon className="h-7 w-7" />
          </span>
          <span
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] ${
              isDark ? 'bg-gold/15 text-gold-light ring-1 ring-gold/30' : 'bg-orange/10 text-orange-700'
            }`}
          >
            {mode.kicker}
          </span>
        </div>

        <div className="relative mt-6">
          <MethodIllustration type={mode.modeParam} dark={isDark} />
        </div>

        <h3 className={`relative mt-6 font-display text-2xl font-bold sm:text-[28px] ${isDark ? 'text-cream-50' : 'text-teal-900'}`}>
          {mode.title}
        </h3>
        <p className={`relative mt-3 text-[15px] leading-relaxed ${isDark ? 'text-cream-200/75' : 'text-ink-600'}`}>
          {mode.description}
        </p>

        <ul className="relative mt-7 space-y-3.5">
          {mode.features.map((f) => (
            <li key={f.title} className="flex gap-3">
              <span
                className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                  isDark ? 'bg-orange/20 text-orange-300' : 'bg-bull/15 text-bull-dark'
                }`}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span>
                <span className={`block text-[15px] font-semibold ${isDark ? 'text-cream-50' : 'text-teal-900'}`}>{f.title}</span>
                <span className={`block text-sm leading-relaxed ${isDark ? 'text-cream-200/70' : 'text-ink-600'}`}>{f.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <Link
          to={`/contact?mode=${mode.modeParam}`}
          className={`${isDark ? 'btn-primary' : 'btn-teal'} relative mt-8 self-start`}
        >
          Enquire for {mode.short} <ArrowRight className="h-4 w-4" />
        </Link>
      </article>
    </Reveal>
  );
}
