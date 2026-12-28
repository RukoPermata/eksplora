import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import type { UserRole } from '@eksplora/types';
import { ROLES_KEY, type AuthenticatedRequest } from './auth.decorators';
import { AuthService } from './auth.service';
import { AUTH_COOKIE_NAME, parseCookies } from './auth.utils';

export function extractTokenFromRequest(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) return token;
  }
  const cookies = parseCookies(req.headers.cookie);
  return cookies[AUTH_COOKIE_NAME] ?? null;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<Request & AuthenticatedRequest>();
    const token = extractTokenFromRequest(req);
    if (!token) {
      throw new UnauthorizedException('Silakan masuk ke CMS terlebih dahulu.');
    }

    const resolved = await this.authService.resolveSession(token);
    req.user = resolved.user;
    req.sessionId = resolved.sessionId;
    return true;
  }
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[] | undefined>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) return true;

    const req = context.switchToHttp().getRequest<AuthenticatedRequest>();
    if (!req.user || !requiredRoles.includes(req.user.role)) {
      throw new ForbiddenException('Peran akun Anda tidak memiliki izin untuk aksi ini.');
    }
    return true;
  }
}
