import { ShieldCheck, UserCheck, UserPlus, Users } from 'lucide-react';
import { AdminShell } from '@/components/layout/admin-shell';

const MOCK_ADMIN_USERS = [
  {
    initials: 'AD',
    name: 'Admin Utama Diskominfo Agam',
    email: 'admin@eksplora.go.id',
    role: 'SUPER_ADMIN',
    roleBadge: 'bg-[#EFF6FF] text-[#1D4ED8]',
    avatarBg: 'bg-[#DBEAFE] text-[#1D4ED8]',
    scope: 'Akses penuh CMS, Master Data, Dashboard Analytics, & Manajemen RBAC',
    status: 'Aktif',
  },
  {
    initials: 'ED',
    name: 'Editor Konten Pariwisata Agam',
    email: 'editor.wisata@eksplora.go.id',
    role: 'CONTENT_EDITOR',
    roleBadge: 'bg-[#ECFDF5] text-[#047857]',
    avatarBg: 'bg-[#DCFCE7] text-[#15803D]',
    scope: 'CRUD konten 6 domain & pengajuan publikasi CMS',
    status: 'Aktif',
  },
  {
    initials: 'KP',
    name: 'Kepala Bidang Promosi Pariwisata',
    email: 'kabid.promosi@eksplora.go.id',
    role: 'VIEWER',
    roleBadge: 'bg-[#FFFBEB] text-[#B45309]',
    avatarBg: 'bg-[#FEF3C7] text-[#B45309]',
    scope: 'Akses read-only Dashboard Analytics & tren pencarian',
    status: 'Aktif',
  },
];

export default function AdminUsersPage() {
  return (
    <AdminShell title="Pengguna & RBAC" showBack>
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Total Pengguna', value: '3', icon: Users, wrap: 'bg-[#EFF6FF] text-[#2563EB]' },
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
            <button
              type="button"
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              Tambah Pengguna
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#EEF2F6]">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#EEF2F6] bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                <tr>
                  <th className="px-4 py-3">Pengguna</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Cakupan Hak Akses</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {MOCK_ADMIN_USERS.map((user) => (
                  <tr key={user.email} className="hover:bg-[#F8FAFF]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${user.avatarBg}`}
                        >
                          {user.initials}
                        </span>
                        <div>
                          <p className="font-semibold text-[#111827]">{user.name}</p>
                          <p className="text-xs text-[#6B7280]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${user.roleBadge}`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#4B5563]">{user.scope}</td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[10px] font-bold text-[#15803D]">
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
