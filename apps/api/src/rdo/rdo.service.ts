import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RDO } from './entities/rdo.entity.js';
import { RDOEquipe } from './entities/rdo-equipe.entity.js';
import { RDOServico } from './entities/rdo-servico.entity.js';
import { RDOMaterial } from './entities/rdo-material.entity.js';
import { CreateRDODto } from '@obragerida/shared';

@Injectable()
export class RDOService {
  constructor(
    @InjectRepository(RDO)
    private rdoRepository: Repository<RDO>,
    @InjectRepository(RDOEquipe)
    private equipeRepository: Repository<RDOEquipe>,
    @InjectRepository(RDOServico)
    private servicoRepository: Repository<RDOServico>,
    @InjectRepository(RDOMaterial)
    private materialRepository: Repository<RDOMaterial>,
  ) {}

  async create(
    obraId: string,
    userId: string,
    createRDODto: CreateRDODto,
  ): Promise<RDO> {
    const { equipe, servicos, materiais, ...rdoData } = createRDODto;

    const rdo = this.rdoRepository.create({
      ...rdoData,
      obra_id: obraId,
      user_id: userId,
    });

    const savedRDO = await this.rdoRepository.save(rdo);

    if (equipe?.length) {
      const equipeEntities = equipe.map((e) =>
        this.equipeRepository.create({ ...e, rdo_id: savedRDO.id }),
      );
      await this.equipeRepository.save(equipeEntities);
    }

    if (servicos?.length) {
      const servicoEntities = servicos.map((s) =>
        this.servicoRepository.create({ ...s, rdo_id: savedRDO.id }),
      );
      await this.servicoRepository.save(servicoEntities);
    }

    if (materiais?.length) {
      const materialEntities = materiais.map((m) =>
        this.materialRepository.create({ ...m, rdo_id: savedRDO.id }),
      );
      await this.materialRepository.save(materialEntities);
    }

    return savedRDO;
  }

  async findAllByObra(obraId: string): Promise<RDO[]> {
    return this.rdoRepository.find({
      where: { obra_id: obraId },
      order: { date: 'DESC' },
    });
  }

  async findOne(id: string): Promise<any> {
    const rdo = await this.rdoRepository.findOne({
      where: { id },
      relations: ['obra', 'user'],
    });

    if (!rdo) {
      throw new NotFoundException(`RDO with ID ${id} not found`);
    }

    // Load related data manually or via relations in findOne
    const [equipe, servicos, materiais] = await Promise.all([
      this.equipeRepository.find({ where: { rdo_id: id } }),
      this.servicoRepository.find({ where: { rdo_id: id } }),
      this.materialRepository.find({ where: { rdo_id: id } }),
    ]);

    return { ...rdo, equipe, servicos, materiais } as any;
  }
}
