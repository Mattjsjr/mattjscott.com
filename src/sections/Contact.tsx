import { Backdrop } from '@/components/Backdrop/Backdrop';
import { CopyText } from '@/components/CopyText';
import { Link } from '@/components/Link';
import { Scenery } from '@/components/Scenery';
import { SectionHeading } from '@/components/SectionHeading';
import { contact } from '@/content/content';
import { type Copy, isVisible, isWritten } from '@/content/copy';
import { ContactForm } from '@/features/contact-form/ContactForm';
import styles from './Contact.module.css';

export function Contact() {
  const { email, resume, linkedin, github, formKey } = contact;

  return (
    <section className={styles.section} id="contact">
      <Backdrop scene="lakeside" />
      <Scenery scene="bluff" />
      <div className={styles.columns}>
        <div>
          <SectionHeading>Contact me</SectionHeading>
          <ul className={styles.list}>
            <ContactRow name="Email" value={email} href={`mailto:${email}`} />
            <ContactRow name="Résumé" value={resume} linkLabel="Open the PDF" />
            <ContactRow name="LinkedIn" value={linkedin} linkLabel="mattjsjr" />
            <ContactRow name="GitHub" value={github} linkLabel="Mattjsjr" />
          </ul>
        </div>
        <ContactForm formKey={formKey} linkedinUrl={linkedin} />
      </div>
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
