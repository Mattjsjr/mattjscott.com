/** A note about text that still needs writing. */
export interface Placeholder {
  readonly todo: string;
}

/** Text on the page: either finished, or a note about what's missing. */
export type Copy = string | Placeholder;

export const todo = (note: string): Placeholder => ({ todo: note });

export const isWritten = (copy: Copy): copy is string => typeof copy === 'string';

/** Placeholders show while developing and are left out of production builds. */
export const isVisible = (copy: Copy): boolean => isWritten(copy) || import.meta.env.DEV;
