import { Module } from '@nestjs/common';
import { UserActivityController } from './userActivity.controller';
import { UserCommandHandler } from './user.command';
import { GetUserActivityHandler } from './user.query';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserActivityEntity } from '@/entities/userActivities.entity';
import { UserActivityService } from './userActivity.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserActivityEntity])],
  controllers: [UserActivityController],
  providers: [UserCommandHandler, GetUserActivityHandler, UserActivityService],
  exports: [],
})
export class UserActivityModule {}
