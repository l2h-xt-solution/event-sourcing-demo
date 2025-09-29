import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { LoggerClient } from './logger.client';
import { LoggerService } from './logger.service';
import { TraceContextService } from './traceContext.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [LoggerClient, LoggerService, TraceContextService],
  exports: [LoggerService, TraceContextService],
})
export class LoggerModule {}
