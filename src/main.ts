import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { AppConfig, IAppConfig } from './config/app.config';
import { VersioningType } from '@nestjs/common';
import { initializeTransactionalContext } from 'typeorm-transactional';

async function bootstrap(): Promise<void> {
  initializeTransactionalContext();

  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });
  app.enableShutdownHooks();

  const config = app.get<IAppConfig>(AppConfig.KEY);

  const PORT = config.port;
  await app.listen(PORT);
}

void bootstrap();
