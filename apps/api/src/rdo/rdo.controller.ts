import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { RDOService } from './rdo.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import type { CreateRDODto } from '@obragerida/shared';
import { RequestWithUser } from '../common/interfaces/request-with-user.interface.js';

@Controller('obras/:obraId/rdos')
@UseGuards(JwtAuthGuard)
export class RDOController {
  constructor(private readonly rdoService: RDOService) {}

  @Post()
  create(
    @Param('obraId') obraId: string,
    @Body() createRDODto: CreateRDODto,
    @Request() req: RequestWithUser,
  ) {
    return this.rdoService.create(obraId, req.user.sub, createRDODto);
  }

  @Get()
  findAll(@Param('obraId') obraId: string) {
    return this.rdoService.findAllByObra(obraId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rdoService.findOne(id);
  }
}
