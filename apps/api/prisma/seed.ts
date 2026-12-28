import { randomBytes, scryptSync } from 'node:crypto';
import {
  PrismaClient,
  TourismItemStatus,
  TourismItemType,
  UserRoleCode,
} from '@prisma/client';

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

interface SeedItem {
  slug: string;
  itemType: TourismItemType;
  title: string;
  categorySlug: string;
  districtSlug: string;
  summary: string;
  description: string;
  address: string;
  latitude?: number | null;
  longitude?: number | null;
  priceMin: number;
  priceMax: number;
  priceUnit: string;
  operatingHours?: string | null;
  contactPhone?: string | null;
  contactWebsite?: string | null;
  tags: string[];
  ratingAvg: number;
  isFeatured: boolean;
  viewCount: number;
  imageUrl: string;
  facilitySlugs: string[];
  eventDetail?: {
    startDate: Date;
    endDate?: Date | null;
    organizer?: string | null;
    ticketInfo?: string | null;
  };
  tourGuideDetail?: {
    languages: string[];
    certificationNo?: string | null;
    experienceYears: number;
    serviceArea?: string | null;
  };
  transportationDetail?: {
    vehicleType: string;
    routeInfo?: string | null;
    capacity?: string | null;
    scheduleInfo?: string | null;
  };
  accommodationDetail?: {
    starRating?: number | null;
    checkInTime?: string | null;
    checkOutTime?: string | null;
    roomTypes?: Array<{ name: string; capacity: number; price: number }>;
  };
}

// Placeholder foto bertema terverifikasi (HTTP 200) - gambar spesifik destinasi akan diganti melalui CMS
const PLACEHOLDER_IMAGES = {
  highland:
    'https://images.unsplash.com/photo-1602154663343-89fe0bf541ab?auto=format&fit=crop&w=1400&q=80',
  terrace:
    'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1400&q=80',
  lake:
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80',
  valley:
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80',
  waterfall:
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80',
  heritage:
    'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1400&q=80',
  coast:
    'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=1400&q=80',
  culinary1:
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=80',
  culinary2:
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80',
  coffee:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80',
  villa1:
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80',
  villa2:
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80',
  bus:
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1400&q=80',
  car:
    'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=80',
  guide:
    'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1400&q=80',
  festival:
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80',
  lakeBoat:
    'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1400&q=80',
  natureRidge:
    'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1400&q=80',
};

/**
 * 36 entri terverifikasi dari dataset-pariwisata-kabupaten-agam.md (28 Des 2026).
 * Puncak Kabun dikecualikan karena status administratifnya di Kabupaten Agam belum terverifikasi.
 * Data yang tidak tercantum di sumber (harga, jam, telepon) tidak dikarang.
 */
