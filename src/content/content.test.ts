import { describe, expect, it } from 'vitest';
import { contact, projects } from './content';

describe('content', () => {
  it('gives every project its own id, because ids become page anchors', () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('uses full https links, so none turn into broken relative ones', () => {
    const urls = projects.flatMap((project) => project.links.map((link) => link.url));
    for (const url of [...urls, contact.linkedin, contact.github]) {
      expect(url).toMatch(/^https:\/\//);
    }
  });

  it('leads with exactly one large project', () => {
    expect(projects[0]?.size).toBe('large');
    expect(projects.filter((project) => project.size === 'large')).toHaveLength(1);
  });
});
