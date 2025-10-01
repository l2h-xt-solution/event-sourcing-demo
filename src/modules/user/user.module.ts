import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '@/entities/user.entity';
import { UserEventSourceModule } from '@/eventSource/user/userEventSource.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity]), UserEventSourceModule],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
