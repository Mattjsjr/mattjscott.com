import campArt from '@/assets/scenery/camp.svg';
import lakesideArt from '@/assets/scenery/lakeside.svg';

/** A flat surface in a drawing that a stick figure can stand on. */
export interface Ledge {
  name: string;
  /** Position of its left end, and its length, in the drawing's own units. */
  x: number;
  y: number;
  width: number;
}

interface BackdropScene {
  src: string;
  width: number;
  height: number;
  ledges: readonly Ledge[];
}

export const backdrops = {
  camp: {
    src: campArt,
    width: 1440,
    height: 1000,
    ledges: [
      { name: 'tent', x: 578, y: 816, width: 30 },
      { name: 'log', x: 776, y: 918, width: 112 },
      { name: 'ground', x: 0, y: 938, width: 1440 },
    ],
  },
  lakeside: {
    src: lakesideArt,
    width: 1440,
    height: 1300,
    ledges: [
      { name: 'boat', x: 92, y: 1111, width: 208 },
      { name: 'dock', x: 340, y: 1106, width: 316 },
      { name: 'mailbox', x: 826, y: 1000, width: 58 },
      { name: 'stone', x: 972, y: 1086, width: 64 },
      { name: 'stone', x: 1054, y: 1062, width: 52 },
      { name: 'stone', x: 1123, y: 1042, width: 42 },
      { name: 'stump', x: 1165, y: 1084, width: 80 },
      { name: 'ground', x: 690, y: 1124, width: 750 },
    ],
  },
} satisfies Record<string, BackdropScene>;

export type BackdropName = keyof typeof backdrops;
