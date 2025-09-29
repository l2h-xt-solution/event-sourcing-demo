import { UserActivityEntity } from '@/entities/userActivities.entity';
import { Injectable } from '@nestjs/common';
import { QueryBus } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UserActivityService {
  constructor(
    @InjectRepository(UserActivityEntity)
    private readonly repository: Repository<UserActivityEntity>,
    private readonly queryBus: QueryBus,
  ) {}

  async getActivityById(id: string) {
    const activity = this.queryBus.execute(id);

    return activity;
  }
}
