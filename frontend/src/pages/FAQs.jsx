import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircleQuestion, ArrowRight, Search, X } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FAQAccordion from '../components/FAQAccordion.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';
import { faqs, faqCategories } from '../data/faqs.js';

export default function FAQs() {
  useSEO('FAQs — Stock Market Education Questions Answered', 'Answers about TradZone stock market education: beginners, online and offline classes, available courses, fees enquiries and why we do not provide investment advice.');

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesQuery = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const clearFilters = () => { setQuery(''); setCategory('All'); };

  return (
    <>
      <PageHeader
        title="Frequently Asked"
        highlight="Questions"
        description="Everything learners usually ask before joining TradZone — courses, modes, fees enquiries and our no-advice stance."
      />

      <section className="container-x py-20">
        <SectionHeading eyebrow="Common Questions" title="Questions," highlight="answered honestly" description="Can’t find what you’re looking for? The contact page is one quick form away." />

        {/* Search + category filters */}
        <Reveal className="mx-auto mt-10 max-w-3xl">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions — e.g. online classes, fees, beginner…"
              aria-label="Search frequently asked questions"
              className="input !py-3.5 !pl-11 !pr-11"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-teal-900/5 text-ink-500 transition hover:bg-orange/15 hover:text-orange-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {faqCategories.map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                    active
                      ? 'bg-teal-900 text-cream-50 shadow-card'
                      : 'border border-line bg-cream-50 text-ink-600 hover:border-orange/50 hover:text-orange-700'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-center text-[13px] text-ink-500" aria-live="polite">
            Showing {filtered.length} of {faqs.length} questions
          </p>
        </Reveal>

        <div className="mt-8">
          {filtered.length > 0 ? (
            <FAQAccordion items={filtered} />
          ) : (
            <div className="mx-auto max-w-xl rounded-[28px] border border-line bg-cream-50 px-6 py-12 text-center shadow-card">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-teal-900/5 text-teal-700">
                <Search className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-teal-900">No questions matched your search</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-600">
                Try a different keyword or clear the filters — or send us your question directly.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={clearFilters} className="btn-teal">Clear filters</button>
                <Link to="/contact" className="btn-outline">Ask us directly</Link>
              </div>
            </div>
          )}
        </div>

        <Reveal className="mt-14">
          <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-5 overflow-hidden rounded-[28px] bg-teal-900 px-8 py-10 text-center shadow-lift sm:flex-row sm:text-left">
            <div className="absolute inset-0" aria-hidden="true">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange/20 blur-3xl" />
            </div>
            <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-orange text-white">
              <MessageCircleQuestion className="h-7 w-7" />
            </span>
            <div className="relative flex-1">
              <h2 className="font-display text-xl font-bold text-cream-50">Still have a question?</h2>
              <p className="mt-1 text-sm text-cream-200/70">Ask about a level, a mode, or fees and batches — we reply to every genuine enquiry.</p>
            </div>
            <Link to="/contact" className="btn-primary relative shrink-0">Ask Us <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
