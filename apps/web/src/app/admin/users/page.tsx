'use client';

import * as React from 'react';
import type { UserRole } from '@eksplora/types';
import { ShieldCheck, UserPlus } from 'lucide-react';
import { AdminShell } from '@/components/layout/admin-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface AdminUser {
  name: string;
  email: string;
  role: UserRole;
  scope: string;
  status: string;
}

const MOCK_ADMIN_USERS: AdminUser[] = [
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

const ROLE_OPTIONS: { value: UserRole; label: string; scope: string }[] = [
  {
    value: 'SUPER_ADMIN',
    label: 'SUPER_ADMIN',
    scope: 'Akses penuh CMS, Master Data, Analytics, & Manajemen RBAC',
  },
  {
    value: 'CONTENT_EDITOR',
    label: 'CONTENT_EDITOR',
    scope: 'CRUD konten 6 domain & pengajuan publikasi',
  },
  {
    value: 'VIEWER',
    label: 'VIEWER',
    scope: 'Akses read-only Dashboard Analytics & tren pencarian',
  },
];

export default function AdminUsersPage() {
  const [users, setUsers] = React.useState<AdminUser[]>(MOCK_ADMIN_USERS);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [role, setRole] = React.useState<UserRole>('CONTENT_EDITOR');

  const handleAddUser = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;

    const roleMeta = ROLE_OPTIONS.find((option) => option.value === role) ?? ROLE_OPTIONS[1];
    setUsers((prev) => [
      {
        name: trimmedName,
        email: trimmedEmail,
        role,
        scope: roleMeta.scope,
        status: 'Aktif',
      },
      ...prev,
    ]);
    setName('');
    setEmail('');
    setRole('CONTENT_EDITOR');
    setDialogOpen(false);
  };

  return (
    <AdminShell
      title="Manajemen Pengguna & RBAC"
      subtitle="Pengelolaan akun pengelola dan hak akses berbasis peran (FR-06)"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-2.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{users.length} akun pengelola • 3 Role aktif: SUPER_ADMIN, CONTENT_EDITOR, VIEWER</span>
          </div>
          <Button type="button" variant="primary" onClick={() => setDialogOpen(true)}>
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            Tambah Pengguna
          </Button>
        </div>

        <Card className="overflow-hidden">
          <Table>
            <TableHeader className="bg-surface-muted/60 text-xs font-semibold text-muted-foreground uppercase">
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-5 py-3.5 text-muted-foreground">Pengguna</TableHead>
                <TableHead className="px-5 py-3.5 text-muted-foreground">Peran (Role)</TableHead>
                <TableHead className="px-5 py-3.5 text-muted-foreground">Cakupan Hak Akses</TableHead>
                <TableHead className="px-5 py-3.5 text-muted-foreground">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.email}>
                  <TableCell className="px-5 py-4 whitespace-normal">
                    <p className="font-semibold text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <Badge variant="primary">{user.role}</Badge>
                  </TableCell>
                  <TableCell className="px-5 py-4 whitespace-normal text-muted-foreground">
                    {user.scope}
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <Badge variant="success">{user.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah Pengguna Baru</DialogTitle>
            <DialogDescription>
              Akun baru hanya ditambahkan ke tampilan preview RBAC ini dan belum memengaruhi API.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddUser} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="user-name" className="text-xs font-semibold text-foreground">
                Nama Lengkap
              </Label>
              <Input
                id="user-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Operator Wisata Alam"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="user-email" className="text-xs font-semibold text-foreground">
                Email Pengelola
              </Label>
              <Input
                id="user-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="operator@eksplora.go.id"
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="user-role" className="text-xs font-semibold text-foreground">
                Peran (Role)
              </Label>
              <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                <SelectTrigger id="user-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLE_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <DialogFooter className="pt-2">
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Batal
                </Button>
              </DialogClose>
              <Button type="submit" variant="primary">
                Simpan Pengguna
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminShell>
  );
}
