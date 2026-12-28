import { Info } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import CourseCard from '../components/CourseCard.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';
import { courseLevels } from '../data/courses.js';

export default function Courses() {
  useSEO('Courses — Beginner, Intermediate & Advanced Stock Market Courses', 'Explore TradZone course levels: Beginner fundamentals (NSE, BSE, demat accounts), Intermediate technical & fundamental analysis, and Advanced futures & options concepts with risk management.');

  return (
    <>
      <PageHeader
        title="Our"
        highlight="Courses"
        description="A structured pathway from absolute basics to advanced concepts. Pick your starting level — or enquire and we will help you choose."
      />

      <section className="container-x py-20">
        <SectionHeading
          eyebrow="Course Levels"
          title="Beginner → Intermediate →"
          highlight="Advanced"
          description="Fifteen core topics across three levels, sequenced so each concept properly prepares you for the next."
        />
        <div className="mt-12 grid auto-rows-fr gap-8 md:grid-cols-2 xl:grid-cols-3">
          {courseLevels.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
        </div>

        <Reveal className="mt-10">
          <p className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-line bg-cream-100 px-6 py-5 text-sm leading-relaxed text-ink-600">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
            <span>
              <strong className="text-teal-900">Fees, batch schedules and formats</strong> vary by level and learning mode
              (online / offline). Use the <strong className="text-teal-900">Enquire About Course</strong> button on any card,
              or the Contact page, and our team will share the details relevant to you. Course content is educational —
              it is not investment advice or a promise of returns.
            </span>
          </p>
        </Reveal>
      </section>

      {/* Curriculum outline */}
      <section className="relative overflow-hidden bg-teal-900 py-20">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="grid-dark grid-mask absolute inset-0 opacity-60" />
          <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-orange/15 blur-[110px]" />
        </div>
        <div className="container-x relative">
          <SectionHeading dark eyebrow="Curriculum Outline" title="What you will learn," highlight="level by level" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {courseLevels.map((c, i) => (
              <Reveal key={c.id} delay={i * 120}>
                <div className="h-full rounded-3xl border border-cream-200/10 bg-white/[0.04] p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-orange/45 hover:bg-white/[0.07]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-orange-300">{c.step} · {c.level}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-cream-50">{c.title}</h3>
                  <ol className="mt-5 space-y-3">
                    {c.topics.map((t, n) => (
                      <li key={t} className="flex gap-3 text-sm text-cream-200/75">
                        <span className="font-display font-bold text-gold">{String(n + 1).padStart(2, '0')}</span>{t}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-cream pt-16">
        <CallToAction title="Not sure where to begin?" text="Most beginners start at the Foundation level. Enquire and tell us your background — we will recommend the right starting point, honestly." />
      </div>
    </>
  );
}
