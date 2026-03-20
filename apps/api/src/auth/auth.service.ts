import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { Tenant } from '../tenants/entities/tenant.entity';
import { RoleUser } from '@obragerida/shared';

import { JwtPayload } from './interfaces/jwt-payload.interface';

export class RegisterDto {
  companyName: string;
  email: string;
  password: string;
  name: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Tenant)
    private tenantsRepository: Repository<Tenant>,
    private jwtService: JwtService,
  ) {}

  async validateUser(
    email: string,
    pass: string,
  ): Promise<Partial<User> | null> {
    const user = await this.usersRepository.findOne({
      where: { email },
      select: ['id', 'email', 'password_hash', 'role', 'tenant_id'],
    });

    if (user && (await bcrypt.compare(pass, user.password_hash))) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password_hash, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: Partial<User>) {
    const payload: JwtPayload = {
      email: user.email!,
      sub: user.id!,
      role: user.role!,
      tenantId: user.tenant_id!,
    };
    return {
      access_token: await this.jwtService.signAsync(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async register(data: RegisterDto) {
    // Basic registration: creates a tenant and an admin user
    const tenant = this.tenantsRepository.create({
      name: data.companyName,
      email: data.email,
    });
    await this.tenantsRepository.save(tenant);

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = this.usersRepository.create({
      name: data.name,
      email: data.email,
      password_hash: hashedPassword,
      role: RoleUser.ADMIN,
      tenant_id: tenant.id,
    });
    await this.usersRepository.save(user);

    return this.login(user);
  }
}
