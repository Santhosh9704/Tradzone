import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import HeroVisual from './HeroVisual.jsx';
import { siteConfig } from '../config/site.js';

const points = [
  'Structured Beginner → Advanced curriculum',
  'Online instructor-led & classroom modes',
  'Practical chart examples, explained step by step',
];

const tickerItems = [
  'NSE & BSE BASICS',
  'DEMAT & TRADING ACCOUNTS',
  'TECHNICAL ANALYSIS',
  'CANDLESTICK PATTERNS',
  'FUNDAMENTAL ANALYSIS',
  'FUTURES & OPTIONS CONCEPTS',
  'RISK MANAGEMENT',
  'CHART PATTERNS',
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-teal-950">
      {/* Full-bleed background video + dark-teal gradient overlays */}
      <HeroVisual />

      {/* Hero content sits above the video */}
      <div className="container-x relative z-10 flex min-h-[560px] items-center py-14 sm:min-h-[640px] sm:py-16 lg:min-h-[720px] lg:py-20">
        <div className="max-w-2xl animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" /> TRADZONE TRADING INSTITUTE
          </span>

          <h1 className="mt-6 font-display text-[42px] font-extrabold leading-[1.05] tracking-tight text-cream-200 sm:text-6xl lg:text-[72px]">
            Master the<br />
            <span className="text-orange">Markets.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-200/85 sm:text-lg">
            Build your stock market knowledge through structured learning, practical market education and guided training.
          </p>

          <ul className="mt-7 space-y-2.5">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-cream-200/90">
                <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-bull" /> {p}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-2.5 sm:gap-3.5">
            <Link to="/courses" className="btn-primary !px-5 !py-3.5 !text-[14px] sm:!px-7 sm:!text-[15px]">
              Explore Courses <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-outline-light !px-5 !py-3.5 !text-[14px] sm:!px-7 sm:!text-[15px]">
              <MessageCircle className="h-4 w-4" /> Contact Us
            </Link>
          </div>

          <p className="mt-5 text-[12px] text-cream-200/65">
            Education only — no tips, no assured returns. {siteConfig.tagline}.
          </p>
        </div>
      </div>

      {/* Curriculum ticker */}
      <div className="relative z-10 overflow-hidden border-t border-cream-200/10 bg-teal-950/70 py-3.5 backdrop-blur-sm" aria-hidden="true">
        <div className="animate-ticker-x flex w-max gap-10 whitespace-nowrap text-[12px] font-semibold tracking-wider text-cream-200/70">
          {[0, 1].map((n) => (
            <span key={n} className="flex gap-10">
              {tickerItems.map((t) => (
                <span key={t} className="flex items-center gap-10">
                  {t}
                  <span className="text-orange">▲</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
