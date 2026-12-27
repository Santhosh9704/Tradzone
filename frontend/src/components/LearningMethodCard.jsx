import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal.jsx';

export default function LearningMethodCard({ mode, index = 0 }) {
  const Icon = mode.icon;
  return (
    <Reveal delay={index * 120} className="h-full">
      <article className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] p-8 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-10 ${mode.dark ? 'bg-emerald-900 text-white' : 'bg-white border border-emerald-100'}`}>
        <div className={`absolute -right-10 -top-10 h-40 w-40 rounded-full ${mode.dark ? 'bg-gold/20' : 'bg-gold/10'} blur-2xl`} aria-hidden="true" />
        <span className={`relative grid h-16 w-16 place-items-center rounded-2xl ${mode.dark ? 'bg-gold text-emerald-900' : 'bg-emerald-900 text-white'}`}>
          <Icon className="h-8 w-8" />
        </span>
        <p className={`relative mt-6 text-[11px] font-bold uppercase tracking-[0.2em] ${mode.dark ? 'text-gold-light' : 'text-gold-dark'}`}>{mode.kicker}</p>
        <h3 className={`relative mt-2 font-display text-2xl font-bold sm:text-[28px] ${mode.dark ? 'text-white' : 'text-emerald-900'}`}>{mode.title}</h3>
        <p className={`relative mt-3 text-[15px] leading-relaxed ${mode.dark ? 'text-emerald-200' : 'text-ink-500'}`}>{mode.description}</p>

        <ul className="relative mt-7 space-y-3.5">
          {mode.features.map((f) => (
            <li key={f.title} className="flex gap-3">
              <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${mode.dark ? 'bg-gold/20 text-gold-dark' : 'bg-gold/10 text-gold-dark'}`}>
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span>
                <span className={`block text-[15px] font-semibold ${mode.dark ? 'text-white' : 'text-ink-900'}`}>{f.title}</span>
                <span className={`block text-sm leading-relaxed ${mode.dark ? 'text-emerald-200' : 'text-ink-500'}`}>{f.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <Link to={`/contact?mode=${mode.modeParam}`} className={`${mode.dark ? 'btn-primary' : 'btn-emerald'} relative mt-8 self-start`}>
          Enquire for {mode.short} <ArrowRight className="h-4 w-4" />
        </Link>
      </article>
    </Reveal>
  );
}
