import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { EtapasService } from './etapas.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RoleUser } from '@obragerida/shared';
import type { CreateEtapaDto, UpdateEtapaDto } from '@obragerida/shared';

@Controller('obras/:obraId/etapas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EtapasController {
  constructor(private readonly etapasService: EtapasService) {}

  @Post()
  @Roles(RoleUser.ADMIN, RoleUser.ENGENHEIRO)
  create(
    @Param('obraId') obraId: string,
    @Body() createEtapaDto: CreateEtapaDto,
  ) {
    return this.etapasService.create(obraId, createEtapaDto);
  }

  @Get()
  findAll(@Param('obraId') obraId: string) {
    return this.etapasService.findAllByObra(obraId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.etapasService.findOne(id);
  }

  @Patch(':id')
  @Roles(RoleUser.ADMIN, RoleUser.ENGENHEIRO)
  update(@Param('id') id: string, @Body() updateEtapaDto: UpdateEtapaDto) {
    return this.etapasService.update(id, updateEtapaDto);
  }

  @Delete(':id')
  @Roles(RoleUser.ADMIN)
  remove(@Param('id') id: string) {
    return this.etapasService.remove(id);
  }

  @Patch(':id/avanco')
  @Roles(RoleUser.ADMIN, RoleUser.ENGENHEIRO, RoleUser.MESTRE_OBRAS)
  updateProgress(@Param('id') id: string, @Body('progress') progress: number) {
    return this.etapasService.updateProgress(id, progress);
  }
}
