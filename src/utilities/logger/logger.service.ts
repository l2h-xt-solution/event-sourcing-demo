/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Injectable,
  LoggerService as NestLoggerService,
  Scope,
} from '@nestjs/common';
import { Logger } from 'winston';

import { LoggerClient } from './logger.client';
import { TraceContextService } from './traceContext.service';

@Injectable({ scope: Scope.TRANSIENT })
export class LoggerService implements NestLoggerService {
  private logger: Logger;
  private _serviceName!: string;

  constructor(
    private readonly loggerClient: LoggerClient,
    private readonly traceContext: TraceContextService,
  ) {
    this.logger = this.loggerClient.getLogger();
  }

  set serviceName(name: string) {
    this._serviceName = name;
  }

  log(message: any, ...optionalParams: any[]): void {
    this.logger.info(message, {
      meta: optionalParams,
      serviceName: this._serviceName,
      traceId: this.traceContext.getTraceId(),
    });
  }

  error(message: any, ...optionalParams: any[]): void {
    this.logger.error(message, {
      meta: optionalParams,
      serviceName: this._serviceName,
      traceId: this.traceContext.getTraceId(),
    });
  }

  warn(message: any, ...optionalParams: any[]): void {
    this.logger.warn(message, {
      meta: optionalParams,
      serviceName: this._serviceName,
      traceId: this.traceContext.getTraceId(),
    });
  }

  debug(message: any, ...optionalParams: any[]): void {
    this.logger.debug(message, {
      meta: optionalParams,
      serviceName: this._serviceName,
      traceId: this.traceContext.getTraceId(),
    });
  }

  verbose(message: any, ...optionalParams: any[]): void {
    this.logger.verbose(message, {
      meta: optionalParams,
      serviceName: this._serviceName,
      traceId: this.traceContext.getTraceId(),
    });
  }
}
