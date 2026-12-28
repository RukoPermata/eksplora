# Eksplora

> **Explore More, Discover Better.**

Platform informasi dan eksplorasi pariwisata berbasis web dan rekomendasi AI (*Database-First Hybrid Recommendation*) untuk **Kabupaten Agam, Sumatera Barat**.

Proyek ini dikembangkan sebagai tugas besar mata kuliah **Manajemen Proyek (Manpro)** S1 Rekayasa Perangkat Lunak, Telkom University (Kelompok A - SE-48-03).

---

## Struktur Monorepo

```text
eksplora/
├── apps/
│   ├── web/            # Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP
│   └── api/            # Backend: NestJS 11, TypeScript, REST API, Prisma ORM, PostgreSQL 16, Swagger
├── packages/
│   ├── types/          # Shared TypeScript API contracts & domain enums (FR-01 – FR-06)
│   └── config/         # Shared tsconfig & konfigurasi identitas situs/wilayah dinamis
├── docs/               # KAK, PMP, dokumentasi arsitektur & API
├── docker-compose.yml  # PostgreSQL 16 untuk development lokal
└── pnpm-workspace.yaml
```

---

## Fitur Utama (Cakupan FR-01 s.d. FR-06)

- **FR-01: Direktori Pariwisata Terpadu (6 Domain)**: Objek Wisata, Kuliner Khas, Akomodasi, Transportasi, Pemandu Wisata, dan Event & Festival.
- **FR-02: Pencarian & Multi-Filter**: Pencarian *full-text* serta penyaringan berdasarkan domain, kecamatan, kisaran anggaran, fasilitas, dan urutan (*popular/rating/price*).
- **FR-03: Rekomendasi Wisata AI**: Pendekatan *Database-First Hybrid* (filtering PostgreSQL → *deterministic scoring* → ringkasan penjelasan + logging `ai_recommendation_logs`). Wisatawan **tidak wajib login**.
- **FR-04: CMS Pengelola**: CRUD penuh (`POST/PATCH/DELETE /api/v1/admin/tourism`) dengan ganti URL foto sampul, status `DRAFT`/`PUBLISHED`/`ARCHIVED`, toggle unggulan, dan *audit log*.
- **FR-05: Dashboard Analytics**: KPI live, grafik Recharts, dan log aktivitas tim dari PostgreSQL (`GET /api/v1/admin/analytics/summary`).
- **FR-06: Manajemen Akses & RBAC**: Login/logout JWT HS256 via cookie `HttpOnly`, 3 peran (`SUPER_ADMIN`, `CONTENT_EDITOR`, `VIEWER`), kelola akun pengelola, dan auto-logout **15 menit** saat tidak aktif (NFR-06).

---

## Tech Stack

- **Frontend (`apps/web`)**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Lucide Icons, GSAP + ScrollTrigger (halaman publik).
- **Backend (`apps/api`)**: NestJS 11, TypeScript, RESTful JSON API, Swagger/OpenAPI, Helmet, class-validator, Jest.
- **Database**: PostgreSQL 16 (lokal Docker atau **Supabase**) + Prisma ORM (19 tabel).
- **Package Manager**: `pnpm` Workspaces.

---

## Prasyarat

- Node.js >= 20
- pnpm >= 9
- Docker *(opsional, jika memakai PostgreSQL lokal; tidak wajib jika memakai Supabase)*

---

## Menjalankan Proyek Secara Lokal

1. **Salin environment variables**:
   ```bash
   cp .env.example .env
   ```
   Untuk backend `apps/api`, siapkan `apps/api/.env` berisi `DATABASE_URL` dan `DIRECT_URL`:
   - **PostgreSQL lokal**: jalankan `pnpm db:up`, lalu pakai `DATABASE_URL` dan `DIRECT_URL` default dari `.env.example`.
   - **Supabase (jaringan IPv4)**:
     - `DATABASE_URL`: **Transaction Pooler** (port `6543`) dengan query `?pgbouncer=true`.
     - `DIRECT_URL`: **Session Pooler** (port `5432`, host `*.pooler.supabase.com` - hindari `db.<ref>.supabase.co` jika jaringan hanya IPv4).

2. **Install dependencies & build shared packages**:
   ```bash
   pnpm install
   pnpm --filter @eksplora/config build
   pnpm --filter @eksplora/types build
   ```

3. **Generate client, push schema, dan seed data awal (Kabupaten Agam)**:
   ```bash
   pnpm --filter @eksplora/api prisma:generate
   pnpm --filter @eksplora/api prisma:push
   pnpm --filter @eksplora/api prisma:seed
   ```
   Seed mengisi **3 roles, 9 permissions, 3 akun admin demo, 6 kecamatan Agam, 11 kategori, 8 fasilitas, dan 22 data pariwisata lintas 6 domain**.

4. **Jalankan frontend dan backend bersamaan**:
   ```bash
   pnpm dev
   ```
   - Website Publik: `http://localhost:3000`
   - Explore & Multi-Filter: `http://localhost:3000/explore`
   - Rekomendasi AI: `http://localhost:3000/recommendations`
   - Portal Admin (UI preview): `http://localhost:3000/admin/login`
   - Backend API: `http://localhost:4000/api/v1`
   - Swagger Docs: `http://localhost:4000/api/docs`

---

## Endpoint REST API Publik yang Tersedia

| Method | Endpoint | Fungsi |
|---|---|---|
| `GET` | `/api/v1/health` | Status layanan backend & provider AI |
| `GET` | `/api/v1/master` | Data kecamatan, kategori, fasilitas, dan jumlah item per domain |
| `GET` | `/api/v1/tourism` | Pencarian & multi-filter (`q`, `type`, `districtSlug`, `maxPrice`, `facilities`, `sort`, `page`, `limit`) |
| `GET` | `/api/v1/tourism/:slug` | Detail lengkap item 6 domain beserta item terkait |
| `POST` | `/api/v1/recommendations` | Rekomendasi wisata *Database-First Hybrid* (FR-03) |

---

## Pengujian & Build

```bash
pnpm typecheck
pnpm test
pnpm build
```

---

## Pengaturan Wilayah & Provider AI

- Ubah `NEXT_PUBLIC_REGION_NAME` (dan `NEXT_PUBLIC_APP_NAME`) pada `.env` untuk mengganti nama Kabupaten/Kota atau brand secara terpusat.
- Ubah `AI_PROVIDER` (`gemini`, `groq`, `openai`, atau `mock`) beserta API key terkait di `.env` untuk memilih penyedia LLM.
- **Jangan pernah commit file `.env` atau kredensial ke repository.**
