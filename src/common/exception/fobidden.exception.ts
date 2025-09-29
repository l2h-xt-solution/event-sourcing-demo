import { ERROR_CODE } from '@/constants/enum/errorCode';
import { BaseException } from './base.exception';
import { HttpStatus } from '@nestjs/common';

export class ForbiddenException extends BaseException {
  constructor(message: string, errorCode?: ERROR_CODE | string) {
    super(message, HttpStatus.FORBIDDEN, errorCode);
  }
}
