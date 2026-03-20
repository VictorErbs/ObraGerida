import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base.entity';
import { RDO } from './rdo.entity';

@Entity('rdo_materiais')
export class RDOMaterial extends BaseEntity {
  @ManyToOne(() => RDO, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'rdo_id' })
  rdo: RDO;

  @Column()
  rdo_id: string;

  @Column()
  material_id: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  quantity: number;

  @Column({
    type: 'simple-enum',
    enum: ['recebido', 'utilizado'],
    default: 'utilizado',
  })
  type: string;
}
