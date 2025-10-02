import { Type } from 'class-transformer';
import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export enum SORT {
  DESC = 'DESC',
  ASC = 'ASC',
}

export class PaginationDto {
  @Min(1)
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  page = 1;

  @Min(1)
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  limit = 20;

  @IsString()
  @IsOptional()
  @Type(() => String)
  order = 'createdAt';

  @IsEnum(SORT)
  @IsString()
  @IsOptional()
  @Type(() => String)
  sort = SORT.DESC;
}
