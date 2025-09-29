import { HttpStatus } from '@nestjs/common';
import { BaseException } from './base.exception';
import { ERROR_CODE } from '@/constants/enum/errorCode';

export class BadRequestException extends BaseException {
  constructor(message: string, errorCode?: ERROR_CODE | string) {
    super(message, HttpStatus.BAD_REQUEST, errorCode);
  }
}
