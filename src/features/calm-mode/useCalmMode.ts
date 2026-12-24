import { useSyncExternalStore } from 'react';
import { calmModeStore } from './calmModeStore';

/** Re-renders the component whenever calm mode changes. */
export function useCalmMode() {
  const isCalm = useSyncExternalStore(calmModeStore.subscribe, calmModeStore.isCalm);
  return { isCalm, toggle: calmModeStore.toggle };
}
