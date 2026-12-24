const ENDPOINT = 'https://api.web3forms.com/submit';
const TIMEOUT_MS = 15_000;

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  /** A checkbox people can't see. If it's ticked, a bot filled in the form. */
  botcheck: boolean;
}

const isSuccess = (body: unknown): boolean =>
  typeof body === 'object' && body !== null && 'success' in body && body.success === true;

/**
 * Emails a message to the owner of the access key.
 * Throws if it wasn't delivered, whether that's the network or the service.
 */
export async function sendMessage(
  accessKey: string,
  { name, email, message, botcheck }: ContactMessage,
): Promise<void> {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: accessKey,
      from_name: 'mattjscott.com',
      subject: `Portfolio message from ${name}`,
      name,
      email,
      message,
      ...(botcheck && { botcheck }),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  const body: unknown = await response.json();
  if (!response.ok || !isSuccess(body)) {
    throw new Error(`The form service refused the message (status ${response.status})`);
  }
}
