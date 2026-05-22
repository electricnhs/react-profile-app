// src/components/Footer.jsx
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.brand}>KM Profile App</span>
          <span className={styles.sep}>·</span>
          <span className={styles.tech}>React + Vite + PostgreSQL</span>
        </div>
        <div className={styles.right}>
          <span className={styles.copy}>
            <span className={styles.accent}>&lt;/&gt;</span> with ❤️ — {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
}
