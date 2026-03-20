import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../database/base.entity.js';
import { Tenant } from '../../tenants/entities/tenant.entity.js';
import { RoleUser } from '@obragerida/shared';

@Entity('users')
export class User extends BaseEntity {
  @Column({ length: 200 })
  name: string;

  @Column({ length: 255, unique: true })
  email: string;

  @Column({ select: false })
  password_hash: string;

  @Column({
    type: 'simple-enum',
    enum: RoleUser,
    default: RoleUser.ENGENHEIRO,
  })
  role: RoleUser;

  @Column({ default: true })
  is_active: boolean;

  @Column({ nullable: true, select: false })
  refresh_token_hash: string;

  @ManyToOne(() => Tenant, (tenant) => tenant.users)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Tenant;

  @Column()
  tenant_id: string;
}
