import type { Mock } from 'vitest';

import { API, Server, User } from './index';

describe('API', () => {
  let api: API;
  let server: Server;
  let postStub: Mock;
  let user: User;

  beforeEach(() => {
    server = new Server('https://api.example.test');
    api = new API(server);

    user = new User({
      name: 'Ana',
      lastName: 'García López',
      email: 'ana@example.com'
    });

    user.addPassword('MiClave123', 'MiClave123');

    postStub = vi.spyOn(server, 'post');
  });

  it('sends signup requests through Server and returns a User', async () => {
    const serverResponse = {
      id: 'user-123',
      name: 'Ana',
      lastName: 'García López',
      email: 'ana@example.com'
    };

    postStub.mockResolvedValue(serverResponse);

    const result = await api.signUp(user);

    expect(postStub).toHaveBeenCalledTimes(1);
    expect(postStub).toHaveBeenCalledWith('/sign-up', user);
    expect(result).toBeInstanceOf(User);
    expect(result).toMatchObject(serverResponse);
  });

  it('propagates errors returned by Server', async () => {
    const error = new Error('Request failed');

    postStub.mockRejectedValue(error);

    await expect(
      api.signUp(user)
    ).rejects.toBe(error);
  });
});
