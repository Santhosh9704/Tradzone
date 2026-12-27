import Reveal from './Reveal.jsx';

export default function FeatureCard({ icon: Icon, title, text, index = 0, dark = false }) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <div className={`group h-full rounded-3xl border p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift ${dark ? 'border-gold/30 bg-white/5 hover:bg-gold/5' : 'border-emerald-100 bg-white shadow-card'}`}>
        <span className="grid h-13 w-13 place-items-center rounded-2xl bg-emerald-900 p-3.5 text-white transition group-hover:bg-gold group-hover:text-emerald-900">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className={`mt-5 font-display text-lg font-bold ${dark ? 'text-white' : 'text-emerald-900'}`}>{title}</h3>
        <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-emerald-200' : 'text-ink-500'}`}>{text}</p>
      </div>
    </Reveal>
  );
}
