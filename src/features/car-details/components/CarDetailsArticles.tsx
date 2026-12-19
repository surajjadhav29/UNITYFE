import { BUSINESS } from '../../../data/business';
import type { Car } from '../../../types/car.types';
import { formatINR, formatKilometres } from '../../../utils/format';
import { ownerLabel } from '../utils/ownerLabel';
import styles from '../../../pages/CarDetailsPage.module.css';

type CarDetailsArticlesProps = {
  car: Car;
  title: string;
};

export function CarDetailsArticles({ car, title }: CarDetailsArticlesProps) {
  const specs = [
    ['Year', String(car.year)],
    ['Colour', car.color],
    ['Fuel', car.fuelType],
    ['Transmission', car.transmission],
    ['Kilometres', formatKilometres(car.kilometres)],
    ['Owners', ownerLabel(car.owners)],
    ['Body type', car.bodyType],
    ['Location', car.location],
    ['Brand', car.brand],
    ['Model', car.model],
    ['Asking price', formatINR(car.price)],
  ] as const;

  const questions = [
    {
      q: `What is the asking price of this ${car.model}?`,
      a: `The sample listing shows ${formatINR(car.price)}.`,
    },
    {
      q: 'How many kilometres has it done?',
      a: `The listing shows ${formatKilometres(car.kilometres)}.`,
    },
    {
      q: 'Where can I see the car?',
      a: `The listing is marked ${car.location}. The showroom is at ${BUSINESS.address}, open ${BUSINESS.hours}.`,
    },
    {
      q: 'How do I ask about buying it?',
      a: `Use Buy this car to leave your name and mobile number, or call ${BUSINESS.phoneDisplay}.`,
    },
  ];

  return (
    <>
      <article className={styles.block}>
        <p className={styles.blockKicker}>Details</p>
        <h2>Specifications</h2>
        <dl className={styles.specs}>
          {specs.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </article>

      <article className={styles.block}>
        <p className={styles.blockKicker}>Overview</p>
        <h2>About this car</h2>
        <p>{car.description}</p>
        <p>
          {title} is a {car.color.toLowerCase()} {car.bodyType.toLowerCase()} with{' '}
          {car.fuelType.toLowerCase()} fuel and a {car.transmission.toLowerCase()} gearbox.
          The sample listing shows {ownerLabel(car.owners).toLowerCase()} and{' '}
          {formatKilometres(car.kilometres)}.
        </p>
      </article>

      <article className={styles.block}>
        <p className={styles.blockKicker}>Help</p>
        <h2>Questions about this car</h2>
        <div className={styles.faq}>
          {questions.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </article>
    </>
  );
}