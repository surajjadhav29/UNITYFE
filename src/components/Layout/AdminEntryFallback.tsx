import styles from './AdminEntryFallback.module.css';

/** Shown while the small admin login chunk loads (not the full CRM). */
export function AdminEntryFallback() {
  return (
    <div className={styles.shell} aria-busy="true" aria-live="polite">
      <p className={styles.text}>Opening login…</p>
    </div>
  );
}