import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  SerializeOptions,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserPayload } from './dto/createUser.payload';
import { Public } from '@/common/decorator/isPublic.decorator';
import { UserEntity } from '@/entities/user.entity';
import { UpdateUserPayload } from './dto/updateUser.payload';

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

  @UseInterceptors(ClassSerializerInterceptor)
  @SerializeOptions({ type: UserEntity })
  @Patch(':id')
  async updateUser(
    @Param('id') id: string,
    @Body() payload: UpdateUserPayload,
  ) {
    return this.userService.updateUser(id, payload);
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @SerializeOptions({ type: UserEntity })
  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return this.userService.getUserById(id);
  }

  @UseInterceptors(ClassSerializerInterceptor)
  @SerializeOptions({ type: UserEntity })
  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(id);
  }
}
