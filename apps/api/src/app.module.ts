import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { databaseConfig } from './config/database.config.js';
import { TenantsModule } from './tenants/tenants.module.js';
import { UsersModule } from './users/users.module.js';
import { ObrasModule } from './obras/obras.module.js';
import { AuthModule } from './auth/auth.module.js';
import { RDOModule } from './rdo/rdo.module.js';
import { EtapasModule } from './etapas/etapas.module.js';
import { FinanceiroModule } from './financeiro/financeiro.module.js';
import { StorageModule } from './storage/storage.module.js';
import { PhotosModule } from './photos/photos.module.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: databaseConfig,
    }),
    TenantsModule,
    UsersModule,
    ObrasModule,
    AuthModule,
    RDOModule,
    EtapasModule,
    FinanceiroModule,
    StorageModule,
    PhotosModule,
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
