import { ERROR_CODE } from '@/constants/enum/errorCode';
import { BaseException } from './base.exception';
import { HttpStatus } from '@nestjs/common';

export class InternalServerException extends BaseException {
  constructor(message: string, errorCode?: ERROR_CODE | string) {
    super(message, HttpStatus.INTERNAL_SERVER_ERROR, errorCode);
  }
}
