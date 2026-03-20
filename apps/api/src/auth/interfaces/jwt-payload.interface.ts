import { RoleUser } from '@obragerida/shared';

export interface JwtPayload {
  email: string;
  sub: string;
  role: RoleUser;
  tenantId: string;
}
