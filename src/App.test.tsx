import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

afterEach(() => {
  window.location.hash = '';
});

describe('App', () => {
  it('has a section on the page for every menu link', () => {
    const { container } = render(<App />);
    const menuLinks = screen.getByRole('navigation').querySelectorAll('a');
    expect(menuLinks.length).toBeGreaterThan(0);
    for (const link of menuLinks) {
      expect(container.querySelector(link.hash)).not.toBeNull();
    }
  });

  it('keeps calm mode closed behind a "coming soon" sign', async () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Calm mode' });
    expect(toggle).toBeDisabled();
    expect(toggle).toHaveAccessibleDescription('Coming soon');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(document.documentElement.dataset.calm).toBe('off');
  });

  it('scrolls to the section in the address on first load', () => {
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView; // jsdom doesn't have it
    window.location.hash = '#experience';
    render(<App />);
    expect(scrollIntoView.mock.contexts).toEqual([document.getElementById('experience')]);
  });
});
