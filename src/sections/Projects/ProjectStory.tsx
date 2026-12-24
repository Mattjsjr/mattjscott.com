import { CopyText } from '@/components/CopyText';
import { isVisible } from '@/content/copy';
import type { CardProject } from '@/content/types';
import styles from './ProjectStory.module.css';

interface ProjectStoryProps {
  story: CardProject['story'];
}

/**
 * <details> is the browser's own open/close element, so mouse, touch, keyboard
 * and screen readers all work without any state in React.
 */
export function ProjectStory({ story }: ProjectStoryProps) {
  const parts = [
    { label: 'The problem', copy: story.problem },
    { label: 'Key decisions', copy: story.decisions },
    { label: 'The result', copy: story.result },
  ].filter(({ copy }) => isVisible(copy));

  if (parts.length === 0) return null;

  return (
    <details className={styles.story}>
      <summary>How I built it</summary>
      <dl>
        {parts.map(({ label, copy }) => (
          <div key={label}>
            <dt>{label}</dt>
            <CopyText as="dd" copy={copy} />
          </div>
        ))}
      </dl>
    </details>
  );
}
