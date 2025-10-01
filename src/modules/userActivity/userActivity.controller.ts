import { Controller } from '@nestjs/common';
import { UserActivityService } from './userActivity.service';

@Controller('user-activities')
export class UserActivityController {
  constructor(private readonly service: UserActivityService) {}
}
