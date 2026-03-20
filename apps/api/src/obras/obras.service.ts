import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Obra } from './entities/obra.entity.js';
import { CreateObraDto, UpdateObraDto } from '@obragerida/shared';

@Injectable()
export class ObrasService {
  constructor(
    @InjectRepository(Obra)
    private obrasRepository: Repository<Obra>,
  ) {}

  async create(createObraDto: CreateObraDto, tenantId: string): Promise<Obra> {
    const obra = this.obrasRepository.create({
      ...createObraDto,
      tenant_id: tenantId,
    });
    return this.obrasRepository.save(obra);
  }

  async findAll(tenantId: string): Promise<Obra[]> {
    return this.obrasRepository.find({
      where: { tenant_id: tenantId, deleted_at: IsNull() },
      order: { created_at: 'DESC' },
    });
  }

  async findOne(id: string, tenantId: string): Promise<Obra> {
    const obra = await this.obrasRepository.findOne({
      where: { id, tenant_id: tenantId, deleted_at: IsNull() },
    });
    if (!obra) {
      throw new NotFoundException(`Obra with ID ${id} not found`);
    }
    return obra;
  }

  async update(
    id: string,
    updateObraDto: UpdateObraDto,
    tenantId: string,
  ): Promise<Obra> {
    const obra = await this.findOne(id, tenantId);
    Object.assign(obra, updateObraDto);
    return this.obrasRepository.save(obra);
  }

  async remove(id: string, tenantId: string): Promise<void> {
    const obra = await this.findOne(id, tenantId);
    obra.deleted_at = new Date();
    await this.obrasRepository.save(obra);
  }
}
