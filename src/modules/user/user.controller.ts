import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Post,
  SerializeOptions,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserPayload } from './dto/createUser.payload';
import { Public } from '@/common/decorator/isPublic.decorator';
import { UserEntity } from '@/entities/user.entity';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Public()
  @UseInterceptors(ClassSerializerInterceptor)
  @SerializeOptions({ type: UserEntity })
  @Post('')
  async createUser(@Body() payload: CreateUserPayload) {
    return this.userService.createUser(payload);
  }
}
