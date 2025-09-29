import { Injectable } from '@nestjs/common';
import { CreateUserPayload } from './dto/createUser.payload';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '@/entities/user.entity';
import { Repository } from 'typeorm';
import { MEMBER_TYPE } from '@/constants/enum/user';
import { genSalt, hash } from 'bcrypt';
import { BadRequestException } from '@/common/exception/badRequest.exception';
import { CommandBus } from '@nestjs/cqrs';
import { UserCommand } from '../userActivity/user.command';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly commandBus: CommandBus,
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

    await this.commandBus.execute(new UserCommand(user, 'create', 'POST'));

    return user;
  }
}
