import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuditAction } from '@prisma/client';
import type { AuthLoginPayload, AuthUser, UserRole } from '@eksplora/types';
import { PrismaService } from '../../database/prisma.service';
import {
  INACTIVITY_TIMEOUT_MINUTES,
  INACTIVITY_TIMEOUT_MS,
  SESSION_TTL_MS,
  hashSessionToken,
  signAccessToken,
  verifyAccessToken,
  verifyPassword,
} from './auth.utils';

export interface SessionResolution {
  user: AuthUser;
  sessionId: string;
}

@Injectable()
export class AuthService {
  private readonly jwtSecret: string;

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {
    this.jwtSecret =
      this.configService.get<string>('JWT_SECRET')?.trim() ||
      'eksplora-dev-jwt-secret-change-in-production';
  }

  async login(
    email: string,
    password: string,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<AuthLoginPayload> {
    const normalizedEmail = email.trim().toLowerCase();

    const user = await this.prisma.user.findUnique({
      where: { email: normalizedEmail },
      include: {
        role: {
          include: {
            rolePermissions: {
              include: { permission: true },
            },
          },
        },
      },
    });

    if (!user || user.deletedAt || !user.isActive) {
      await this.recordAudit(user?.id ?? null, AuditAction.LOGIN_FAILED, normalizedEmail, ipAddress);
      throw new UnauthorizedException('Email atau kata sandi tidak sesuai.');
    }

    const passwordValid = verifyPassword(password, user.passwordHash);
    if (!passwordValid) {
      await this.recordAudit(user.id, AuditAction.LOGIN_FAILED, normalizedEmail, ipAddress);
      throw new UnauthorizedException('Email atau kata sandi tidak sesuai.');
    }

    const now = new Date();
    const expiresAt = new Date(now.getTime() + SESSION_TTL_MS);

    const session = await this.prisma.userSession.create({
      data: {
        userId: user.id,
        refreshTokenHash: hashSessionToken(`${user.id}:${now.getTime()}:${Math.random()}`),
        lastActivityAt: now,
        expiresAt,
        ipAddress: ipAddress ?? null,
        userAgent: userAgent ? userAgent.slice(0, 255) : null,
      },
    });

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: now },
    });

    await this.recordAudit(user.id, AuditAction.LOGIN_SUCCESS, user.email, ipAddress);

    const role = user.role.code as UserRole;
    const accessToken = signAccessToken(
      {
        sub: user.id,
        sid: session.id,
        email: user.email,
        role,
        exp: Math.floor(expiresAt.getTime() / 1000),
      },
      this.jwtSecret,
    );

    const authUser: AuthUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role,
      roleName: user.role.name,
      permissions: user.role.rolePermissions.map((rp) => rp.permission.code),
      lastLoginAt: now.toISOString(),
    };

    return {
      accessToken,
      user: authUser,
      inactivityTimeoutMinutes: INACTIVITY_TIMEOUT_MINUTES,
    };
  }

  async resolveSession(token: string): Promise<SessionResolution> {
    const payload = verifyAccessToken(token, this.jwtSecret);
    if (!payload) {
      throw new UnauthorizedException('Sesi tidak valid atau telah berakhir. Silakan masuk kembali.');
    }

    const session = await this.prisma.userSession.findUnique({
      where: { id: payload.sid },
      include: {
        user: {
          include: {
            role: {
              include: {
                rolePermissions: {
                  include: { permission: true },
                },
              },
            },
          },
        },
      },
    });

    if (!session || session.revokedAt || session.userId !== payload.sub) {
      throw new UnauthorizedException('Sesi sudah berakhir. Silakan masuk kembali.');
    }

    const now = new Date();
    if (now > session.expiresAt) {
      await this.prisma.userSession.update({
        where: { id: session.id },
        data: { revokedAt: now },
      });
      throw new UnauthorizedException('Sesi telah kedaluwarsa. Silakan masuk kembali.');
    }

    // NFR-06: Inactivity Timeout 15 menit
    if (now.getTime() - session.lastActivityAt.getTime() > INACTIVITY_TIMEOUT_MS) {
      await this.prisma.userSession.update({
        where: { id: session.id },
        data: { revokedAt: now },
      });
      throw new UnauthorizedException(
        `Sesi otomatis berakhir karena tidak aktif selama ${INACTIVITY_TIMEOUT_MINUTES} menit.`,
      );
    }

    if (!session.user.isActive || session.user.deletedAt) {
      throw new UnauthorizedException('Akun pengelola tidak aktif.');
    }

    // Perbarui lastActivityAt secara ringan (maksimal 1x per 30 detik agar DB hemat)
    if (now.getTime() - session.lastActivityAt.getTime() > 30_000) {
      void this.prisma.userSession
        .update({
          where: { id: session.id },
          data: { lastActivityAt: now },
        })
        .catch(() => undefined);
    }

    return {
      sessionId: session.id,
      user: {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        role: session.user.role.code as UserRole,
        roleName: session.user.role.name,
        permissions: session.user.role.rolePermissions.map((rp) => rp.permission.code),
        lastLoginAt: session.user.lastLoginAt?.toISOString() ?? null,
      },
    };
  }

  async logout(sessionId: string | null, userId: string | null, ipAddress?: string): Promise<void> {
    if (sessionId) {
      await this.prisma.userSession
        .update({
          where: { id: sessionId },
          data: { revokedAt: new Date() },
        })
        .catch(() => undefined);
    }
    if (userId) {
      await this.recordAudit(userId, AuditAction.LOGOUT, 'session', ipAddress);
    }
  }

  private async recordAudit(
    userId: string | null,
    action: AuditAction,
    detail: string,
    ipAddress?: string,
  ): Promise<void> {
    try {
      await this.prisma.auditLog.create({
        data: {
          userId,
          action,
          entityType: 'auth',
          entityId: detail,
          changesJson: { detail },
          ipAddress: ipAddress ?? null,
        },
      });
    } catch {
      // Non-blocking audit log
    }
  }
}
