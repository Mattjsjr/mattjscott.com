import styles from './CalmModeToggle.module.css';
import { useCalmMode } from './useCalmMode';

/** Switched off for now, with a sign hanging from it that says so. */
export function CalmModeToggle() {
  const { isCalm, toggle } = useCalmMode();

  return (
    <div className={styles.closed}>
      <button
        className={styles.toggle}
        type="button"
        aria-label="Calm mode"
        aria-pressed={isCalm}
        aria-describedby="calm-mode-sign"
        disabled
        onClick={toggle}
      >
        <span className={styles.track} aria-hidden="true" />
        <span>
          Calm<span className={styles.extra}> mode</span>
        </span>
      </button>
      <span className={styles.sign} id="calm-mode-sign">
        Coming soon
      </span>
    </div>
  );
}
