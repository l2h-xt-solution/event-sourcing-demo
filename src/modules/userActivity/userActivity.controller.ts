import { Controller, Get, Param } from '@nestjs/common';
import { UserActivityService } from './userActivity.service';

@Controller('user-activities')
export class UserActivityController {
  constructor(private readonly service: UserActivityService) {}

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.service.getActivityById(id);
  }
}
