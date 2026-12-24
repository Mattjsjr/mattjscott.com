import { type Copy, isVisible, isWritten } from '@/content/copy';
import styles from './CopyText.module.css';

interface CopyTextProps {
  copy: Copy;
  as?: 'p' | 'span' | 'h3' | 'dd' | 'figcaption';
  className?: string;
}

/** Renders finished text, a yellow note for unfinished text, or nothing in production. */
export function CopyText({ copy, as: Tag = 'span', className }: CopyTextProps) {
  if (!isVisible(copy)) return null;

  return (
    <Tag className={className}>
      {isWritten(copy) ? copy : <span className={styles.note}>Add: {copy.todo}</span>}
    </Tag>
  );
}
