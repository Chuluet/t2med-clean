import { User } from '../../entities/user.entity';

export interface CreateUserRequest {
  name: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  emergencyPhone?: string | null;
}

export interface UpdateUserRequest {
  email?: string;
  name?: string;
  lastName?: string;
  phone?: string;
  emergencyPhone?: string | null;
}

export interface UserInput {
  createUser(data: CreateUserRequest): Promise<{ message: string }>;
  getUserProfile(uid: string): Promise<User | null>;
  updateUserProfile(uid: string, data: UpdateUserRequest): Promise<{ message: string }>;
  sendPasswordReset(email: string): Promise<{ message: string; link: string }>;
  saveFcmToken(uid: string, fcmToken: string): Promise<{ message: string }>;
  getUserFcmToken(uid: string): Promise<string | null>;
}

export const USER_INPUT = 'USER_INPUT';