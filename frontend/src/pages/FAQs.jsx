import { Link } from 'react-router-dom';
import { MessageCircleQuestion, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FAQAccordion from '../components/FAQAccordion.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';
import { faqs } from '../data/faqs.js';

export default function FAQs() {
  useSEO('FAQs — Stock Market Education Questions Answered', 'Answers about TradZone stock market education: beginners, online and offline classes, available courses, fees enquiries and why we do not provide investment advice.');

  return (
    <>
      <PageHeader
        title="Frequently Asked"
        highlight="Questions"
        description="Everything learners usually ask before joining TradZone — courses, modes, fees enquiries and our no-advice stance."
      />

      <section className="container-x py-20">
        <SectionHeading eyebrow="Common Questions" title="Questions," highlight="answered honestly" description="Can’t find what you’re looking for? The contact page is one quick form away." />
        <div className="mt-12">
          <FAQAccordion items={faqs} />
        </div>

        <Reveal className="mt-14">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-[28px] bg-emerald-900 px-8 py-10 text-center shadow-lift sm:flex-row sm:text-left">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gold text-emerald-900">
              <MessageCircleQuestion className="h-7 w-7" />
            </span>
            <div className="flex-1">
              <h2 className="font-display text-xl font-bold text-white">Still have a question?</h2>
              <p className="mt-1 text-sm text-emerald-200">Ask about a level, a mode, or fees and batches — we reply to every genuine enquiry.</p>
            </div>
            <Link to="/contact" className="btn-primary shrink-0">Ask Us <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
