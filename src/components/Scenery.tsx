import bluffArt from '@/assets/scenery/bluff.svg';
import duskArt from '@/assets/scenery/dusk.svg';
import mountainsArt from '@/assets/scenery/mountains.svg';
import treelineArt from '@/assets/scenery/treeline.svg';
import styles from './Scenery.module.css';

const scenes = {
  mountains: { src: mountainsArt, height: 480 },
  treeline: { src: treelineArt, height: 240 },
  dusk: { src: duskArt, height: 120 },
  bluff: { src: bluffArt, height: 120 },
};

interface SceneryProps {
  scene: keyof typeof scenes;
}

/** A full-width strip of landscape. Decoration only, so the alt text is empty. */
export function Scenery({ scene }: SceneryProps) {
  const { src, height } = scenes[scene];
  return (
    <img
      className={`${styles.scenery} ${styles[scene]}`}
      src={src}
      width={1440}
      height={height}
      alt=""
      draggable={false}
    />
  );
}
