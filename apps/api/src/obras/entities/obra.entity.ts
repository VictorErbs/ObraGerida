import { BaseEntity } from '../../database/base.entity.js';
import { Tenant } from '../../tenants/entities/tenant.entity.js';
import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  DeleteDateColumn,
} from 'typeorm';
import { StatusObra } from '@obragerida/shared';

@Entity('obras')
export class Obra extends BaseEntity {
  @Column({ length: 300 })
  name: string;

  @Column({ type: 'text' })
  address: string;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  latitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  longitude: number;

  @Column({
    type: 'simple-enum',
    enum: StatusObra,
    default: StatusObra.PLANEJAMENTO,
  })
  status: StatusObra;

  @Column({ type: 'date' })
  start_date: Date;

  @Column({ type: 'date', nullable: true })
  expected_end_date: Date;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  initial_budget: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  progress_percent: number;

  @ManyToOne(() => Tenant)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Tenant;

  @Column()
  tenant_id: string;

  @DeleteDateColumn()
  deleted_at: Date;
}
