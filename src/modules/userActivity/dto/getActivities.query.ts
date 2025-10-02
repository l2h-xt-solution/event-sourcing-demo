import { PaginationDto } from '@/constants/dto/paging.dto';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetActivitiesQuery extends PaginationDto {
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  userId: string;
}
