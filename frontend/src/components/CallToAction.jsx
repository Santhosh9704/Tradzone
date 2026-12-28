import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { whatsappLink, siteConfig } from '../config/site.js';

export default function CallToAction({
  title = 'Ready to master the markets, step by step?',
  text = 'Tell us your current level and preferred learning mode — our team will guide you to the right course and share fee and batch details.',
}) {
  const isWa = Boolean(siteConfig.whatsappNumber);
  return (
    <section className="container-x pb-20 pt-4 sm:pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-teal-900 px-7 py-12 text-center shadow-lift sm:px-12 sm:py-16">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="grid-dark grid-mask absolute inset-0 opacity-60" />
            <div className="absolute -bottom-16 -right-10 h-64 w-64 rounded-full bg-orange/20 blur-[100px]" />
            <div className="absolute -left-10 -top-16 h-56 w-56 rounded-full bg-gold/15 blur-[100px]" />
            <svg viewBox="0 0 180 220" className="absolute bottom-0 left-6 hidden h-44 w-36 opacity-70 md:block" aria-hidden="true">
              {[
                { x: 18, y: 120, h: 56, up: true },
                { x: 54, y: 96, h: 42, up: false },
                { x: 90, y: 84, h: 62, up: true },
                { x: 126, y: 58, h: 52, up: true },
              ].map((c) => (
                <g key={c.x}>
                  <line x1={c.x + 7} y1={c.y - 18} x2={c.x + 7} y2={c.y + c.h + 18} stroke={c.up ? '#21B889' : '#FF6A1F'} strokeWidth="2" strokeOpacity=".65" />
                  <rect x={c.x} y={c.y} width="14" height={c.h} rx="2" fill={c.up ? '#21B889' : '#FF6A1F'} fillOpacity=".55" />
                </g>
              ))}
            </svg>
          </div>
          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow eyebrow-dark mx-auto">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> Course Enquiry
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-cream-50 sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-cream-200/75">{text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <Link to="/contact" className="btn-primary !px-7 !py-3.5 !text-[15px]">
                Enquire Now <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink()}
                {...(isWa ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="btn-outline-light !px-7 !py-3.5 !text-[15px]"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
            <p className="mt-5 text-[12px] text-cream-200/50">No pressure, no sales promises — just course guidance for your level.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
