import { Link } from 'react-router-dom';
import {
  ArrowRight, MonitorSmartphone, Building2, Layers, Target, ShieldCheck, LineChart,
  CandlestickChart, BookOpenCheck, MousePointerClick, HeartHandshake,
} from 'lucide-react';
import HeroSection from '../components/HeroSection.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import CourseCard from '../components/CourseCard.jsx';
import LearningMethodCard from '../components/LearningMethodCard.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';
import { courseLevels } from '../data/courses.js';

const methods = [
  {
    icon: MonitorSmartphone, dark: true, modeParam: 'online', short: 'Online', kicker: 'Learn from anywhere',
    title: 'Online Learning',
    description: 'Instructor-led online classes with interactive teaching and live market demonstrations — structured learning without travel.',
    features: [
      { title: 'Online instructor-led classes', text: 'Live teaching with opportunities to ask questions and follow along.' },
      { title: 'Interactive learning', text: 'Activities and discussions that keep you engaged with each concept.' },
      { title: 'Market-related demonstrations', text: 'Concepts shown on real charts so theory connects to practice.' },
      { title: 'Flexible learning access', text: 'Attend from home with a schedule designed around learning.' },
    ],
  },
  {
    icon: Building2, dark: false, modeParam: 'offline', short: 'Offline', kicker: 'In the classroom',
    title: 'Offline Classroom Training',
    description: 'Face-to-face classroom sessions with direct interaction, personal guidance and practical, instructor-led demonstrations.',
    features: [
      { title: 'Classroom-based sessions', text: 'A focused learning environment with your peers and instructor.' },
      { title: 'Direct interaction', text: 'Ask questions in person and discuss concepts one-to-one.' },
      { title: 'Instructor guidance', text: 'Feedback and direction from your instructor throughout the course.' },
      { title: 'Practical demonstrations', text: 'Chart work and examples demonstrated step by step in class.' },
    ],
  },
];

const whyFeatures = [
  { icon: Layers, title: 'Structured Education', text: 'A clear Beginner → Intermediate → Advanced pathway — no random topics, no gaps in sequencing.' },
  { icon: Target, title: 'Practical Learning', text: 'Concepts are tied to real chart examples and market situations, not theory alone.' },
  { icon: LineChart, title: 'Market Awareness', text: 'Understand how exchanges, instruments and price behaviour actually work.' },
  { icon: ShieldCheck, title: 'Risk Management', text: 'Risk thinking is taught as a core discipline at every level — before advanced strategies.' },
];

const approach = [
  {
    icon: BookOpenCheck,
    title: 'Market fundamentals',
    text: 'How exchanges, instruments and market participants work — including NSE, BSE, demat and trading account concepts.',
  },
  {
    icon: CandlestickChart,
    title: 'Chart understanding',
    text: 'Learn to read price charts, candlesticks and timeframes from first principles, step by step.',
  },
  {
    icon: LineChart,
    title: 'Technical analysis education',
    text: 'Study chart patterns, indicators and established techniques for interpreting price behaviour.',
  },
  {
    icon: ShieldCheck,
    title: 'Risk management awareness',
    text: 'Understand risk, position thinking and the discipline required before exploring advanced concepts.',
  },
  {
    icon: HeartHandshake,
    title: 'Responsible market learning',
    text: 'No tips and no assured returns — education that supports informed, independent decisions.',
  },
];

