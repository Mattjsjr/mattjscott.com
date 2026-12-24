import { Link } from '@/components/Link';
import { SectionHeading } from '@/components/SectionHeading';
import type { Project } from '@/content/types';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

interface ProjectsProps {
  projects: readonly Project[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section className={styles.section} id="projects">
      <SectionHeading>Projects</SectionHeading>

      <ul className={styles.cards}>
        {projects.map(
          (project) =>
            project.size !== 'small' && <ProjectCard key={project.id} project={project} />,
        )}
      </ul>

      {projects.map(
        (project) =>
          project.size === 'small' && (
            <p key={project.id} className={styles.small} id={project.id}>
              <strong>{project.title}</strong>
              <span>{project.summary}</span>
              {project.links.map((link) => (
                <Link key={link.url} href={link.url} label={link.label} context={project.title} />
              ))}
            </p>
          ),
      )}
    </section>
  );
}
