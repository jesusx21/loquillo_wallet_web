import { Server } from './Server';
import { User } from './entities';

export class API {
  constructor(private server: Server) {}

  async signUp(user: User) {
    const result = await this.server.post('/sign-up', user);

    return new User(result);
  }
}