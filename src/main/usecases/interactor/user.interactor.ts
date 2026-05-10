import { Injectable, Inject } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { User } from '../../entities/user.entity';
import { UserInput, CreateUserRequest, UpdateUserRequest } from '../input/user.input';
import { UserRepositoryOutput, USER_REPOSITORY_OUTPUT } from '../output/user-repository.output';

@Injectable()
export class UserInteractor implements UserInput {

  constructor(
    @Inject(USER_REPOSITORY_OUTPUT)
    private readonly userRepository: UserRepositoryOutput,
  ) {}

  async createUser(data: CreateUserRequest): Promise<{ message: string }> {
    User.validatePassword(data.password);

    const user = new User({
      uid: 'temp',
      name: data.name,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      emergencyPhone: data.emergencyPhone ?? null,
    });

    const userRecord = await admin.auth().createUser({
      email: user.email,
      password: data.password,
      displayName: `${user.name} ${user.lastName}`,
    });

    await this.userRepository.create(userRecord.uid, {
      name: user.name,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      emergencyPhone: user.emergencyPhone,
    });

    return { message: 'Usuario creado correctamente' };
  }

  async getUserProfile(uid: string): Promise<User | null> {
    return this.userRepository.findById(uid);
  }

  async updateUserProfile(uid: string, updateData: UpdateUserRequest): Promise<{ message: string }> {
    const userRecord = await admin.auth().getUser(uid);
    const authUpdate: any = {};

    if (updateData.email && updateData.email !== userRecord.email)
      authUpdate.email = updateData.email;

    if (updateData.name !== undefined || updateData.lastName !== undefined) {
      const newName = updateData.name ?? userRecord.displayName?.split(' ')[0] ?? '';
      const newLastName = updateData.lastName ?? userRecord.displayName?.split(' ').slice(1).join(' ') ?? '';
      authUpdate.displayName = `${newName} ${newLastName}`.trim();
    }

    if (Object.keys(authUpdate).length > 0)
      await admin.auth().updateUser(uid, authUpdate);

    await this.userRepository.update(uid, updateData);
    return { message: 'Perfil actualizado correctamente' };
  }

  async sendPasswordReset(email: string): Promise<{ message: string; link: string }> {
    const link = await admin.auth().generatePasswordResetLink(email);
    return { message: 'Se ha enviado el correo de recuperación', link };
  }

  async saveFcmToken(uid: string, fcmToken: string): Promise<{ message: string }> {
    await this.userRepository.saveFcmToken(uid, fcmToken);
    return { message: 'Token registrado correctamente' };
  }

  async getUserFcmToken(uid: string): Promise<string | null> {
    return this.userRepository.getFcmToken(uid);
  }
}