import { Module } from '@nestjs/common';
import { UserActivityController } from './userActivity.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserActivityEntity } from '@/entities/userActivities.entity';
import { UserActivityService } from './userActivity.service';
import { UserEventSourceModule } from '@/eventSource/user/userEventSource.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([UserActivityEntity]),
    UserEventSourceModule,
  ],
  controllers: [UserActivityController],
  providers: [UserActivityService],
  exports: [],
})
export class UserActivityModule {}
