import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LancamentoFinanceiro } from './entities/lancamento-financeiro.entity';
import { CreateLancamentoDto, UpdateLancamentoDto } from '@obragerida/shared';

@Injectable()
export class FinanceiroService {
  constructor(
    @InjectRepository(LancamentoFinanceiro)
    private financeiroRepository: Repository<LancamentoFinanceiro>,
  ) {}

  async create(
    obraId: string,
    createDto: CreateLancamentoDto,
  ): Promise<LancamentoFinanceiro> {
    const lancamento = this.financeiroRepository.create({
      ...createDto,
      obra_id: obraId,
    });
    return this.financeiroRepository.save(lancamento);
  }

  async findAllByObra(obraId: string): Promise<LancamentoFinanceiro[]> {
    return this.financeiroRepository.find({
      where: { obra_id: obraId },
      order: { date: 'DESC' },
    });
  }

  async findOne(id: string): Promise<LancamentoFinanceiro> {
    const lancamento = await this.financeiroRepository.findOne({
      where: { id },
      relations: ['obra', 'etapa'],
    });
    if (!lancamento) {
      throw new NotFoundException(`Lançamento with ID ${id} not found`);
    }
    return lancamento;
  }

  async update(
    id: string,
    updateDto: UpdateLancamentoDto,
  ): Promise<LancamentoFinanceiro> {
    const lancamento = await this.findOne(id);
    Object.assign(lancamento, updateDto);
    return this.financeiroRepository.save(lancamento);
  }

  async remove(id: string): Promise<void> {
    const lancamento = await this.findOne(id);
    await this.financeiroRepository.remove(lancamento);
  }

  async getSummary(obraId: string) {
    const lancamentos = await this.findAllByObra(obraId);
    const summary = lancamentos.reduce(
      (acc, curr) => {
        const amount = Number(curr.amount);
        if (curr.type === 'previsto') {
          acc.total_planned += amount;
        } else {
          acc.total_executed += amount;
        }
        return acc;
      },
      { total_planned: 0, total_executed: 0 },
    );
    return summary;
  }
}
