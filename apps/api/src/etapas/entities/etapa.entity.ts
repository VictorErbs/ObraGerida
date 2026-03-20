import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { BaseEntity } from '../../database/base.entity.js';
import { Obra } from '../../obras/entities/obra.entity.js';

@Entity('etapas')
export class Etapa extends BaseEntity {
  @Column({ length: 300 })
  name: string;

  @Column({ type: 'date' })
  planned_start_date: Date;

  @Column({ type: 'date' })
  planned_end_date: Date;

  @Column({ type: 'date', nullable: true })
  real_start_date: Date;

  @Column({ type: 'date', nullable: true })
  real_end_date: Date;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  progress_percent: number;

  @Column({ type: 'int', default: 0 })
  order: number;

  @Column({ length: 7, default: '#3b82f6' })
  color: string;

  @ManyToOne(() => Obra)
  @JoinColumn({ name: 'obra_id' })
  obra: Obra;

  @Column()
  obra_id: string;

  @ManyToOne(() => Etapa, (etapa) => etapa.sub_etapas, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'parent_id' })
  parent: Etapa;

  @Column({ nullable: true })
  parent_id: string;

  @OneToMany(() => Etapa, (etapa) => etapa.parent)
  sub_etapas: Etapa[];
}
