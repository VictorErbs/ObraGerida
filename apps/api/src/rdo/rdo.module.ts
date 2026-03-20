import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RDO } from './entities/rdo.entity.js';
import { RDOEquipe } from './entities/rdo-equipe.entity.js';
import { RDOServico } from './entities/rdo-servico.entity.js';
import { RDOMaterial } from './entities/rdo-material.entity.js';
import { RDOService } from './rdo.service.js';
import { RDOController } from './rdo.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([RDO, RDOEquipe, RDOServico, RDOMaterial]),
  ],
  controllers: [RDOController],
  providers: [RDOService],
  exports: [RDOService],
})
export class RDOModule {}
