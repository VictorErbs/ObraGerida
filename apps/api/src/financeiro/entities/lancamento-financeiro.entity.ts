import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base.entity';
import { Obra } from '../../obras/entities/obra.entity';
import { Etapa } from '../../etapas/entities/etapa.entity';

@Entity('lancamentos_financeiros')
export class LancamentoFinanceiro extends BaseEntity {
  @Column({
    type: 'simple-enum',
    enum: ['material', 'mao_obra', 'equipamento', 'servico_terceiro', 'outros'],
  })
  category: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  amount: number;

  @Column({
    type: 'simple-enum',
    enum: ['previsto', 'realizado'],
    default: 'realizado',
  })
  type: string;

  @Column({ type: 'date' })
  date: Date;

  @Column({ length: 100, nullable: true })
  invoice_number: string;

  @ManyToOne(() => Obra)
  @JoinColumn({ name: 'obra_id' })
  obra: Obra;

  @Column()
  obra_id: string;

  @ManyToOne(() => Etapa, { nullable: true })
  @JoinColumn({ name: 'etapa_id' })
  etapa: Etapa;

  @Column({ nullable: true })
  etapa_id: string;
}
