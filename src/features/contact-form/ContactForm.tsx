import { type SubmitEventHandler, useState } from 'react';
import { CopyText } from '@/components/CopyText';
import { Link } from '@/components/Link';
import { SubmitButton } from '@/components/SubmitButton';
import { type Copy, isVisible, isWritten } from '@/content/copy';
import styles from './ContactForm.module.css';
import { MessageSent } from './MessageSent';
import { sendMessage } from './sendMessage';

/** One value instead of several booleans, so it can't be "sending" and "failed" at once. */
type Status = 'idle' | 'sending' | 'sent' | 'failed';

interface ContactFormProps {
  formKey: Copy;
  /** Offered as another way to get in touch if sending fails. */
  linkedinUrl: string;
}

export function ContactForm({ formKey, linkedinUrl }: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const canSend = isWritten(formKey) && status !== 'sending';

  if (!isVisible(formKey)) return null;
  if (status === 'sent') return <MessageSent />;

  // The browser checks the required fields and the email format first, so this
  // only runs once they're filled in.
  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();
    if (!canSend) return;

    const fields = new FormData(event.currentTarget);
    const text = (name: string) => String(fields.get(name) ?? '').trim();

    setStatus('sending');
    try {
      await sendMessage(formKey, {
        name: text('name'),
        email: text('email'),
        message: text('message'),
        botcheck: fields.has('botcheck'),
      });
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} data-platform="card">
      <label className={styles.field}>
        Your name
        <input name="name" autoComplete="name" maxLength={100} required />
      </label>
      <label className={styles.field}>
        Your email
        <input name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label className={styles.field}>
        Message
        <textarea name="message" rows={5} maxLength={5000} required />
      </label>
      <input className={styles.botcheck} type="checkbox" name="botcheck" aria-label="Leave empty" />

      {status === 'failed' && (
        <p className={styles.error} role="alert">
          Your message didn't send. Everything you typed is still here, so please try again, or{' '}
          <Link href={linkedinUrl} label="message me on LinkedIn" />.
        </p>
      )}

      <div className={styles.actions}>
        <SubmitButton
          label={status === 'sending' ? 'Sending…' : 'Send message'}
          isDisabled={!canSend}
        />
        {!isWritten(formKey) && <CopyText copy={formKey} />}
      </div>
    </form>
  );
}
