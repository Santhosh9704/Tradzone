import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { Loader2, CheckCircle2, AlertCircle, Send, RotateCcw, Mail, MessageCircle } from 'lucide-react';
import { courseLevels } from '../data/courses.js';
import { siteConfig, isEmailConfigured, whatsappLink } from '../config/site.js';

const courseOptionList = [
  'Not sure yet — please guide me',
  ...courseLevels.map((c) => `${c.level} Level — ${c.title}`),
  ...courseLevels.flatMap((c) => c.topics.map((t) => `${c.level}: ${t}`)),
  'Complete Beginner → Advanced pathway',
];

const initial = { name: '', phone: '', email: '', course: '', mode: '', message: '', website: '' };

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  else if (values.name.trim().length < 2) errors.name = 'Please enter your full name.';

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (phoneDigits.length < 10 || phoneDigits.length > 15) errors.phone = 'Enter a valid phone number (10–15 digits).';

  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';

  if (!values.course) errors.course = 'Please select a course of interest.';
  if (!values.mode) errors.mode = 'Please choose Online or Offline.';
  if (values.message.trim().length > 1000) errors.message = 'Please keep your message under 1000 characters.';
  return errors;
}

export default function EnquiryForm() {
  const [params] = useSearchParams();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | manual | error

  // Pre-select course/mode when arriving from a course card or method card.
  useEffect(() => {
    const course = params.get('course');
    const mode = params.get('mode');
    const levelMatch = course ? courseLevels.find((c) => c.title === course || c.id === course) : null;
    const resolvedCourse = levelMatch
      ? `${levelMatch.level} Level — ${levelMatch.title}`
      : course
        ? courseOptionList.find((o) => o.includes(course)) || 'Not sure yet — please guide me'
        : '';
    setValues((v) => ({
      ...v,
      ...(resolvedCourse ? { course: resolvedCourse } : {}),
      ...(mode === 'online' || mode === 'offline' ? { mode } : {}),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    // Honeypot spam trap: bots fill the hidden field; humans never see it.
    if (values.website) { setStatus('success'); return; }

    const errs = validate(values);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setErrors({});
    setStatus('submitting');

    const payload = {
      from_name: values.name.trim(),
      from_email: values.email.trim(),
      phone: values.phone.trim(),
      course_interest: values.course,
      preferred_mode: values.mode === 'online' ? 'Online' : 'Offline',
      message: values.message.trim(),
      reply_to: values.email.trim(),
    };

    // EmailJS not configured: open the visitor's email app with a pre-filled
    // enquiry addressed to the institute. Never pretend a submission succeeded.
    if (!isEmailConfigured()) {
      const subject = encodeURIComponent(`Course enquiry — ${payload.from_name}`);
      const body = encodeURIComponent(
        [
          `Name: ${payload.from_name}`,
          `Phone: ${payload.phone}`,
          `Email: ${payload.from_email}`,
          `Course interest: ${payload.course_interest}`,
          `Preferred mode: ${payload.preferred_mode}`,
          '',
          payload.message || '(No additional message)',
        ].join('\n')
      );
      window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
      setStatus('manual');
      return;
    }

    try {
      await emailjs.send(
        siteConfig.emailjs.serviceId,
        siteConfig.emailjs.templateId,
        payload,
        { publicKey: siteConfig.emailjs.publicKey }
      );
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const reset = () => { setValues(initial); setErrors({}); setStatus('idle'); };

  if (status === 'success') {
    return (
      <div className="rounded-[28px] border border-bull/30 bg-bull/5 p-10 text-center shadow-card" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-bull text-white">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-teal-900">Thank you, {values.name.split(' ')[0]}!</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-600">
          Your enquiry for <strong className="text-teal-900">{values.course}</strong> ({values.mode === 'online' ? 'Online' : 'Offline'})
          has been sent. Our team will contact you on <strong className="text-teal-900">{values.phone}</strong> with course, fee and batch details.
        </p>
        <button type="button" onClick={reset} className="btn-outline mt-7">
          <RotateCcw className="h-4 w-4" /> Send another enquiry
        </button>
      </div>
    );
  }

  if (status === 'manual') {
    return (
      <div className="rounded-[28px] border border-orange/30 bg-orange-50 p-8 text-center shadow-card sm:p-10" role="status">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange text-white">
          <Mail className="h-8 w-8" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-teal-900">Your email app is opening…</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-600">
          We&apos;ve prepared your enquiry in your email app addressed to{' '}
          <a href={`mailto:${siteConfig.email}`} className="font-semibold text-orange-700 underline">{siteConfig.email}</a>.
          Press send there to deliver it to our team.
        </p>
        <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-ink-500">
          If nothing opened, email us directly or message us on WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {siteConfig.whatsappNumber && (
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn-primary">
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          )}
          <button type="button" onClick={reset} className="btn-outline">
            <RotateCcw className="h-4 w-4" /> Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  const field = (label, id, node, error) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-teal-900">{label}</label>
      {node}
      {error && <p className="mt-1.5 flex items-center gap-1 text-[13px] font-medium text-red-600" role="alert"><AlertCircle className="h-3.5 w-3.5" />{error}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-[28px] border border-line bg-cream-50 p-6 shadow-card sm:p-9" aria-label="Course enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        {field('Full Name *', 'name',
          <input id="name" name="name" autoComplete="name" placeholder="e.g. Priya Sharma" value={values.name} onChange={set('name')} className={`input ${errors.name ? 'input-error' : ''}`} aria-invalid={Boolean(errors.name)} />,
          errors.name)}

        {field('Phone Number *', 'phone',
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="10-digit mobile number" value={values.phone} onChange={set('phone')} className={`input ${errors.phone ? 'input-error' : ''}`} aria-invalid={Boolean(errors.phone)} />,
          errors.phone)}
      </div>

      <div className="mt-5">
        {field('Email Address *', 'email',
          <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={set('email')} className={`input ${errors.email ? 'input-error' : ''}`} aria-invalid={Boolean(errors.email)} />,
          errors.email)}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {field('Course Interest *', 'course',
          <select id="course" name="course" value={values.course} onChange={set('course')} className={`input ${errors.course ? 'input-error' : ''} ${!values.course ? '!text-ink-400' : ''}`} aria-invalid={Boolean(errors.course)}>
            <option value="" disabled>Select a course</option>
            {courseOptionList.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>,
          errors.course)}

        <fieldset>
          <legend className="mb-1.5 text-sm font-semibold text-teal-900">Preferred Learning Mode *</legend>
          <div className="grid grid-cols-2 gap-3">
            {[['online', 'Online'], ['offline', 'Offline']].map(([v, label]) => (
              <label key={v} className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${values.mode === v ? 'border-orange bg-orange/10 text-orange-700 ring-4 ring-orange/15' : 'border-line bg-cream-50 text-ink-600 hover:border-teal-400'}`}>
                <input type="radio" name="mode" value={v} checked={values.mode === v} onChange={set('mode')} className="sr-only" />
                {label}
              </label>
            ))}
          </div>
          {errors.mode && <p className="mt-1.5 flex items-center gap-1 text-[13px] font-medium text-red-600" role="alert"><AlertCircle className="h-3.5 w-3.5" />{errors.mode}</p>}
        </fieldset>
      </div>

      <div className="mt-5">
        {field('Message (optional)', 'message',
          <textarea id="message" name="message" rows={4} maxLength={1000} placeholder="Tell us about your goals, current level, or any questions…" value={values.message} onChange={set('message')} className={`input resize-none ${errors.message ? 'input-error' : ''}`} aria-invalid={Boolean(errors.message)} />,
          errors.message)}
      </div>

      {/* Honeypot — hidden from humans */}
      <div className="hidden" aria-hidden="true">
        <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} /></label>
      </div>

      {status === 'error' && (
        <p className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
          <AlertCircle className="h-4 w-4 shrink-0" /> Something went wrong sending your enquiry. Please try again, or reach us on WhatsApp.
        </p>
      )}

      <button type="submit" disabled={status === 'submitting'} className="btn-primary mt-7 w-full !py-3.5 !text-[15px]">
        {status === 'submitting' ? (<><Loader2 className="h-5 w-5 animate-spin" /> Sending your enquiry…</>) : (<><Send className="h-4 w-4" /> Submit Enquiry</>)}
      </button>
      <p className="mt-4 text-center text-[12.5px] leading-relaxed text-ink-500">
        By submitting, you agree to be contacted about TradZone courses. We respect your privacy — see our{' '}
        <a href="/privacy-policy" className="underline hover:text-orange-700">Privacy Policy</a>.
      </p>
    </form>
  );
}
