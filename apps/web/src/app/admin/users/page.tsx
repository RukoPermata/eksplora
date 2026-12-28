'use client';

import * as React from 'react';
import type { AdminUserSummary, UserRole } from '@eksplora/types';
import { Loader2, ShieldCheck, UserCheck, UserPlus, Users, X } from 'lucide-react';
import { AdminShell, useAdminUser } from '@/components/layout/admin-shell';
import { createAdminUser, fetchAdminUsers, updateAdminUser } from '@/lib/admin-api';
import { ApiClientError } from '@/lib/api-client';

const ROLE_BADGE: Record<UserRole, string> = {
  SUPER_ADMIN: 'bg-[#EFF6FF] text-[#1D4ED8]',
  CONTENT_EDITOR: 'bg-[#ECFDF5] text-[#047857]',
  VIEWER: 'bg-[#FFFBEB] text-[#B45309]',
};

const AVATAR_BG: Record<UserRole, string> = {
  SUPER_ADMIN: 'bg-[#DBEAFE] text-[#1D4ED8]',
  CONTENT_EDITOR: 'bg-[#DCFCE7] text-[#15803D]',
  VIEWER: 'bg-[#FEF3C7] text-[#B45309]',
};

function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function UsersContent() {
  const currentUser = useAdminUser();
  const isSuperAdmin = currentUser?.role === 'SUPER_ADMIN';

  const [users, setUsers] = React.useState<AdminUserSummary[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [notice, setNotice] = React.useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );
  const [form, setForm] = React.useState({
    name: '',
    email: '',
    password: '',
    role: 'CONTENT_EDITOR' as UserRole,
  });

  const loadUsers = React.useCallback(async () => {
    try {
      const data = await fetchAdminUsers();
      setUsers(data);
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof ApiClientError ? err.message : 'Gagal memuat daftar pengguna.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (!currentUser) return;
    void loadUsers();
  }, [currentUser, loadUsers]);

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      await createAdminUser(form);
      setModalOpen(false);
      setForm({ name: '', email: '', password: '', role: 'CONTENT_EDITOR' });
      setNotice({ type: 'success', text: 'Akun pengelola baru berhasil ditambahkan.' });
      await loadUsers();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof ApiClientError ? err.message : 'Gagal menambahkan pengguna.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (target: AdminUserSummary) => {
    if (!isSuperAdmin || target.id === currentUser?.id) return;
    try {
      await updateAdminUser(target.id, { isActive: !target.isActive });
      setNotice({
        type: 'success',
        text: `Status akun "${target.email}" berhasil diperbarui.`,
      });
      await loadUsers();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof ApiClientError ? err.message : 'Gagal memperbarui status.',
      });
    }
  };

  return (
    <div className="space-y-5">
      {notice && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium ${
            notice.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-700'
          }`}
        >
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} className="cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total Pengguna', value: String(users.length), icon: Users, wrap: 'bg-[#EFF6FF] text-[#2563EB]' },
          { label: 'Peran Aktif', value: '3 Role', icon: ShieldCheck, wrap: 'bg-[#ECFDF5] text-[#059669]' },
          { label: 'Hak Akses Granular', value: '9 Permissions', icon: UserCheck, wrap: 'bg-[#F5F3FF] text-[#7C3AED]' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center justify-between rounded-2xl border border-[#E6EAF2] bg-white p-5"
            >
              <div>
                <p className="text-xs font-medium text-[#6B7280]">{stat.label}</p>
                <p className="mt-1.5 text-2xl font-bold text-[#111827]">{stat.value}</p>
              </div>
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.wrap}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-[#111827]">Daftar Akun Pengelola (FR-06)</h2>
            <p className="text-xs text-[#6B7280]">
              Setiap akun terlindungi Inactivity Session Timeout 15 menit (NFR-06).
            </p>
          </div>
          {isSuperAdmin && (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              Tambah Pengguna
            </button>
          )}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#EEF2F6]">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[#EEF2F6] bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
              <tr>
                <th className="px-4 py-3">Pengguna</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Login Terakhir</th>
                <th className="px-4 py-3">Status</th>
                {isSuperAdmin && <th className="px-4 py-3 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {loading ? (
                <tr>
                  <td colSpan={isSuperAdmin ? 5 : 4} className="px-4 py-10 text-center text-xs text-[#64748B]">
                    Memuat pengguna dari database...
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-[#F8FAFF]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${AVATAR_BG[user.role]}`}
                        >
                          {initialsFrom(user.name)}
                        </span>
                        <div>
                          <p className="font-semibold text-[#111827]">{user.name}</p>
                          <p className="text-xs text-[#6B7280]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${ROLE_BADGE[user.role]}`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#4B5563]">
                      {user.lastLoginAt
                        ? new Intl.DateTimeFormat('id-ID', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          }).format(new Date(user.lastLoginAt))
                        : 'Belum pernah'}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          user.isActive
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#F3F4F6] text-[#6B7280]'
                        }`}
                      >
                        {user.isActive ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    {isSuperAdmin && (
                      <td className="px-4 py-3.5 text-right">
                        {user.id !== currentUser?.id ? (
                          <button
                            type="button"
                            onClick={() => void handleToggleActive(user)}
                            className="cursor-pointer rounded-lg border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-semibold text-[#374151] hover:bg-[#F3F4F6]"
                          >
                            {user.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                          </button>
                        ) : (
                          <span className="text-[11px] text-[#9CA3AF]">Anda</span>
                        )}
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && isSuperAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            aria-hidden="true"
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 bg-[#0F172A]/40 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#E6EAF2] bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-[#111827]">Tambah Akun Pengelola</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-[#6B7280] hover:bg-[#F3F4F6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3.5">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#374151]">Nama Lengkap</span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-sm focus:border-[#2563EB] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#374151]">Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-sm focus:border-[#2563EB] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#374151]">Kata Sandi Awal</span>
                <input
                  required
                  minLength={6}
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-sm focus:border-[#2563EB] focus:outline-none"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-[#374151]">Peran (Role)</span>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
                  className="h-10 w-full cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-3 text-sm focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="CONTENT_EDITOR">CONTENT_EDITOR</option>
                  <option value="VIEWER">VIEWER</option>
                  <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                </select>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-10 cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-4 text-xs font-semibold text-[#374151]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminUsersPage() {
  return (
    <AdminShell title="Pengguna & RBAC" showBack>
      <UsersContent />
    </AdminShell>
  );
}
