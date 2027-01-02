import { MonitorSmartphone, Building2, Wifi, Users, HelpCircle, CalendarClock } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import LearningMethodCard from '../components/LearningMethodCard.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import CallToAction from '../components/CallToAction.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';

const methods = [
  {
    icon: MonitorSmartphone, dark: true, modeParam: 'online', short: 'Online', kicker: 'Online Learning',
    title: 'Online Learning',
    description: 'Structured, instructor-led classes delivered online — the full TradZone curriculum with interactive teaching and live chart demonstrations, from wherever you are.',
    features: [
      { title: 'Online instructor-led classes', text: 'Taught live by an instructor, following the same Beginner → Advanced sequence as the classroom.' },
      { title: 'Interactive learning', text: 'Ask questions, work through examples and discuss concepts as they are taught.' },
      { title: 'Market-related demonstrations', text: 'Candlesticks, patterns and indicators demonstrated on charts in real time.' },
      { title: 'Flexible learning access', text: 'Learn from home with access that fits around your routine.' },
    ],
  },
  {
    icon: Building2, dark: false, modeParam: 'offline', short: 'Offline', kicker: 'In the classroom',
    title: 'Offline Classroom Training',
    description: 'Face-to-face sessions at the TradZone classroom — direct interaction with your instructor and fellow learners, with practical demonstrations throughout.',
    features: [
      { title: 'Classroom-based sessions', text: 'A dedicated, distraction-free environment for focused learning.' },
      { title: 'Direct interaction', text: 'Raise doubts immediately and learn alongside fellow students.' },
      { title: 'Instructor guidance', text: 'Personal attention, feedback and direction during the course.' },
      { title: 'Practical demonstrations', text: 'Step-by-step chart walkthroughs you can follow and revisit in class.' },
    ],
  },
];

const compare = [
  { icon: Wifi, title: 'Same curriculum', text: 'Both modes follow the identical structured syllabus and level sequence.' },
  { icon: Users, title: 'Instructor-led', text: 'Every session is taught live — online or in the classroom — never pre-recorded filler.' },
  { icon: HelpCircle, title: 'Doubt-solving', text: 'Ask questions during sessions and get concepts explained until they are clear.' },
  { icon: CalendarClock, title: 'Choose your fit', text: 'Pick online flexibility or classroom interaction — enquire for current batch details.' },
];

export default function LearningMethods() {
  useSEO();

  return (
    <>
      <PageHeader
        title="Learning"
        highlight="Methods"
        description="One structured curriculum, two ways to learn. Online instructor-led classes for learners in Chennai, Tiruvallur and across Tamil Nadu, or offline classroom training at our Tiruvallur centre with direct instructor guidance."
      />

      <section className="container-x py-20">
        <SectionHeading eyebrow="Choose Your Mode" title="Online or offline —" highlight="equally structured" description="The subject matter, sequence and teaching standards are the same. The difference is where and how you learn." />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {methods.map((m, i) => <LearningMethodCard key={m.title} mode={m} index={i} />)}
        </div>
      </section>

      <section className="bg-cream-100 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="What Both Modes Share" title="Same teaching standards," highlight="either way" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {compare.map((f, i) => <FeatureCard key={f.title} {...f} index={i} />)}
          </div>
          <Reveal className="mt-10">
            <p className="mx-auto max-w-3xl rounded-2xl border border-line bg-cream-50 px-6 py-5 text-center text-sm leading-relaxed text-ink-600 shadow-card">
              Online classes are available to learners in Chennai, Tiruvallur and across Tamil Nadu, while classroom
              sessions are held at our Tiruvallur centre. Batch timings and availability depend on the course level and mode.
              When you enquire, tell us your preferred mode and schedule constraints - we will confirm what is currently running.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="bg-cream pt-16">
        <CallToAction title="Online or offline?" text="Tell us your preference (or your doubts) in the enquiry form — we will confirm the available batches for your chosen course level." />
      </div>
    </>
  );
}
