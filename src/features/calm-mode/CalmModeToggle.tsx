import styles from './CalmModeToggle.module.css';
import { useCalmMode } from './useCalmMode';

export function CalmModeToggle() {
  const { isCalm, toggle } = useCalmMode();

  return (
    <button
      className={styles.toggle}
      type="button"
      aria-label="Calm mode"
      aria-pressed={isCalm}
      onClick={toggle}
    >
      <span className={styles.track} aria-hidden="true" />
      <span>
        Calm<span className={styles.extra}> mode</span>
      </span>
    </button>
  );
}
