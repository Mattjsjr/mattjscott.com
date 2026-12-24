import { CopyText } from '@/components/CopyText';
import { SectionHeading } from '@/components/SectionHeading';
import type { Photo } from '@/content/types';
import styles from './Photos.module.css';

interface PhotosProps {
  photos: readonly Photo[];
}

export function Photos({ photos }: PhotosProps) {
  if (photos.length === 0) return null;

  return (
    <section className={styles.section} id="photos">
      <SectionHeading>Photos</SectionHeading>
      <ul className={styles.list}>
        {photos.map(({ src, alt, caption, width, height }) => (
          <li key={src}>
            <figure className={styles.photo} data-platform="photo">
              <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading="lazy"
                draggable={false}
              />
              <CopyText as="figcaption" copy={caption} />
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
