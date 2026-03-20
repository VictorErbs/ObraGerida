import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base.entity';
import { RDO } from './rdo.entity';

@Entity('rdo_servicos')
export class RDOServico extends BaseEntity {
  @ManyToOne(() => RDO, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'rdo_id' })
  rdo: RDO;

  @Column()
  rdo_id: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  quantity: number;

  @Column({ length: 20 })
  unit: string;
}
