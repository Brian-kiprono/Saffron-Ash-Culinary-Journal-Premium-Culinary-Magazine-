import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG } from '@/src/lib/config/site';
import { contactSchema, type ContactInput } from '@/src/lib/validation/schemas';
import { submitContactMessage } from '@/src/lib/services/apiClient';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<ContactInput['topic']>('editorial-pitch');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  usePageSeo({
    title: 'Contact & Editorial Pitches',
    description:
      'Reach the Saffron & Ash editorial desk for story pitches, recipe questions, corrections, or press partnerships.',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactSchema.safeParse({ name, email, topic, message });
    if (!parsed.success) {
      setStatus('error');
      setFeedback(parsed.error.issues[0]?.message || 'Please check the highlighted fields.');
      return;
    }

    setStatus('loading');
    setFeedback('');
    const res = await submitContactMessage(parsed.data);
    if (!res.ok) {
      setStatus('error');
      setFeedback(res.message);
      return;
    }

    setStatus('success');
    setFeedback(
      res.referenceId ? `${res.message} Reference: ${res.referenceId}.` : res.message,
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Contact' }]} />

      <div className="border-b border-[#e2ded4] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
          Editorial Desk
        </p>
        <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          Contact &amp; Story Pitches
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#5c5850]">
          Send recipe questions, regional story pitches, or corrections directly to our editorial
          desk. General correspondence: <span className="font-medium text-[#161614]">{BRAND_CONFIG.contactEmail}</span>.
        </p>
      </div>

      <div className="mt-8 border border-[#dcd7cb] bg-white p-6 sm:p-8">
        {status === 'success' ? (
          <div className="flex items-start gap-3 border border-[#14532d]/30 bg-[#f1efe9] p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14532d]" />
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
                Message Received
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#5c5850]">{feedback}</p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setMessage('');
                }}
                className="mt-4 text-xs font-semibold text-[#14532d] underline"
              >
                Send another note
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#161614]">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#161614]">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-topic" className="block text-xs font-medium text-[#161614]">
                Desk / Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value as ContactInput['topic'])}
                className="mt-1.5 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3.5 py-2.5 text-sm"
              >
                <option value="editorial-pitch">Editorial Pitch</option>
                <option value="recipe-question">Recipe Question</option>
                <option value="press-partnerships">Press &amp; Partnerships</option>
                <option value="corrections">Corrections &amp; Attribution</option>
                <option value="general">General Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#161614]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your pitch, recipe note, or inquiry..."
                className="mt-1.5 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3.5 py-2.5 text-sm"
              />
            </div>

            {status === 'error' && feedback && (
              <p role="alert" className="text-xs font-medium text-[#991b1b]">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="border border-[#161614] bg-[#161614] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#14532d] hover:border-[#14532d] disabled:opacity-60"
            >
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
