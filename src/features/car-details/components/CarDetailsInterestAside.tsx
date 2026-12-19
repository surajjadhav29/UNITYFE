import { Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BUSINESS } from '../../../data/business';
import type { Car } from '../../../types/car.types';
import { formatEmiFromPrice, formatINR } from '../../../utils/format';
import styles from '../../../pages/CarDetailsPage.module.css';

type CarDetailsInterestAsideProps = {
  car: Car;
};

export function CarDetailsInterestAside({ car }: CarDetailsInterestAsideProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function openForm() {
    setFormOpen(true);
    window.setTimeout(() => {
      document.getElementById('buy-form')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 40);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[6-9]\d{9}$/.test(mobile.trim())) {
      setError('Enter a 10-digit mobile number.');
      return;
    }
    setError('');
    setSent(true);
  }

  return (
    <aside className={styles.aside}>
      <div className={styles.interest}>
        <p className={styles.interestKicker}>Unity Auto Solution</p>
        <h2>Interested in this car?</h2>
        <p className={styles.interestPrice}>{formatINR(car.price)}</p>
        <p className={styles.interestEmi}>EMI from {formatEmiFromPrice(car.price)}*</p>
        <p className={styles.interestText}>
          Ask the Kondhwa showroom about the {car.brand} {car.model}.
        </p>
        <button type="button" className={styles.buy} onClick={openForm}>
          Buy this car
        </button>
        <a className={styles.call} href={`tel:${BUSINESS.phoneTel}`}>
          <Phone size={18} aria-hidden="true" />
          Call {BUSINESS.phoneDisplay}
        </a>
        <p className={styles.showroom}>
          {BUSINESS.address}
          <br />
          {BUSINESS.hours}
        </p>

        {formOpen ? (
          <div className={styles.formCard} id="buy-form">
            {sent ? (
              <p className={styles.success}>
                Thanks {name.trim()}. We noted your interest in the {car.brand} {car.model}. Call{' '}
                {BUSINESS.phoneDisplay} to continue.
              </p>
            ) : (
              <form onSubmit={onSubmit}>
                <p className={styles.formTitle}>Your contact details</p>
                <label>
                  Name
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    placeholder="Your name"
                    onChange={(event) => setName(event.target.value)}
                  />
                </label>
                <label>
                  Mobile number
                  <input
                    name="mobile"
                    inputMode="numeric"
                    autoComplete="tel"
                    required
                    value={mobile}
                    placeholder="10-digit mobile"
                    onChange={(event) => setMobile(event.target.value)}
                  />
                </label>
                <label>
                  Message
                  <textarea
                    name="message"
                    rows={3}
                    value={message}
                    placeholder={`I want to know more about the ${car.brand} ${car.model}`}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                </label>
                {error ? <p className={styles.error}>{error}</p> : null}
                <button type="submit" className={styles.submit}>
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        ) : null}
      </div>
    </aside>
  );
}