import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import ChartIllustration from './ChartIllustration.jsx';
import { siteConfig } from '../config/site.js';

const points = ['Structured Beginner → Advanced curriculum', 'Online instructor-led & classroom modes', 'Practical chart examples, explained step by step'];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-emerald-900">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-gold/10 blur-[120px]" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-emerald-800/40 blur-[120px]" />
      </div>

      <div className="container-x relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Trading Institute
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-[56px]">
            Master the <span className="text-gold">Markets</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-emerald-200 sm:text-lg">
            Build your stock market knowledge through structured learning, practical market education and guided training.
          </p>

          <ul className="mt-7 space-y-2.5">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-emerald-100">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-gold" size={18} /> {p}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <Link to="/courses" className="btn-primary !px-7 !py-3.5 !text-[15px]">
              Explore Courses <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-outline !border-gold/30 !bg-white/5 !px-7 !py-3.5 !text-[15px] !text-white hover:!border-gold hover:!text-gold">
              <MessageCircle className="h-4 w-4" /> Contact Us
            </Link>
          </div>
          <p className="mt-5 text-[12px] text-emerald-300">
            Education only — no tips, no assured returns. {siteConfig.tagline}
          </p>
        </div>

        <div className="animate-rise [animation-delay:150ms]">
          <ChartIllustration />
        </div>
      </div>

      {/* Ticker strip */}
      <div className="relative border-t border-emerald-800 bg-emerald-950/80 py-3 overflow-hidden" aria-hidden="true">
        <div className="animate-ticker-x flex w-max gap-10 whitespace-nowrap text-[12px] font-semibold tracking-wider text-emerald-200">
          {[0, 1].map((n) => (
            <span key={n} className="flex gap-10">
              {['NSE & BSE BASICS', 'DEMAT & TRADING ACCOUNTS', 'TECHNICAL ANALYSIS', 'CANDLESTICK PATTERNS', 'FUNDAMENTAL ANALYSIS', 'FUTURES & OPTIONS CONCEPTS', 'RISK MANAGEMENT', 'CHART PATTERNS'].map((t) => (
                <span key={t} className="flex items-center gap-10">{t}<span className="text-gold">▲</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
