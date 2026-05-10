import { Module } from '@nestjs/common';
import { FirebaseModule } from './main/frameworks/database/firebase.module';
import { UserModule } from './main/user.module';

@Module({
  imports: [FirebaseModule, UserModule],
})
export class AppModule {}