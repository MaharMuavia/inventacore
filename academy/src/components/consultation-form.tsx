'use client';

import { useState, type FormEvent } from 'react';
import { academy } from '@/lib/site';
import { buildConsultationEmail, consultationLimits } from '@/lib/consultation';

export function ConsultationForm() {
  const [error, setError] = useState('');

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const emailDraft = buildConsultationEmail({
      name: String(fields.get('name') ?? ''),
      question: String(fields.get('question') ?? ''),
    });

    if (!emailDraft) {
      setError('Enter your name and what you would like to discuss.');
      return;
    }

    setError('');
    window.location.href = emailDraft;
  }

  return (
    <form className="consultation-form" method="post" onSubmit={openDraft}>
      <p className="muted" id="consultation-help">Prepare a draft, then send it from your email app.</p>
      <label htmlFor="consultation-name">Your name</label>
      <input id="consultation-name" name="name" autoComplete="name" maxLength={consultationLimits.name} required />
      <label htmlFor="consultation-question">What would you like to discuss?</label>
      <textarea id="consultation-question" name="question" rows={4} maxLength={consultationLimits.question} required />
      {error && <p className="form-error" role="alert">{error}</p>}
      <p className="muted">
        You can also email <a className="text-link" href={`mailto:${academy.email}`}>{academy.email}</a>.
      </p>
      <button className="button button-primary" aria-describedby="consultation-help" type="submit">Open email draft</button>
    </form>
  );
}
