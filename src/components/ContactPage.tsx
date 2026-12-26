import {Check, Copy, Mail, MapPin, Pencil, Phone} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {PortfolioData} from '../types/portfolio';

interface ContactPageProps {
  data: PortfolioData;
  onOpenEditor: () => void;
}

function safeExternalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
  } catch {
    return '';
  }
  return '';
}

export function ContactPage({data, onOpenEditor}: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{type: 'error' | 'info'; text: string} | null>(null);
  const [copied, setCopied] = useState(false);

  const phoneHref = data.phone.trim() ? `tel:${data.phone.replace(/[^\d+]/g, '')}` : '';
  const emailHref = data.email.trim() ? `mailto:${data.email.trim()}` : '';
  const linkedinHref = safeExternalUrl(data.linkedinUrl);
  const githubHref = safeExternalUrl(data.githubUrl);

  const hasContactDetails = Boolean(
    data.email || data.phone || data.location || linkedinHref || githubHref
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFeedback({type: 'error', text: 'Please fill in your name, email, and message.'});
      return;
    }

    if (data.email.trim()) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${cleanName}`);
      const body = encodeURIComponent(`${cleanMessage}\n\n— ${cleanName} (${cleanEmail})`);
      window.location.href = `mailto:${data.email.trim()}?subject=${subject}&body=${body}`;
      setFeedback({
        type: 'info',
        text: `Opening your email app to send this message to ${data.fullName}.`,
      });
      return;
    }

    setFeedback({
      type: 'info',
      text: 'No recipient email is configured yet. Add an email address in Edit Profile to enable sending, or copy your message below.',
    });
  };

  const handleCopyMessage = async () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    if (!cleanName && !cleanEmail && !cleanMessage) {
      setFeedback({type: 'error', text: 'Write a message first before copying.'});
      return;
    }
    const text = `From: ${cleanName || 'Visitor'} (${cleanEmail || 'no email'})\n\n${cleanMessage}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback({type: 'error', text: 'Could not copy automatically. Please select and copy manually.'});
    }
  };

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Contact
          </h1>
          <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
            Reach out to {data.fullName} for opportunities, collaborations, or questions.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenEditor}
          className="inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--color-line)] bg-white px-4 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit Contact Info</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form */}
        <section className="rounded-2xl border border-[var(--color-line)] bg-white p-7 sm:p-10 lg:col-span-7">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            Compose a Message
          </h2>
          <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">
            Messages open directly in your email client so nothing is lost.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your name"
                className="h-11 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] transition-colors placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="h-11 w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3.5 text-sm text-[var(--color-ink)] transition-colors placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-semibold text-[var(--color-ink)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                placeholder="Write your message here..."
                className="w-full rounded-lg border border-[var(--color-line)] bg-[var(--color-canvas)] px-3.5 py-3 text-sm text-[var(--color-ink)] transition-colors placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-ink)] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--color-ink)] px-6 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open in Email App</span>
              </button>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--color-line)] bg-white px-4 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>

            <div aria-live="polite" className="min-h-[24px]">
              {feedback && (
                <p
                  className={`text-sm font-medium ${
                    feedback.type === 'error' ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]'
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </div>
          </form>
        </section>

        {/* Direct Details */}
        <aside className="rounded-2xl border border-[var(--color-line)] bg-white p-7 sm:p-10 lg:col-span-5">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
            Direct Details
          </h2>

          {hasContactDetails ? (
            <dl className="mt-6 space-y-5 text-sm">
              {data.email && (
                <div>
                  <dt className="flex items-center gap-2 text-xs font-semibold text-[var(--color-ink-muted)]">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={emailHref}
                      className="break-all font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] hover:underline"
                    >
                      {data.email}
                    </a>
                  </dd>
                </div>
              )}

              {data.phone && (
                <div>
                  <dt className="flex items-center gap-2 text-xs font-semibold text-[var(--color-ink-muted)]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Phone</span>
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={phoneHref}
                      className="tabular-nums font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] hover:underline"
                    >
                      {data.phone}
                    </a>
                  </dd>
                </div>
              )}

              {data.location && (
                <div>
                  <dt className="flex items-center gap-2 text-xs font-semibold text-[var(--color-ink-muted)]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Location</span>
                  </dt>
                  <dd className="mt-1 font-medium text-[var(--color-ink)]">{data.location}</dd>
                </div>
              )}

              {linkedinHref && (
                <div className="border-t border-[var(--color-line)] pt-5">
                  <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">LinkedIn</dt>
                  <dd className="mt-1">
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent)] hover:underline"
                    >
                      {data.linkedinLabel || linkedinHref}
                    </a>
                  </dd>
                </div>
              )}

              {githubHref && (
                <div>
                  <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">GitHub</dt>
                  <dd className="mt-1">
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--color-ink)] hover:text-[var(--color-accent)] hover:underline"
                    >
                      {data.githubLabel || githubHref}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          ) : (
            <div className="mt-6 space-y-4">
              <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                Contact details for {data.fullName} have not been added yet. Add an email address,
                phone number, LinkedIn URL, or GitHub profile to make them clickable here.
              </p>
              <button
                type="button"
                onClick={onOpenEditor}
                className="cursor-pointer border-b border-[var(--color-accent)] pb-0.5 text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                Add contact details now
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
