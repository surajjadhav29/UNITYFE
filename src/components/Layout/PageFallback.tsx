import styles from './PageFallback.module.css';

/** Minimal shell while lazy routes load — matches site background, no layout shift. */
export function PageFallback() {
  return <div className={styles.shell} aria-hidden="true" />;
}