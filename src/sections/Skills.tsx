import { SectionHeading } from '@/components/SectionHeading';
import { skillGroups } from '@/content/content';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <section id="skills">
      <SectionHeading>Skills</SectionHeading>
      <dl className={styles.list}>
        {skillGroups.map(({ name, skills }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
