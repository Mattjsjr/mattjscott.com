/**
 * Decides whether things on the page are allowed to move.
 *
 * It lives outside React because two very different readers need it: React
 * components, and the stick figure animation loop, which won't be React.
 *
 * The visitor's own choice wins. Until they make one, it follows their
 * device's "reduce motion" setting.
 */
export interface CalmModeStore {
  isCalm: () => boolean;
  toggle: () => void;
  /** Calls the listener after every change. Returns a function that stops it. */
  subscribe: (listener: () => void) => () => void;
}

const STORAGE_KEY = 'calm-mode';

export function createCalmModeStore(
  getStorage: () => Pick<Storage, 'getItem' | 'setItem'>,
  reducedMotion: Pick<MediaQueryList, 'matches' | 'addEventListener'>,
): CalmModeStore {
  const listeners = new Set<() => void>();
  let choice = readChoice();

  // Storage can throw (private windows, blocked cookies). Calm mode still has
  // to work then, just without being remembered.
  function readChoice(): boolean | null {
    try {
      const saved = getStorage().getItem(STORAGE_KEY);
      return saved === null ? null : saved === 'on';
    } catch {
      return null;
    }
  }

  function saveChoice(calm: boolean) {
    try {
      getStorage().setItem(STORAGE_KEY, calm ? 'on' : 'off');
    } catch {
      // Not remembered for next time, which is fine.
    }
  }

  const notify = () => listeners.forEach((listener) => listener());
  const isCalm = () => choice ?? reducedMotion.matches;

  reducedMotion.addEventListener('change', () => {
    if (choice === null) notify();
  });

  return {
    isCalm,
    toggle() {
      choice = !isCalm();
      saveChoice(choice);
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

// While the toggle is marked "coming soon", saved choices are ignored: a visitor
// who made one earlier would have no way to change it. Pass
// `() => window.localStorage` again when the toggle comes back.
const noStorage = { getItem: () => null, setItem: () => {} };

export const calmModeStore = createCalmModeStore(
  () => noStorage,
  window.matchMedia('(prefers-reduced-motion: reduce)'),
);
