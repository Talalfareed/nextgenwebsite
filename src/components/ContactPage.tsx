import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ACADEMY_BRAND, CAMP_SESSIONS, WINTER_CAMP_INFO } from '../utils/academyData';
import {
  CONTACT_TOPICS,
  ContactFormInput,
  ContactTopic,
  ContactValidationErrors,
  INITIAL_CONTACT_FORM,
  PLAYER_AGE_DIVISIONS,
  PlayerAgeDivision,
  ValidatedContactSubmission,
  buildContactMailtoUrl,
  validateContactForm,
} from '../utils/contactValidation';
import { FlowingBackgroundCanvas } from './FlowingBackgroundCanvas';

interface ContactPageProps {
  onNavigate: (href: string) => void;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; submission: ValidatedContactSubmission }
  | { status: 'fallback_ready'; submission: ValidatedContactSubmission }
  | { status: 'error'; message: string; submission: ValidatedContactSubmission };

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const web3FormsKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitState.status === 'submitting') return;

    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});

    if (!web3FormsKey) {
      setSubmitState({ status: 'fallback_ready', submission: validation.data });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `[NextGen Website] ${validation.data.topic} — ${validation.data.parentName}`,
          from_name: validation.data.parentName,
          replyto: validation.data.email,
          name: validation.data.parentName,
          email: validation.data.email,
          phone: validation.data.phone || 'Not provided',
          age_division: validation.data.ageDivision,
          topic: validation.data.topic,
          message: validation.data.message,
          botcheck: form.botcheck,
        }),
      });

      const payload = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !payload.success) {
        setSubmitState({
          status: 'error',
          message:
            payload.message ||
            'Could not send directly right now. You can send your pre-filled message below or email us directly.',
          submission: validation.data,
        });
        return;
      }

      setSubmitState({ status: 'sent', submission: validation.data });
      setForm(INITIAL_CONTACT_FORM);
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Network error while sending. Please use the pre-filled email button below or call 289-943-4990.',
        submission: validation.data,
      });
    }
  }

  return (
    <section className="relative bg-[#F7F5F0] text-[#15131C] pt-28 pb-20 sm:pt-32 sm:pb-28 overflow-hidden">
      <FlowingBackgroundCanvas intensity={0.8} className="absolute inset-0 w-full h-full z-0" />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_75%_20%,rgba(229,178,64,0.14)_0%,rgba(91,47,166,0.04)_42%,rgba(247,245,240,0.68)_82%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#5B2FA6] hover:text-[#15131C] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Winter Camp Info</span>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Academy Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#5B2FA6] mb-3">
              Contact Us · {ACADEMY_BRAND.agesLabel}
            </p>
            <h1 className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.9] text-[clamp(2.8rem,5.4vw,4.5rem)] text-[#15131C] text-balance mb-5">
              Reach our coaching team.
            </h1>
            <p className="text-base sm:text-lg text-[#15131C]/78 leading-relaxed max-w-md mb-8">
              Have a question about Foundations (Ages 7–11), Development &amp; IQ (Ages 12–15), sibling discounts, or e-Transfers for Winter Break Camp? Send us a message and our Pickering team will follow up directly.
            </p>

            {/* Direct Info List */}
            <div className="rounded-2xl bg-[#FFFFFF]/95 border border-[#15131C]/10 p-6 shadow-[0_18px_46px_rgba(21,19,28,0.06)] space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-[#5B2FA6]/10 text-[#5B2FA6] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#15131C]/55">
                    Email &amp; e-Transfers
                  </p>
                  <a
                    href={`mailto:${ACADEMY_BRAND.email}`}
                    className="text-sm sm:text-base font-bold text-[#5B2FA6] hover:underline break-all"
                  >
                    {ACADEMY_BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#15131C]/10">
                <span className="w-9 h-9 rounded-lg bg-[#E5B240]/20 text-[#9A6B0A] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#15131C]/55">
                    Phone / Text
                  </p>
                  <a
                    href={`tel:${ACADEMY_BRAND.phone.replace(/[^+\d]/g, '')}`}
                    className="text-sm sm:text-base font-bold text-[#15131C] hover:text-[#5B2FA6] transition-colors"
                  >
                    {ACADEMY_BRAND.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#15131C]/10">
                <span className="w-9 h-9 rounded-lg bg-[#5B2FA6]/10 text-[#5B2FA6] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#15131C]/55">
                    Camp Venue
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#15131C]">
                    {WINTER_CAMP_INFO.venue}
                  </p>
                  <p className="text-sm text-[#15131C]/72">{WINTER_CAMP_INFO.address}</p>
                  <p className="text-xs font-semibold text-[#5B2FA6] mt-1.5">
                    Second Camp: {CAMP_SESSIONS[0].shortDates} · {CAMP_SESSIONS[0].time}
                  </p>
                  <p className="text-xs text-[#15131C]/62 mt-0.5">
                    Camp 1: {CAMP_SESSIONS[1].shortDates} · {CAMP_SESSIONS[1].time}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#15131C]/10 space-y-2.5">
                <a
                  href={CAMP_SESSIONS[0].registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#E5B240] hover:bg-[#D49E2A] text-[#15131C] text-sm font-bold tracking-tight transition-colors"
                >
                  <span>Register: Second Camp (Dec 28–31)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={CAMP_SESSIONS[1].registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#5B2FA6]/28 bg-[#FFFFFF] hover:bg-[#5B2FA6]/6 text-[#5B2FA6] text-xs sm:text-sm font-bold tracking-tight transition-colors"
                >
                  <span>Register: Camp 1 (Dec 21–24)</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Email Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#15131C]/10 p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(21,19,28,0.08)]">
              {submitState.status === 'sent' ? (
                <div className="py-6 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#5B2FA6]/10 text-[#5B2FA6] flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#15131C]">
                    Message sent to NextGen.
                  </h2>
                  <p className="text-base text-[#15131C]/78 leading-relaxed max-w-lg">
                    Thank you, <span className="font-semibold text-[#15131C]">{submitState.submission.parentName}</span>. Your inquiry regarding <span className="font-semibold text-[#5B2FA6]">{submitState.submission.topic}</span> was sent directly to <span className="font-semibold">{ACADEMY_BRAND.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitState({ status: 'idle' })}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#5B2FA6]/30 text-[#5B2FA6] hover:bg-[#5B2FA6]/6 text-sm font-bold transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-[#15131C]/10">
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#15131C]">
                      Send an Email Inquiry
                    </h2>
                    <p className="text-sm text-[#15131C]/68 mt-1">
                      Messages go directly to {ACADEMY_BRAND.email}.
                    </p>
                  </div>

                  {/* Honeypot anti-spam field */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={Boolean(form.botcheck)}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, botcheck: e.target.checked ? '1' : '' }))
                    }
                    className="hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15131C]/75 mb-2"
                      >
                        Parent / Player Name <span className="text-[#5B2FA6]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="parentName"
                        type="text"
                        required
                        value={form.parentName}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, parentName: e.target.value }))
                        }
                        aria-invalid={Boolean(errors.parentName)}
                        placeholder="e.g., Jordan Ellis"
                        className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#15131C]/15 text-[#15131C] text-sm placeholder:text-[#15131C]/40 focus:outline-none focus:border-[#5B2FA6] focus:ring-2 focus:ring-[#5B2FA6]/20"
                      />
                      {errors.parentName && (
                        <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B42318]">
                          {errors.parentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15131C]/75 mb-2"
                      >
                        Email Address <span className="text-[#5B2FA6]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="parent@example.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#15131C]/15 text-[#15131C] text-sm placeholder:text-[#15131C]/40 focus:outline-none focus:border-[#5B2FA6] focus:ring-2 focus:ring-[#5B2FA6]/20"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B42318]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15131C]/75 mb-2"
                      >
                        Phone Number <span className="text-[#15131C]/45 font-medium">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="(289) 555-0199"
                        className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#15131C]/15 text-[#15131C] text-sm placeholder:text-[#15131C]/40 focus:outline-none focus:border-[#5B2FA6] focus:ring-2 focus:ring-[#5B2FA6]/20"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B42318]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-division"
                        className="block text-xs font-bold uppercase tracking-wider text-[#15131C]/75 mb-2"
                      >
                        Player Age Division
                      </label>
                      <select
                        id="contact-division"
                        name="ageDivision"
                        value={form.ageDivision}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            ageDivision: e.target.value as PlayerAgeDivision,
                          }))
                        }
                        className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#15131C]/15 text-[#15131C] text-sm focus:outline-none focus:border-[#5B2FA6] focus:ring-2 focus:ring-[#5B2FA6]/20"
                      >
                        {PLAYER_AGE_DIVISIONS.map((div) => (
                          <option key={div} value={div}>
                            {div}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-bold uppercase tracking-wider text-[#15131C]/75 mb-2"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={form.topic}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, topic: e.target.value as ContactTopic }))
                      }
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#15131C]/15 text-[#15131C] text-sm focus:outline-none focus:border-[#5B2FA6] focus:ring-2 focus:ring-[#5B2FA6]/20"
                    >
                      {CONTACT_TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#15131C]/75 mb-2"
                    >
                      Your Message <span className="text-[#5B2FA6]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Ask about skill grouping, camp schedule, sibling discounts, or how Play It Forward works..."
                      className="w-full px-4 py-3 rounded-lg bg-[#FAF8F4] border border-[#15131C]/15 text-[#15131C] text-sm placeholder:text-[#15131C]/40 focus:outline-none focus:border-[#5B2FA6] focus:ring-2 focus:ring-[#5B2FA6]/20 resize-y"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs font-semibold text-[#B42318]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitState.status === 'fallback_ready' && (
                    <div
                      role="status"
                      className="rounded-xl bg-[#FAF8F4] border border-[#E5B240]/60 p-4 space-y-3"
                    >
                      <p className="text-sm text-[#15131C]/82 leading-relaxed">
                        Your message is ready—click below to open a pre-filled email to{' '}
                        <span className="font-semibold text-[#15131C]">{ACADEMY_BRAND.email}</span>{' '}
                        in your email app, or call{' '}
                        <span className="font-semibold text-[#15131C]">{ACADEMY_BRAND.phone}</span>.
                      </p>
                      <a
                        href={buildContactMailtoUrl(ACADEMY_BRAND.email, submitState.submission)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#5B2FA6] hover:bg-[#4B258B] text-[#FFFFFF] text-sm font-bold transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open Pre-Filled Email to {ACADEMY_BRAND.email}</span>
                      </a>
                    </div>
                  )}

                  {submitState.status === 'error' && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FEF3F2] border border-[#FECDCA] p-4 space-y-3"
                    >
                      <p className="text-sm text-[#B42318] font-medium">{submitState.message}</p>
                      <a
                        href={buildContactMailtoUrl(ACADEMY_BRAND.email, submitState.submission)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5B2FA6] text-[#FFFFFF] text-xs font-bold"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Send via Email App Instead</span>
                      </a>
                    </div>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitState.status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#5B2FA6] hover:bg-[#4B258B] disabled:opacity-60 text-[#FFFFFF] text-sm sm:text-base font-bold tracking-tight transition-colors shadow-[0_10px_24px_rgba(91,47,166,0.24)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2FA6]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                      </span>
                    </button>

                    <span className="text-xs text-[#15131C]/58">
                      Or call us directly at{' '}
                      <a
                        href={`tel:${ACADEMY_BRAND.phone.replace(/[^+\d]/g, '')}`}
                        className="font-semibold text-[#15131C] hover:text-[#5B2FA6]"
                      >
                        {ACADEMY_BRAND.phone}
                      </a>
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
