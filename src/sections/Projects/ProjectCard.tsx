import { Link } from '@/components/Link';
import type { CardProject } from '@/content/types';
import styles from './ProjectCard.module.css';
import { ProjectStory } from './ProjectStory';

interface ProjectCardProps {
  project: CardProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { id, size, title, summary, tech, links, story } = project;

  return (
    <li className={styles.card} id={id} data-size={size} data-platform="card">
      <ProjectMedia project={project} />
      <div className={styles.body}>
        <h3>{title}</h3>
        <p className={styles.summary}>{summary}</p>
        <ul className={styles.tech} aria-label="Built with">
          {tech.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className={styles.links}>
          {links.map((link, index) => (
            <Link
              key={link.url}
              variant={index === 0 ? 'button' : 'text'}
              href={link.url}
              label={link.label}
              context={title}
            />
          ))}
        </div>
        <ProjectStory story={story} />
      </div>
    </li>
  );
}

function ProjectMedia({ project: { title, picture, videoSrc } }: ProjectCardProps) {
  if (videoSrc) {
    return (
      <video
        className={styles.media}
        src={videoSrc}
        poster={picture.src}
        controls
        muted
        playsInline
        preload="none" // costs no bandwidth until someone presses play
        aria-label={`${title} demo video`}
      />
    );
  }

  return (
    <img
      className={styles.media}
      src={picture.src}
      alt={picture.alt}
      width={800}
      height={500}
      draggable={false}
    />
  );
}
