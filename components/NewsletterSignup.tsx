import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin, Mail, Check } from 'lucide-react';
import { NEWSLETTER } from '../newsletter';

interface Props {
  variant?: 'dark' | 'light';
  /** Hide the link to the newsletter page (use on the newsletter page itself). */
  hidePageLink?: boolean;
  heading?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NewsletterSignup: React.FC<Props> = ({ variant = 'dark', hidePageLink = false, heading }) => {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const dark = variant === 'dark';
  const uid = useId();
  const inputId = `newsletter-email-${uid}`;
  const headingId = `newsletter-heading-${uid}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) { setState('error'); return; }
    if (NEWSLETTER.KIT_FORM_ID) {
      setState('sending');
      try {
        const body = new FormData();
        body.append('email_address', email.trim());
        await fetch(`https://app.kit.com/forms/${NEWSLETTER.KIT_FORM_ID}/subscriptions`, { method: 'POST', body, mode: 'no-cors' });
        setState('done');
      } catch {
        setState('error');
      }
      return;
    }
    const subject = encodeURIComponent(`Subscribe me to ${NEWSLETTER.name}`);
    const bodyText = encodeURIComponent(`Please add ${email.trim()} to ${NEWSLETTER.name}.`);
    window.location.href = `mailto:${NEWSLETTER.senderEmail}?subject=${subject}&body=${bodyText}`;
    setState('done');
  };

  const box = dark
    ? 'bg-[#124442]/60 border border-[#C8F16B]/15 text-white'
    : 'bg-[#124442] border border-[#124442] text-white';

  return (
    <section aria-labelledby={headingId} className={`rounded-[28px] p-8 md:p-10 ${box}`}>
      <div className="flex flex-col lg:flex-row lg:items-center gap-8 justify-between">
        <div className="max-w-xl">
          <span className="text-[#C8F16B] font-bold text-xs uppercase tracking-[0.2em]">Weekly newsletter · {NEWSLETTER.subscribers} subscribers</span>
          <h2 id={headingId} className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
            {heading ?? NEWSLETTER.name}
          </h2>
          <p className="mt-3 text-white/70 font-light leading-relaxed">{NEWSLETTER.tagline}</p>
          {!hidePageLink && (
            <Link to={NEWSLETTER.path} className="mt-4 inline-flex items-center gap-2 text-sm text-[#C8F16B] hover:text-white transition-colors">
              Read past editions <ArrowRight size={14} />
            </Link>
          )}
        </div>

        <div className="w-full lg:max-w-md space-y-3">
          {state === 'done' ? (
            <p className="flex items-center gap-2 text-[#C8F16B]" role="status">
              <Check size={18} /> Thank you. {NEWSLETTER.KIT_FORM_ID ? 'Please check your inbox to confirm.' : 'Send the email that just opened and you are on the list.'}
            </p>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col sm:flex-row gap-3">
              <label htmlFor={inputId} className="sr-only">Email address</label>
              <input
                id={inputId}
                type="email"
                autoComplete="email"
                placeholder="Your work email"
                value={email}
                onChange={e => { setEmail(e.target.value); if (state === 'error') setState('idle'); }}
                aria-invalid={state === 'error'}
                className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/15 px-5 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#C8F16B]"
              />
              <button type="submit" disabled={state === 'sending'} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C8F16B] text-[#124442] font-semibold px-6 py-3 hover:bg-[#b0d655] transition-colors disabled:opacity-60">
                <Mail size={16} /> Get it by email
              </button>
            </form>
          )}
          {state === 'error' && <p className="text-sm text-red-300" role="alert">Please enter a valid email address.</p>}
          <a href={NEWSLETTER.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#C8F16B] transition-colors">
            <Linkedin size={16} /> Or subscribe on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;
