import {
  Sprout, Layers, MonitorSmartphone, LineChart, Radar, ShieldCheck, ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';

const reasons = [
  { icon: Sprout, title: 'Beginner-Friendly Teaching', text: 'Concepts are introduced in plain language with no assumed knowledge. If you are starting from zero, you are in the right place — the Beginner level exists precisely for you.' },
  { icon: Layers, title: 'Structured Learning', text: 'A deliberate Beginner → Intermediate → Advanced sequence. Foundations first, analysis next, advanced concepts last — so nothing is built on shaky ground.' },
  { icon: MonitorSmartphone, title: 'Online & Offline Education', text: 'Instructor-led online classes or face-to-face classroom training. Same curriculum and teaching standards, whichever mode fits your life.' },
  { icon: LineChart, title: 'Practical Market Examples', text: 'Theory is always tied to charts: candlesticks, patterns, indicators and company fundamentals demonstrated on real market situations.' },
  { icon: Radar, title: 'Financial Awareness', text: 'We teach how markets actually work — exchanges, instruments, terminology and price behaviour — so you can interpret market news intelligently.' },
  { icon: ShieldCheck, title: 'Risk Management Education', text: 'Risk is treated as a core discipline, not a footnote. Understanding risk comes before advanced strategies — always.' },
];

export default function WhyTradzone() {
  useSEO('Why TradZone — Structured Stock Market Education', 'Why choose TradZone: beginner-friendly teaching, structured learning, online and offline modes, practical market examples, financial awareness and risk-management education.');

  return (
    <>
      <PageHeader
        title="Why"
        highlight="TradZone"
        description="Six reasons learners choose TradZone — and the principles we refuse to compromise on, starting with honest education over hype."
      />

      <section className="container-x py-20">
        <SectionHeading eyebrow="The TradZone Difference" title="Education you can" highlight="build on" description="No tips. No guaranteed returns. No shortcut culture. Just structured teaching that respects your intelligence and your money." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => <FeatureCard key={r.title} {...r} index={i} />)}
        </div>
      </section>

      <section className="relative overflow-hidden bg-teal-900 py-20">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="grid-dark grid-mask absolute inset-0 opacity-60" />
          <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-orange/15 blur-[110px]" />
        </div>
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              dark align="left" eyebrow="Our Approach"
              title="We teach you to think"
              highlight="like a learner,"
              description="Markets reward those who understand them. Our job is to make the concepts click — in the right order, with real examples, and with honest talk about risk at every step."
            />
            <Link to="/courses" className="btn-primary mt-8">See the Courses <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal delay={140}>
            <div className="grid gap-4">
              {[
                ['01', 'Understand first', 'Terminology, exchanges and instruments — the language of the market.'],
                ['02', 'Analyse second', 'Charts, patterns, indicators and fundamentals — methods, not guesses.'],
                ['03', 'Manage risk always', 'Position thinking and discipline woven through advanced topics.'],
              ].map(([n, t, s]) => (
                <div key={n} className="flex gap-5 rounded-3xl border border-cream-200/10 bg-white/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-orange/45 hover:bg-white/[0.07]">
                  <span className="font-display text-3xl font-bold text-gold">{n}</span>
                  <span>
                    <span className="block font-display text-lg font-bold text-cream-50">{t}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-cream-200/70">{s}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="bg-cream pt-16">
        <CallToAction />
      </div>
    </>
  );
}
