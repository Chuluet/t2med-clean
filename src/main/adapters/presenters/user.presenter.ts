import { User } from '../../entities/user.entity';

export interface UserProfileViewModel {
  uid: string;
  name: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  emergencyPhone?: string | null;
  fcmToken?: string | null;
}

export interface UserMessageViewModel {
  success: boolean;
  message: string;
}

export class UserPresenter {

  presentProfile(user: User): UserProfileViewModel {
    return {
      uid: user.uid,
      name: user.name,
      lastName: user.lastName,
      fullName: `${user.name} ${user.lastName}`.trim(),
      email: user.email,
      phone: user.phone,
      emergencyPhone: user.emergencyPhone ?? null,
      fcmToken: user.fcmToken ?? null,
    };
  }

  presentMessage(message: string): UserMessageViewModel {
    return {
      success: true,
      message,
    };
  }

  presentError(message: string): UserMessageViewModel {
    return {
      success: false,
      message,
    };
  }
}