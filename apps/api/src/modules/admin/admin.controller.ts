import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import type {
  AdminAnalyticsSummary,
  AdminUserSummary,
  ApiResponse,
  AuthUser,
  PublicTourismItem,
} from '@eksplora/types';
import { CurrentUser, Roles } from '../auth/auth.decorators';
import { JwtAuthGuard, RolesGuard } from '../auth/auth.guard';
import { AdminService } from './admin.service';
import {
  CreateAdminUserDto,
  UpdateAdminUserDto,
  UpsertTourismDto,
} from './dto/admin.dto';

@ApiTags('Admin CMS & Analytics')
@ApiBearerAuth()
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('tourism')
  @Roles('SUPER_ADMIN', 'CONTENT_EDITOR', 'VIEWER')
  @ApiOperation({ summary: 'Daftar seluruh konten pariwisata termasuk DRAFT & ARCHIVED (FR-04)' })
  async listTourism(): Promise<ApiResponse<PublicTourismItem[]>> {
    const items = await this.adminService.listTourism();
    return {
      success: true,
      data: items,
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Post('tourism')
  @Roles('SUPER_ADMIN', 'CONTENT_EDITOR')
  @ApiOperation({ summary: 'Tambah konten pariwisata baru (FR-04)' })
  async createTourism(
    @Body() dto: UpsertTourismDto,
    @CurrentUser() user: AuthUser,
  ): Promise<ApiResponse<PublicTourismItem>> {
    const item = await this.adminService.createTourism(dto, user);
    return {
      success: true,
      data: item,
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Patch('tourism/:id')
  @Roles('SUPER_ADMIN', 'CONTENT_EDITOR')
  @ApiOperation({ summary: 'Ubah konten pariwisata & URL foto sampul (FR-04)' })
  async updateTourism(
    @Param('id') id: string,
    @Body() dto: UpsertTourismDto,
    @CurrentUser() user: AuthUser,
  ): Promise<ApiResponse<PublicTourismItem>> {
    const item = await this.adminService.updateTourism(id, dto, user);
    return {
      success: true,
      data: item,
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Delete('tourism/:id')
  @Roles('SUPER_ADMIN', 'CONTENT_EDITOR')
  @ApiOperation({ summary: 'Hapus (soft-delete) konten pariwisata (FR-04)' })
  async deleteTourism(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
  ): Promise<ApiResponse<{ deletedId: string }>> {
    const result = await this.adminService.deleteTourism(id, user);
    return {
      success: true,
      data: result,
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Get('users')
  @Roles('SUPER_ADMIN', 'CONTENT_EDITOR', 'VIEWER')
  @ApiOperation({ summary: 'Daftar akun pengelola CMS (FR-06)' })
  async listUsers(): Promise<ApiResponse<AdminUserSummary[]>> {
    const users = await this.adminService.listUsers();
    return {
      success: true,
      data: users,
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Post('users')
  @Roles('SUPER_ADMIN')
  @ApiOperation({ summary: 'Tambah akun pengelola CMS baru (khusus SUPER_ADMIN)' })
  async createUser(
    @Body() dto: CreateAdminUserDto,
    @CurrentUser() user: AuthUser,
  ): Promise<ApiResponse<AdminUserSummary>> {
    const created = await this.adminService.createUser(dto, user);
    return {
      success: true,
      data: created,
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Patch('users/:id')
  @Roles('SUPER_ADMIN')
  @ApiOperation({ summary: 'Perbarui peran atau status aktif pengguna (khusus SUPER_ADMIN)' })
  async updateUser(
    @Param('id') id: string,
    @Body() dto: UpdateAdminUserDto,
    @CurrentUser() user: AuthUser,
  ): Promise<ApiResponse<AdminUserSummary>> {
    const updated = await this.adminService.updateUser(id, dto, user);
    return {
      success: true,
      data: updated,
      meta: { timestamp: new Date().toISOString() },
    };
  }

  @Get('analytics/summary')
  @Roles('SUPER_ADMIN', 'CONTENT_EDITOR', 'VIEWER')
  @ApiOperation({ summary: 'Ringkasan analitik & aktivitas audit CMS (FR-05)' })
  async analyticsSummary(): Promise<ApiResponse<AdminAnalyticsSummary>> {
    const summary = await this.adminService.getAnalyticsSummary();
    return {
      success: true,
      data: summary,
      meta: { timestamp: new Date().toISOString() },
    };
  }
}
