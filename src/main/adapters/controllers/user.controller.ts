import { Controller, Post, Get, Patch, Body, Param, Inject, Req, UseGuards } from '@nestjs/common';
import { UserInput, USER_INPUT, CreateUserRequest, UpdateUserRequest } from '../../usecases/input/user.input';
import { FirebaseAuthGuard } from '../../frameworks/database/firebase-auth.guard';
import { UserPresenter } from '../presenters/user.presenter';

@Controller('users')
export class UserController {
  private readonly presenter = new UserPresenter();

  constructor(
    @Inject(USER_INPUT)
    private readonly userInput: UserInput,
  ) {}

  @Post('create')
  async createUser(@Body() body: CreateUserRequest) {
    const result = await this.userInput.createUser(body);
    return this.presenter.presentMessage(result.message);
  }

  @Get('profile/:uid')
  @UseGuards(FirebaseAuthGuard)
  async getUserProfile(@Param('uid') uid: string) {
    const user = await this.userInput.getUserProfile(uid);
    if (!user) return this.presenter.presentError('Usuario no encontrado');
    return this.presenter.presentProfile(user);
  }

  @Patch('profile')
  @UseGuards(FirebaseAuthGuard)
  async updateUserProfile(@Req() req, @Body() body: UpdateUserRequest) {
    const result = await this.userInput.updateUserProfile(req.user.uid, body);
    return this.presenter.presentMessage(result.message);
  }

  @Post('reset-password')
  async resetPassword(@Body() body: { email: string }) {
    const result = await this.userInput.sendPasswordReset(body.email);
    return this.presenter.presentMessage(result.message);
  }

  @Post('fcm-token')
  @UseGuards(FirebaseAuthGuard)
  async saveFcmToken(@Req() req, @Body('fcmToken') fcmToken: string) {
    const result = await this.userInput.saveFcmToken(req.user.uid, fcmToken);
    return this.presenter.presentMessage(result.message);
  }
}