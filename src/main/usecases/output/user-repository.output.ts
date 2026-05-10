import { User } from '../../entities/user.entity';

export interface UserRepositoryOutput {
  create(uid: string, data: Partial<User>): Promise<void>;
  findById(uid: string): Promise<User | null>;
  update(uid: string, data: Partial<User>): Promise<void>;
  saveFcmToken(uid: string, token: string): Promise<void>;
  getFcmToken(uid: string): Promise<string | null>;
}

export const USER_REPOSITORY_OUTPUT = 'USER_REPOSITORY_OUTPUT';