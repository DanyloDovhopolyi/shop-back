import { DataSource } from 'typeorm';
import { config } from 'dotenv';

config();

const isProduction = process.env.NODE_ENV === 'production';
const isTsNode =
  process.env.TS_NODE === 'true' || process.argv.includes('ts-node');

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'postgres',
  database: process.env.DATABASE_NAME || 'shop_db',
  entities:
    isProduction || !isTsNode
      ? ['dist/**/*.entity.js']
      : ['src/**/*.entity.ts'],
  migrations:
    isProduction || !isTsNode
      ? ['dist/src/database/migrations/*.js']
      : ['src/database/migrations/*.ts'],
  synchronize: false,
  logging: process.env.NODE_ENV === 'development',
});
