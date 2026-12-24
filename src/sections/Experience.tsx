import { CopyText } from '@/components/CopyText';
import { SectionHeading } from '@/components/SectionHeading';
import { experience } from '@/content/content';
import { isVisible } from '@/content/copy';
import styles from './Experience.module.css';

export function Experience() {
  const entries = experience.filter((entry) => isVisible(entry.title));

  return (
    <section id="experience">
      <SectionHeading>Experience</SectionHeading>
      <ol className={styles.trail}>
        {entries.map(({ title, place, dates, detail }, index) => (
          <li key={index} className={styles.stop}>
            <CopyText as="h3" copy={title} />
            <p className={styles.meta}>
              <CopyText copy={place} />
              <CopyText copy={dates} />
            </p>
            {detail && <CopyText as="p" className={styles.detail} copy={detail} />}
          </li>
        ))}
      </ol>
    </section>
  );
}
