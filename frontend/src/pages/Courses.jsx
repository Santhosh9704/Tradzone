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
        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {courseLevels.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
        </div>

        <Reveal className="mt-10">
          <p className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl bg-emerald-50 px-6 py-5 text-sm leading-relaxed text-emerald-500">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
            <span>
              <strong className="text-ink-900">Fees, batch schedules and formats</strong> vary by level and learning mode
              (online / offline). Use the <strong className="text-ink-900">Enquire About Course</strong> button on any card,
              or the Contact page, and our team will share the details relevant to you. Course content is educational —
              it is not investment advice or a promise of returns.
            </span>
          </p>
        </Reveal>
      </section>

      {/* Curriculum outline */}
      <section className="bg-emerald-900 py-20">
        <div className="container-x">
          <SectionHeading dark eyebrow="Curriculum Outline" title="What you will learn," highlight="level by level" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {courseLevels.map((c, i) => (
              <Reveal key={c.id} delay={i * 120}>
                <div className="h-full rounded-3xl border border-emerald-700 bg-emerald-900/30 p-7 transition hover:bg-emerald-800/30">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light">{c.step} · {c.level}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">{c.title}</h3>
                  <ol className="mt-5 space-y-3">
                    {c.topics.map((t, n) => (
                      <li key={t} className="flex gap-3 text-sm text-emerald-200">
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

      <div className="pt-20"><CallToAction title="Not sure where to begin?" text="Most beginners start at the Foundation level. Enquire and tell us your background — we will recommend the right starting point, honestly." /></div>
    </>
  );
}
