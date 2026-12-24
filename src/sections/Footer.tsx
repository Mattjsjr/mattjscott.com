import styles from './Footer.module.css';

/** The ground at the bottom of the page. Whatever falls, lands here. */
export function Footer() {
  return (
    <footer className={styles.ground} data-platform="floor">
      <p>Matt Scott</p>
      <p>
        <a href="#top">Back to top</a>
      </p>
    </footer>
  );
}
