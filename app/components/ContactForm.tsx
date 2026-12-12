'use client';

import { useRef, useState } from 'react';
import { assess, cadence, owners, tasks, type Answers, type Entry, type Task } from '../review-model';
import { channel, track } from '../events';

export default function ContactForm({ initial, entry }: { initial: Task; entry: Entry }) {
  const [task, setTask] = useState(initial);
  const [frequency, setFrequency] = useState<Answers['frequency']>('unsure');
  const [reviewer, setReviewer] = useState<Answers['reviewer']>('unsure');
  const [minutes, setMinutes] = useState('');
  const [reference, setReference] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  const invalid = useRef(false);
  const started = useRef(false);
  const reviewing = useRef(false);
  const retry = useRef({ fingerprint: '', id: '' });
  const result = useRef<HTMLDivElement>(null);
  const validTime = !minutes || (Number.isInteger(+minutes) && +minutes >= 1 && +minutes <= 1440);
  const answers = { task, frequency, reviewer, minutes: minutes && validTime ? +minutes : undefined };
  const plan = assess(answers);

  function recordInvalid() {
    if (invalid.current) return;
    invalid.current = true;
    track('enquiry_error', { entry, reason: 'validation' });
    setTimeout(() => { invalid.current = false; }, 0);
  }

  function beginReview() {
    if (!reviewing.current) track('review_start', { entry });
    reviewing.current = true;
  }
  function beginEnquiry() {
    if (!started.current) track('enquiry_start', { entry });
    started.current = true;
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || reference) return;
    beginEnquiry();
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) || '').trim();
    const payload = { name: field('name'), email: field('email'), message: field('message'),
      website: field('website'), service: 'AI Opportunity Review', ...answers, entry, source: channel() };
    if (!payload.name || !payload.message || !validTime) {
      setError('Please check your name, task and time estimate.');
      track('enquiry_error', { entry, reason: 'validation' });
      return;
    }
    pending.current = true;
    setBusy(true);
    setError('');
    try {
      const fingerprint = JSON.stringify(payload);
      if (retry.current.fingerprint !== fingerprint) retry.current = { fingerprint, id: crypto.randomUUID() };
      const response = await fetch('/api/send-email', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, requestId: retry.current.id }), signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) {
        const reason = response.status === 429 ? 'limit' : response.status === 413 ? 'size' : response.status === 400 ? 'validation' : 'delivery';
        track('enquiry_error', { entry, reason });
        setError({
          limit: 'Too many attempts. Please wait ten minutes or contact Marno directly below.',
          size: 'Please shorten the description and try again.',
          validation: 'Check your name, email address and task description, then try again.',
          delivery: 'We couldn’t confirm receipt. Retry here or use the contact details below.',
        }[reason]);
        return;
      }
      const receipt = await response.json();
      if (!receipt.reference) throw new Error('Missing reference');
      retry.current = { fingerprint: '', id: '' };
      setReference(receipt.reference);
      track('generate_lead', { entry });
      requestAnimationFrame(() => result.current?.focus());
    } catch {
      setError('We couldn’t confirm receipt. Check your connection and retry, or contact Marno below.');
      track('enquiry_error', { entry, reason: 'delivery' });
    } finally {
      setBusy(false);
      pending.current = false;
    }
  }

  return (
    <form className="review-grid" onSubmit={submit} onInvalid={recordInvalid}>
      <section className="review-intro">
        <p className="label">AI Opportunity Review</p>
        <h1>Start with <em>one task.</em></h1>
        <p>Get a practical first trial you can print without sharing your details. Or <a href="#enquire">ask Marno directly</a>.</p>
        <fieldset disabled={busy || !!reference} onChange={beginReview}>
          <legend>Which job takes up your time?</legend>
          <div className="pick">
            {(Object.keys(tasks) as Task[]).map(key =>
              <label key={key}><input type="radio" name="task" value={key} checked={task === key} onChange={() => setTask(key)}/>{tasks[key].name}</label>
            )}
          </div>
          <details>
            <summary>Add timing and reviewer <small>Optional</small></summary>
            <div className="two">
              <label>How often?
                <select value={frequency} onChange={e => setFrequency(e.target.value as Answers['frequency'])}>
                  {Object.entries(cadence).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                </select>
              </label>
              <label>Minutes per task
                <input type="number" min="1" max="1440" step="1" inputMode="numeric" placeholder="e.g. 30" value={minutes}
                  onInvalid={e => { e.currentTarget.closest('details')!.open = true; }} onChange={e => setMinutes(e.target.value)}/>
              </label>
            </div>
            <label>Who can check the result?
              <select value={reviewer} onChange={e => setReviewer(e.target.value as Answers['reviewer'])}>
                {Object.entries(owners).map(([v, t]) => <option key={v} value={v}>{t}</option>)}
              </select>
            </label>
          </details>
        </fieldset>
      </section>
      <aside aria-label="Your review">
        <div aria-live="polite">
          <p className="label">ONRAM AI · Your first trial</p>
          <h2>{task === 'other' ? 'A task of your choice' : plan.name}</h2>
          <p>{plan.trial}</p>
          <h3>Keep a person in charge</h3><p>{plan.check}</p>
          <h3>Current workload</h3><p>{validTime ? plan.time : 'Enter 1 to 1,440 whole minutes.'}</p>
          <h3>How to test it</h3><p>{plan.measure} {plan.next}</p>
        </div>
        <button type="button" onClick={() => { track('review_print', { entry }); window.print(); }}>Print or save as PDF ↗</button>
      </aside>
      <section id="enquire">
        {reference ? <div ref={result} tabIndex={-1} role="status">
          <h2>Thanks. Your request is on its way.</h2>
          <p>Keep reference <strong>{reference}</strong>. Marno will review your task and reply by email. Think about the last time you did it and what slowed you down.</p>
        </div> : <>
          <h2>Ask Marno about your task</h2>
          <fieldset disabled={busy} onChange={beginEnquiry}>
            <label>What would you like to improve?
              <textarea name="message" maxLength={4000} required rows={3} placeholder="Describe one task or ask a general question." aria-describedby="sensitive"/>
            </label>
            <p id="sensitive">Leave out confidential details and customer names.</p>
            <div className="two">
              <label>Name<input name="name" required maxLength={100} autoComplete="name"/></label>
              <label>Email<input name="email" required type="email" maxLength={254} autoComplete="email"/></label>
            </div>
            <div className="form-honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
            {error && <p role="alert">{error}</p>}
            <button type="submit" className="btn">{busy ? 'Sending…' : 'Send to Marno →'}</button>
            <p>We’ll send your selections and contact details to ONRAM AI to assess and follow up on your enquiry. <a href="/privacy">Privacy policy</a></p>
          </fieldset>
        </>}
        <div className="alternatives">
          <a href="tel:+61409913694" onClick={() => track('phone_click', { entry })}>0409 913 694</a>
          <a href="mailto:marno@onram.ai" onClick={() => track('email_click', { entry })}>marno@onram.ai</a>
        </div>
      </section>
    </form>
  );
}
