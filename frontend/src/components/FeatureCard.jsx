import Reveal from './Reveal.jsx';

export default function FeatureCard({ icon: Icon, title, text, index = 0, dark = false }) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <div
        className={`group h-full rounded-3xl border p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift ${
          dark
            ? 'border-cream-200/10 bg-white/[0.04] backdrop-blur-sm hover:border-orange/45 hover:bg-white/[0.07]'
            : 'border-line bg-cream-50 shadow-card hover:border-orange/35'
        }`}
      >
        <span
          className={`grid h-[52px] w-[52px] place-items-center rounded-2xl transition duration-300 ${
            dark
              ? 'bg-orange text-white group-hover:bg-gold group-hover:text-teal-900'
              : 'bg-teal-900 text-gold group-hover:bg-orange group-hover:text-white'
          }`}
        >
          <Icon className="h-6 w-6" />
        </span>
        <h3 className={`mt-5 font-display text-lg font-bold ${dark ? 'text-cream-50' : 'text-teal-900'}`}>{title}</h3>
        <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-cream-200/70' : 'text-ink-600'}`}>{text}</p>
      </div>
    </Reveal>
  );
}
