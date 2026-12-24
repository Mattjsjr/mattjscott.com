import { Link } from '@/components/Link';
import { Scenery } from '@/components/Scenery';
import { contact } from '@/content/content';
import { isWritten } from '@/content/copy';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} id="top">
      <Scenery scene="mountains" />
      <div className={styles.content}>
        <h1 className={styles.title}>
          <span data-platform="heading">Hi! I'm</span> <span data-platform="heading">Matt</span>
        </h1>
        <p className={styles.role}>
          I'm a software engineer focused on full-stack web development.
        </p>
        <p className={styles.school}>Bachelor's degree in Software Engineering, UVU</p>
        <div className={styles.actions}>
          <Link variant="button" href="#projects" label="See my projects" />
          {isWritten(contact.resume) && <Link href={contact.resume} label="Résumé" />}
          <Link href={contact.github} label="GitHub" />
          <Link href={contact.linkedin} label="LinkedIn" />
        </div>
      </div>
    </section>
  );
}
