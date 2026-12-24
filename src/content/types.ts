import type { Copy } from './copy';

export interface ProjectLink {
  label: string;
  url: string;
}

interface ProjectBase {
  id: string;
  title: string;
  summary: string;
  tech: readonly string[];
  /** The first link is the main one, so there is always at least one. */
  links: readonly [ProjectLink, ...ProjectLink[]];
}

/** Gets a card with a picture and a "How I built it" section. */
export interface CardProject extends ProjectBase {
  size: 'large' | 'normal';
  picture: { src: string; alt: string };
  /** A short .mp4 in public/. Replaces the picture and loads only on play. */
  videoSrc?: string;
  story: { problem: Copy; decisions: Copy; result: Copy };
}

/** Gets a single line of text. */
export interface SmallProject extends ProjectBase {
  size: 'small';
}

/** Checking `size` tells TypeScript which kind of project it has. */
export type Project = CardProject | SmallProject;

export interface ExperienceEntry {
  title: Copy;
  place: Copy;
  dates: Copy;
  detail?: Copy;
}

export interface SkillGroup {
  name: string;
  skills: readonly string[];
}

export interface Photo {
  src: string;
  alt: string;
  caption: Copy;
  /** Real pixel size, so the browser can reserve the space before it loads. */
  width: number;
  height: number;
}

export interface ContactDetails {
  email: Copy;
  /** Put the PDF in public/ and write its path here, e.g. "/matt-scott-resume.pdf". */
  resume: Copy;
  linkedin: string;
  github: string;
  /**
   * The Web3Forms access key that delivers contact form messages to an inbox.
   * It's public by design: all it can do is send mail to that inbox.
   */
  formKey: Copy;
}
