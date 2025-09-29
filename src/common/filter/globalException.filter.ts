import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { LoggerService } from '@/utilities/logger/logger.service';
import { Request, Response } from 'express';
import { ERROR_CODE } from '@/constants/enum/errorCode';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  constructor(private readonly logger: LoggerService) {
    this.logger.serviceName = GlobalExceptionFilter.name;
  }

  catch(exception: unknown, host: ArgumentsHost) {
    this.logger.error(exception);

    const context = host.switchToHttp();
    const request = context.getRequest<Request>();
    const response = context.getResponse<Response>();
    const traceId = request.headers['trace-id'];

    return response.status(HttpStatus.INTERNAL_SERVER_ERROR).send({
      error: ERROR_CODE.INTERNAL_SERVER_ERROR,
      status: HttpStatus[HttpStatus.INTERNAL_SERVER_ERROR],
      message: 'Something went wrong!',
      traceId,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
