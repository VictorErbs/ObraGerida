import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../database/base.entity.js';
import { User } from '../../users/entities/user.entity.js';

@Entity('tenants')
export class Tenant extends BaseEntity {
  @Column({ length: 200 })
  name: string;

  @Column({ length: 255, unique: true })
  email: string;

  @OneToMany(() => User, (user) => user.tenant)
  users: User[];
}
