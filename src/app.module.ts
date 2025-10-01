import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AppConfig } from './config/app.config';
import { DatabaseConfig } from './config/database.config';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { GlobalExceptionFilter } from './common/filter/globalException.filter';
import { HttpExceptionFilter } from './common/filter/httpException.filter';
import { QueryExceptionFilter } from './common/filter/queryException.filter';
import { LoggerModule } from './utilities/logger/logger.module';
import { ValidationPipe } from './common/pipe/validation.pipe';
import { TraceIdMiddleware } from './common/middleware/traceId.middleware';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceService } from './infrastructure/dataSource/dataSource.service';
import { DataSource } from 'typeorm';
import { addTransactionalDataSource } from 'typeorm-transactional';
import { UserModule } from './modules/user/user.module';
import { UserActivityModule } from './modules/userActivity/userActivity.module';
import { UserEventSourceModule } from './eventSource/user/userEventSource.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [AppConfig, DatabaseConfig],
    }),
    LoggerModule,
    TypeOrmModule.forRootAsync({
      useClass: DataSourceService,
      async dataSourceFactory(options) {
        if (!options) {
          throw new Error('Invalid options passed');
        }

        const dataSource = new DataSource(options);
        await dataSource.initialize();

        return addTransactionalDataSource(dataSource);
      },
    }),
    UserEventSourceModule,
    UserModule,
    UserActivityModule,
  ],
  controllers: [AppController],
  providers: [
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    { provide: APP_FILTER, useClass: QueryExceptionFilter },
    { provide: APP_PIPE, useClass: ValidationPipe },
    AppService,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(TraceIdMiddleware)
      .forRoutes({ path: '*path', method: RequestMethod.ALL });
  }
}
