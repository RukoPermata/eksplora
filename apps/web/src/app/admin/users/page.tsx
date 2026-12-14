import { ShieldCheck, UserPlus } from 'lucide-react';
import { AdminShell } from '@/components/layout/admin-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const MOCK_ADMIN_USERS = [
  {
    name: 'Admin Utama Diskominfo',
    email: 'admin@eksplora.go.id',
    role: 'SUPER_ADMIN',
    scope: 'Akses penuh CMS, Master Data, Analytics, & Manajemen RBAC',
    status: 'Aktif',
  },
  {
    name: 'Operator Pariwisata & Budaya',
    email: 'editor.wisata@eksplora.go.id',
    role: 'CONTENT_EDITOR',
    scope: 'CRUD konten 6 domain & pengajuan publikasi',
    status: 'Aktif',
  },
  {
    name: 'Kepala Bidang Promosi',
    email: 'kabid.promosi@eksplora.go.id',
    role: 'VIEWER',
    scope: 'Akses read-only Dashboard Analytics & tren pencarian',
    status: 'Aktif',
  },
];

export default function AdminUsersPage() {
  return (
    <AdminShell
      title="Manajemen Pengguna & RBAC"
      subtitle="Pengelolaan akun pengelola dan hak akses berbasis peran (FR-06)"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-2.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>3 Role aktif: SUPER_ADMIN, CONTENT_EDITOR, VIEWER</span>
          </div>
          <Button type="button" variant="primary">
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            Tambah Pengguna
          </Button>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-surface-muted/60 text-xs font-semibold text-muted-foreground uppercase">
                <tr>
                  <th className="px-5 py-3.5">Pengguna</th>
                  <th className="px-5 py-3.5">Peran (Role)</th>
                  <th className="px-5 py-3.5">Cakupan Hak Akses</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_ADMIN_USERS.map((user) => (
                  <tr key={user.email} className="hover:bg-surface-muted/35">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant="primary">{user.role}</Badge>
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">{user.scope}</td>
                    <td className="px-5 py-4">
                      <Badge variant="success">{user.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminShell>
  );
}
