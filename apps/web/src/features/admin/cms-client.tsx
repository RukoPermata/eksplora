'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type {
  MasterDataPayload,
  PublicTourismItem,
  TourismItemStatus,
  TourismItemType,
} from '@eksplora/types';
import {
  ExternalLink,
  Eye,
  Loader2,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { AdminShell, useAdminUser } from '@/components/layout/admin-shell';
import {
  createAdminTourism,
  deleteAdminTourism,
  fetchAdminTourismList,
  updateAdminTourism,
} from '@/lib/admin-api';
import { ApiClientError } from '@/lib/api-client';
import {
  DOMAIN_META_MAP,
  TOURISM_DOMAINS,
  fetchMasterData,
  formatPriceRange,
} from '@/lib/tourism-api';
import { cn } from '@/lib/utils';

const DOMAIN_BADGE_STYLES: Record<TourismItemType, string> = {
  DESTINATION: 'bg-[#ECFDF5] text-[#047857]',
  CULINARY: 'bg-[#EFF6FF] text-[#1D4ED8]',
  ACCOMMODATION: 'bg-[#FEF2F2] text-[#B91C1C]',
  TRANSPORTATION: 'bg-[#FFFBEB] text-[#B45309]',
  TOUR_GUIDE: 'bg-[#F5F3FF] text-[#6D28D9]',
  EVENT: 'bg-[#ECFEFF] text-[#0E7490]',
};

const STATUS_BADGE_STYLES: Record<TourismItemStatus, string> = {
  PUBLISHED: 'bg-[#DCFCE7] text-[#15803D]',
  DRAFT: 'bg-[#FEF3C7] text-[#B45309]',
  ARCHIVED: 'bg-[#F3F4F6] text-[#4B5563]',
};

interface DrawerFormState {
  id: string | null;
  title: string;
  itemType: TourismItemType;
  districtSlug: string;
  categorySlug: string;
  summary: string;
  description: string;
  address: string;
  priceMin: number;
  priceMax: number;
  priceUnit: string;
  operatingHours: string;
  contactPhone: string;
  status: TourismItemStatus;
  isFeatured: boolean;
  imageUrl: string;
}

const EMPTY_FORM: DrawerFormState = {
  id: null,
  title: '',
  itemType: 'DESTINATION',
  districtSlug: 'matur',
  categorySlug: 'wisata-alam-pegunungan',
  summary: '',
  description: '',
  address: '',
  priceMin: 0,
  priceMax: 0,
  priceUnit: 'belum dikonfirmasi',
  operatingHours: '',
  contactPhone: '',
  status: 'PUBLISHED',
  isFeatured: false,
  imageUrl: '',
};

function CmsContent({ onCountChange }: { onCountChange: (count: number) => void }) {
  const user = useAdminUser();
  const canEdit = user?.role === 'SUPER_ADMIN' || user?.role === 'CONTENT_EDITOR';

  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const initialAction = searchParams.get('action');

  const [master, setMaster] = React.useState<MasterDataPayload | null>(null);
  const [items, setItems] = React.useState<PublicTourismItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [query, setQuery] = React.useState(initialQ);
  const [selectedType, setSelectedType] = React.useState<TourismItemType | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = React.useState<TourismItemStatus | 'ALL'>('ALL');

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [form, setForm] = React.useState<DrawerFormState>(EMPTY_FORM);
  const [saving, setSaving] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<{ type: 'success' | 'error'; text: string } | null>(
    null,
  );

  React.useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  const showNotice = React.useCallback((type: 'success' | 'error', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 5000);
  }, []);

  const loadData = React.useCallback(async () => {
    try {
      const [masterData, adminItems] = await Promise.all([
        fetchMasterData(),
        fetchAdminTourismList(),
      ]);
      setMaster(masterData);
      setItems(adminItems);
      onCountChange(adminItems.length);
    } catch (err) {
      const msg = err instanceof ApiClientError ? err.message : 'Gagal memuat data CMS.';
      showNotice('error', msg);
    } finally {
      setLoading(false);
    }
  }, [onCountChange, showNotice]);

  React.useEffect(() => {
    if (!user) return;
    void loadData();
  }, [user, loadData]);

  React.useEffect(() => {
    if (initialAction === 'create' && canEdit) {
      setForm(EMPTY_FORM);
      setDrawerOpen(true);
    }
  }, [initialAction, canEdit]);

  const availableCategories = React.useMemo(() => {
    const cats = master?.categories ?? [];
    const matching = cats.filter((c) => c.itemType === form.itemType);
    return matching.length > 0 ? matching : cats;
  }, [master, form.itemType]);

  const filteredItems = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedType !== 'ALL' && item.itemType !== selectedType) return false;
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.districtName} ${item.categoryName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, query, selectedType, statusFilter]);

  const openCreateDrawer = () => {
    const firstCat =
      master?.categories.find((c) => c.itemType === 'DESTINATION')?.slug ?? 'wisata-alam-pegunungan';
    setForm({ ...EMPTY_FORM, categorySlug: firstCat });
    setDrawerOpen(true);
  };

  const openEditDrawer = (item: PublicTourismItem) => {
    setForm({
      id: item.id,
      title: item.title,
      itemType: item.itemType,
      districtSlug: item.districtSlug,
      categorySlug: item.categorySlug,
      summary: item.summary,
      description: item.description,
      address: item.address,
      priceMin: item.priceMin,
      priceMax: item.priceMax,
      priceUnit: item.priceUnit,
      operatingHours: item.operatingHours ?? '',
      contactPhone: item.contactPhone ?? '',
      status: item.status,
      isFeatured: item.isFeatured,
      imageUrl: item.imageUrl ?? '',
    });
    setDrawerOpen(true);
  };

  const handleDomainChange = (nextType: TourismItemType) => {
    const firstCat = master?.categories.find((c) => c.itemType === nextType)?.slug;
    setForm((prev) => ({
      ...prev,
      itemType: nextType,
      categorySlug: firstCat ?? prev.categorySlug,
    }));
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canEdit) return;
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        itemType: form.itemType,
        categorySlug: form.categorySlug,
        districtSlug: form.districtSlug,
        summary: form.summary,
        description: form.description || form.summary,
        address: form.address || undefined,
        priceMin: Number(form.priceMin) || 0,
        priceMax: Number(form.priceMax) || 0,
        priceUnit: form.priceUnit || 'belum dikonfirmasi',
        operatingHours: form.operatingHours || null,
        contactPhone: form.contactPhone || null,
        imageUrl: form.imageUrl.trim() || null,
        isFeatured: form.isFeatured,
        status: form.status,
      };

      if (form.id) {
        await updateAdminTourism(form.id, payload);
        showNotice('success', `Konten "${form.title}" berhasil diperbarui ke database.`);
      } else {
        await createAdminTourism(payload);
        showNotice('success', `Konten "${form.title}" berhasil ditambahkan ke database.`);
      }

      setDrawerOpen(false);
      await loadData();
    } catch (err) {
      const msg = err instanceof ApiClientError ? err.message : 'Gagal menyimpan perubahan.';
      showNotice('error', msg);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: PublicTourismItem) => {
    if (!canEdit) return;
    const confirmed = window.confirm(
      `Hapus konten "${item.title}" dari direktori pariwisata publik?`,
    );
    if (!confirmed) return;

    setDeletingId(item.id);
    try {
      await deleteAdminTourism(item.id);
      showNotice('success', `Konten "${item.title}" berhasil dihapus.`);
      await loadData();
    } catch (err) {
      const msg = err instanceof ApiClientError ? err.message : 'Gagal menghapus konten.';
      showNotice('error', msg);
    } finally {
      setDeletingId(null);
    }
  };

  const publishedCount = items.filter((i) => i.status === 'PUBLISHED').length;
  const draftCount = items.filter((i) => i.status === 'DRAFT').length;

  return (
    <>
      <div className="space-y-5">
        {notice && (
          <div
            className={cn(
              'flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium',
              notice.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-red-200 bg-red-50 text-red-700',
            )}
          >
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Tutup pemberitahuan"
              className="cursor-pointer hover:opacity-75"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Summary Strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Konten', value: items.length, accent: 'text-[#2563EB]' },
            { label: 'Terpublikasi', value: publishedCount, accent: 'text-[#059669]' },
            { label: 'Draft', value: draftCount, accent: 'text-[#D97706]' },
            { label: 'Domain Aktif', value: '6 / 6', accent: 'text-[#7C3AED]' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between rounded-2xl border border-[#E6EAF2] bg-white px-5 py-4"
            >
              <span className="text-xs font-medium text-[#6B7280]">{stat.label}</span>
              <span className={`text-xl font-bold tabular-nums ${stat.accent}`}>{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Toolbar & Domain Tabs */}
        <div className="rounded-2xl border border-[#E6EAF2] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,0.03)]">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-col gap-2.5 sm:flex-row">
              <label className="relative flex-1 sm:max-w-sm">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari judul, kategori, atau kecamatan..."
                  className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] pl-10 pr-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
                />
              </label>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as TourismItemStatus | 'ALL')}
                aria-label="Filter status konten"
                className="h-10 cursor-pointer rounded-xl border border-[#E5E7EB] bg-white px-3 text-xs font-semibold text-[#374151] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="ALL">Semua Status</option>
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="DRAFT">DRAFT</option>
                <option value="ARCHIVED">ARCHIVED</option>
              </select>
            </div>

            {canEdit ? (
              <button
                type="button"
                onClick={openCreateDrawer}
                className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-[0_6px_14px_rgba(37,99,235,0.22)] transition-colors hover:bg-[#1D4ED8]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Tambah Konten Baru
              </button>
            ) : (
              <span className="rounded-xl bg-[#F3F4F6] px-3 py-2 text-xs font-medium text-[#6B7280]">
                Mode Read-Only ({user?.role})
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedType('ALL')}
              className={cn(
                'shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                selectedType === 'ALL'
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]',
              )}
            >
              Semua ({items.length})
            </button>
            {TOURISM_DOMAINS.map((domain) => {
              const count = items.filter((i) => i.itemType === domain.type).length;
              const active = selectedType === domain.type;
              return (
                <button
                  key={domain.type}
                  type="button"
                  onClick={() => setSelectedType(domain.type)}
                  className={cn(
                    'shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors',
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]',
                  )}
                >
                  {domain.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          {/* Data Table */}
          <div className="mt-5 overflow-x-auto rounded-xl border border-[#EEF2F6]">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-[#EEF2F6] bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                <tr>
                  <th className="px-4 py-3">Konten</th>
                  <th className="px-4 py-3">Domain</th>
                  <th className="px-4 py-3">Kecamatan</th>
                  <th className="px-4 py-3">Kisaran Biaya</th>
                  <th className="px-4 py-3">Views</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-xs text-[#64748B]">
                      Memuat daftar konten dari database...
                    </td>
                  </tr>
                ) : filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-xs text-[#64748B]">
                      Tidak ada konten yang cocok dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => {
                    const domain = DOMAIN_META_MAP[item.itemType];
                    return (
                      <tr key={item.id} className="transition-colors hover:bg-[#F8FAFF]">
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.imageUrl ?? domain.imageUrl}
                              alt={item.title}
                              loading="lazy"
                              className="h-11 w-14 shrink-0 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <p className="flex items-center gap-1.5 truncate font-semibold text-[#111827]">
                                <span className="truncate">{item.title}</span>
                                {item.isFeatured && (
                                  <Star
                                    className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-500"
                                    aria-label="Destinasi unggulan"
                                  />
                                )}
                              </p>
                              <p className="truncate text-xs text-[#6B7280]">{item.categoryName}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${DOMAIN_BADGE_STYLES[item.itemType]}`}
                          >
                            {domain.shortLabel}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-[#4B5563]">
                          {item.districtName}
                        </td>
                        <td className="px-4 py-3.5 text-xs font-semibold text-[#111827] tabular-nums">
                          {formatPriceRange(item)}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#4B5563] tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                            {item.viewCount.toLocaleString('id-ID')}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold ${STATUS_BADGE_STYLES[item.status]}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            {canEdit && (
                              <button
                                type="button"
                                onClick={() => openEditDrawer(item)}
                                aria-label={`Edit ${item.title}`}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                            )}
                            <Link
                              href={`/destinations/${item.slug}`}
                              target="_blank"
                              aria-label={`Pratinjau ${item.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#ECFDF5] hover:text-[#059669]"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                            {canEdit && (
                              <button
                                type="button"
                                disabled={deletingId === item.id}
                                onClick={() => void handleDelete(item)}
                                aria-label={`Hapus ${item.title}`}
                                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#FEF2F2] hover:text-[#DC2626] disabled:opacity-50"
                              >
                                {deletingId === item.id ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Trash2 className="h-4 w-4" />
                                )}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-[#6B7280]">
            <span>
              Menampilkan <strong className="text-[#111827]">{filteredItems.length}</strong> dari{' '}
              <strong className="text-[#111827]">{items.length}</strong> konten
            </span>
            <span>Terhubung ke PostgreSQL via REST API (FR-04)</span>
          </div>
        </div>
      </div>

      {/* Slide-Over Drawer Form */}
      {drawerOpen && canEdit && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            aria-hidden="true"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-[#0F172A]/35 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 flex h-full w-full max-w-[480px] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6EAF2] px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-[#111827]">
                  {form.id ? 'Edit Konten Pariwisata' : 'Tambah Konten Baru'}
                </h2>
                <p className="text-xs text-[#6B7280]">
                  {DOMAIN_META_MAP[form.itemType].label} • FR-04
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup panel form"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#4B5563] hover:bg-[#F3F4F6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-1 flex-col overflow-hidden">
              <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#374151]">Judul Konten</span>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Contoh: Puncak Lawang"
                    className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Domain</span>
                    <select
                      value={form.itemType}
                      onChange={(e) => handleDomainChange(e.target.value as TourismItemType)}
                      className="h-10 w-full cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-3 text-xs font-medium focus:border-[#2563EB] focus:outline-none"
                    >
                      {TOURISM_DOMAINS.map((d) => (
                        <option key={d.type} value={d.type}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Status</span>
                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm({ ...form, status: e.target.value as TourismItemStatus })
                      }
                      className="h-10 w-full cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-3 text-xs font-medium focus:border-[#2563EB] focus:outline-none"
                    >
                      <option value="DRAFT">DRAFT</option>
                      <option value="PUBLISHED">PUBLISHED</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Kategori</span>
                    <select
                      value={form.categorySlug}
                      onChange={(e) => setForm({ ...form, categorySlug: e.target.value })}
                      className="h-10 w-full cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-3 text-xs font-medium focus:border-[#2563EB] focus:outline-none"
                    >
                      {availableCategories.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Kecamatan</span>
                    <select
                      value={form.districtSlug}
                      onChange={(e) => setForm({ ...form, districtSlug: e.target.value })}
                      className="h-10 w-full cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-3 text-xs font-medium focus:border-[#2563EB] focus:outline-none"
                    >
                      {(master?.districts ?? []).map((d) => (
                        <option key={d.slug} value={d.slug}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Harga Min</span>
                    <input
                      type="number"
                      min={0}
                      value={form.priceMin}
                      onChange={(e) => setForm({ ...form, priceMin: Number(e.target.value) })}
                      className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-xs tabular-nums focus:border-[#2563EB] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Harga Max</span>
                    <input
                      type="number"
                      min={0}
                      value={form.priceMax}
                      onChange={(e) => setForm({ ...form, priceMax: Number(e.target.value) })}
                      className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-xs tabular-nums focus:border-[#2563EB] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Satuan</span>
                    <input
                      value={form.priceUnit}
                      onChange={(e) => setForm({ ...form, priceUnit: e.target.value })}
                      placeholder="orang / porsi"
                      className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-xs focus:border-[#2563EB] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#374151]">Alamat Lengkap</span>
                  <input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Nagari ..., Kecamatan ..., Kabupaten Agam"
                    className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-xs focus:border-[#2563EB] focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Jam Operasional</span>
                    <input
                      value={form.operatingHours}
                      onChange={(e) => setForm({ ...form, operatingHours: e.target.value })}
                      placeholder="Opsional"
                      className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-xs focus:border-[#2563EB] focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#374151]">Telepon</span>
                    <input
                      value={form.contactPhone}
                      onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                      placeholder="Opsional"
                      className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-xs focus:border-[#2563EB] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#374151]">Ringkasan</span>
                  <textarea
                    required
                    rows={3}
                    value={form.summary}
                    onChange={(e) => setForm({ ...form, summary: e.target.value })}
                    className="w-full rounded-xl border border-[#D1D5DB] p-3 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#374151]">Deskripsi Lengkap</span>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full rounded-xl border border-[#D1D5DB] p-3 text-sm focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#374151]">URL Foto Sampul</span>
                  <input
                    value={form.imageUrl}
                    onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                    placeholder="https://..."
                    className="h-10 w-full rounded-xl border border-[#D1D5DB] px-3 text-xs focus:border-[#2563EB] focus:outline-none"
                  />
                </label>

                {form.imageUrl && (
                  <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F3F4F6]">
                    <img
                      src={form.imageUrl}
                      alt="Pratinjau sampul"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-3.5 py-2.5 text-xs font-semibold text-[#374151]">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                    className="h-4 w-4 accent-[#2563EB]"
                  />
                  <span>Tampilkan sebagai Unggulan (Hero & Sorotan)</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2.5 border-t border-[#E6EAF2] bg-[#F9FAFB] px-6 py-4">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="h-10 cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-4 text-xs font-semibold text-[#374151] hover:bg-[#F3F4F6]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-5 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}

export function CmsClient() {
  const [contentCount, setContentCount] = React.useState<number | undefined>(undefined);
  return (
    <AdminShell title="Kelola Konten Pariwisata" showBack contentCount={contentCount}>
      <CmsContent onCountChange={setContentCount} />
    </AdminShell>
  );
}
