import { useState, type FormEvent } from 'react';
import { submitPublicContact } from '../api/publicContactApi';
import { BUSINESS } from '../data/business';
import styles from './ContactPage.module.css';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    const result = await submitPublicContact({
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(result.message ?? 'Could not send your message.');
      return;
    }
    setSuccessMessage(result.message ?? 'Thank you — we received your message.');
    setSubmitted(true);
    form.reset();
  }

  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div>
          <h1>Contact Us</h1>
          <p className={styles.lead}>
            Reach Unity Auto Solution using the details below or send us a message — we store
            submissions securely for our team to follow up.
          </p>
          <div className={styles.card}>
            <p>
              Phone:{' '}
              <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>
            </p>
            <p>{BUSINESS.address}</p>
            <p>Hours: {BUSINESS.hours}</p>
            <p>{BUSINESS.hoursNote}</p>
            <p>
              <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </p>
          </div>
        </div>

        {submitted ? (
          <p className={styles.success} role="status">
            {successMessage}
          </p>
        ) : (
          <form className={styles.form} onSubmit={onSubmit}>
            {error ? (
              <p className={styles.error} role="alert">
                {error}
              </p>
            ) : null}
            <label className={styles.field}>
              <span>Name</span>
              <input name="name" required autoComplete="name" disabled={submitting} />
            </label>
            <label className={styles.field}>
              <span>Email</span>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                disabled={submitting}
              />
            </label>
            <label className={styles.field}>
              <span>Phone</span>
              <input
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                placeholder="10-digit mobile"
                disabled={submitting}
              />
            </label>
            <label className={styles.field}>
              <span>Message</span>
              <textarea name="message" rows={5} required disabled={submitting} />
            </label>
            <button type="submit" className={styles.submit} disabled={submitting}>
              {submitting ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}