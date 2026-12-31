import { UUID } from '@/utils/types';

export interface UserSchema {
  id?: UUID;
  name: string;
  lastName: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}