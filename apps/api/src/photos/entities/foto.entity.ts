import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base.entity.js';
import { Obra } from '../../obras/entities/obra.entity.js';
import { Etapa } from '../../etapas/entities/etapa.entity.js';

@Entity('fotos')
export class Foto extends BaseEntity {
  @Column({ length: 500 })
  url: string;

  @Column({ type: 'text', nullable: true })
  caption: string;

  @Column({ type: 'date' })
  date: Date;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  latitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  longitude: number;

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
