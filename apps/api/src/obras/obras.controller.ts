import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ObrasService } from './obras.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { RoleUser } from '@obragerida/shared';
import type { CreateObraDto, UpdateObraDto } from '@obragerida/shared';
import { RequestWithUser } from '../common/interfaces/request-with-user.interface.js';

@Controller('obras')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ObrasController {
  constructor(private readonly obrasService: ObrasService) {}

  @Post()
  @Roles(RoleUser.ADMIN, RoleUser.ENGENHEIRO)
  create(
    @Body() createObraDto: CreateObraDto,
    @Request() req: RequestWithUser,
  ) {
    return this.obrasService.create(createObraDto, req.user.tenantId);
  }

  @Get()
  findAll(@Request() req: RequestWithUser) {
    return this.obrasService.findAll(req.user.tenantId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.obrasService.findOne(id, req.user.tenantId);
  }

  @Patch(':id')
  @Roles(RoleUser.ADMIN, RoleUser.ENGENHEIRO)
  update(
    @Param('id') id: string,
    @Body() updateObraDto: UpdateObraDto,
    @Request() req: RequestWithUser,
  ) {
    return this.obrasService.update(id, updateObraDto, req.user.tenantId);
  }

  @Delete(':id')
  @Roles(RoleUser.ADMIN)
  remove(@Param('id') id: string, @Request() req: RequestWithUser) {
    return this.obrasService.remove(id, req.user.tenantId);
  }
}
