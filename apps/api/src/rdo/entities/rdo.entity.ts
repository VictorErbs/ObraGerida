import { Entity, Column, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { BaseEntity } from '../../database/base.entity';
import { Obra } from '../../obras/entities/obra.entity';
import { User } from '../../users/entities/user.entity';

@Entity('rdos')
@Unique(['obra_id', 'date'])
export class RDO extends BaseEntity {
  @Column({ type: 'date' })
  date: Date;

  @Column({
    type: 'simple-enum',
    enum: ['sol', 'nublado', 'chuva_fraca', 'chuva_forte', 'tempestade'],
    default: 'sol',
  })
  weather: string;

  @Column({ type: 'text', nullable: true })
  weather_obs: string;

  @Column({ type: 'text', nullable: true })
  general_observations: string;

  @Column({ default: false })
  is_signed: boolean;

  @Column({ length: 500, nullable: true })
  pdf_url: string;

  @ManyToOne(() => Obra)
  @JoinColumn({ name: 'obra_id' })
  obra: Obra;

  @Column()
  obra_id: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column()
  user_id: string;
}
