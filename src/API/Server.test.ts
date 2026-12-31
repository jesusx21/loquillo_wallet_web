import type { Mock } from 'vitest';

import { ErrorCodes, ErrorMessages } from './errors';
import { Server, HTTPError } from './Server';

function jsonResponse(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

describe('Server', () => {
  let fetchMock: Mock;
  let server: Server;

  beforeEach(() => {
    fetchMock = vi.fn();

    vi.stubGlobal('fetch', fetchMock);
    server = new Server('https://api.example.test');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sends GET requests with encoded query parameters', async () => {
    const responseData = { wallets: [] };

    fetchMock.mockResolvedValue(jsonResponse(responseData));

    await expect(
      server.get('/wallets', { page: 2, search: 'Ana López' })
    ).resolves.toEqual(responseData);

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.test/api/v1/wallets?page=2&search=Ana+L%C3%B3pez',
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: null
      }
    );
  });

  it('sends POST requests with a JSON payload', async () => {
    const payload = { name: 'Ana' };
    const responseData = { id: 'user-123' };

    fetchMock.mockResolvedValue(jsonResponse(responseData));

    await expect(
      server.post('/users', payload)
    ).resolves.toEqual(responseData);

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.test/api/v1/users',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    );
  });

  it('returns a localized HTTPError for unsuccessful responses', async () => {
    fetchMock.mockResolvedValue(jsonResponse({ code: 'EMAIL_ALREADY_USED' }, 409));

    const error = await server
      .post('/sign-up', {})
      .catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(HTTPError);
    expect(error).toHaveProperty('code', ErrorCodes.EmailAlreadyUsed);
    expect(error).toHaveProperty(
      'message',
      ErrorMessages[ErrorCodes.EmailAlreadyUsed]
    );
  });

  it('wraps network failures in an HTTPError', async () => {
    fetchMock.mockRejectedValue(new Error('Network failed'));

    const error = await server
      .get('/wallets')
      .catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(HTTPError);
    expect(error).toHaveProperty('code', ErrorCodes.ServerError);
    expect(error).toHaveProperty(
      'message',
      ErrorMessages[ErrorCodes.ServerError]
    );
  });
});
