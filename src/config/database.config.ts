import { registerAs } from '@nestjs/config';

export interface IDatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

export const databaseConfiguration = (): IDatabaseConfig => ({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'bQ5UroNM9PqslBs',
  database: process.env.DB_NAME || 'gaming-88-user-web',
});

export const DatabaseConfig = registerAs('database', databaseConfiguration);
