import { ERROR_CODE } from '@/constants/enum/errorCode';
import {
  Injectable,
  ValidationPipe as NestValidationPipe,
} from '@nestjs/common';
import { BadRequestException } from '../exception/badRequest.exception';

@Injectable()
export class ValidationPipe extends NestValidationPipe {
  constructor() {
    super({
      transform: true,
      whitelist: true,
      stopAtFirstError: true,
      exceptionFactory: (errors) => {
        const firstError = errors[0];
        const messages = Object.values(firstError.constraints || {})[0];
        throw new BadRequestException(messages, ERROR_CODE.VALIDATION_FAILED);
      },
    });
  }
}
