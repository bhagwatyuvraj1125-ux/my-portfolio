import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  ExternalLink,
  Pencil,
  RotateCcw,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { fadeUpVariants, VIEWPORT_CONFIG } from '../../lib/motion';
import type { SocialLink } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';
import { SocialIcon } from '../ui/SocialIcon';

export interface EditableContactDetails {
  email: string;
  linkedin: string;
  github: string;
  fiverr: string;
}

export interface ContactSectionProps {
  contactDetails: EditableContactDetails;
  onUpdateContactDetails: (next: EditableContactDetails) => void;
  onResetContactDetails: () => void;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string }
  | { status: 'success'; message: string };

function formatLinkHref(id: SocialLink['id'], value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (id === 'email') return `mailto:${trimmed}`;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Minimal Swiss-inspired Contact section with editable Email, LinkedIn, GitHub,
 * and Fiverr fields plus a real-endpoint contact form (never fakes success).
 */
export function ContactSection({
  contactDetails,
  onUpdateContactDetails,
  onResetContactDetails,
}: ContactSectionProps) {
  // Editable channel state
  const [editingLinks, setEditingLinks] = useState(false);
  const [draftLinks, setDraftLinks] = useState<EditableContactDetails>(contactDetails);

  // Contact form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const channelEntries: Array<{
    id: SocialLink['id'];
    label: string;
    placeholder: string;
    value: string;
  }> = [
    {
      id: 'email',
      label: 'Email',
      placeholder: 'your.email@example.com',
      value: contactDetails.email,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      placeholder: 'https://linkedin.com/in/your-profile',
      value: contactDetails.linkedin,
    },
    {
      id: 'github',
      label: 'GitHub',
      placeholder: 'https://github.com/your-username',
      value: contactDetails.github,
    },
    {
      id: 'fiverr',
      label: 'Fiverr',
      placeholder: 'https://fiverr.com/your-username',
      value: contactDetails.fiverr,
    },
  ];

  const handleOpenEditLinks = () => {
    setDraftLinks(contactDetails);
    setEditingLinks(true);
  };

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateContactDetails({
      email: draftLinks.email.trim(),
      linkedin: draftLinks.linkedin.trim(),
      github: draftLinks.github.trim(),
      fiverr: draftLinks.fiverr.trim(),
    });
    setEditingLinks(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setSubmitState({
        status: 'error',
        message: 'Please complete Full Name, Email, Subject, and Message before submitting.',
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setSubmitState({
        status: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }

    const endpoint = SITE_CONFIG.contactFormEndpoint.trim();

    // Honest integration placeholder — never fake a success response.
    if (!endpoint) {
      setSubmitState({
        status: 'unconfigured',
        message:
          'Message not sent yet: no form submission endpoint is configured. Set contactFormEndpoint in src/config/site.ts (e.g., Formspree, Web3Forms, or a custom /api/contact route) to enable live delivery.',
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        setSubmitState({
          status: 'error',
          message: `Submission failed (HTTP ${response.status}). Your message was not sent—please verify the configured form endpoint.`,
        });
        return;
      }

      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setSubmitState({
        status: 'success',
        message: 'Thank you. Your message has been sent successfully.',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Network error: unable to reach the configured form endpoint. Please try again later.',
      });
    }
  };

  const configuredEmailHref = formatLinkHref('email', contactDetails.email);
  const mailtoFallback =
    configuredEmailHref && (subject.trim() || message.trim())
      ? `${configuredEmailHref}?subject=${encodeURIComponent(
          subject.trim()
        )}&body=${encodeURIComponent(
          `From: ${fullName.trim()} (${email.trim()})\n\n${message.trim()}`
        )}`
      : configuredEmailHref;

  return (
    <section
      id="contact"
      className="scroll-mt-16 py-24 sm:py-28 bg-white"
    >
      <Container>
        <SectionHeader
          index="06"
          title="Contact"
          description={`Get in touch with ${SITE_CONFIG.ownerName} regarding embedded systems, PCB design, IoT solutions, or hardware validation work.`}
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={fadeUpVariants}
          className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start"
        >
          {/* Left column: Editable Email, LinkedIn, GitHub, and Fiverr fields */}
          <Card padding="lg" surface="elevated" className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  Contact Channels
                </h3>
                <p className="text-[13px] text-[#475569] leading-relaxed">
                  Editable fields for Email, LinkedIn, GitHub, and Fiverr. Changes save locally in your browser.
                </p>
              </div>
              {!editingLinks ? (
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Pencil className="h-3.5 w-3.5" aria-hidden="true" />}
                  onClick={handleOpenEditLinks}
                >
                  Edit
                </Button>
              ) : null}
            </div>

            {editingLinks ? (
              <form onSubmit={handleSaveLinks} className="flex flex-col gap-4">
                {channelEntries.map((entry) => (
                  <div key={entry.id} className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`edit-channel-${entry.id}`}
                      className="text-xs font-medium text-[#475569] flex items-center gap-2"
                    >
                      <SocialIcon id={entry.id} className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span>{entry.label}</span>
                    </label>
                    <input
                      id={`edit-channel-${entry.id}`}
                      type={entry.id === 'email' ? 'email' : 'text'}
                      value={draftLinks[entry.id]}
                      onChange={(e) =>
                        setDraftLinks((prev) => ({
                          ...prev,
                          [entry.id]: e.target.value,
                        }))
                      }
                      placeholder={entry.placeholder}
                      className="min-h-[42px] rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none transition-colors"
                    />
                  </div>
                ))}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                    onClick={() => {
                      onResetContactDetails();
                      setEditingLinks(false);
                    }}
                  >
                    Reset
                  </Button>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingLinks(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" variant="primary" size="sm">
                      Save Links
                    </Button>
                  </div>
                </div>
              </form>
            ) : (
              <ul className="divide-y divide-[#E2E8F0]">
                {channelEntries.map((entry) => {
                  const href = formatLinkHref(entry.id, entry.value);
                  const isExternal = entry.id !== 'email' && Boolean(href);
                  return (
                    <li
                      key={entry.id}
                      className="py-4 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#2563EB] shrink-0">
                          <SocialIcon id={entry.id} className="h-[18px] w-[18px]" />
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs font-medium text-[#64748B]">
                            {entry.label}
                          </span>
                          {href ? (
                            <a
                              href={href}
                              target={isExternal ? '_blank' : undefined}
                              rel={isExternal ? 'noopener noreferrer' : undefined}
                              className="text-sm font-medium text-[#0F172A] hover:text-[#2563EB] transition-colors truncate"
                            >
                              {entry.value}
                            </a>
                          ) : (
                            <span className="text-sm text-[#64748B] font-mono truncate">
                              Not configured yet
                            </span>
                          )}
                        </div>
                      </div>

                      {href ? (
                        <a
                          href={href}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          aria-label={`Open ${entry.label}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] hover:text-[#2563EB] transition-colors shrink-0"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={handleOpenEditLinks}
                          className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Add
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="pt-4 border-t border-[#E2E8F0] text-xs text-[#64748B] leading-relaxed">
              Form endpoint status:{' '}
              <span className="font-mono text-[#B45309]">
                {SITE_CONFIG.contactFormEndpoint.trim()
                  ? 'Configured'
                  : 'Placeholder (not connected)'}
              </span>
            </div>
          </Card>

          {/* Right column: Contact form (Full Name, Email, Subject, Message) */}
          <Card padding="lg" className="lg:col-span-7 flex flex-col gap-6 bg-white">
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                Send a Message
              </h3>
              <p className="text-[13.5px] text-[#475569]">
                Use the form below to reach out. A success message is only shown after a verified server response.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-full-name"
                    className="text-xs font-semibold text-[#0F172A]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (submitState.status !== 'idle') setSubmitState({ status: 'idle' });
                    }}
                    placeholder="Enter your full name"
                    className="min-h-[44px] rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email-input"
                    className="text-xs font-semibold text-[#0F172A]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (submitState.status !== 'idle') setSubmitState({ status: 'idle' });
                    }}
                    placeholder="you@example.com"
                    className="min-h-[44px] rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="text-xs font-semibold text-[#0F172A]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (submitState.status !== 'idle') setSubmitState({ status: 'idle' });
                  }}
                  placeholder="Project inquiry, hardware consultation, or collaboration"
                  className="min-h-[44px] rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message-input"
                  className="text-xs font-semibold text-[#0F172A]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message-input"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitState.status !== 'idle') setSubmitState({ status: 'idle' });
                  }}
                  placeholder="Share details about your embedded system, PCB design, IoT project, or validation needs."
                  className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none transition-colors resize-y min-h-[120px]"
                />
              </div>

              {/* Honest feedback banner — success only renders on HTTP 2xx */}
              {submitState.status === 'unconfigured' ? (
                <div
                  role="alert"
                  className="rounded-md border border-[#F59E0B]/40 bg-[#FFFBEB] p-4 flex items-start gap-3 text-[13.5px] leading-relaxed"
                >
                  <AlertCircle
                    className="h-4 w-4 text-[#B45309] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="font-semibold text-[#92400E]">
                      Form integration pending
                    </span>
                    <p className="text-[#78350F]">{submitState.message}</p>
                    {mailtoFallback ? (
                      <a
                        href={mailtoFallback}
                        className="w-fit text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors underline underline-offset-4"
                      >
                        Open draft in your email app
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {submitState.status === 'error' ? (
                <div
                  role="alert"
                  className="rounded-md border border-[#DC2626]/30 bg-[#FEF2F2] p-4 flex items-start gap-3 text-[13.5px] leading-relaxed"
                >
                  <AlertCircle
                    className="h-4 w-4 text-[#DC2626] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-[#991B1B]">
                      Message not submitted
                    </span>
                    <p className="text-[#7F1D1D]">{submitState.message}</p>
                  </div>
                </div>
              ) : null}

              {submitState.status === 'success' ? (
                <div
                  role="status"
                  className="rounded-md border border-[#059669]/30 bg-[#ECFDF5] p-4 flex items-start gap-3 text-[13.5px] leading-relaxed"
                >
                  <Check
                    className="h-4 w-4 text-[#059669] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-[#065F46]">
                      Submitted
                    </span>
                    <p className="text-[#064E3B]">{submitState.message}</p>
                  </div>
                </div>
              ) : null}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-mono text-[#64748B]">
                  Endpoint: {SITE_CONFIG.contactFormEndpoint.trim() || 'src/config/site.ts'}
                </span>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitState.status === 'submitting'}
                  rightIcon={<Send className="h-4 w-4" aria-hidden="true" />}
                >
                  {submitState.status === 'submitting' ? 'Sending...' : 'Submit Message'}
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}
