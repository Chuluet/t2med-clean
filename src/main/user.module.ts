import { Module } from '@nestjs/common';
import { UserController } from './adapters/controllers/user.controller';
import { UserInteractor } from './usecases/interactor/user.interactor';
import { UserGateway } from './frameworks/database/user.gateway';
import { USER_INPUT } from './usecases/input/user.input';
import { USER_REPOSITORY_OUTPUT } from './usecases/output/user-repository.output';

@Module({
  controllers: [UserController],
  providers: [
    {
      provide: USER_INPUT,
      useClass: UserInteractor,
    },
    {
      provide: USER_REPOSITORY_OUTPUT,
      useClass: UserGateway,
    },
  ],
})
export class UserModule {}