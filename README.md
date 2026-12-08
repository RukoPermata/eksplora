# Eksplora

> **Explore More, Discover Better.**

Platform informasi dan eksplorasi pariwisata berbasis web dan rekomendasi AI (Database-First Hybrid Recommendation) untuk wilayah Kabupaten/Kota di Indonesia.

## Struktur Monorepo

```text
eksplora/
├── apps/
│   ├── web/            # Frontend — Next.js 16, React 19, TypeScript, Tailwind CSS v4, shadcn/ui
│   └── api/            # Backend — NestJS, TypeScript, REST API, Prisma ORM, MySQL 8, Swagger
├── packages/
│   ├── types/          # Shared TypeScript API contracts & domain enums
│   └── config/         # Shared tsconfig & konfigurasi identitas situs/wilayah dinamis
├── docs/               # KAK, PMP, dokumentasi arsitektur & API
├── docker-compose.yml  # MySQL 8 untuk development lokal
└── pnpm-workspace.yaml
```

## Prasyarat

- Node.js >= 20
- pnpm >= 9
- Docker (untuk menjalankan MySQL 8 lokal)

## Menjalankan Proyek Secara Lokal

1. Salin environment variables:
   ```bash
   cp .env.example .env
   ```
2. Jalankan database MySQL 8:
   ```bash
   pnpm db:up
   ```
3. Install dependencies & build shared packages:
   ```bash
   pnpm install
   pnpm --filter @eksplora/config build
   pnpm --filter @eksplora/types build
   ```
4. Jalankan frontend dan backend bersamaan:
   ```bash
   pnpm dev
   ```
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:4000/api/v1`
   - Swagger Docs: `http://localhost:4000/api/docs`

## Pengaturan Nama Wilayah & Provider AI

- Ubah `NEXT_PUBLIC_REGION_NAME` (dan `NEXT_PUBLIC_APP_NAME` bila diperlukan) pada `.env` untuk mengganti nama Kabupaten/Kota secara terpusat.
- Ubah `AI_PROVIDER` (`gemini`, `groq`, `openai`, atau `mock`) beserta API key terkait di `.env` untuk memilih penyedia LLM rekomendasi wisata.
