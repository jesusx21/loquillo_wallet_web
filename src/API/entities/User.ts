import { PasswordMismatchError } from './errors';
import type { UserSchema } from './schemas';
import type { UUID } from '@/utils/types';

export class User {
  readonly id?: UUID;
  readonly name: string;
  readonly lastName: string;
  readonly email: string;
  readonly createdAt?: Date;
  readonly updatedAt?: Date;
  password?: string;

  constructor(data: UserSchema) {
    this.id = data.id;
    this.name = data.name;
    this.lastName = data.lastName;
    this.email = data.email;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  addPassword(password: string, confirmPassword: string) {
    if (password !== confirmPassword) {
      throw new PasswordMismatchError();
    }

    this.password = password;
  }
}