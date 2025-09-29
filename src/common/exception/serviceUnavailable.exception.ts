import { ERROR_CODE } from '@/constants/enum/errorCode';
import { BaseException } from './base.exception';
import { HttpStatus } from '@nestjs/common';

export class ServiceUnavailableException extends BaseException {
  constructor(message: string, errorCode?: ERROR_CODE | string) {
    super(message, HttpStatus.SERVICE_UNAVAILABLE, errorCode);
  }
}
