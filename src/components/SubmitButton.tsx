import styles from './Button.module.css';

interface SubmitButtonProps {
  label: string;
  isDisabled?: boolean;
}

/**
 * Uses aria-disabled, not disabled. A truly disabled button drops keyboard
 * focus, so someone tabbing would lose their place the moment they submit.
 * The form is responsible for ignoring extra submits.
 */
export function SubmitButton({ label, isDisabled = false }: SubmitButtonProps) {
  return (
    <button className={styles.button} type="submit" aria-disabled={isDisabled}>
      {label}
    </button>
  );
}
