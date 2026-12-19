import { Link } from 'react-router-dom';
import styles from './HomeBudgetStrip.module.css';

const BUDGETS = [
  { to: '/cars?budget=under-5', label: 'Under ₹5 lakh', hint: 'First car / city runabout' },
  { to: '/cars?budget=5-10', label: '₹5 – 10 lakh', hint: 'Popular family picks' },
  { to: '/cars?budget=10-15', label: '₹10 – 15 lakh', hint: 'SUVs & premium sedans' },
  { to: '/cars?budget=15-plus', label: '₹15 lakh+', hint: 'Low-km & automatics' },
] as const;

export function HomeBudgetStrip() {
  return (
    <section className={styles.section} aria-labelledby="home-budget-heading">
      <div className="container">
        <div className={styles.head}>
          <p className={styles.kicker}>Shop by budget</p>
          <h2 id="home-budget-heading">Cars for every pocket in Pune</h2>
        </div>
        <ul className={styles.grid}>
          {BUDGETS.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className={styles.card}>
                <span className={styles.label}>{item.label}</span>
                <span className={styles.hint}>{item.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}