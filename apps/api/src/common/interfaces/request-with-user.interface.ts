import { RoleUser } from '@obragerida/shared';
import { Request } from 'express';

export class RequestWithUser {
  user: {
    tenantId: string;
    sub: string;
    email: string;
    role: RoleUser;
  };
}
