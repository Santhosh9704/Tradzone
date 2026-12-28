import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram, Youtube, Linkedin, Send } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import Reveal from '../components/Reveal.jsx';
import useSEO from '../hooks/useSEO.js';
import { siteConfig, whatsappLink, mapsEmbedSrc, mapsLink, mapsDirectionsLink } from '../config/site.js';

export default function Contact() {
  useSEO('Contact Us — Enquire About Stock Market Courses | TradZone', 'Enquire about TradZone stock market courses, fees and batches. Choose Online or Offline learning, or reach us on WhatsApp.');

  const { phoneDisplay, phoneHref, email, addressLines, socialLinks, whatsappNumber } = siteConfig;
  const mapSrc = mapsEmbedSrc();

  const contactCards = [
    {
      icon: Phone, title: 'Call Us',
      body: phoneDisplay || 'Phone number will be published here shortly.',
      href: phoneHref || null, cta: 'Call now',
    },
    {
      icon: Mail, title: 'Email Us',
      body: email || 'Email address will be published here shortly — the form works today.',
      href: email ? `mailto:${email}` : null, cta: 'Write to us',
    },
    {
      icon: MapPin, title: 'Classroom',
      body: addressLines.length ? addressLines.join(', ') : 'Classroom address to be announced — enquire for details.',
      bodyHref: mapsLink(),
      href: mapsDirectionsLink(), cta: 'Get Directions',
    },
    {
      icon: MessageCircle, title: 'WhatsApp',
      body: whatsappNumber ? '+91 97515 20108' : 'Use the enquiry form and we will respond with course details.',
      href: whatsappLink(), cta: 'Chat now',
    },
  ];

  const socialList = [
    { href: socialLinks.instagram, label: 'Instagram', Icon: Instagram },
    { href: socialLinks.youtube, label: 'YouTube', Icon: Youtube },
    { href: socialLinks.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: socialLinks.telegram, label: 'Telegram', Icon: Send },
  ];

  return (
    <>
      <PageHeader
        title="Contact"
        highlight="Us"
        description="Enquire about courses, fees and batches — online or offline. We respond to every genuine enquiry."
      />

      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        <div>
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-teal-900">Send an enquiry</h2>
            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-600">
              Tell us your name, contact details, the course you are interested in and whether you prefer
              online or offline learning. Our team will share fees, batch details and next steps.
            </p>
          </Reveal>
          <Reveal delay={120} className="mt-8">
            <EnquiryForm />
          </Reveal>
          <Reveal delay={160} className="mt-6">
            <p className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-500">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange-600" />
              Response times depend on training hours — enquiries received outside hours are answered on the next working day.
            </p>
          </Reveal>
        </div>

        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            {contactCards.map((c, i) => {
              const external = Boolean(c.href?.startsWith('http'));
              return (
                <Reveal key={c.title} delay={i * 90}>
                  <div className="flex h-full flex-col rounded-3xl border border-line bg-cream-50 p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-lift">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-900 text-gold"><c.icon className="h-5 w-5" /></span>
                    <h3 className="mt-4 font-display text-base font-bold text-teal-900">{c.title}</h3>
                    {c.bodyHref ? (
                      <a href={c.bodyHref} target="_blank" rel="noopener noreferrer" className="mt-1.5 text-sm leading-relaxed text-ink-600 transition hover:text-orange-700 hover:underline" aria-label={`View ${c.title} on Google Maps`}>
                        {c.body}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{c.body}</p>
                    )}
                    {c.href && c.cta && (
                      <a
                        href={c.href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-orange-700 transition hover:gap-2 hover:text-orange-600"
                        aria-label={`${c.cta} — ${c.title}`}
                      >
                        {c.cta} →
                      </a>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120} className="mt-4">
            <div className="relative overflow-hidden rounded-3xl bg-teal-900 p-6">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-orange/20 blur-2xl" aria-hidden="true" />
              <div className="relative">
                <h3 className="font-display text-base font-bold text-cream-50">Follow TradZone</h3>
                <p className="mt-1 text-sm text-cream-200/70">Educational updates and course announcements.</p>
                <div className="mt-4 flex gap-3">
                  {socialList.map(({ href, label, Icon }) => {
                    const active = Boolean(href);
                    return active ? (
                      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                        className="grid h-10 w-10 place-items-center rounded-full border border-cream-200/10 bg-white/5 text-cream-100 transition hover:border-orange hover:bg-orange hover:text-white">
                        <Icon className="h-[18px] w-[18px]" />
                      </a>
                    ) : (
                      <span key={label} aria-label={label} title="Link coming soon"
                        className="grid h-10 w-10 cursor-not-allowed select-none place-items-center rounded-full border border-cream-200/10 bg-white/5 text-cream-200/50">
                        <Icon className="h-[18px] w-[18px] opacity-60" aria-hidden="true" />
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160} className="mt-4">
            <div className="overflow-hidden rounded-3xl border border-line shadow-card">
              {mapSrc ? (
                <iframe
                  title="TradZone location map"
                  src={mapSrc}
                  className="h-72 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="grid-light flex h-72 flex-col items-center justify-center gap-3 bg-cream-100 px-8 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-cream-50 shadow-card"><MapPin className="h-6 w-6 text-orange-600" /></span>
                  <p className="font-display font-bold text-teal-900">Classroom location map</p>
                  <p className="max-w-xs text-sm text-ink-600">
                    The map will appear here once the classroom address is published. Online classes are available from anywhere.
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