const SEED_ITEMS: SeedItem[] = [
  // ================= 10 OBJEK WISATA (DESTINATION) =================
  {
    slug: 'puncak-lawang',
    itemType: TourismItemType.DESTINATION,
    title: 'Puncak Lawang',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'matur',
    summary:
      'Puncak dataran tinggi sekitar 1.210 mdpl di Nagari Lawang dengan panorama Danau Maninjau dan lokasi olahraga paralayang.',
    description:
      'Puncak dataran tinggi sekitar 1.210 mdpl dengan panorama langsung ke Danau Maninjau. Juga dikenal sebagai lokasi olahraga paralayang dan flying fox di Kabupaten Agam. Harga tiket dan jam operasional resmi perlu dikonfirmasi langsung di lokasi.',
    address: 'Nagari Lawang, Kecamatan Matur, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/puncak-lawang1582102624.html',
    tags: ['alam', 'pegunungan', 'paralayang', 'panorama', 'danau', 'spot-foto'],
    ratingAvg: 4.9,
    isFeatured: true,
    viewCount: 6420,
    imageUrl: PLACEHOLDER_IMAGES.highland,
    facilitySlugs: ['spot-foto'],
  },
  {
    slug: 'lawang-park',
    itemType: TourismItemType.DESTINATION,
    title: 'Lawang Park',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'matur',
    summary:
      'Taman wisata dataran tinggi di Nagari Lawang dengan panorama Danau Maninjau, area outbound, kebun stroberi, dan penginapan.',
    description:
      'Taman wisata dataran tinggi dengan pemandangan Danau Maninjau yang memiliki berbagai aktivitas rekreasi seperti kebun stroberi, perahu kayu, outbound, dan fasilitas penginapan. Tarif dan jam buka perlu dikonfirmasi langsung.',
    address: 'Nagari Lawang, Kecamatan Matur, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/lawang-park1582536905.html',
    tags: ['alam', 'pegunungan', 'keluarga', 'outbound', 'taman', 'spot-foto'],
    ratingAvg: 4.8,
    isFeatured: true,
    viewCount: 4890,
    imageUrl: PLACEHOLDER_IMAGES.terrace,
    facilitySlugs: ['ramah-keluarga', 'spot-foto'],
  },
  {
    slug: 'danau-maninjau',
    itemType: TourismItemType.DESTINATION,
    title: 'Danau Maninjau',
    categorySlug: 'wisata-danau-air',
    districtSlug: 'tanjung-raya',
    summary:
      'Danau vulkanik ikon wisata Kabupaten Agam di Kecamatan Tanjung Raya dengan akses jalan lingkar dan kuliner ikan rinuak serta pensi.',
    description:
      'Danau vulkanik yang menjadi salah satu ikon wisata utama Kabupaten Agam. Kawasan sekitarnya terkenal dengan panorama kaldera, akses jalan lingkar danau, serta kuliner khas ikan rinuak dan pensi. Kawasan danau gratis; fasilitas tertentu dapat berbayar.',
    address: 'Nagari Maninjau dan nagari-nagari sekeliling danau, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'orang',
    contactWebsite: 'https://infopublik.id/kategori/nusantara/814304/index.html',
    tags: ['danau', 'alam', 'kuliner', 'panorama', 'hemat', 'keluarga'],
    ratingAvg: 4.9,
    isFeatured: true,
    viewCount: 7210,
    imageUrl: PLACEHOLDER_IMAGES.lake,
    facilitySlugs: ['spot-foto', 'ramah-keluarga'],
  },
  {
    slug: 'kelok-44',
    itemType: TourismItemType.DESTINATION,
    title: 'Kelok 44',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'matur',
    summary:
      'Jalur perbukitan dengan 44 tikungan penghubung dataran tinggi dan Danau Maninjau, ikon wisata serta rute bersepeda Agam.',
    description:
      'Jalur perbukitan dengan 44 tikungan yang menghubungkan kawasan dataran tinggi Bukittinggi–Matur dengan Danau Maninjau. Menjadi salah satu ikon wisata dan jalur bersepeda di Kabupaten Agam. Dapat dilalui sepanjang hari; kondisi jalan perlu diperhatikan.',
    address: 'Jalan Bukittinggi–Maninjau, kawasan Kecamatan Matur, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'orang',
    operatingHours: 'Dapat dilalui sepanjang hari',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/objek-wisata-kelok-441601607545.html',
    tags: ['alam', 'panorama', 'hemat', 'road-trip', 'sepeda', 'spot-foto'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 4120,
    imageUrl: PLACEHOLDER_IMAGES.natureRidge,
    facilitySlugs: ['spot-foto'],
  },
  {
    slug: 'tabiang-takuruang',
    itemType: TourismItemType.DESTINATION,
    title: 'Tabiang Takuruang',
    categorySlug: 'wisata-lembah-ngarai',
    districtSlug: 'iv-koto',
    summary:
      'Formasi batuan menjulang di tengah lembah Ngarai Sianok, bagian dari kawasan Geopark Ngarai Sianok–Maninjau.',
    description:
      'Formasi batuan menjulang yang dikelilingi lembah Ngarai Sianok dan termasuk objek dalam kawasan Geopark Ngarai Sianok–Maninjau. Titik alamat jorong, harga tiket, dan jam operasional masih perlu dikonfirmasi langsung.',
    address: 'Kawasan Sianok, Kecamatan IV Koto, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/tabiang-takuruang1582621768.html',
    tags: ['alam', 'geowisata', 'lembah', 'tebing', 'spot-foto'],
    ratingAvg: 4.8,
    isFeatured: true,
    viewCount: 5340,
    imageUrl: PLACEHOLDER_IMAGES.valley,
    facilitySlugs: ['spot-foto'],
  },
  {
    slug: 'danau-tarusan-kamang',
    itemType: TourismItemType.DESTINATION,
    title: 'Danau Tarusan Kamang',
    categorySlug: 'wisata-danau-air',
    districtSlug: 'kamang-magek',
    summary:
      'Danau musiman (Telaga Ajaib) di Kamang Mudiak yang padang rumputnya dapat tergenang air secara alami dari celah batu.',
    description:
      'Dikenal sebagai Telaga Ajaib karena hamparan padang rumputnya dapat tergenang air pada waktu tertentu melalui fenomena air yang muncul dari celah batu. Kondisi genangan air berubah secara berkala.',
    address: 'Nagari Kamang Mudiak, Kecamatan Kamang Magek, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Kondisi genangan air berubah berkala',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/danau-tarusan-kamang1582792438.html',
    tags: ['danau', 'alam', 'geowisata', 'unik', 'spot-foto'],
    ratingAvg: 4.7,
    isFeatured: false,
    viewCount: 3150,
    imageUrl: PLACEHOLDER_IMAGES.lakeBoat,
    facilitySlugs: ['spot-foto'],
  },
  {
    slug: 'sajuta-janjang',
    itemType: TourismItemType.DESTINATION,
    title: 'Sajuta Janjang',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'banuhampu',
    summary:
      'Jalur tangga panjang di lereng Gunung Singgalang yang menghubungkan beberapa jorong dengan panorama sawah dan pegunungan.',
    description:
      'Jalur tangga panjang di lereng Gunung Singgalang, Nagari Pakan Sinayan, Kecamatan Banuhampu, yang menghubungkan beberapa jorong serta menawarkan panorama alam, persawahan, dan pegunungan.',
    address: 'Nagari Pakan Sinayan, Kecamatan Banuhampu, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/sajuta-janjang1582621198.html',
    tags: ['alam', 'pegunungan', 'trekking', 'tangga', 'spot-foto'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 2890,
    imageUrl: PLACEHOLDER_IMAGES.heritage,
    facilitySlugs: ['spot-foto'],
  },
  {
    slug: 'air-terjun-langkuik-tinggi',
    itemType: TourismItemType.DESTINATION,
    title: 'Air Terjun Langkuik Tinggi',
    categorySlug: 'wisata-danau-air',
    districtSlug: 'malalak',
    summary:
      'Air terjun di kawasan hutan Jorong Nyiur, Malalak, dengan akses perjalanan menantang dan vegetasi alam asri.',
    description:
      'Air terjun yang berada di kawasan hutan Jorong Nyiur, Kecamatan Malalak, dengan akses perjalanan trekking yang menantang. Lingkungannya masih memiliki vegetasi dan keanekaragaman alam yang terjaga.',
    address: 'Jorong Nyiur, Kecamatan Malalak, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/air-terjun-langkuik-tinggi1582792332.html',
    tags: ['alam', 'air-terjun', 'trekking', 'petualangan', 'hutan'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 3260,
    imageUrl: PLACEHOLDER_IMAGES.waterfall,
    facilitySlugs: ['spot-foto'],
  },
  {
    slug: 'kawasan-ngarai-sianok-agam',
    itemType: TourismItemType.DESTINATION,
    title: 'Kawasan Ngarai Sianok (Sisi Agam)',
    categorySlug: 'wisata-lembah-ngarai',
    districtSlug: 'iv-koto',
    summary:
      'Lembah curam memanjang dari Koto Gadang menuju Sianok Anam Suku yang berada di wilayah administratif Kabupaten Agam.',
    description:
      'Lembah curam yang memanjang dari kawasan Koto Gadang menuju Sianok Anam Suku. Kawasan Ngarai Sianok berada di perbatasan Kota Bukittinggi dan Kabupaten Agam; entri ini khusus memuat bagian yang berada di sisi Kabupaten Agam.',
    address: 'Nagari Koto Gadang dan Nagari Sianok Anam Suku, Kecamatan IV Koto, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/kawasan-ngarai-sianok1582100580.html',
    tags: ['alam', 'lembah', 'geowisata', 'budaya', 'spot-foto'],
    ratingAvg: 4.9,
    isFeatured: true,
    viewCount: 6890,
    imageUrl: PLACEHOLDER_IMAGES.valley,
    facilitySlugs: ['spot-foto'],
  },
  {
    slug: 'taman-muko-muko',
    itemType: TourismItemType.DESTINATION,
    title: 'Taman Muko-Muko',
    categorySlug: 'wisata-danau-air',
    districtSlug: 'tanjung-raya',
    summary:
      'Area rekreasi tepian Danau Maninjau di Nagari Koto Malintang, dekat PLTA Maninjau, untuk beristirahat menikmati danau.',
    description:
      'Area rekreasi di tepian Danau Maninjau, Nagari Koto Malintang, tidak jauh dari PLTA Maninjau. Dibangun sebagai tempat beristirahat dan menikmati pemandangan danau serta lokasi langganan festival budaya kawasan Maninjau.',
    address: 'Nagari Koto Malintang, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://disparpora.agamkab.go.id/wisata/alam/taman-muko-muko1582532234.html',
    tags: ['danau', 'taman', 'alam', 'santai', 'keluarga'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 2540,
    imageUrl: PLACEHOLDER_IMAGES.coast,
    facilitySlugs: ['ramah-keluarga', 'spot-foto'],
  },

  // ================= 6 KULINER KHAS (CULINARY) =================
  {
    slug: 'palai-rinuak-uni-nel',
    itemType: TourismItemType.CULINARY,
    title: 'Palai Rinuak Uni Nel',
    categorySlug: 'kuliner-minang-agam',
    districtSlug: 'tanjung-raya',
    summary:
      'Rumah makan olahan ikan rinuak khas Danau Maninjau: palai, peyek, rakik, dan perkedel rinuak.',
    description:
      'Rumah makan di kawasan Gasang, Nagari Maninjau, yang dikenal dengan olahan ikan rinuak khas Danau Maninjau. Menyediakan palai, peyek, rakik, dan perkedel rinuak.',
    address: 'Gasang, Jalan Maninjau–Lubuk Basung, Nagari Maninjau, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://kuliner.visitbeautifulwestsumatra.id/spot-kuliner/palai-rinuak-uni-nel/',
    tags: ['kuliner', 'rinuak', 'danau', 'tradisional', 'rumah-makan'],
    ratingAvg: 4.8,
    isFeatured: true,
    viewCount: 3820,
    imageUrl: PLACEHOLDER_IMAGES.culinary1,
    facilitySlugs: ['restoran-kafe'],
  },
  {
    slug: 'rm-batu-lambuik',
    itemType: TourismItemType.CULINARY,
    title: 'Rumah Makan Batu Lambuik',
    categorySlug: 'kuliner-minang-agam',
    districtSlug: 'tanjung-raya',
    summary:
      'Rumah makan di jalur wisata Maninjau–Lubuk Basung dengan hidangan khas Minangkabau dan olahan ikan lokal.',
    description:
      'Rumah makan di jalur wisata Maninjau–Lubuk Basung, Nagari Bayua, Kecamatan Tanjung Raya. Tercatat dalam Sisparnas Kemenparekraf dan dikenal dengan hidangan khas Minangkabau serta olahan ikan lokal.',
    address: 'Jalan Maninjau–Lubuk Basung, Nagari Bayua, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://sisparnas.kemenpar.go.id/p/71938',
    tags: ['kuliner', 'minang', 'ikan', 'rumah-makan'],
    ratingAvg: 4.7,
    isFeatured: false,
    viewCount: 2410,
    imageUrl: PLACEHOLDER_IMAGES.culinary2,
    facilitySlugs: ['restoran-kafe'],
  },
  {
    slug: 'rm-adek-maninjau',
    itemType: TourismItemType.CULINARY,
    title: 'Rumah Makan Adek',
    categorySlug: 'kuliner-minang-agam',
    districtSlug: 'tanjung-raya',
    summary:
      'Amenitas rumah makan lokal di jalur Maninjau–Lubuk Basung yang tercatat pada direktori Sisparnas.',
    description:
      'Tercatat sebagai amenitas rumah makan dalam Sistem Informasi Sarana Pariwisata Nasional (Sisparnas) di Nagari Maninjau. Catatan: status verifikasi Dinas Pariwisata pada direktori masih perlu dikonfirmasi.',
    address: 'Jalan Maninjau–Lubuk Basung, Nagari Maninjau, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://sisparnas.kemenpar.go.id/p/71472',
    tags: ['kuliner', 'rumah-makan', 'lokal'],
    ratingAvg: 4.4,
    isFeatured: false,
    viewCount: 980,
    imageUrl: PLACEHOLDER_IMAGES.culinary2,
    facilitySlugs: ['restoran-kafe'],
  },
  {
    slug: 'rm-parit-indah',
    itemType: TourismItemType.CULINARY,
    title: 'Rumah Makan Parit Indah',
    categorySlug: 'kuliner-minang-agam',
    districtSlug: 'tanjung-raya',
    summary:
      'Rumah makan lokal di Jalan Raya Maninjau, Nagari Koto Kaciak, tercatat dalam direktori Sisparnas.',
    description:
      'Tercatat sebagai amenitas rumah makan di kawasan wisata Tanjung Raya. Catatan: status verifikasi Dinas Pariwisata pada direktori Sisparnas belum terpenuhi dan perlu konfirmasi lapangan.',
    address: 'Jalan Raya Maninjau, Nagari Koto Kaciak, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://sisparnas.kemenpar.go.id/p/71605',
    tags: ['kuliner', 'rumah-makan', 'lokal'],
    ratingAvg: 4.3,
    isFeatured: false,
    viewCount: 840,
    imageUrl: PLACEHOLDER_IMAGES.culinary1,
    facilitySlugs: ['restoran-kafe'],
  },
  {
    slug: 'kuliner-palai-rinuak',
    itemType: TourismItemType.CULINARY,
    title: 'Palai Rinuak (Kuliner Tradisional)',
    categorySlug: 'kopi-kudapan-lokal',
    districtSlug: 'tanjung-raya',
    summary:
      'Produk kuliner khas Danau Maninjau berupa olahan ikan rinuak berbumbu kelapa yang dibungkus dan dimasak seperti pepes.',
    description:
      'Palai Rinuak merupakan jenis makanan tradisional khas kawasan Danau Maninjau, bukan nama restoran tertentu. Ikan rinuak dibumbui kelapa parut dan rempah lalu dibungkus daun pisang serta dimasak hingga harum.',
    address: 'Nagari Maninjau, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://infopublik.id/kategori/nusantara/814304/index.html',
    tags: ['kuliner', 'tradisional', 'rinuak', 'danau', 'produk-lokal'],
    ratingAvg: 4.9,
    isFeatured: false,
    viewCount: 3120,
    imageUrl: PLACEHOLDER_IMAGES.coffee,
    facilitySlugs: [],
  },
  {
    slug: 'randang-paku-jo-pensi',
    itemType: TourismItemType.CULINARY,
    title: 'Randang Paku Jo Pensi',
    categorySlug: 'kopi-kudapan-lokal',
    districtSlug: 'tanjung-raya',
    summary:
      'Olahan pakis dan pensi Danau Maninjau berbumbu rendang, terdaftar sebagai produk wisata Desa Wisata Maninjau.',
    description:
      'Olahan pakis (paku) dan kerang pensi Danau Maninjau yang dimasak dengan bumbu rendang hingga mengering. Terdaftar sebagai produk kuliner wisata Desa Wisata Maninjau di Jadesta Kemenparekraf.',
    address: 'Desa Wisata Maninjau, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 10000,
    priceMax: 10000,
    priceUnit: 'paket mulai',
    contactWebsite: 'https://jadesta.kemenpar.go.id/paket/randang_paku_jo_pensi',
    tags: ['kuliner', 'tradisional', 'pensi', 'danau', 'hemat', 'produk-lokal'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 2290,
    imageUrl: PLACEHOLDER_IMAGES.culinary2,
    facilitySlugs: [],
  },

  // ================= 8 AKOMODASI (ACCOMMODATION) =================
  {
    slug: 'parkside-nuansa-maninjau-resort',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Parkside Nuansa Maninjau Resort',
    categorySlug: 'resor-eco-lodge',
    districtSlug: 'matur',
    summary:
      'Resort dengan pemandangan Danau Maninjau berisi 56 kamar/suite, kolam renang, restoran, gym, sauna, dan lapangan olahraga.',
    description:
      'Resort di kawasan Embun Pagi, Nagari Matua Mudiak, Kecamatan Matur, dengan panorama Danau Maninjau. Memiliki 56 kamar/suite menurut situs resminya beserta kolam renang, restoran, gym, sauna, dan lapangan olahraga. Tarif kamar perlu dikonfirmasi langsung.',
    address: 'Embun Pagi, Nagari Matua Mudiak, Kecamatan Matur, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Check-in 14.00, check-out 12.00',
    contactWebsite: 'https://www.parksidehotels.com/parkside-nuansa-maninjau-resort/',
    tags: ['akomodasi', 'resort', 'danau', 'keluarga', 'panorama'],
    ratingAvg: 4.8,
    isFeatured: true,
    viewCount: 3420,
    imageUrl: PLACEHOLDER_IMAGES.villa1,
    facilitySlugs: ['restoran-kafe', 'ramah-keluarga', 'spot-foto'],
    accommodationDetail: {
      checkInTime: '14:00 WIB',
      checkOutTime: '12:00 WIB',
    },
  },
  {
    slug: 'hotel-sakura-syariah-lubuk-basung',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Hotel Sakura Syariah',
    categorySlug: 'resor-eco-lodge',
    districtSlug: 'lubuk-basung',
    summary: 'Hotel berkonsep syariah yang berlokasi di pusat Nagari Lubuk Basung, Kabupaten Agam.',
    description:
      'Hotel berkonsep syariah di Jalan Diponegoro, pusat Kecamatan Lubuk Basung. Bersumber dari listing lokasi bisnis; tarif kamar dan fasilitas rinci perlu dikonfirmasi langsung.',
    address: 'Jalan Diponegoro No. 241, Nagari Lubuk Basung, Kecamatan Lubuk Basung, Kabupaten Agam, Sumatera Barat 26452',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://www.google.com/maps/search/?api=1&query=Hotel+Sakura+Syariah+Lubuk+Basung',
    tags: ['akomodasi', 'hotel', 'syariah', 'lubuk-basung'],
    ratingAvg: 4.4,
    isFeatured: false,
    viewCount: 1120,
    imageUrl: PLACEHOLDER_IMAGES.villa2,
    facilitySlugs: [],
  },
  {
    slug: 'homestay-raudhatul-jannah-candung',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Homestay Raudhatul Jannah',
    categorySlug: 'homestay-nagari',
    districtSlug: 'candung',
    summary: 'Homestay lokal di kawasan Koto Hilalang, Nagari Lambah, Kecamatan Candung.',
    description:
      'Homestay lokal di Kecamatan Candung yang tercatat pada direktori lokasi bisnis. Tarif dan status operasional rinci perlu dikonfirmasi langsung.',
    address: 'Koto Hilalang, Nagari Lambah, Kecamatan Candung, Kabupaten Agam, Sumatera Barat 26192',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://www.google.com/maps/search/?api=1&query=Homestay+Raudhatul+Jannah+Candung+Agam',
    tags: ['akomodasi', 'homestay', 'candung'],
    ratingAvg: 4.4,
    isFeatured: false,
    viewCount: 780,
    imageUrl: PLACEHOLDER_IMAGES.villa2,
    facilitySlugs: [],
  },
  {
    slug: 'homestay-syariah-mamaku-lubuk-basung',
    itemType: TourismItemType.ACCOMMODATION,
    title: "Homestay Syari'ah Mamaku",
    categorySlug: 'homestay-nagari',
    districtSlug: 'lubuk-basung',
    summary: 'Penginapan rumahan berkonsep syariah untuk keluarga di kawasan Balai Ahad, Lubuk Basung.',
    description:
      'Penginapan rumahan berkonsep syariah di Jalan Pemuda, Nagari Lubuk Basung. Tarif kamar dan fasilitas lengkap perlu dikonfirmasi langsung kepada pengelola.',
    address: 'Jalan Pemuda, Balai Ahad, Nagari Lubuk Basung, Kecamatan Lubuk Basung, Kabupaten Agam, Sumatera Barat 26451',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://www.google.com/maps/search/?api=1&query=Homestay+Syariah+Mamaku+Lubuk+Basung',
    tags: ['akomodasi', 'homestay', 'syariah', 'keluarga'],
    ratingAvg: 4.5,
    isFeatured: false,
    viewCount: 830,
    imageUrl: PLACEHOLDER_IMAGES.villa2,
    facilitySlugs: ['ramah-keluarga'],
  },
  {
    slug: 'bagoes-view-cottages-maninjau',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Bagoes View Cottages and Monggong Cafe',
    categorySlug: 'resor-eco-lodge',
    districtSlug: 'tanjung-raya',
    summary: 'Akomodasi cottage di jalur Maninjau–Lubuk Basung yang dilengkapi kafe.',
    description:
      'Akomodasi berbentuk cottage di kawasan Nagari Maninjau, Kecamatan Tanjung Raya, yang juga memiliki fasilitas kafe. Tarif kamar perlu dikonfirmasi langsung.',
    address: 'Jalan Maninjau–Lubuk Basung, Nagari Maninjau, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat 26471',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://www.google.com/maps/search/?api=1&query=Bagoes+View+Cottages+Maninjau',
    tags: ['akomodasi', 'cottage', 'kafe', 'danau'],
    ratingAvg: 4.5,
    isFeatured: false,
    viewCount: 1360,
    imageUrl: PLACEHOLDER_IMAGES.villa1,
    facilitySlugs: ['restoran-kafe'],
  },
  {
    slug: 'rumah-pakankamih-tilatang-kamang',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Rumah Pakankamih',
    categorySlug: 'homestay-nagari',
    districtSlug: 'tilatang-kamang',
    summary: 'Akomodasi villa dengan area berkumpul untuk keluarga dan rombongan di Nagari Gadut.',
    description:
      'Akomodasi villa untuk keluarga maupun rombongan di kawasan Gadut, Kecamatan Tilatang Kamang. Tarif sewa dan jadwal ketersediaan perlu dikonfirmasi langsung.',
    address: 'Jalan Raya Pakan Kamis No. KM 5 No. 9, Nagari Gadut, Kecamatan Tilatang Kamang, Kabupaten Agam, Sumatera Barat 26152',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://www.google.com/maps/search/?api=1&query=Rumah+Pakankamih+Agam',
    tags: ['akomodasi', 'villa', 'keluarga', 'grup'],
    ratingAvg: 4.5,
    isFeatured: false,
    viewCount: 940,
    imageUrl: PLACEHOLDER_IMAGES.villa2,
    facilitySlugs: ['ramah-keluarga'],
  },
  {
    slug: 'kamang-resort-convention',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Kamang Resort & Convention',
    categorySlug: 'resor-eco-lodge',
    districtSlug: 'kamang-magek',
    summary: 'Resort dan ruang kegiatan kelompok di Nagari Kamang Mudiak dengan Rawang Resto & Cafe.',
    description:
      'Resort di Nagari Kamang Mudiak yang menyediakan akomodasi villa, ruang kegiatan kelompok, serta Rawang Resto & Cafe. Listing mencantumkan jam operasional 08.00–23.00; tarif perlu dikonfirmasi langsung.',
    address: 'Jalan Raya Pauah–Bukittinggi, Nagari Kamang Mudiak, Kecamatan Kamang Magek, Kabupaten Agam, Sumatera Barat 26152',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Listing mencantumkan 08.00–23.00',
    contactWebsite: 'https://www.google.com/maps/search/?api=1&query=Kamang+Resort+Convention+Agam',
    tags: ['akomodasi', 'resort', 'villa', 'grup', 'restoran'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 1580,
    imageUrl: PLACEHOLDER_IMAGES.villa1,
    facilitySlugs: ['restoran-kafe', 'ramah-keluarga'],
  },
  {
    slug: 'hotel-dmountsky-banuhampu',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Hotel Dmountsky',
    categorySlug: 'resor-eco-lodge',
    districtSlug: 'banuhampu',
    summary: 'Hotel di Kecamatan Banuhampu sebagai basis perjalanan menuju wilayah Agam dan sekitarnya.',
    description:
      'Hotel yang berlokasi di Jalan Raya Kapas Panji, Nagari Taluak Ampek Suku, Kecamatan Banuhampu. Dapat menjadi pilihan penginapan untuk menjelajahi kawasan Agam. Tarif kamar perlu dikonfirmasi langsung.',
    address: 'Jalan Raya Kapas Panji No. 1, Nagari Taluak Ampek Suku, Kecamatan Banuhampu, Kabupaten Agam, Sumatera Barat 26181',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://www.google.com/maps/search/?api=1&query=Hotel+Dmountsky+Agam',
    tags: ['akomodasi', 'hotel', 'banuhampu'],
    ratingAvg: 4.4,
    isFeatured: false,
    viewCount: 1090,
    imageUrl: PLACEHOLDER_IMAGES.villa2,
    facilitySlugs: [],
  },

  // ================= 3 TRANSPORTASI (TRANSPORTATION) =================
  {
    slug: 'ultra-trans-lubuk-basung',
    itemType: TourismItemType.TRANSPORTATION,
    title: 'Ultra Trans',
    categorySlug: 'rental-kendaraan',
    districtSlug: 'lubuk-basung',
    summary: 'Rental mobil lokal di Lubuk Basung dengan pilihan lepas kunci, pengemudi, dan antar-jemput.',
    description:
      'Rental mobil untuk kebutuhan wisata, keluarga, dan perjalanan bisnis di Lubuk Basung dan sekitarnya. Harga publikasi situs mulai Rp250.000/18 jam untuk unit tertentu; konfirmasi langsung diperlukan sebelum transaksi.',
    address: 'Jalan Diponegoro, Villa Tiara 1, Simpang 3 Lubuk Basung, Kecamatan Lubuk Basung, Kabupaten Agam, Sumatera Barat',
    priceMin: 250000,
    priceMax: 250000,
    priceUnit: '18 jam (mulai)',
    operatingHours: 'Layanan 24/7 menurut situs',
    contactWebsite: 'https://ultratrans.id/',
    tags: ['transportasi', 'rental', 'mobil', 'keluarga', 'lubuk-basung'],
    ratingAvg: 4.7,
    isFeatured: false,
    viewCount: 1620,
    imageUrl: PLACEHOLDER_IMAGES.car,
    facilitySlugs: [],
    transportationDetail: {
      vehicleType: 'Mobil penumpang (lepas kunci / dengan pengemudi)',
      routeInfo: 'Lubuk Basung dan wilayah sekitar Kabupaten Agam',
      scheduleInfo: 'Layanan 24/7 menurut situs resmi',
    },
  },
  {
    slug: 'molly-rent-car-agam',
    itemType: TourismItemType.TRANSPORTATION,
    title: 'Molly Rent Car',
    categorySlug: 'rental-kendaraan',
    districtSlug: 'tanjung-raya',
    summary: 'Penyedia rental mobil wisata yang melayani Lubuk Basung, Maninjau, Matur, IV Koto, dan Banuhampu.',
    description:
      'Penyedia rental mobil untuk perjalanan wisata dan antar-jemput lintas kecamatan di Kabupaten Agam. Armada mencakup Avanza, Xenia, Innova, Fortuner, hingga Elf. Alamat kantor fisik belum tercantum; harga publikasi mulai Rp182.000/hari.',
    address: 'Melayani wilayah Lubuk Basung, Maninjau, Matur, IV Koto, dan Banuhampu, Kabupaten Agam, Sumatera Barat',
    priceMin: 182000,
    priceMax: 182000,
    priceUnit: 'hari (mulai)',
    operatingHours: '24 jam menurut situs',
    contactWebsite: 'https://mollyrentcar.com/rental-mobil/agam/',
    tags: ['transportasi', 'rental', 'mobil', 'grup', 'hemat'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 1410,
    imageUrl: PLACEHOLDER_IMAGES.car,
    facilitySlugs: [],
    transportationDetail: {
      vehicleType: 'Avanza, Xenia, Innova, Fortuner, Elf',
      routeInfo: 'Lubuk Basung, Maninjau, Matur, IV Koto, Banuhampu, dan wilayah Agam lainnya',
      scheduleInfo: 'Layanan 24 jam menurut situs',
    },
  },
  {
    slug: 'travel-bukittinggi-maninjau-lubuk-basung',
    itemType: TourismItemType.TRANSPORTATION,
    title: 'Jasa Travel Bukittinggi–Maninjau–Lubuk Basung',
    categorySlug: 'angkutan-wisata-resmi',
    districtSlug: 'banuhampu',
    summary: 'Layanan travel penumpang rute Bukittinggi, Maninjau, dan Lubuk Basung dari kawasan Padang Lua.',
    description:
      'Layanan travel antarwilayah yang mencantumkan rute Bukittinggi, Maninjau, dan Lubuk Basung dengan lokasi tercatat di Nagari Padang Lua, Kecamatan Banuhampu. Tarif dan jadwal keberangkatan memerlukan konfirmasi langsung.',
    address: 'Jalan Sentral, Jalan Padang Lua–Maninjau, Nagari Padang Lua, Kecamatan Banuhampu, Kabupaten Agam, Sumatera Barat 26181',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Konfirmasi langsung diperlukan',
    contactWebsite: 'https://www.semuabis.com/jasa-travel-bukittinggi-maninjau-lubuk-0852-6403-8001',
    tags: ['transportasi', 'travel', 'rute', 'maninjau'],
    ratingAvg: 4.5,
    isFeatured: false,
    viewCount: 1180,
    imageUrl: PLACEHOLDER_IMAGES.bus,
    facilitySlugs: [],
    transportationDetail: {
      vehicleType: 'Kendaraan travel penumpang',
      routeInfo: 'Bukittinggi – Maninjau – Lubuk Basung',
      scheduleInfo: 'Konfirmasi langsung diperlukan',
    },
  },

  // ================= 4 POKDARWIS / KOMUNITAS WISATA (TOUR_GUIDE) =================
  {
    slug: 'pokdarwis-manih-sarumpun',
    itemType: TourismItemType.TOUR_GUIDE,
    title: 'Pokdarwis Manih Sarumpun',
    categorySlug: 'pemandu-alam-budaya',
    districtSlug: 'matur',
    summary: 'Kelompok Sadar Wisata penggerak pengembangan potensi wisata di Nagari Lawang, Kecamatan Matur.',
    description:
      'Kelompok sadar wisata yang terlibat dalam pengelolaan dan pengembangan potensi wisata Nagari Lawang (disebut dalam pembinaan Pokdarwis & UMKM 2023). Catatan: Pokdarwis adalah organisasi pengelola wisata nagari, bukan otomatis jasa pemandu komersial berbayar.',
    address: 'Nagari Lawang, Kecamatan Matur, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://www.nagarilawang.id/artikel/2023/08/02/pembinaan-kelompok-sadar-wisata-dan-pelaku-umkm',
    tags: ['pokdarwis', 'komunitas', 'wisata-nagari', 'matur'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 890,
    imageUrl: PLACEHOLDER_IMAGES.guide,
    facilitySlugs: [],
    tourGuideDetail: {
      languages: ['Bahasa Indonesia', 'Bahasa Minang'],
      experienceYears: 0,
      serviceArea: 'Nagari Lawang, Kecamatan Matur',
    },
  },
  {
    slug: 'pokdarwis-nagari-koto-kaciak',
    itemType: TourismItemType.TOUR_GUIDE,
    title: 'Pokdarwis Nagari Koto Kaciak',
    categorySlug: 'pemandu-alam-budaya',
    districtSlug: 'tanjung-raya',
    summary: 'Kelompok Sadar Wisata pengembang wisata alam, budaya, dan sejarah di Nagari Koto Kaciak.',
    description:
      'Kelompok masyarakat yang berperan dalam pengembangan pariwisata alam, budaya, dan sejarah Nagari Koto Kaciak (objek penelitian akademik 2024). Catatan: bukan otomatis penyedia jasa guide komersial dengan tarif tetap.',
    address: 'Nagari Koto Kaciak, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://ecosemica.net/index.php/HUMANITIS/article/view/595',
    tags: ['pokdarwis', 'komunitas', 'budaya', 'alam', 'sejarah'],
    ratingAvg: 4.5,
    isFeatured: false,
    viewCount: 740,
    imageUrl: PLACEHOLDER_IMAGES.guide,
    facilitySlugs: [],
    tourGuideDetail: {
      languages: ['Bahasa Indonesia', 'Bahasa Minang'],
      experienceYears: 0,
      serviceArea: 'Nagari Koto Kaciak, Kecamatan Tanjung Raya',
    },
  },
  {
    slug: 'pokdarwis-nagari-duo-koto',
    itemType: TourismItemType.TOUR_GUIDE,
    title: 'Pokdarwis Nagari Duo Koto',
    categorySlug: 'pemandu-alam-budaya',
    districtSlug: 'tanjung-raya',
    summary: 'Kelompok Sadar Wisata binaan Pemerintah Nagari Duo Koto untuk promosi dan pelayanan wisata.',
    description:
      'Kelompok sadar wisata yang mendapat pembinaan Pemerintah Nagari Duo Koto (Agustus 2025) dalam pengelolaan destinasi, promosi, dan pelayanan wisatawan. Ketersediaan jasa guide komersial perlu dikonfirmasi langsung.',
    address: 'Nagari Duo Koto, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://kampungkb.kemendukbangga.go.id/kampung/18349/intervensi/2607980/pembinaan-kelompok-sadar-wisata-pokdarwis',
    tags: ['pokdarwis', 'komunitas', 'wisata-nagari', 'danau'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 710,
    imageUrl: PLACEHOLDER_IMAGES.guide,
    facilitySlugs: [],
    tourGuideDetail: {
      languages: ['Bahasa Indonesia', 'Bahasa Minang'],
      experienceYears: 0,
      serviceArea: 'Nagari Duo Koto, Kecamatan Tanjung Raya',
    },
  },
  {
    slug: 'pokdarwis-pesona-pagadih',
    itemType: TourismItemType.TOUR_GUIDE,
    title: 'Pokdarwis Pesona Pagadih',
    categorySlug: 'pemandu-alam-budaya',
    districtSlug: 'palupuh',
    summary: 'Kelompok Sadar Wisata penggerak wisata lokal dan homestay di Nagari Pagadih, Kecamatan Palupuh.',
    description:
      'Kelompok sadar wisata yang tercatat dalam dokumentasi akademik mengenai pengembangan masyarakat Nagari Pagadih serta pengelolaan homestay lokal. Ketersediaan layanan guide berbayar perlu dikonfirmasi langsung.',
    address: 'Jorong III Kampuang Pagadih Mudiak, Nagari Pagadih, Kecamatan Palupuh, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    contactWebsite: 'https://repo.uinbukittinggi.ac.id/1000/1/NAGARI%20DAN%20PENGEMBANGAN%20MASYARAKAT%20MUSLIM%20DI%20SUMATERA%20BARAT%20%281%29.pdf',
    tags: ['pokdarwis', 'komunitas', 'homestay', 'palupuh'],
    ratingAvg: 4.5,
    isFeatured: false,
    viewCount: 680,
    imageUrl: PLACEHOLDER_IMAGES.heritage,
    facilitySlugs: [],
    tourGuideDetail: {
      languages: ['Bahasa Indonesia', 'Bahasa Minang'],
      experienceYears: 0,
      serviceArea: 'Nagari Pagadih, Kecamatan Palupuh',
    },
  },

  // ================= 5 EVENT & FESTIVAL (EVENT) =================
  {
    slug: 'festival-rakik-hias-sungai-tampang',
    itemType: TourismItemType.EVENT,
    title: 'Festival Rakik Hias Sungai Tampang',
    categorySlug: 'festival-budaya-olahraga',
    districtSlug: 'tanjung-raya',
    summary: 'Festival rakit hias masyarakat Sungai Tampang di tepian Danau Maninjau (edisi terbaru diberitakan 4 April 2025).',
    description:
      'Festival rakit hias yang diselenggarakan masyarakat Sungai Tampang, Nagari Tanjung Sani, untuk menarik wisatawan ke Danau Maninjau dengan menampilkan kreativitas rakit hias tradisional. Edisi yang dirujuk berlangsung 4 April 2025.',
    address: 'Sungai Tampang, Nagari Tanjung Sani, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Edisi terbaru diberitakan 4 April 2025',
    contactWebsite: 'https://sumbar.antaranews.com/berita/670497/sungai-tampang-agam-gelar-festival-rakik-hias-tarik-wisatawan',
    tags: ['event', 'festival', 'budaya', 'danau', 'rakit-hias'],
    ratingAvg: 4.8,
    isFeatured: true,
    viewCount: 4210,
    imageUrl: PLACEHOLDER_IMAGES.lakeBoat,
    facilitySlugs: ['spot-foto'],
    eventDetail: {
      startDate: new Date('2025-04-04T02:00:00Z'),
      endDate: new Date('2025-04-04T11:00:00Z'),
      organizer: 'Masyarakat Sungai Tampang, Nagari Tanjung Sani',
      ticketInfo: 'Catatan edisi 4 April 2025; jadwal tahun berikutnya perlu dikonfirmasi.',
    },
  },
  {
    slug: 'festival-urang-minang-baralek-gadang',
    itemType: TourismItemType.EVENT,
    title: 'Festival Urang Minang Baralek Gadang',
    categorySlug: 'festival-budaya-olahraga',
    districtSlug: 'lubuk-basung',
    summary: 'Festival budaya Minangkabau dan UMKM lokal yang diselenggarakan Pemkab Agam di GOR Rang Agam (1–3 Agustus 2024).',
    description:
      'Festival budaya yang diselenggarakan Pemerintah Kabupaten Agam untuk melestarikan budaya Minangkabau sekaligus memberi ruang ekonomi bagi UMKM lokal. Edisi rujukan berlangsung 1–3 Agustus 2024.',
    address: 'GOR Rang Agam, Lubuk Basung, Kecamatan Lubuk Basung, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Edisi rujukan 1–3 Agustus 2024',
    contactWebsite: 'https://www.antaranews.com/berita/4234967/pemkab-agam-adakan-festival-baralek-gadang-upaya-lestarikan-budaya',
    tags: ['event', 'festival', 'budaya', 'umkm', 'lubuk-basung'],
    ratingAvg: 4.7,
    isFeatured: false,
    viewCount: 3180,
    imageUrl: PLACEHOLDER_IMAGES.festival,
    facilitySlugs: ['ramah-keluarga'],
    eventDetail: {
      startDate: new Date('2024-08-01T02:00:00Z'),
      endDate: new Date('2024-08-03T15:00:00Z'),
      organizer: 'Pemerintah Kabupaten Agam',
      ticketInfo: 'Catatan edisi 2024; jadwal pelaksanaan terbaru perlu dikonfirmasi.',
    },
  },
  {
    slug: 'festival-pesona-danau-maninjau-2018',
    itemType: TourismItemType.EVENT,
    title: 'Festival Pesona Danau Maninjau (Arsip 2018)',
    categorySlug: 'festival-budaya-olahraga',
    districtSlug: 'tanjung-raya',
    summary: 'Arsip event promosi Danau Maninjau berisi lomba tambua tansa, pupuik batang padi, dan perahu naga (15–16 Des 2018).',
    description:
      'Event promosi kawasan Danau Maninjau dengan rangkaian lomba budaya dan olahraga air seperti tambua tansa, pupuik batang padi, serta dayung/perahu naga. Merupakan catatan historis edisi 15–16 Desember 2018.',
    address: 'Objek Wisata Muko-Muko, Nagari Koto Malintang, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Arsip edisi 15–16 Desember 2018',
    contactWebsite: 'https://mail.agamkab.go.id/Agamkab/detailpengumuman/59/festival-pesona-danau-maninjau-kabupaten-agam-tahun-2018.html',
    tags: ['event', 'arsip', 'budaya', 'danau', 'olahraga-air'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 2150,
    imageUrl: PLACEHOLDER_IMAGES.festival,
    facilitySlugs: [],
    eventDetail: {
      startDate: new Date('2018-12-15T02:00:00Z'),
      endDate: new Date('2018-12-16T10:00:00Z'),
      organizer: 'Pemerintah Kabupaten Agam',
      ticketInfo: 'Catatan historis; belum terkonfirmasi sebagai agenda tahunan aktif.',
    },
  },
  {
    slug: 'festival-danau-maninjau-2015',
    itemType: TourismItemType.EVENT,
    title: 'Festival Danau Maninjau (Arsip 2015)',
    categorySlug: 'festival-budaya-olahraga',
    districtSlug: 'tanjung-raya',
    summary: 'Arsip festival promosi Danau Maninjau dengan paralayang, silat tradisional, tambua tansa, dan pameran kuliner.',
    description:
      'Festival historis untuk mempromosikan wisata Danau Maninjau dan meningkatkan perekonomian masyarakat dengan kegiatan paralayang, silat tradisional, tambua tansa, dan pameran kuliner (edisi 6–11 Juni 2015).',
    address: 'Kawasan Muko-Muko, Nagari Koto Malintang, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Arsip edisi 6–11 Juni 2015',
    contactWebsite: 'https://sumbar.antaranews.com/berita/146786/disbudpar-festival-danau-maninjau-dongkrak-ekonomi-masyarakat',
    tags: ['event', 'arsip', 'budaya', 'paralayang', 'kuliner'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 1840,
    imageUrl: PLACEHOLDER_IMAGES.coast,
    facilitySlugs: [],
    eventDetail: {
      startDate: new Date('2015-06-06T02:00:00Z'),
      endDate: new Date('2015-06-11T10:00:00Z'),
      organizer: 'Disbudpar Kabupaten Agam',
      ticketInfo: 'Catatan historis edisi 2015.',
    },
  },
  {
    slug: 'pesta-danau-maninjau-2004',
    itemType: TourismItemType.EVENT,
    title: 'Pesta Danau Maninjau / Festival Seni dan Budaya (Arsip 2004–2005)',
    categorySlug: 'festival-budaya-olahraga',
    districtSlug: 'tanjung-raya',
    summary: 'Arsip kegiatan seni dan budaya tradisional (tari, randai, musik, layang-layang, paralayang) di kawasan Muko-Muko.',
    description:
      'Catatan historis kegiatan budaya menyambut tahun baru di Muko-Muko (26 Desember 2004 – 1 Januari 2005) mencakup tari, musik, randai, layang-layang, dan paralayang.',
    address: 'Muko-Muko, Nagari Koto Malintang, Kecamatan Tanjung Raya, Kabupaten Agam, Sumatera Barat',
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'belum dikonfirmasi',
    operatingHours: 'Arsip edisi 26 Des 2004 – 1 Jan 2005',
    contactWebsite: 'https://www.agamkab.go.id/content/detail_berita_agam/festival-seni-dan-budaya-pesta-danau-maninjau',
    tags: ['event', 'arsip', 'budaya', 'seni', 'danau'],
    ratingAvg: 4.5,
    isFeatured: false,
    viewCount: 1290,
    imageUrl: PLACEHOLDER_IMAGES.heritage,
    facilitySlugs: [],
    eventDetail: {
      startDate: new Date('2004-12-26T02:00:00Z'),
      endDate: new Date('2005-01-01T15:00:00Z'),
      organizer: 'Pemerintah Kabupaten Agam',
      ticketInfo: 'Catatan historis edisi 2004–2005.',
    },
  },
];

async function main() {
  console.log('Memulai seeding ulang database Eksplora (Kabupaten Agam - dataset terverifikasi)...');

  // 1. Roles & Permissions (FR-06)
  const rolesData = [
    {
      code: UserRoleCode.SUPER_ADMIN,
      name: 'Super Admin Diskominfo',
      description: 'Akses penuh ke CMS, Master Data, Dashboard Analytics, dan Manajemen RBAC.',
    },
    {
      code: UserRoleCode.CONTENT_EDITOR,
      name: 'Editor Konten Pariwisata',
      description: 'Mengelola data destinasi 6 domain dan pengajuan publikasi CMS.',
    },
    {
      code: UserRoleCode.VIEWER,
      name: 'Pimpinan / Viewer Analytics',
      description: 'Akses read-only untuk Dashboard Analytics dan tren pariwisata.',
    },
  ];

  const roleMap = new Map<UserRoleCode, string>();
  for (const role of rolesData) {
    const record = await prisma.role.upsert({
      where: { code: role.code },
      update: { name: role.name, description: role.description },
      create: role,
    });
    roleMap.set(role.code, record.id);
  }

  const permissionsData = [
    { code: 'tourism:read', description: 'Melihat data pariwisata di CMS' },
    { code: 'tourism:create', description: 'Menambah data pariwisata baru' },
    { code: 'tourism:update', description: 'Mengubah data pariwisata' },
    { code: 'tourism:delete', description: 'Menghapus data pariwisata' },
    { code: 'tourism:publish', description: 'Mempublikasikan/mengarsipkan konten CMS' },
    { code: 'master:manage', description: 'Mengelola kecamatan, kategori, dan fasilitas' },
    { code: 'analytics:read', description: 'Melihat Dashboard Analytics (FR-05)' },
    { code: 'users:manage', description: 'Mengelola pengguna dan RBAC (FR-06)' },
    { code: 'audit:read', description: 'Melihat log audit perubahan CMS' },
  ];

  const permMap = new Map<string, string>();
  for (const perm of permissionsData) {
    const record = await prisma.permission.upsert({
      where: { code: perm.code },
      update: { description: perm.description },
      create: perm,
    });
    permMap.set(perm.code, record.id);
  }

  const rolePermissionMatrix: Record<UserRoleCode, string[]> = {
    [UserRoleCode.SUPER_ADMIN]: permissionsData.map((p) => p.code),
    [UserRoleCode.CONTENT_EDITOR]: [
      'tourism:read',
      'tourism:create',
      'tourism:update',
      'analytics:read',
    ],
    [UserRoleCode.VIEWER]: ['tourism:read', 'analytics:read'],
  };

  for (const [roleCode, permCodes] of Object.entries(rolePermissionMatrix)) {
    const roleId = roleMap.get(roleCode as UserRoleCode)!;
    for (const permCode of permCodes) {
      const permissionId = permMap.get(permCode)!;
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId, permissionId } },
        update: {},
        create: { roleId, permissionId },
      });
    }
  }

  // 2. Demo Admin Users (ganti password di production via SEED_ADMIN_PASSWORD)
  const devPassword = process.env.SEED_ADMIN_PASSWORD || 'EksploraDev2027!';
  const adminUsers = [
    {
      name: 'Admin Utama Diskominfo Agam',
      email: 'admin@eksplora.go.id',
      roleCode: UserRoleCode.SUPER_ADMIN,
    },
    {
      name: 'Editor Konten Pariwisata Agam',
      email: 'editor.wisata@eksplora.go.id',
      roleCode: UserRoleCode.CONTENT_EDITOR,
    },
    {
      name: 'Kepala Bidang Promosi Pariwisata',
      email: 'kabid.promosi@eksplora.go.id',
      roleCode: UserRoleCode.VIEWER,
    },
  ];

  let superAdminId: string | null = null;
  for (const u of adminUsers) {
    const roleId = roleMap.get(u.roleCode)!;
    const record = await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, roleId, isActive: true },
      create: {
        name: u.name,
        email: u.email,
        passwordHash: hashPassword(devPassword),
        roleId,
        isActive: true,
      },
    });
    if (u.roleCode === UserRoleCode.SUPER_ADMIN) {
      superAdminId = record.id;
    }
  }

  // 3. Districts (10 Kecamatan di Kabupaten Agam dari dataset terverifikasi)
  const districtsData = [
    { slug: 'matur', name: 'Kec. Matur', description: 'Dataran tinggi Puncak Lawang, Lawang Park, dan jalur Kelok 44.' },
    { slug: 'tanjung-raya', name: 'Kec. Tanjung Raya', description: 'Kawasan Danau Maninjau, Taman Muko-Muko, dan sentra kuliner rinuak.' },
    { slug: 'iv-koto', name: 'Kec. IV Koto', description: 'Lembah Ngarai Sianok (sisi Agam), Tabiang Takuruang, dan Koto Gadang.' },
    { slug: 'banuhampu', name: 'Kec. Banuhampu', description: 'Lereng Gunung Singgalang dengan Sajuta Janjang dan Padang Lua.' },
    { slug: 'kamang-magek', name: 'Kec. Kamang Magek', description: 'Kawasan geowisata karst Danau Tarusan Kamang.' },
    { slug: 'malalak', name: 'Kec. Malalak', description: 'Kawasan hutan asri dan Air Terjun Langkuik Tinggi.' },
    { slug: 'lubuk-basung', name: 'Kec. Lubuk Basung', description: 'Ibu kota Kabupaten Agam, lokasi GOR Rang Agam dan akomodasi kota.' },
    { slug: 'candung', name: 'Kec. Candung', description: 'Kawasan kaki Gunung Marapi dengan homestay nagari.' },
    { slug: 'tilatang-kamang', name: 'Kec. Tilatang Kamang', description: 'Kawasan Gadut dengan akomodasi villa keluarga dan rombongan.' },
    { slug: 'palupuh', name: 'Kec. Palupuh', description: 'Kawasan Nagari Pagadih dan pengembangan wisata berbasis masyarakat.' },
  ];

  const districtMap = new Map<string, string>();
  for (const d of districtsData) {
    const record = await prisma.district.upsert({
      where: { slug: d.slug },
      update: { name: d.name, description: d.description },
      create: d,
    });
    districtMap.set(d.slug, record.id);
  }

  // 4. Categories across 6 FR-01 domains
  const categoriesData = [
    { slug: 'wisata-alam-pegunungan', name: 'Wisata Alam & Pegunungan', itemType: TourismItemType.DESTINATION, icon: 'mountain' },
    { slug: 'wisata-danau-air', name: 'Danau & Air Terjun', itemType: TourismItemType.DESTINATION, icon: 'waves' },
    { slug: 'wisata-lembah-ngarai', name: 'Lembah & Ngarai', itemType: TourismItemType.DESTINATION, icon: 'compass' },
    { slug: 'kuliner-minang-agam', name: 'Kuliner Tradisional Agam', itemType: TourismItemType.CULINARY, icon: 'utensils' },
    { slug: 'kopi-kudapan-lokal', name: 'Produk Kuliner & Kudapan', itemType: TourismItemType.CULINARY, icon: 'coffee' },
    { slug: 'resor-eco-lodge', name: 'Resor, Hotel & Cottage', itemType: TourismItemType.ACCOMMODATION, icon: 'hotel' },
    { slug: 'homestay-nagari', name: 'Homestay & Villa Nagari', itemType: TourismItemType.ACCOMMODATION, icon: 'home' },
    { slug: 'angkutan-wisata-resmi', name: 'Travel & Angkutan Wisata', itemType: TourismItemType.TRANSPORTATION, icon: 'bus' },
    { slug: 'rental-kendaraan', name: 'Rental Kendaraan', itemType: TourismItemType.TRANSPORTATION, icon: 'car' },
    { slug: 'pemandu-alam-budaya', name: 'Pokdarwis & Komunitas Wisata', itemType: TourismItemType.TOUR_GUIDE, icon: 'user-check' },
    { slug: 'festival-budaya-olahraga', name: 'Festival Budaya & Wisata', itemType: TourismItemType.EVENT, icon: 'calendar' },
  ];

  const categoryMap = new Map<string, string>();
  for (const c of categoriesData) {
    const record = await prisma.category.upsert({
      where: { slug: c.slug },
      update: { name: c.name, itemType: c.itemType, icon: c.icon },
      create: c,
    });
    categoryMap.set(c.slug, record.id);
  }

  // 5. Facilities (FR-02 Multi-Filter)
  const facilitiesData = [
    { slug: 'parkir-luas', name: 'Parkir Luas', icon: 'parking-circle', group: 'Akses' },
    { slug: 'mushola', name: 'Mushola', icon: 'moon', group: 'Ibadah' },
    { slug: 'toilet-bersih', name: 'Toilet Bersih', icon: 'droplets', group: 'Umum' },
    { slug: 'wi-fi', name: 'Wi-Fi', icon: 'wifi', group: 'Konektivitas' },
    { slug: 'ramah-keluarga', name: 'Ramah Keluarga', icon: 'users', group: 'Kenyamanan' },
    { slug: 'akses-difabel', name: 'Akses Difabel', icon: 'accessibility', group: 'Akses' },
    { slug: 'spot-foto', name: 'Spot Foto', icon: 'camera', group: 'Daya Tarik' },
    { slug: 'restoran-kafe', name: 'Restoran / Kafe', icon: 'utensils', group: 'Layanan' },
  ];

  const facilityMap = new Map<string, string>();
  for (const f of facilitiesData) {
    const record = await prisma.facility.upsert({
      where: { slug: f.slug },
      update: { name: f.name, icon: f.icon, group: f.group },
      create: f,
    });
    facilityMap.set(f.slug, record.id);
  }

  // 6. Hapus entri lama yang tidak ada di dataset terbaru (mis. Puncak Kabun & data dummy lama)
  const seedSlugs = SEED_ITEMS.map((item) => item.slug);
  const removed = await prisma.tourismItem.deleteMany({
    where: { slug: { notIn: seedSlugs } },
  });
  if (removed.count > 0) {
    console.log(`Membersihkan ${removed.count} entri lama di luar dataset terverifikasi.`);
  }

  // 7. Upsert 36 Tourism Items terverifikasi
  const seededItemIds: string[] = [];
  for (const item of SEED_ITEMS) {
    const categoryId = categoryMap.get(item.categorySlug)!;
    const districtId = districtMap.get(item.districtSlug)!;

    const record = await prisma.tourismItem.upsert({
      where: { slug: item.slug },
      update: {
        itemType: item.itemType,
        title: item.title,
        summary: item.summary,
        description: item.description,
        categoryId,
        districtId,
        address: item.address,
        latitude: item.latitude ?? null,
        longitude: item.longitude ?? null,
        priceMin: item.priceMin,
        priceMax: item.priceMax,
        priceUnit: item.priceUnit,
        operatingHours: item.operatingHours ?? null,
        contactPhone: item.contactPhone ?? null,
        contactWebsite: item.contactWebsite ?? null,
        tags: item.tags,
        ratingAvg: item.ratingAvg,
        status: TourismItemStatus.PUBLISHED,
        isFeatured: item.isFeatured,
        viewCount: item.viewCount,
        updatedById: superAdminId,
      },
      create: {
        itemType: item.itemType,
        title: item.title,
        slug: item.slug,
        summary: item.summary,
        description: item.description,
        categoryId,
        districtId,
        address: item.address,
        latitude: item.latitude ?? null,
        longitude: item.longitude ?? null,
        priceMin: item.priceMin,
        priceMax: item.priceMax,
        priceUnit: item.priceUnit,
        operatingHours: item.operatingHours ?? null,
        contactPhone: item.contactPhone ?? null,
        contactWebsite: item.contactWebsite ?? null,
        tags: item.tags,
        ratingAvg: item.ratingAvg,
        status: TourismItemStatus.PUBLISHED,
        isFeatured: item.isFeatured,
        viewCount: item.viewCount,
        createdById: superAdminId,
        updatedById: superAdminId,
        publishedAt: new Date(),
      },
    });

    seededItemIds.push(record.id);

    // Sync fasilitas (batch createMany agar cepat)
    await prisma.tourismItemFacility.deleteMany({
      where: { tourismItemId: record.id },
    });
    const facilityRows = item.facilitySlugs
      .map((fSlug) => facilityMap.get(fSlug))
      .filter((id): id is string => Boolean(id))
      .map((facilityId) => ({ tourismItemId: record.id, facilityId }));
    if (facilityRows.length > 0) {
      await prisma.tourismItemFacility.createMany({
        data: facilityRows,
        skipDuplicates: true,
      });
    }

    // Sync cover media (idempotent)
    const existingMedia = await prisma.tourismMedia.findFirst({
      where: { tourismItemId: record.id, isCover: true },
    });
    if (existingMedia) {
      await prisma.tourismMedia.update({
        where: { id: existingMedia.id },
        data: { url: item.imageUrl, altText: item.title },
      });
    } else {
      await prisma.tourismMedia.create({
        data: {
          tourismItemId: record.id,
          url: item.imageUrl,
          altText: item.title,
          isCover: true,
          sortOrder: 0,
        },
      });
    }

    // Sync 1:1 domain detail tables
    if (item.eventDetail) {
      await prisma.eventDetail.upsert({
        where: { tourismItemId: record.id },
        update: {
          startDate: item.eventDetail.startDate,
          endDate: item.eventDetail.endDate ?? null,
          organizer: item.eventDetail.organizer ?? null,
          ticketInfo: item.eventDetail.ticketInfo ?? null,
        },
        create: {
          tourismItemId: record.id,
          startDate: item.eventDetail.startDate,
          endDate: item.eventDetail.endDate ?? null,
          organizer: item.eventDetail.organizer ?? null,
          ticketInfo: item.eventDetail.ticketInfo ?? null,
        },
      });
    }
    if (item.tourGuideDetail) {
      await prisma.tourGuideDetail.upsert({
        where: { tourismItemId: record.id },
        update: {
          languages: item.tourGuideDetail.languages,
          certificationNo: item.tourGuideDetail.certificationNo ?? null,
          experienceYears: item.tourGuideDetail.experienceYears,
          serviceArea: item.tourGuideDetail.serviceArea ?? null,
        },
        create: {
          tourismItemId: record.id,
          languages: item.tourGuideDetail.languages,
          certificationNo: item.tourGuideDetail.certificationNo ?? null,
          experienceYears: item.tourGuideDetail.experienceYears,
          serviceArea: item.tourGuideDetail.serviceArea ?? null,
        },
      });
    }
    if (item.transportationDetail) {
      await prisma.transportationDetail.upsert({
        where: { tourismItemId: record.id },
        update: {
          vehicleType: item.transportationDetail.vehicleType,
          routeInfo: item.transportationDetail.routeInfo ?? null,
          capacity: item.transportationDetail.capacity ?? null,
          scheduleInfo: item.transportationDetail.scheduleInfo ?? null,
        },
        create: {
          tourismItemId: record.id,
          vehicleType: item.transportationDetail.vehicleType,
          routeInfo: item.transportationDetail.routeInfo ?? null,
          capacity: item.transportationDetail.capacity ?? null,
          scheduleInfo: item.transportationDetail.scheduleInfo ?? null,
        },
      });
    }
    if (item.accommodationDetail) {
      await prisma.accommodationDetail.upsert({
        where: { tourismItemId: record.id },
        update: {
          starRating: item.accommodationDetail.starRating ?? null,
          checkInTime: item.accommodationDetail.checkInTime ?? null,
          checkOutTime: item.accommodationDetail.checkOutTime ?? null,
          roomTypes: item.accommodationDetail.roomTypes ?? undefined,
        },
        create: {
          tourismItemId: record.id,
          starRating: item.accommodationDetail.starRating ?? null,
          checkInTime: item.accommodationDetail.checkInTime ?? null,
          checkOutTime: item.accommodationDetail.checkOutTime ?? null,
          roomTypes: item.accommodationDetail.roomTypes ?? undefined,
        },
      });
    }
  }

  // 8. Sample Analytics & AI Log (hanya jika belum ada)
  const existingSearchLogs = await prisma.searchLog.count();
  if (existingSearchLogs === 0) {
    await prisma.searchLog.createMany({
      data: [
        { queryText: 'puncak lawang', filtersJson: { type: 'DESTINATION' }, resultCount: 1 },
        { queryText: 'danau maninjau', filtersJson: { district: 'tanjung-raya' }, resultCount: 5 },
        { queryText: 'palai rinuak', filtersJson: { type: 'CULINARY' }, resultCount: 2 },
        { queryText: 'ngarai sianok', filtersJson: { district: 'iv-koto' }, resultCount: 2 },
        { queryText: 'langkuik tinggi', filtersJson: { type: 'DESTINATION' }, resultCount: 1 },
      ],
    });
  }

  const existingAiLogs = await prisma.aiRecommendationLog.count();
  if (existingAiLogs === 0) {
    await prisma.aiRecommendationLog.create({
      data: {
        sessionId: 'seed-session-agam-01',
        inputPreferences: {
          interests: ['alam', 'danau', 'kuliner'],
          travelGroup: 'FAMILY',
        },
        candidateItemIds: seededItemIds.slice(0, 5),
        recommendedItems: [
          { slug: 'puncak-lawang', matchScore: 96, reason: 'Panorama Danau Maninjau & paralayang di Nagari Lawang.' },
          { slug: 'danau-maninjau', matchScore: 94, reason: 'Ikon wisata danau vulkanik Kabupaten Agam.' },
          { slug: 'palai-rinuak-uni-nel', matchScore: 90, reason: 'Kuliner rinuak khas Danau Maninjau.' },
        ],
        providerUsed: 'mock',
        modelName: 'seed-deterministic',
        latencyMs: 42,
        fallbackUsed: false,
      },
    });
  }

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const existingDaily = await prisma.analyticsDailySummary.count();
  if (existingDaily === 0 && seededItemIds.length >= 9) {
    await prisma.analyticsDailySummary.createMany({
      data: [
        { date: today, tourismItemId: seededItemIds[0], totalViews: 184, uniqueVisitors: 142, totalSearches: 63, aiRecommendationsCount: 28 },
        { date: today, tourismItemId: seededItemIds[2], totalViews: 215, uniqueVisitors: 171, totalSearches: 79, aiRecommendationsCount: 34 },
        { date: today, tourismItemId: seededItemIds[8], totalViews: 198, uniqueVisitors: 156, totalSearches: 71, aiRecommendationsCount: 25 },
      ],
    });
  }

  console.log(
    `Selesai! Ter-seed: ${rolesData.length} roles, ${permissionsData.length} permissions, ${adminUsers.length} users, ${districtsData.length} districts, ${categoriesData.length} categories, ${facilitiesData.length} facilities, ${SEED_ITEMS.length} tourism_items.`,
  );
}

main()
  .catch((err) => {
    console.error('Gagal menjalankan seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
