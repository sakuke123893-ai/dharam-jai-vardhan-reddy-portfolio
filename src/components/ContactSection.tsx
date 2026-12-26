import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GlassCard, RevealBlock } from './GlassPrimitives';

interface ContactSectionProps {
  onCopyEmail: () => void;
  copied: boolean;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection({ onCopyEmail, copied }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (subject.length < 3) {
      setError('Please add a short subject line (at least 3 characters).');
      return;
    }
    if (message.length < 10) {
      setError('Please share a brief message (at least 10 characters).');
      return;
    }

    setError(null);
    setSubmittedData({ name, email, subject, message });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const mailtoHref = submittedData
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        submittedData.subject,
      )}&body=${encodeURIComponent(
        `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`,
      )}`
    : `mailto:${PROFILE.email}`;

  const contactRowAnim = (i: number) => ({
    initial: { opacity: 0, x: -16 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.45, delay: 0.08 + i * 0.06, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-14 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealBlock direction="left" className="mb-12 max-w-2xl">
          <p className="font-mono text-xs tracking-wide text-rose-400">
            06. Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]"
          >
            Hire {PROFILE.shortName}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Actively exploring software developer roles, internships, and
            consulting opportunities. Reach out directly below or send an
            inquiry draft.
          </p>
        </RevealBlock>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <RevealBlock direction="left" className="lg:col-span-5">
            <GlassCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="text-2xl font-bold tracking-wide text-white">
                  Immediate Contact
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Recruiters and hiring managers can reach me directly by email,
                  WhatsApp, phone, or LinkedIn.
                </p>

                <div className="mt-8 flex flex-col divide-y divide-white/10">
                  {/* Email + Copy */}
                  <motion.div
                    {...contactRowAnim(0)}
                    className="flex items-center justify-between gap-3 py-4 first:pt-0"
                  >
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex min-w-0 flex-1 items-center gap-3.5 text-slate-200 transition-colors hover:text-white"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-rose-400" />
                      <div className="min-w-0">
                        <div className="text-xs text-slate-400">Direct Email</div>
                        <div className="truncate text-sm font-medium">
                          {PROFILE.email}
                        </div>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={onCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl glass-button px-3 text-xs font-medium text-slate-100 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-rose-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-300" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </motion.div>

                  {/* WhatsApp */}
                  <motion.a
                    {...contactRowAnim(1)}
                    href={PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-4 text-slate-200 transition-colors hover:text-white"
                  >
                    <span className="flex items-center gap-3.5">
                      <MessageCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      <span>
                        <span className="block text-xs text-slate-400">
                          WhatsApp Quick Chat
                        </span>
                        <span className="block text-sm font-medium tabular-nums">
                          {PROFILE.phoneDisplay}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rose-400" />
                  </motion.a>

                  {/* Phone */}
                  <motion.a
                    {...contactRowAnim(2)}
                    href={PROFILE.phoneHref}
                    className="group flex items-center justify-between gap-3 py-4 text-slate-200 transition-colors hover:text-white"
                  >
                    <span className="flex items-center gap-3.5">
                      <Phone className="h-4 w-4 shrink-0 text-rose-400" />
                      <span>
                        <span className="block text-xs text-slate-400">
                          Direct Phone
                        </span>
                        <span className="block text-sm font-medium tabular-nums">
                          {PROFILE.phoneDisplay}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rose-400" />
                  </motion.a>

                  {/* LinkedIn */}
                  <motion.a
                    {...contactRowAnim(3)}
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-4 text-slate-200 transition-colors hover:text-white"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <Linkedin className="h-4 w-4 shrink-0 text-rose-400" />
                      <span className="min-w-0">
                        <span className="block text-xs text-slate-400">
                          LinkedIn Profile
                        </span>
                        <span className="block truncate text-sm font-medium">
                          {PROFILE.linkedinHandle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rose-400" />
                  </motion.a>

                  {/* GitHub */}
                  <motion.a
                    {...contactRowAnim(4)}
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 pt-4 text-slate-200 transition-colors hover:text-white"
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <Github className="h-4 w-4 shrink-0 text-rose-400" />
                      <span className="min-w-0">
                        <span className="block text-xs text-slate-400">
                          GitHub
                        </span>
                        <span className="block truncate text-sm font-medium">
                          {PROFILE.githubHandle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rose-400" />
                  </motion.a>
                </div>
              </div>
            </GlassCard>
          </RevealBlock>

          {/* Right: Inquiry Form */}
          <RevealBlock direction="right" delay={0.1} className="lg:col-span-7">
            <GlassCard className="h-full p-6 sm:p-8">
              {submittedData ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="flex h-full flex-col justify-center py-8"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/35 bg-rose-500/15 text-rose-300">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="text-3xl font-bold tracking-wide text-white">
                    Inquiry Ready to Send
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
                    Thank you, {submittedData.name}. Your message about{' '}
                    <span className="font-medium text-white">
                      {submittedData.subject}
                    </span>{' '}
                    is prepared. Launch your email client below to deliver it
                    directly to {PROFILE.email}.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-rose-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-rose-400 whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex min-h-[44px] items-center rounded-xl glass-button px-5 text-sm font-medium text-slate-100 whitespace-nowrap"
                    >
                      Write Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div>
                    <h3 className="text-2xl font-bold tracking-wide text-white">
                      Send a Message
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      Share role details, internship timelines, or project scope.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-sm text-rose-100"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: 0.08 }}
                      className="flex flex-col gap-2"
                    >
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-medium text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Alex Morgan"
                        className="glass-input h-12 rounded-xl px-4 text-sm text-white placeholder:text-slate-500 sm:h-11"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: 0.14 }}
                      className="flex flex-col gap-2"
                    >
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-medium text-slate-300"
                      >
                        Work Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        className="glass-input h-12 rounded-xl px-4 text-sm text-white placeholder:text-slate-500 sm:h-11"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="flex flex-col gap-2"
                  >
                    <label
                      htmlFor="contact-subject"
                      className="text-xs font-medium text-slate-300"
                    >
                      Role Opportunity / Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Full-Stack Engineering Internship"
                      className="glass-input h-12 rounded-xl px-4 text-sm text-white placeholder:text-slate-500 sm:h-11"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.26 }}
                    className="flex flex-col gap-2"
                  >
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-medium text-slate-300"
                    >
                      Message / Role Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the team, stack, or timeline..."
                      className="glass-input rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 resize-none"
                    />
                  </motion.div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(244,63,94,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-400 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 whitespace-nowrap"
                    >
                      <Send className="h-4 w-4" />
                      <span>Prepare Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </GlassCard>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
