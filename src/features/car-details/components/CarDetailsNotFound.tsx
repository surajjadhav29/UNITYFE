import { Link } from 'react-router-dom';
import { usePageMeta } from '../../../seo/usePageMeta';
import styles from '../../../pages/CarDetailsPage.module.css';

export function CarDetailsNotFound() {
  usePageMeta({
    noIndex: true,
    title: 'Car not found',
    description: 'This used car listing is not available on Unity Auto Solution.',
    path: '/buy',
  });
  return (
    <section className={styles.missing}>
      <div className="container">
        <h1>Car not found</h1>
        <p>This listing is not in the sample catalogue.</p>
        <p>
          <Link to="/cars">Back to browse</Link>
        </p>
      </div>
    </section>
  );
}