import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, highlight, description, align = 'center', dark = false }) {
  const alignCls = align === 'left' ? 'text-left items-start' : 'text-center items-center';
  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls}`}>
      {eyebrow && (
        <span className={`eyebrow ${dark ? 'eyebrow-dark' : ''}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-orange-400' : 'bg-orange'}`} />
          {eyebrow}
        </span>
      )}
      <h2 className={`max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl ${dark ? 'text-cream-50' : 'text-teal-900'}`}>
        {title} {highlight && <span className={dark ? 'text-orange-400' : 'text-orange-600'}>{highlight}</span>}
      </h2>
      {description && (
        <p className={`max-w-2xl text-base leading-relaxed ${dark ? 'text-cream-200/75' : 'text-ink-600'} ${align === 'center' ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
