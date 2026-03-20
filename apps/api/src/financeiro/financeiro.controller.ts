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
import { FinanceiroService } from './financeiro.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RoleUser } from '@obragerida/shared';
import type {
  CreateLancamentoDto,
  UpdateLancamentoDto,
} from '@obragerida/shared';

@Controller('obras/:obraId/financeiro')
@UseGuards(JwtAuthGuard, RolesGuard)
export class FinanceiroController {
  constructor(private readonly financeiroService: FinanceiroService) {}

  @Post()
  @Roles(RoleUser.ADMIN, RoleUser.ENGENHEIRO)
  create(
    @Param('obraId') obraId: string,
    @Body() createDto: CreateLancamentoDto,
  ) {
    return this.financeiroService.create(obraId, createDto);
  }

  @Get()
  findAll(@Param('obraId') obraId: string) {
    return this.financeiroService.findAllByObra(obraId);
  }

  @Get('summary')
  getSummary(@Param('obraId') obraId: string) {
    return this.financeiroService.getSummary(obraId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.financeiroService.findOne(id);
  }

  @Patch(':id')
  @Roles(RoleUser.ADMIN, RoleUser.ENGENHEIRO)
  update(@Param('id') id: string, @Body() updateDto: UpdateLancamentoDto) {
    return this.financeiroService.update(id, updateDto);
  }

  @Delete(':id')
  @Roles(RoleUser.ADMIN)
  remove(@Param('id') id: string) {
    return this.financeiroService.remove(id);
  }
}
