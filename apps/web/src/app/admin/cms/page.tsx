'use client';

import * as React from 'react';
import type { TourismItemStatus, TourismItemType } from '@eksplora/types';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { AdminShell } from '@/components/layout/admin-shell';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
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
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  DOMAIN_META_MAP,
  MOCK_TOURISM_ITEMS,
  TOURISM_DOMAINS,
  formatPriceRange,
  type TourismItem,
} from '@/data/mock-tourism';

interface CmsFormState {
  title: string;
  itemType: TourismItemType;
  categoryName: string;
  districtName: string;
  status: TourismItemStatus;
}

const STATUS_OPTIONS: { value: TourismItemStatus; label: string }[] = [
  { value: 'DRAFT', label: 'Draft' },
  { value: 'PUBLISHED', label: 'Published' },
  { value: 'ARCHIVED', label: 'Archived' },
];

const EMPTY_FORM: CmsFormState = {
  title: '',
  itemType: 'DESTINATION',
  categoryName: '',
  districtName: 'Kec. Kota Lama',
  status: 'DRAFT',
};

function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || `konten-baru-${Date.now()}`;
}

export default function AdminCmsPage() {
  const [items, setItems] = React.useState<TourismItem[]>(MOCK_TOURISM_ITEMS);
  const [query, setQuery] = React.useState('');
  const [selectedType, setSelectedType] = React.useState<TourismItemType | 'ALL'>('ALL');
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [form, setForm] = React.useState<CmsFormState>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = React.useState<TourismItem | null>(null);

  const filteredItems = items.filter((item) => {
    if (selectedType !== 'ALL' && item.itemType !== selectedType) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        item.districtName.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const openCreateDialog = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  };

  const openEditDialog = (item: TourismItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      itemType: item.itemType,
      categoryName: item.categoryName,
      districtName: item.districtName,
      status: item.status,
    });
    setDialogOpen(true);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) return;

    const domain = DOMAIN_META_MAP[form.itemType];
    const today = new Date().toISOString().slice(0, 10);

    if (editingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title,
                itemType: form.itemType,
                categoryName: form.categoryName.trim() || domain.label,
                districtName: form.districtName.trim() || item.districtName,
                status: form.status,
                updatedAt: today,
              }
            : item,
        ),
      );
    } else {
      const newItem: TourismItem = {
        id: `itm-${Date.now()}`,
        slug: slugify(title),
        itemType: form.itemType,
        title,
        categoryName: form.categoryName.trim() || domain.label,
        districtSlug: 'kota-lama',
        districtName: form.districtName.trim() || 'Kec. Kota Lama',
        summary: `Konten baru ${title} ditambahkan melalui CMS (preview lokal).`,
        description: `Konten baru ${title} ditambahkan melalui CMS (preview lokal).`,
        address: 'Alamat belum dilengkapi',
        operatingHours: 'Setiap hari, 08.00 – 17.00 WIB',
        contactPhone: '-',
        priceMin: 0,
        priceMax: 0,
        priceUnit: 'orang',
        rating: 0,
        viewCount: 0,
        facilities: [],
        tags: [],
        imageUrl: domain.imageUrl,
        gallery: [domain.imageUrl],
        fallbackGradient: domain.gradient,
        isFeatured: false,
        status: form.status,
        updatedAt: today,
      };
      setItems((prev) => [newItem, ...prev]);
    }

    setDialogOpen(false);
    setEditingId(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setItems((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <AdminShell
      title="Content Management System (CMS)"
      subtitle="Kelola data objek wisata, kuliner, akomodasi, transportasi, pemandu, dan event (FR-04)"
    >
      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-2.5 sm:flex-row">
            <label className="relative max-w-md flex-1">
              <span className="sr-only">Cari konten CMS</span>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari judul konten atau kecamatan..."
                className="bg-surface pl-10 pr-4"
              />
            </label>

            <Select
              value={selectedType}
              onValueChange={(value) => setSelectedType(value as TourismItemType | 'ALL')}
            >
              <SelectTrigger
                aria-label="Filter domain CMS"
                className="w-full bg-surface px-3.5 sm:w-[200px]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Semua 6 Domain</SelectItem>
                {TOURISM_DOMAINS.map((domain) => (
                  <SelectItem key={domain.type} value={domain.type}>
                    {domain.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button type="button" variant="primary" onClick={openCreateDialog}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Tambah Konten Baru
          </Button>
        </div>

        <Card className="overflow-hidden">
          <Table>
            <TableHeader className="bg-surface-muted/60 text-xs font-semibold text-muted-foreground uppercase">
              <TableRow className="hover:bg-transparent">
                <TableHead className="px-5 py-3.5 text-muted-foreground">Konten</TableHead>
                <TableHead className="px-5 py-3.5 text-muted-foreground">Domain</TableHead>
                <TableHead className="px-5 py-3.5 text-muted-foreground">Lokasi</TableHead>
                <TableHead className="px-5 py-3.5 text-muted-foreground">Kisaran Biaya</TableHead>
                <TableHead className="px-5 py-3.5 text-muted-foreground">Status</TableHead>
                <TableHead className="px-5 py-3.5 text-right text-muted-foreground">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="px-5 py-4 whitespace-normal">
                    <p className="font-semibold text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.categoryName}</p>
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <Badge variant="primary">{DOMAIN_META_MAP[item.itemType].shortLabel}</Badge>
                  </TableCell>
                  <TableCell className="px-5 py-4 text-muted-foreground">{item.districtName}</TableCell>
                  <TableCell className="px-5 py-4 font-medium text-foreground">
                    {formatPriceRange(item)}
                  </TableCell>
                  <TableCell className="px-5 py-4">
                    <Badge variant="success">{item.status}</Badge>
                  </TableCell>
                  <TableCell className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={`Ubah ${item.title}`}
                            onClick={() => openEditDialog(item)}
                            className="h-9 w-9 rounded-lg text-muted-foreground hover:bg-surface-muted hover:text-primary"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Ubah konten</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={`Hapus ${item.title}`}
                            onClick={() => setDeleteTarget(item)}
                            className="h-9 w-9 rounded-lg text-muted-foreground hover:bg-red-50 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Hapus konten</TooltipContent>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingId(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingId ? 'Ubah Konten' : 'Tambah Konten Baru'}</DialogTitle>
            <DialogDescription>
              Perubahan hanya tersimpan di tampilan preview CMS ini dan belum memengaruhi API.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="cms-title" className="text-xs font-semibold text-foreground">
                Judul Konten
              </Label>
              <Input
                id="cms-title"
                value={form.title}
                onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Contoh: Puncak Lawang Sunrise Point"
                required
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="cms-domain" className="text-xs font-semibold text-foreground">
                  Domain
                </Label>
                <Select
                  value={form.itemType}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, itemType: value as TourismItemType }))
                  }
                >
                  <SelectTrigger id="cms-domain">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TOURISM_DOMAINS.map((domain) => (
                      <SelectItem key={domain.type} value={domain.type}>
                        {domain.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cms-status" className="text-xs font-semibold text-foreground">
                  Status
                </Label>
                <Select
                  value={form.status}
                  onValueChange={(value) =>
                    setForm((prev) => ({ ...prev, status: value as TourismItemStatus }))
                  }
                >
                  <SelectTrigger id="cms-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_OPTIONS.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="cms-category" className="text-xs font-semibold text-foreground">
                  Kategori
                </Label>
                <Input
                  id="cms-category"
                  value={form.categoryName}
                  onChange={(e) => setForm((prev) => ({ ...prev, categoryName: e.target.value }))}
                  placeholder="Wisata Alam"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cms-district" className="text-xs font-semibold text-foreground">
                  Lokasi / Kecamatan
                </Label>
                <Input
                  id="cms-district"
                  value={form.districtName}
                  onChange={(e) => setForm((prev) => ({ ...prev, districtName: e.target.value }))}
                  placeholder="Kec. Kota Lama"
                />
              </div>
            </div>

            <DialogFooter className="pt-2">
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Batal
                </Button>
              </DialogClose>
              <Button type="submit" variant="primary">
                {editingId ? 'Simpan Perubahan' : 'Simpan Konten'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus konten ini?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget
                ? `"${deleteTarget.title}" akan dihapus dari daftar preview CMS.`
                : 'Konten ini akan dihapus dari daftar preview CMS.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={handleDelete}>
              Hapus Konten
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AdminShell>
  );
}
