import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Foto } from './entities/foto.entity.js';
import { PhotosController } from './photos.controller.js';
import { StorageModule } from '../storage/storage.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Foto]), StorageModule],
  controllers: [PhotosController],
})
export class PhotosModule {}
