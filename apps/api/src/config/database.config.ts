import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { join } from 'path';

export const databaseConfig = (): TypeOrmModuleOptions => ({
  type: (process.env.DB_TYPE as 'sqlite' | 'postgres' | 'mysql') || 'sqlite',
  database: join(process.cwd(), 'database.sqlite'),
  autoLoadEntities: true,
  synchronize: true, // Use only in development!
  logging: true,
});
