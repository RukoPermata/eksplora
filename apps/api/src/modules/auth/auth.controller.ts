import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type { Request, Response } from 'express';
import type { ApiResponse, AuthLoginPayload, AuthUser } from '@eksplora/types';
import { CurrentUser, type AuthenticatedRequest } from './auth.decorators';
import { JwtAuthGuard, extractTokenFromRequest } from './auth.guard';
import { AuthService } from './auth.service';
import { AUTH_COOKIE_NAME, SESSION_TTL_MS } from './auth.utils';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth & RBAC')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login pengelola CMS (FR-06)' })
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ApiResponse<AuthLoginPayload>> {
    const ip = req.ip || req.socket.remoteAddress;
    const ua = req.headers['user-agent'];
    const result = await this.authService.login(dto.email, dto.password, ip, ua);

    const isProd = process.env.NODE_ENV === 'production';
    res.cookie(AUTH_COOKIE_NAME, result.accessToken, {
      httpOnly: true,
      sameSite: isProd ? 'none' : 'lax',
      secure: isProd,
      path: '/',
      maxAge: SESSION_TTL_MS,
    });

    return {
      success: true,
      data: result,
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logout dan cabut sesi aktif CMS' })
  async logout(
    @Req() req: Request & Partial<AuthenticatedRequest>,
    @Res({ passthrough: true }) res: Response,
  ): Promise<ApiResponse<{ loggedOut: true }>> {
    const token = extractTokenFromRequest(req);
    let sessionId: string | null = null;
    let userId: string | null = null;
    if (token) {
      try {
        const resolved = await this.authService.resolveSession(token);
        sessionId = resolved.sessionId;
        userId = resolved.user.id;
      } catch {
        // Sesi sudah tidak aktif; tetap bersihkan cookie
      }
    }

    await this.authService.logout(sessionId, userId, req.ip || req.socket.remoteAddress);

    const isProd = process.env.NODE_ENV === 'production';
    res.clearCookie(AUTH_COOKIE_NAME, {
      path: '/',
      sameSite: isProd ? 'none' : 'lax',
      secure: isProd,
    });

    return {
      success: true,
      data: { loggedOut: true },
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Ambil profil pengguna CMS aktif (cek inactivity timeout 15 menit)' })
  me(@CurrentUser() user: AuthUser): ApiResponse<AuthUser> {
    return {
      success: true,
      data: user,
      meta: { timestamp: new Date().toISOString() },
    };
  }
}
