import 'dotenv/config';
import { join } from 'path';
import { DataSource } from 'typeorm';
import { databaseConfiguration } from '@/config/database.config';

const { host, port, username, password, database } = databaseConfiguration();

export default new DataSource({
  type: 'mariadb',
  host,
  port,
  username,
  password,
  database,
  entities: [join(__dirname, './src/entities/**/*.entity.ts')],
  migrations: [join(__dirname, './migrations/*.ts')],
});
