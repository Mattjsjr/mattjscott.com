import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { todo } from '@/content/copy';
import { ContactForm } from './ContactForm';
import { sendMessage } from './sendMessage';

// The network call is replaced, so tests never send real email.
vi.mock('./sendMessage');
const sendMessageMock = vi.mocked(sendMessage);

const linkedinUrl = 'https://www.linkedin.com/in/example';

async function fillIn() {
  await userEvent.type(screen.getByLabelText('Your name'), 'Ana');
  await userEvent.type(screen.getByLabelText('Your email'), 'ana@example.com');
  await userEvent.type(screen.getByLabelText('Message'), 'Hello!');
}
const submit = () => userEvent.click(screen.getByRole('button'));

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetAllMocks();
});

describe('ContactForm', () => {
  it('sends what was typed, then says so and takes focus', async () => {
    render(<ContactForm formKey="test-key" linkedinUrl={linkedinUrl} />);
    await fillIn();
    await submit();

    expect(sendMessageMock).toHaveBeenCalledWith('test-key', {
      name: 'Ana',
      email: 'ana@example.com',
      message: 'Hello!',
      botcheck: false,
    });
    const heading = await screen.findByRole('heading', { name: 'Message sent' });
    expect(heading.parentElement).toHaveFocus();
  });

  it('keeps the text and offers another way when sending fails', async () => {
    sendMessageMock.mockRejectedValueOnce(new Error('offline'));
    render(<ContactForm formKey="test-key" linkedinUrl={linkedinUrl} />);
    await fillIn();
    await submit();

    expect(await screen.findByRole('alert')).toHaveTextContent("didn't send");
    expect(screen.getByLabelText('Message')).toHaveValue('Hello!');
    expect(screen.getByRole('link')).toHaveAttribute('href', linkedinUrl);
  });

  it('sends once, however many times the button is pressed', async () => {
    sendMessageMock.mockReturnValue(new Promise(() => {})); // never finishes
    render(<ContactForm formKey="test-key" linkedinUrl={linkedinUrl} />);
    await fillIn();
    await submit();
    await submit();
    expect(sendMessageMock).toHaveBeenCalledTimes(1);
  });

  it("doesn't send a form with missing or invalid fields", async () => {
    render(<ContactForm formKey="test-key" linkedinUrl={linkedinUrl} />);
    await userEvent.type(screen.getByLabelText('Your email'), 'not-an-email');
    await submit();
    expect(sendMessageMock).not.toHaveBeenCalled();
  });

  it('is left out of production until there is an access key', () => {
    vi.stubEnv('DEV', false);
    const { container } = render(<ContactForm formKey={todo('a key')} linkedinUrl={linkedinUrl} />);
    expect(container).toBeEmptyDOMElement();
  });
});
