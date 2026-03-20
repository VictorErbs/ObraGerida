import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base.entity';
import { RDO } from './rdo.entity';

@Entity('rdo_equipes')
export class RDOEquipe extends BaseEntity {
  @ManyToOne(() => RDO, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'rdo_id' })
  rdo: RDO;

  @Column()
  rdo_id: string;

  @Column({ length: 200 })
  name: string;

  @Column({ length: 100 })
  role: string;

  @Column({ type: 'decimal', precision: 4, scale: 1 })
  hours_worked: number;
}
