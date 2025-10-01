import { Type } from 'class-transformer';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateUserPayload {
  @MaxLength(255)
  @IsString()
  @IsOptional()
  @Type(() => String)
  firstName?: string;

  @MaxLength(255)
  @IsString()
  @IsOptional()
  @Type(() => String)
  middleName?: string;

  @MaxLength(255)
  @IsString()
  @IsOptional()
  @Type(() => String)
  lastName?: string;
}
