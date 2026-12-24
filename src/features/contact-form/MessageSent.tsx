import { useEffect, useRef } from 'react';
import styles from './ContactForm.module.css';

/** Replaces the form, so it takes the focus the form had. Screen readers then read it out. */
export function MessageSent() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div className={styles.sent} ref={ref} tabIndex={-1} data-platform="card">
      <h3>Message sent</h3>
      <p>Thanks for reaching out. I'll reply to the email address you gave.</p>
    </div>
  );
}
