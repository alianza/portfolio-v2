'use client';

import { baseStyle, hiddenStyle } from '@/lib/utils';
import TransitionScroll from '@/components/transitionScroll/TransitionScroll';
import FormInput from '@/components/common/FormInput';
import { ArrowRight, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus('sending');
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          website: formData.get('website'),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'The message could not be sent.');
      }

      form.reset();
      setStatus('success');
      setStatusMessage('Thanks — your message has been sent.');
    } catch (error) {
      setStatus('error');
      setStatusMessage(error instanceof Error ? error.message : 'The message could not be sent. Please try again.');
    }
  }

  return (
    <section id="contact" className="scroll-mt-28">
      <TransitionScroll
        baseStyle={{ ...baseStyle, transitionDuration: '1s' }}
        hiddenStyle={{ ...hiddenStyle, transform: 'none' }}
      >
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-teal-700">Contact</p>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let’s work together.</h2>
        </div>
      </TransitionScroll>
      <TransitionScroll baseStyle={baseStyle} hiddenStyle={hiddenStyle}>
        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <form
            className="grid gap-5 rounded-3xl border border-neutral-200/50 bg-neutral-50 p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-7"
            name="contact"
            onSubmit={handleSubmit}
          >
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div className="grid gap-5 sm:grid-cols-2">
              <FormInput id="name" inputClassName="h-12" />
              <FormInput id="email" type="email" inputClassName="h-12" />
            </div>
            <FormInput id="message" textarea inputClassName="min-h-36 resize-y" />
            <button
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 text-sm font-semibold text-neutral-50 shadow-sm transition hover:bg-teal-500"
              type="submit"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending...' : 'Send message'}
              {status !== 'sending' && <ArrowRight className="size-4" />}
            </button>
            {statusMessage && (
              <p
                role="status"
                className={`text-sm ${status === 'success' ? 'text-teal-700 dark:text-teal-300' : 'text-red-700 dark:text-red-300'}`}
              >
                {statusMessage}
              </p>
            )}
          </form>
          <div className="flex flex-col justify-between rounded-3xl bg-neutral-950 p-6 text-neutral-50">
            <div>
              <span className="grid size-11 place-items-center rounded-xl bg-teal-500">
                <Mail className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">Prefer email?</h3>
              <p className="mt-2 text-sm leading-6 text-neutral-400">
                Send me a note directly and I’ll get back to you as soon as possible.
              </p>
            </div>
            <a
              className="mt-8 break-all text-sm font-semibold text-teal-300 underline decoration-teal-300/30 underline-offset-4"
              href="mailto:janwillemvanbremen@live.nl"
            >
              janwillemvanbremen@live.nl
            </a>
          </div>
        </div>
      </TransitionScroll>
    </section>
  );
};

export default Contact;
