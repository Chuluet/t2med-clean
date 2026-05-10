export class User {
  readonly uid: string;
  readonly name: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone: string;
  readonly emergencyPhone?: string | null;
  readonly fcmToken?: string | null;
  readonly createdAt?: any;
  readonly updatedAt?: any;

  constructor(data: {
    uid: string;
    name: string;
    lastName: string;
    email: string;
    phone: string;
    emergencyPhone?: string | null;
    fcmToken?: string | null;
    createdAt?: any;
    updatedAt?: any;
  }) {
    if (!data.name?.trim())
      throw new Error('El nombre es obligatorio');
    if (!data.lastName?.trim())
      throw new Error('El apellido es obligatorio');

    const emailPattern = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!emailPattern.test(data.email))
      throw new Error('El formato del correo no es válido');

    const phonePattern = /^\+[1-9]\d{0,2}\d{10}$/;
    if (!phonePattern.test(data.phone))
      throw new Error('Número con prefijo internacional');

    if (data.emergencyPhone && !phonePattern.test(data.emergencyPhone))
      throw new Error('Teléfono de emergencia con prefijo internacional');

    this.uid = data.uid;
    this.name = data.name;
    this.lastName = data.lastName;
    this.email = data.email;
    this.phone = data.phone;
    this.emergencyPhone = data.emergencyPhone ?? null;
    this.fcmToken = data.fcmToken ?? null;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }

  static validatePassword(password: string): void {
    if (!password || password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password))
      throw new Error('Mínimo 8 caracteres, una mayúscula y un número');
  }
}