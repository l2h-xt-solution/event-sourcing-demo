import { UserActivityEntity } from '@/entities/userActivities.entity';
import { IQueryHandler, Query, QueryHandler } from '@nestjs/cqrs';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

export class GetUserActivity extends Query<UserActivityEntity> {
  constructor(public activityId: string) {
    super();
  }
}

@QueryHandler(GetUserActivity)
export class GetUserActivityHandler implements IQueryHandler<GetUserActivity> {
  constructor(
    @InjectRepository(UserActivityEntity)
    private readonly repository: Repository<UserActivityEntity>,
  ) {}

  async execute(query: GetUserActivity) {
    const activity = await this.repository.findOne({
      where: {
        id: query.activityId,
      },
    });

    if (!activity) {
      throw Error('error');
    }

    return activity;
  }
}
