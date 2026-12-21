import React, { useState } from 'react';
import { Send } from 'lucide-react';

const TO = 'advisor@usmanzafar.com';
const TOPICS = ['Board advisory', 'Market entry & acceleration', 'AI or smart city strategy', 'Fundraising', 'Keynote or speaking', 'Other'];

/** Short enquiry form for visitors not ready to book a call. Opens a pre-filled email to advisor@usmanzafar.com. */
const EnquiryForm: React.FC = () => {
  const [f, setF] = useState({ name: '', email: '', organisation: '', topic: TOPICS[0], message: '' });
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Enquiry: ${f.topic} (${f.organisation || f.name})`;
    const body = `Name: ${f.name}\nEmail: ${f.email}\nOrganisation: ${f.organisation}\nInterested in: ${f.topic}\n\n${f.message}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = 'w-full rounded-xl bg-white border border-[#124442]/15 px-4 py-3 text-[#124442] placeholder:text-[#124442]/40 focus:outline-none focus:border-[#124442]';

  return (
    <section aria-labelledby="enquiry-heading" className="max-w-3xl mx-auto mt-20 text-left bg-white/60 border border-[#124442]/10 rounded-[28px] p-8 md:p-10">
      <h2 id="enquiry-heading" className="text-2xl md:text-3xl font-semibold tracking-tight">Not ready to book? Send an enquiry.</h2>
      <p className="mt-2 text-[#124442]/70">Tell Dr. Zafar a little about your plans and he will reply personally, usually within two working days.</p>
      {sent ? (
        <p role="status" className="mt-8 font-medium">Thank you. Your email app should have opened with your enquiry: just press send. You can also write directly to <a className="underline" href={`mailto:${TO}`}>{TO}</a>.</p>
      ) : (
        <form onSubmit={submit} className="mt-8 grid sm:grid-cols-2 gap-4">
          <label className="sr-only" htmlFor="enq-name">Name</label>
          <input id="enq-name" required placeholder="Your name" value={f.name} onChange={set('name')} className={field} autoComplete="name" />
          <label className="sr-only" htmlFor="enq-email">Email</label>
          <input id="enq-email" required type="email" placeholder="Work email" value={f.email} onChange={set('email')} className={field} autoComplete="email" />
          <label className="sr-only" htmlFor="enq-org">Organisation</label>
          <input id="enq-org" placeholder="Organisation" value={f.organisation} onChange={set('organisation')} className={field} autoComplete="organization" />
          <label className="sr-only" htmlFor="enq-topic">Interested in</label>
          <select id="enq-topic" value={f.topic} onChange={set('topic')} className={field}>
            {TOPICS.map(t => <option key={t}>{t}</option>)}
          </select>
          <label className="sr-only" htmlFor="enq-msg">Message</label>
          <textarea id="enq-msg" required rows={4} placeholder="What are you looking to achieve, and in which markets?" value={f.message} onChange={set('message')} className={`${field} sm:col-span-2`} />
          <button type="submit" className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#124442] text-white font-semibold px-8 py-4 hover:bg-[#0B1F1C] transition-colors">
            <Send size={16} /> Send enquiry
          </button>
        </form>
      )}
    </section>
  );
};

export default EnquiryForm;
