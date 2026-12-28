import { Compass, Eye, GraduationCap, HeartHandshake, BookOpenCheck, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';

const values = [
  { icon: Compass, title: 'Our Mission', text: 'To make structured stock market education accessible to beginners, students and aspiring traders — teaching genuine market understanding through clear, practical instruction.' },
  { icon: Eye, title: 'Our Vision', text: 'A community of informed market participants who understand how markets work, think in terms of risk, and learn continuously — rather than chasing tips and shortcuts.' },
  { icon: GraduationCap, title: 'Teaching Philosophy', text: 'Concepts before strategies, foundations before advanced topics. Every lesson connects theory to practical chart examples, and every level builds deliberately on the one before it.' },
  { icon: HeartHandshake, title: 'Our Commitment', text: 'Honest education. We teach knowledge and method — we never promise profits, passive income or assured returns, and we never present education as personalised investment advice.' },
];

export default function About() {
  useSEO('About Us — TradZone Stock Market Education', 'Learn who TradZone is, our mission and vision, and our philosophy of structured, honest stock market education for beginners to advanced learners.');

  return (
    <>
      <PageHeader
        title="About"
        highlight="TradZone"
        description="A stock market education institute helping learners understand financial markets through structured teaching — online and in the classroom."
      />

      <section className="container-x grid items-start gap-12 py-20 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <SectionHeading align="left" eyebrow="Who We Are" title="Education-first," highlight="always." />
          <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-ink-600">
            <p>
              <strong className="text-teal-900">TradZone</strong> is a stock market education institute created for people who
              want to genuinely understand the stock market — not gamble on tips. Our learners include complete beginners,
              students exploring careers in financial markets, and aspiring traders and investors looking for structured knowledge.
            </p>
            <p>
              We teach through a sequenced curriculum that moves from fundamentals — exchanges such as NSE and BSE, demat and
              trading accounts, market terminology — through technical and fundamental analysis, and into advanced concepts
              including futures and options education and risk management.
            </p>
            <p>
              Courses are delivered both online, through instructor-led classes, and offline, through classroom-based training.
              Whichever mode you choose, the teaching approach stays the same: structured, practical and honest about risk.
            </p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="overflow-hidden rounded-[28px] bg-teal-900 shadow-lift">
            <div className="relative p-8">
              <div className="grid-dark absolute inset-0 opacity-40" aria-hidden="true" />
              <div className="relative">
                <p className="font-display text-lg font-bold text-cream-50">TradZone at a glance</p>
                <span className="mt-2 block h-0.5 w-10 rounded-full bg-orange" aria-hidden="true" />
                <dl className="mt-6 space-y-5">
                  {[
                    ['Focus', 'Stock market education only'],
                    ['Levels', 'Beginner → Intermediate → Advanced'],
                    ['Modes', 'Online instructor-led + offline classroom'],
                    ['Approach', 'Structured curriculum, practical examples'],
                    ['Stance', 'Education — never investment advice'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-baseline justify-between gap-4 border-b border-cream-200/10 pb-4 last:border-0 last:pb-0">
                      <dt className="text-[12px] font-bold uppercase tracking-widest text-gold-light">{k}</dt>
                      <dd className="text-right text-sm font-medium text-cream-100/85">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <div className="bg-orange px-8 py-5">
              <p className="font-display text-sm font-bold tracking-wide text-white">
                “Master the Markets.”
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-cream-100 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Our Story & Values" title="Why TradZone exists" description="Markets reward understanding and punish guesswork. TradZone was built to close the gap between curiosity and genuine market literacy." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => <FeatureCard key={v.title} {...v} index={i} />)}
          </div>

          <Reveal className="mt-10">
            <div className="grid gap-8 rounded-[28px] border border-line bg-cream-50 p-8 shadow-card sm:p-10 lg:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-3 font-display text-xl font-bold text-teal-900">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange/10"><BookOpenCheck className="h-5 w-5 text-orange-700" /></span>
                  How we teach
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-600">
                  Every topic is introduced in plain language, demonstrated on real charts, and connected to the next concept
                  in the sequence. Learners practise reading markets with the same vocabulary professionals use — candlesticks,
                  patterns, indicators, fundamentals — so knowledge transfers from the classroom to live charts.
                </p>
              </div>
              <div>
                <h3 className="flex items-center gap-3 font-display text-xl font-bold text-teal-900">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-bull/15"><ShieldCheck className="h-5 w-5 text-bull-dark" /></span>
                  What we will never do
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-600">
                  We will never sell tips, promise profits, or present a strategy as a guarantee. Markets involve real risk,
                  including loss of capital — and honest education means saying so clearly, every time.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="bg-cream pt-16">
        <CallToAction title="Want to know which level fits you?" text="Send us a quick enquiry — tell us where you are starting from and we will point you to the right course and learning mode." />
      </div>
    </>
  );
}
