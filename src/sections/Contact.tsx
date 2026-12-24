import { CopyText } from '@/components/CopyText';
import { Link } from '@/components/Link';
import { SectionHeading } from '@/components/SectionHeading';
import { contact } from '@/content/content';
import { type Copy, isVisible, isWritten } from '@/content/copy';
import styles from './Contact.module.css';

export function Contact() {
  const { email, resume, linkedin, github } = contact;

  return (
    <section id="contact">
      <SectionHeading>Contact</SectionHeading>
      <ul className={styles.list}>
        <ContactRow name="Email" value={email} href={`mailto:${email}`} />
        <ContactRow name="Résumé" value={resume} linkLabel="Open the PDF" />
        <ContactRow name="LinkedIn" value={linkedin} linkLabel="mattjsjr" />
        <ContactRow name="GitHub" value={github} linkLabel="Mattjsjr" />
      </ul>
    </section>
  );
}

interface ContactRowProps {
  name: string;
  value: Copy;
  /** Defaults to the value itself. */
  href?: string;
  linkLabel?: string;
}

function ContactRow({ name, value, href, linkLabel }: ContactRowProps) {
  if (!isVisible(value)) return null;

  return (
    <li className={styles.row}>
      <span className={styles.name}>{name}</span>
      {isWritten(value) ? (
        <Link href={href ?? value} label={linkLabel ?? value} />
      ) : (
        <CopyText copy={value} />
      )}
    </li>
  );
}
