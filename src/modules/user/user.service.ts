import { Injectable } from '@nestjs/common';
import { CreateUserPayload } from './dto/createUser.payload';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '@/entities/user.entity';
import { Repository } from 'typeorm';
import { MEMBER_TYPE } from '@/constants/enum/user';
import { genSalt, hash } from 'bcrypt';
import {
  UserCreatedCommand,
  UserCreatedCommandHandler,
} from '@/eventSource/user/commands/createUser.command';
import { BadRequestException } from '@/common/exception/badRequest.exception';
import { NotFoundException } from '@/common/exception/notFound.exception';
import { UpdateUserPayload } from './dto/updateUser.payload';
import {
  UserUpdatedCommand,
  UserUpdatedCommandHandler,
} from '@/eventSource/user/commands/updateUser.command';
import {
  UserDeletedCommand,
  UserDeletedCommandHandler,
} from '@/eventSource/user/commands/deleteUser.command';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly userCreatedCommandHandler: UserCreatedCommandHandler,
    private readonly userUpdatedCommandHandler: UserUpdatedCommandHandler,
    private readonly userDeletedCommandHandler: UserDeletedCommandHandler,
  ) {}

  async hashPassword(password: string) {
    const SALT_ROUND = 12;
    const salt = await genSalt(SALT_ROUND);

    return hash(password, salt);
  }

  async createUser(payload: CreateUserPayload) {
    const passwordHashed = await this.hashPassword(payload.password);
    const user = this.userRepository.create({
      username: payload.username,
      firstName: payload.firstName,
      middleName: payload.middleName,
      lastName: payload.lastName,
      phoneNumber: payload.phoneNumber,
      email: payload.email,
      dayOfBirth: new Date(payload.dayOfBirth),
      agentId: payload.agentId,
      password: passwordHashed,
      memberType: payload.agentId ? MEMBER_TYPE.CREDIT : MEMBER_TYPE.DEPOSIT,
      isTest: payload.isTest,
    });

    const isExistUser = await this.userRepository.count({
      where: {
        username: payload.username,
      },
    });

    if (isExistUser) {
      throw new BadRequestException('User is already exists');
    }

    await this.userRepository.save(user);

    await this.userCreatedCommandHandler.execute(new UserCreatedCommand(user));

    return user;
  }

  async getUserById(id: string) {
    const user = await this.userRepository.findOne({
      where: {
        id,
      },
    });

    if (!user) {
      throw new NotFoundException("User doesn't exists");
    }

    return user;
  }

  async updateUser(id: string, payload: UpdateUserPayload) {
    const user = await this.getUserById(id);
    const userUpdated = await this.userRepository.save({ ...user, ...payload });

    await this.userUpdatedCommandHandler.execute(
      new UserUpdatedCommand(userUpdated),
    );

    return userUpdated;
  }

  async deleteUser(id: string) {
    const user = await this.getUserById(id);

    const userDeleted = await this.userRepository.softRemove(user);

    await this.userDeletedCommandHandler.execute(
      new UserDeletedCommand(userDeleted),
    );
  }
}
