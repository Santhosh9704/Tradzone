import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader2, CheckCircle2, AlertCircle, Send, RotateCcw, MessageCircle } from 'lucide-react';
import { courseLevels } from '../data/courses.js';
import { siteConfig } from '../config/site.js';
import { normalizeIndianMobile, validateEnquiry, buildWhatsAppEnquiryUrl } from '../lib/enquiry.js';
import { submitEnquiry } from '../services/enquiryApi.js';

const courseOptionList = [
  'Not sure yet — please guide me',
  ...courseLevels.map((c) => `${c.level} Level — ${c.title}`),
  ...courseLevels.flatMap((c) => c.topics.map((t) => `${c.level}: ${t}`)),
  'Complete Beginner → Advanced pathway',
];

const initial = { name: '', phone: '', email: '', course: '', mode: '', message: '', website: '' };

function createSubmissionId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

/** Specific, non-sensitive reason shown under the required error notification. */
function getEnquiryErrorDetail(err) {
  const status = err?.status || 0;
  if (status === 0) return 'Could not reach the enquiry service. Check your internet connection and try again.';
  if (status === 422) return 'Please review the highlighted fields and try again.';
  if (status === 404 || status === 405) return 'The enquiry service is not available at this address yet. Please try again later.';
  const message = typeof err?.message === 'string' ? err.message.trim() : '';
  if (message && message !== 'Unable to submit your enquiry. Please try again.') return message;
  return '';
}

export default function EnquiryForm() {
  const [params] = useSearchParams();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorDetail, setErrorDetail] = useState('');
  const [submitted, setSubmitted] = useState(null);
  const [whatsapp, setWhatsapp] = useState({ url: '', popupBlocked: false });
  const submittingRef = useRef(false);
  const submissionIdRef = useRef(null);
  if (!submissionIdRef.current) submissionIdRef.current = createSubmissionId();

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
    if (submittingRef.current) return;

    // Honeypot spam trap: bots fill the hidden field; drop silently without sending.
    if (values.website.trim()) return;

    const errs = validateEnquiry(values);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    submittingRef.current = true;
    setErrors({});
    setErrorDetail('');
    setStatus('submitting');

    const details = {
      name: values.name.trim().replace(/\s+/g, ' '),
      phone: normalizeIndianMobile(values.phone),
      email: values.email.trim(),
      course: values.course,
      mode: values.mode === 'online' ? 'Online' : 'Offline',
      message: values.message.trim(),
    };
    const submissionId = submissionIdRef.current;

    // Reserve a blank tab synchronously, before awaiting the API request, so the
    // browser still treats the later WhatsApp navigation as user-initiated.
    let waTab = null;
    try {
      waTab = window.open('', '_blank');
    } catch {
      waTab = null;
    }
    if (waTab) {
      try { waTab.document.title = 'Preparing WhatsApp…'; } catch { /* cross-origin or closed */ }
    }

    try {
      await submitEnquiry({ ...details, submissionId });

      // Email is confirmed sent by the backend — only now navigate to WhatsApp.
      const url = buildWhatsAppEnquiryUrl(details, siteConfig.whatsappNumber);
      let opened = false;
      if (waTab && !waTab.closed) {
        try {
          waTab.location.href = url;
          opened = true;
        } catch {
          opened = false;
        }
      }

      setSubmitted(details);
      setWhatsapp({ url, popupBlocked: !opened });
      setValues(initial); // reset the form after successful processing
      setErrors({});
      setStatus('success');
      submissionIdRef.current = createSubmissionId();
    } catch (err) {
      // Email failed: close the reserved tab and never open WhatsApp.
      if (waTab && !waTab.closed) {
        try { waTab.close(); } catch { /* already closed */ }
      }
      // Keep the technical reason visible for diagnostics (no secrets are returned by the API).
      console.error('[TradZone enquiry] Submission failed:', {
        status: err?.status ?? 0,
        message: err?.message || 'Unknown error',
        fields: err?.fields || undefined,
      });
      if (err?.fields) setErrors(err.fields);
      setErrorDetail(getEnquiryErrorDetail(err));
      setStatus('error');
    } finally {
      submittingRef.current = false;
    }
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setErrorDetail('');
    setSubmitted(null);
    setWhatsapp({ url: '', popupBlocked: false });
    setStatus('idle');
    submittingRef.current = false;
    submissionIdRef.current = createSubmissionId();
  };

  if (status === 'success' && submitted) {
    return (
      <div className="rounded-[28px] border border-bull/30 bg-bull/5 p-8 text-center shadow-card sm:p-10" role="status" aria-live="polite">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-bull text-white">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-teal-900">Thank you, {submitted.name.split(' ')[0]}!</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ink-600">
          Your enquiry has been submitted successfully! Your WhatsApp chat is ready. Please send the prepared message.
        </p>
        <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-ink-500">
          We&apos;ve received your details for <strong className="text-teal-900">{submitted.course}</strong> ({submitted.mode})
          and emailed them to our team.
        </p>
        {whatsapp.popupBlocked && (
          <p className="mx-auto mt-3 max-w-md rounded-xl bg-orange-50 px-4 py-3 text-[13.5px] leading-relaxed text-orange-700">
            Your browser blocked the automatic WhatsApp tab. Tap <strong>Open WhatsApp</strong> below to open the chat
            with your enquiry details filled in, then press Send.
          </p>
        )}
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {whatsapp.url && (
            <a href={whatsapp.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Open WhatsApp
            </a>
          )}
          <button type="button" onClick={reset} className="btn-outline">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Send another enquiry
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
    <form onSubmit={onSubmit} noValidate className="rounded-[28px] border border-line bg-cream-50 p-6 shadow-card sm:p-9" aria-label="Course enquiry form" aria-busy={status === 'submitting'}>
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
        <div className="mt-5 rounded-xl bg-red-50 px-4 py-3" role="alert">
          <p className="flex items-center gap-2 text-sm font-medium text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" /> Unable to submit your enquiry. Please try again.
          </p>
          {errorDetail && <p className="mt-1 pl-6 text-[12.5px] leading-relaxed text-red-600/90">{errorDetail}</p>}
        </div>
      )}

      <button type="submit" disabled={status === 'submitting'} aria-busy={status === 'submitting'} className="btn-primary mt-7 w-full !py-3.5 !text-[15px]">
        {status === 'submitting' ? (<><Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending your enquiry…</>) : (<><Send className="h-4 w-4" aria-hidden="true" /> Submit Enquiry</>)}
      </button>
      <p className="mt-4 text-center text-[12.5px] leading-relaxed text-ink-500">
        By submitting, you agree to be contacted about TradZone courses. We respect your privacy — see our{' '}
        <a href="/privacy-policy" className="underline hover:text-orange-700">Privacy Policy</a>.
      </p>
    </form>
  );
}
