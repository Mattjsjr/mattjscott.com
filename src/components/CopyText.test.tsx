import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { todo } from '@/content/copy';
import { CopyText } from './CopyText';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('CopyText', () => {
  it('shows a note for unfinished text while developing', () => {
    render(<CopyText copy={todo('your job title')} />);
    expect(screen.getByText('Add: your job title')).toBeInTheDocument();
  });

  it('renders nothing for unfinished text in production', () => {
    vi.stubEnv('DEV', false);
    const { container } = render(<CopyText copy={todo('your job title')} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('always shows finished text', () => {
    vi.stubEnv('DEV', false);
    render(<CopyText copy="Software Engineer" as="h3" />);
    expect(screen.getByRole('heading', { name: 'Software Engineer' })).toBeInTheDocument();
  });
});
