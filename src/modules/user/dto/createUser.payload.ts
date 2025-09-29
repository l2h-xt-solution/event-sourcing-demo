import { Type } from 'class-transformer';
import {
  IsBooleanString,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateUserPayload {
  @MaxLength(255)
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  username: string;

  @MaxLength(255)
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  firstName: string;

  @MaxLength(255)
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  middleName: string;

  @MaxLength(255)
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  lastName: string;

  @MaxLength(255)
  @IsPhoneNumber()
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  phoneNumber: string;

  @MaxLength(255)
  @IsString()
  @IsOptional()
  @Type(() => String)
  email?: string;

  @MaxLength(255)
  @IsDateString()
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  dayOfBirth: string;

  @Matches(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,20}$/g)
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  password: string;

  @MaxLength(255)
  @IsString()
  @IsOptional()
  @Type(() => String)
  agentId?: string;

  @IsBooleanString()
  @IsOptional()
  @Type(() => Boolean)
  isTest?: boolean;
}