export default function Home() {
  useSEO(
    'TradZone — Stock Market Education for Beginners to Advanced Learners',
    'Your journey to mastering the markets starts here. TradZone Trading Institute offers structured online and classroom stock market courses — fundamentals, technical analysis, F&O concepts and risk management.'
  );

  return (
    <>
      {/* SECTION A — HERO */}
      <HeroSection />

      {/* SECTION B — ABOUT TRADZONE */}
      <section id="about" className="relative overflow-hidden bg-cream py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Welcome to TradZone"
              title="Trading education,"
              highlight="done properly."
              description="TradZone is a stock market education institute built for one purpose: helping everyday learners — beginners, students and aspiring traders — understand financial markets through structured, practical teaching."
            />
            <div className="mt-7 space-y-4 text-[15.5px] leading-relaxed text-ink-600">
              <p>
                Instead of scattered tips and shortcuts, our courses follow a deliberate sequence. You begin with how
                markets and exchanges work, progress to reading charts and evaluating companies, and only then explore
                advanced concepts such as futures and options — with risk management woven through every stage.
              </p>
              <p>
                Learn online with instructor-led classes, or in person through classroom training. Either way, you get
                the same structured curriculum, practical demonstrations and honest education — never advice dressed up as teaching.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link to="/about" className="btn-teal">More About TradZone <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/why-tradzone" className="btn-outline">Why TradZone?</Link>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: BookOpenCheck, t: '3 Course Levels', s: 'Beginner to Advanced' },
                { icon: MonitorSmartphone, t: '2 Learning Modes', s: 'Online + Classroom' },
                { icon: MousePointerClick, t: '15 Core Topics', s: 'Across the pathway' },
                { icon: ShieldCheck, t: 'Education First', s: 'No tips. No promises.' },
              ].map((c) => (
                <div
                  key={c.t}
                  className="rounded-3xl border border-line bg-cream-50 p-6 text-center shadow-card transition duration-300 hover:-translate-y-1 hover:border-orange/40"
                >
                  <c.icon className="mx-auto h-8 w-8 text-orange-600" />
                  <p className="mt-3 font-display text-lg font-bold text-teal-900">{c.t}</p>
                  <p className="mt-1 text-[13px] text-ink-500">{c.s}</p>
                </div>
              ))}
              <div className="col-span-2 flex items-center gap-4 rounded-3xl bg-teal-900 p-6 text-cream-50 shadow-lift">
                <LineChart className="h-9 w-9 shrink-0 text-gold" />
                <p className="text-sm leading-relaxed text-cream-200/80">
                  <span className="font-display font-bold text-cream-50">Our promise is knowledge, not returns.</span>{' '}
                  We teach you to understand markets — decisions about your money stay yours.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION C — LEARNING PATHWAY */}
      <section id="pathway" className="relative bg-cream-100 py-20">
        <div className="grid-light absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Learning Pathway"
            title="A pathway for"
            highlight="every learner"
            description="Three levels, one connected journey. Start where you are — and keep progressing as your understanding grows."
          />
          <div className="mt-12 grid auto-rows-fr gap-8 md:grid-cols-2 xl:grid-cols-3">
            {courseLevels.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/courses" className="btn-teal">View All Course Details <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* SECTION D — LEARNING METHODS */}
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Learning Methods"
            title="Learn your way:"
            highlight="online or in the classroom"
            description="The same structured curriculum, delivered two ways. Choose the mode that fits your life — or ask us which suits you better."
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {methods.map((m, i) => <LearningMethodCard key={m.title} mode={m} index={i} />)}
          </div>
        </div>
      </section>

      {/* SECTION E — WHY TRADZONE */}
      <section className="relative overflow-hidden bg-teal-900 py-20">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="grid-dark grid-mask absolute inset-0 opacity-60" />
          <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-orange/15 blur-[110px]" />
          <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-[110px]" />
        </div>
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="Why TradZone"
            title="Built on structure,"
            highlight="not shortcuts"
            description="Four principles shape everything we teach — from your first lesson on market terminology to advanced risk management."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {whyFeatures.map((f, i) => <FeatureCard key={f.title} {...f} index={i} dark />)}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/why-tradzone" className="btn-primary">Discover Why TradZone <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* SECTION F — EDUCATIONAL APPROACH */}
      <section className="bg-cream-100 py-20">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="lg:sticky lg:top-28">
            <SectionHeading
              align="left"
              eyebrow="Educational Approach"
              title="Learn the markets,"
              highlight="responsibly."
              description="Every TradZone course is built around five teaching pillars — so understanding grows in the right order, with risk awareness from day one."
            />
            <div className="mt-8 rounded-2xl border border-line bg-cream-50 p-5 shadow-card">
              <p className="font-display text-[15px] font-bold text-teal-900">Beginner → Intermediate → Advanced</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                Each level prepares you for the next. Fifteen core topics, sequenced without gaps.
              </p>
              <Link to="/courses" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-orange-700 transition hover:gap-2.5 hover:text-orange-600">
                Explore the curriculum <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="space-y-4">
            {approach.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="group flex gap-5 rounded-2xl border border-line bg-cream-50 p-5 shadow-card transition duration-300 hover:-translate-y-0.5 hover:border-orange/40 sm:p-6">
                  <span className="hidden font-display text-2xl font-bold text-orange-500/60 sm:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-900 text-gold transition duration-300 group-hover:bg-orange group-hover:text-white">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-teal-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION G — CONTACT CTA */}
      <div className="bg-cream pt-16">
        <CallToAction />
      </div>
    </>
  );
}
