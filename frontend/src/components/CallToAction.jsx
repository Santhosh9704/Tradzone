import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { whatsappLink, siteConfig } from '../config/site.js';

export default function CallToAction({
  title = 'Ready to master the markets, step by step?',
  text = 'Tell us your current level and preferred learning mode — our team will guide you to the right course and share fee and batch details.',
}) {
  const isWa = Boolean(siteConfig.whatsappNumber);
  return (
    <section className="container-x pb-20 pt-4 sm:pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-emerald-900 px-7 py-12 text-center shadow-lift sm:px-12 sm:py-16">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-gold/10 blur-[100px]" />
          </div>
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-emerald-200">{text}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <Link to="/contact" className="btn-primary !px-7 !py-3.5 !text-[15px]">Enquire Now <ArrowRight className="h-4 w-4" /></Link>
              <a
                href={whatsappLink()}
                {...(isWa ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="btn-outline !border-gold/30 !bg-white/5 !px-7 !py-3.5 !text-[15px] !text-white hover:!border-gold hover:!text-gold"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
            <p className="mt-5 text-[12px] text-emerald-300">No pressure, no sales promises — just course guidance for your level.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
