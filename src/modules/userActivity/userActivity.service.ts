import { NotFoundException } from '@/common/exception/notFound.exception';
import { UserActivityEntity } from '@/entities/userActivities.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UserActivityService {
  constructor(
    @InjectRepository(UserActivityEntity)
    private readonly repository: Repository<UserActivityEntity>,
  ) {}

  async getById(id: string) {
    const activity = await this.repository.findOne({
      where: {
        id,
      },
    });

    if (!activity) {
      throw new NotFoundException('not found activity');
    }

    return activity;
  }
}
