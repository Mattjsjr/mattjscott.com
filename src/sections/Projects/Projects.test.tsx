import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { todo } from '@/content/copy';
import type { Project } from '@/content/types';
import { Projects } from './Projects';

const cardProject: Project = {
  id: 'demo',
  size: 'large',
  title: 'Demo App',
  summary: 'Does a thing.',
  tech: ['TypeScript'],
  picture: { src: 'demo.svg', alt: 'A demo' },
  links: [{ label: 'Open the app', url: 'https://example.com' }],
  story: { problem: 'It was slow.', decisions: todo('decisions'), result: todo('result') },
};

const smallProject: Project = {
  id: 'tiny',
  size: 'small',
  title: 'Tiny Game',
  summary: 'A small one.',
  tech: ['CSS'],
  links: [{ label: 'Play it', url: 'https://example.com/play' }],
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('Projects', () => {
  it('shows what a project is and where to find it without any interaction', () => {
    render(<Projects projects={[cardProject]} />);
    expect(screen.getByRole('heading', { name: 'Demo App' })).toBeVisible();
    expect(screen.getByText('Does a thing.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Open the app: Demo App' })).toHaveAttribute(
      'href',
      'https://example.com',
    );
  });

  it('opens the story on click', async () => {
    render(<Projects projects={[cardProject]} />);
    expect(screen.getByText('It was slow.')).not.toBeVisible();
    await userEvent.click(screen.getByText('How I built it'));
    expect(screen.getByText('It was slow.')).toBeVisible();
  });

  it('leaves unfinished story parts out of production', () => {
    vi.stubEnv('DEV', false);
    render(<Projects projects={[cardProject]} />);
    expect(screen.getByText('The problem')).toBeInTheDocument();
    expect(screen.queryByText('Key decisions')).not.toBeInTheDocument();
  });

  it('gives small projects a line of text instead of a card', () => {
    render(<Projects projects={[smallProject]} />);
    expect(within(screen.getByRole('list')).queryByText('Tiny Game')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Play it: Tiny Game' })).toBeInTheDocument();
  });
});
