import { registerAs } from '@nestjs/config';

export interface IAppConfig {
  nodeEnv: string;
  port: number;
  serviceName: string;
}

export const appConfiguration = (): IAppConfig => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3001,
  serviceName: process.env.SERVICE_NAME || '88-gaming-web-user-api',
});

export const AppConfig = registerAs('app', appConfiguration);
