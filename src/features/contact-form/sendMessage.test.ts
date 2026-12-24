import { afterEach, describe, expect, it, vi } from 'vitest';
import { sendMessage } from './sendMessage';

const message = { name: 'Ana', email: 'ana@example.com', message: 'Hello!', botcheck: false };

function stubResponse(status: number, body: unknown) {
  const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(Response.json(body, { status }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('sendMessage', () => {
  it('posts the message as JSON with the access key', async () => {
    const fetchMock = stubResponse(200, { success: true });
    await sendMessage('test-key', message);

    const [url, options] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe('https://api.web3forms.com/submit');
    expect(JSON.parse(String(options?.body))).toMatchObject({
      access_key: 'test-key',
      name: 'Ana',
      email: 'ana@example.com',
      message: 'Hello!',
    });
  });

  it('throws when the service refuses the message', async () => {
    stubResponse(400, { success: false, message: 'Invalid access key' });
    await expect(sendMessage('bad-key', message)).rejects.toThrow('status 400');
  });

  it("throws when the service answers but didn't accept the message", async () => {
    stubResponse(200, { success: false });
    await expect(sendMessage('test-key', message)).rejects.toThrow('refused');
  });
});
