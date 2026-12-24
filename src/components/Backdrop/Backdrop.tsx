import styles from './Backdrop.module.css';
import { type BackdropName, backdrops } from './backdrops';

interface BackdropProps {
  scene: BackdropName;
}

const percent = (part: number, whole: number) => `${(part / whole) * 100}%`;

/**
 * A landscape that fills the back of a section, anchored to the bottom.
 *
 * Each ledge is an invisible element placed in percentages, so it stays on top
 * of the thing it belongs to however the drawing is scaled or cropped. Stage 3
 * finds them the same way as headings and cards, through data-platform.
 */
export function Backdrop({ scene }: BackdropProps) {
  const { src, width, height, ledges } = backdrops[scene];

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <img src={src} width={width} height={height} alt="" draggable={false} />
      {ledges.map(({ name, x, y, width: length }) => (
        <span
          key={`${name}-${x}`}
          className={styles.ledge}
          data-platform={name}
          style={{
            left: percent(x, width),
            top: percent(y, height),
            width: percent(length, width),
          }}
        />
      ))}
    </div>
  );
}
