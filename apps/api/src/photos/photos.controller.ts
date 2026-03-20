import {
  Controller,
  Post,
  Get,
  Param,
  UseInterceptors,
  UploadedFile,
  Body,
  UseGuards,
  Delete,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Foto } from './entities/foto.entity.js';
import { StorageService } from '../storage/storage.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

interface CreatePhotoDto {
  caption?: string;
  date?: string | Date;
  latitude?: number;
  longitude?: number;
  etapa_id?: string;
}

@Controller('obras/:obraId/photos')
@UseGuards(JwtAuthGuard)
export class PhotosController {
  constructor(
    @InjectRepository(Foto)
    private fotoRepository: Repository<Foto>,
    private storageService: StorageService,
  ) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadPhoto(
    @Param('obraId') obraId: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: CreatePhotoDto,
  ) {
    const url = await this.storageService.uploadFile(file, `obra-${obraId}`);

    const foto = this.fotoRepository.create({
      url,
      caption: body.caption,
      date: body.date ? new Date(body.date) : new Date(),
      latitude: body.latitude ? Number(body.latitude) : undefined,
      longitude: body.longitude ? Number(body.longitude) : undefined,
      obra_id: obraId,
      etapa_id: body.etapa_id,
    });

    return this.fotoRepository.save(foto);
  }

  @Get()
  async findAll(@Param('obraId') obraId: string) {
    return this.fotoRepository.find({
      where: { obra_id: obraId },
      order: { date: 'DESC' },
    });
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const foto = await this.fotoRepository.findOne({ where: { id } });
    if (foto) {
      await this.storageService.deleteFile(foto.url);
      await this.fotoRepository.remove(foto);
    }
    return { success: true };
  }
}
