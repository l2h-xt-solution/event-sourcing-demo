import { LoggerService } from '@/utilities/logger/logger.service';
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';

import { isString } from 'class-validator';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter<HttpException> {
  constructor(private readonly logger: LoggerService) {
    this.logger.serviceName = HttpExceptionFilter.name;
  }

  catch(exception: HttpException, host: ArgumentsHost) {
    this.logger.error(exception);

    const context = host.switchToHttp();
    const request = context.getRequest<Request>();
    const response = context.getResponse<Response>();
    const traceId = request.headers['x-trace-id'];

    const exceptionResponse = exception.getResponse();
    const exceptionRes = isString(exceptionResponse)
      ? { message: exceptionResponse }
      : exceptionResponse;

    return response.status(exception.getStatus()).send({
      traceId,
      timestamp: new Date().toISOString(),
      path: request.url,
      ...exceptionRes,
    });
  }
}
