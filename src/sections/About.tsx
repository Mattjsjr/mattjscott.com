import { SectionHeading } from '@/components/SectionHeading';
import styles from './About.module.css';

export function About() {
  return (
    <section className={styles.section} id="about">
      <SectionHeading>About me</SectionHeading>
      <div className={styles.text}>
        <p>
          I got into programming because I felt like it's a STEM field where you can still be
          creative.
        </p>
        <p>
          Aside from programming, my hobbies are watching sports, golf, wiffle ball, guitar and
          traveling.
        </p>
      </div>
    </section>
  );
}
