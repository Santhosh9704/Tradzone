import { Link } from 'react-router-dom';
import {
  ArrowRight, MonitorSmartphone, Building2, Layers, Target, ShieldCheck, LineChart,
  Sprout, CandlestickChart, Rocket, BookOpenCheck, MousePointerClick,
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

const journey = [
  { icon: Sprout, level: 'Beginner', title: 'Foundations', text: 'Market basics, NSE & BSE, demat accounts and terminology.', to: '/courses' },
  { icon: CandlestickChart, level: 'Intermediate', title: 'Analysis', text: 'Technical & fundamental analysis, patterns and indicators.', to: '/courses' },
  { icon: Rocket, level: 'Advanced', title: 'Advanced Concepts', text: 'Futures & options education, strategies and risk management.', to: '/courses' },
];

export default function Home() {
  useSEO(
    'TradZone — Stock Market Education for Beginners to Advanced Learners',
    'Your journey to mastering the markets starts here. TradZone Trading Institute offers structured online and classroom stock market courses — fundamentals, technical analysis, F&O concepts and risk management.'
  );

  return (
    <>
      <HeroSection />

      {/* Introduction */}
      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Welcome to TradZone"
            title="Trading education,"
            highlight="done properly."
            description="TradZone is a stock market education institute built for one purpose: helping everyday learners — beginners, students and aspiring traders — understand financial markets through structured, practical teaching."
          />
          <div className="mt-7 space-y-4 text-[15.5px] leading-relaxed text-ink-500">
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
            <Link to="/about" className="btn-emerald">More About TradZone <ArrowRight className="h-4 w-4" /></Link>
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
              <div key={c.t} className="rounded-3xl border border-emerald-100 bg-emerald-50 p-6 text-center transition hover:-translate-y-1 hover:bg-gold/10 hover:shadow-card">
                <c.icon className="mx-auto h-8 w-8 text-gold-dark" />
                <p className="mt-3 font-display text-lg font-bold text-emerald-900">{c.t}</p>
                <p className="mt-1 text-[13px] text-emerald-500">{c.s}</p>
              </div>
            ))}
            <div className="col-span-2 flex items-center gap-4 rounded-3xl bg-emerald-900 p-6 text-white">
              <LineChart className="h-9 w-9 shrink-0 text-gold" />
              <p className="text-sm leading-relaxed text-emerald-100">
                <span className="font-display font-bold text-white">Our promise is knowledge, not returns.</span>{' '}
                We teach you to understand markets — decisions about your money stay yours.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Featured courses */}
      <section className="bg-emerald-50 py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Featured Courses"
            title="A pathway for"
            highlight="every learner"
            description="Three levels, one connected journey. Start where you are — and keep progressing as your understanding grows."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {courseLevels.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/courses" className="btn-emerald">View All Course Details <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* Learning methods */}
      <section className="container-x py-20">
        <SectionHeading
          eyebrow="Learning Methods"
          title="Learn your way:"
          highlight="online or in the classroom"
          description="The same structured curriculum, delivered two ways. Choose the mode that fits your life — or ask us which suits you better."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {methods.map((m, i) => <LearningMethodCard key={m.title} mode={m} index={i} />)}
        </div>
      </section>

      {/* Why TradZone */}
      <section className="bg-emerald-900 py-20">
        <div className="container-x">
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

      {/* Learning journey */}
      <section className="container-x py-20">
        <SectionHeading
          eyebrow="Your Learning Journey"
          title="Beginner to Advanced,"
          highlight="one clear path"
          description="Each level builds on the previous one, so you are never thrown into concepts before you are ready for them."
        />
        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          <div className="absolute left-0 right-0 top-9 hidden border-t-2 border-dashed border-gold/40 md:block" aria-hidden="true" />
          {journey.map((s, i) => (
            <Reveal key={s.level} delay={i * 130} className="relative text-center">
              <span className="relative z-10 mx-auto grid h-[72px] w-[72px] place-items-center rounded-full bg-emerald-900 text-white shadow-lift ring-8 ring-white">
                <s.icon className="h-8 w-8" />
              </span>
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">Step {i + 1} · {s.level}</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-ink-900">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-500">{s.text}</p>
              {i < 2 && <ArrowRight className="mx-auto mt-4 h-5 w-5 text-gold md:hidden" aria-hidden="true" />}
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Link to="/courses" className="btn-primary">Start at Your Level <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}
