import { join } from 'path';

import { Inject, Injectable } from '@nestjs/common';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { DatabaseConfig, IDatabaseConfig } from '@/config/database.config';
import { AppConfig, IAppConfig } from '@/config/app.config';

@Injectable()
export class DataSourceService implements TypeOrmOptionsFactory {
  constructor(
    @Inject(DatabaseConfig.KEY)
    private readonly databaseConfig: IDatabaseConfig,
    @Inject(AppConfig.KEY) private readonly appConfig: IAppConfig,
  ) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    const { host, port, username, password, database } = this.databaseConfig;
    return {
      type: 'mariadb',
      host,
      port,
      username,
      password,
      database,
      entities: [join(__dirname, '../../entities/**/*.entity.{ts,js}')],
      logging: this.appConfig.nodeEnv === 'development',
    };
  }
}
