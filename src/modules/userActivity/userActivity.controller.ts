import { Controller, Get, Query } from '@nestjs/common';
import { UserActivityService } from './userActivity.service';
import { GetActivitiesQuery } from './dto/getActivities.query';

@Controller('user-activities')
export class UserActivityController {
  constructor(private readonly service: UserActivityService) {}

  @Get()
  async execute(@Query() query: GetActivitiesQuery) {
    return this.service.getAll(query);
  }
}
