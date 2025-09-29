import { LoggerService } from '@/utilities/logger/logger.service';
import {
  ArgumentsHost,
  Catch,
  ConflictException,
  ExceptionFilter,
} from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

@Catch(QueryFailedError)
export class QueryExceptionFilter implements ExceptionFilter {
  constructor(private readonly logger: LoggerService) {
    this.logger.serviceName = QueryExceptionFilter.name;
  }

  catch(exception: QueryFailedError, _host: ArgumentsHost) {
    this.logger.error(exception);
    throw new ConflictException(exception.message, exception.name);
  }
}
