import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etapa } from './entities/etapa.entity';
import { CreateEtapaDto, UpdateEtapaDto } from '@obragerida/shared';

@Injectable()
export class EtapasService {
  constructor(
    @InjectRepository(Etapa)
    private etapasRepository: Repository<Etapa>,
  ) {}

  async create(obraId: string, createEtapaDto: CreateEtapaDto): Promise<Etapa> {
    const etapa = this.etapasRepository.create({
      ...createEtapaDto,
      obra_id: obraId,
    });
    return this.etapasRepository.save(etapa);
  }

  async findAllByObra(obraId: string): Promise<Etapa[]> {
    return this.etapasRepository.find({
      where: { obra_id: obraId },
      relations: ['sub_etapas'],
      order: { order: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Etapa> {
    const etapa = await this.etapasRepository.findOne({
      where: { id },
      relations: ['sub_etapas', 'parent'],
    });
    if (!etapa) {
      throw new NotFoundException(`Etapa with ID ${id} not found`);
    }
    return etapa;
  }

  async update(id: string, updateEtapaDto: UpdateEtapaDto): Promise<Etapa> {
    const etapa = await this.findOne(id);
    Object.assign(etapa, updateEtapaDto);
    return this.etapasRepository.save(etapa);
  }

  async remove(id: string): Promise<void> {
    const etapa = await this.findOne(id);
    await this.etapasRepository.remove(etapa);
  }

  async updateProgress(id: string, progress: number): Promise<Etapa> {
    const etapa = await this.findOne(id);
    etapa.progress_percent = progress;
    return this.etapasRepository.save(etapa);
  }
}
