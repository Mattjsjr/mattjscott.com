import { Backdrop } from '@/components/Backdrop/Backdrop';
import { Scenery } from '@/components/Scenery';
import { SectionHeading } from '@/components/SectionHeading';
import { photos } from '@/content/content';
import styles from './About.module.css';
import { Photos } from './Photos';

export function About() {
  return (
    <section className={styles.section} id="about">
      <Backdrop scene="camp" />
      <Scenery scene="dusk" />
      <div className={styles.text}>
        <SectionHeading>About me</SectionHeading>
        <p>
          I got into programming because I felt like it's a STEM field where you can still be
          creative.
        </p>
        <p>
          Aside from programming, my hobbies are watching sports, golf, wiffle ball, guitar and
          traveling.
        </p>
      </div>
      <Photos photos={photos} />
    </section>
  );
}
