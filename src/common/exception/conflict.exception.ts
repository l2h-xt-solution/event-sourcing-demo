import { ERROR_CODE } from '@/constants/enum/errorCode';
import { BaseException } from './base.exception';
import { HttpStatus } from '@nestjs/common';

export class ConflictException extends BaseException {
  constructor(message: string, errorCode?: ERROR_CODE | string) {
    super(message, HttpStatus.CONFLICT, errorCode);
  }
}
