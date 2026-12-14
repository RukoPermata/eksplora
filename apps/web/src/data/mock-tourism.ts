import type { TourismItemStatus, TourismItemType } from '@eksplora/types';

export interface TourismDomainMeta {
  type: TourismItemType;
  label: string;
  shortLabel: string;
  tagline: string;
  imageUrl: string;
  gradient: string;
}

export interface TourismItem {
  id: string;
  slug: string;
  itemType: TourismItemType;
  title: string;
  categoryName: string;
  districtSlug: string;
  districtName: string;
  summary: string;
  description: string;
  address: string;
  operatingHours: string;
  contactPhone: string;
  priceMin: number;
  priceMax: number;
  priceUnit: string;
  rating: number;
  viewCount: number;
  facilities: string[];
  tags: string[];
  imageUrl: string;
  gallery: string[];
  fallbackGradient: string;
  isFeatured: boolean;
  status: TourismItemStatus;
  updatedAt: string;
  eventDate?: string;
  eventEndDate?: string;
  guideLanguages?: string[];
  guideExperienceYears?: number;
  vehicleCapacity?: string;
  checkInOut?: string;
}

export const TOURISM_DOMAINS: TourismDomainMeta[] = [
  {
    type: 'DESTINATION',
    label: 'Objek Wisata',
    shortLabel: 'Wisata',
    tagline: 'Lanskap alam, pantai, air terjun, dan warisan budaya unggulan.',
    imageUrl:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-emerald-900 via-teal-800 to-emerald-700',
  },
  {
    type: 'CULINARY',
    label: 'Kuliner Khas',
    shortLabel: 'Kuliner',
    tagline: 'Cita rasa otentik, kedai legendaris, dan pusat jajanan lokal.',
    imageUrl:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-amber-900 via-orange-800 to-amber-700',
  },
  {
    type: 'ACCOMMODATION',
    label: 'Akomodasi',
    shortLabel: 'Penginapan',
    tagline: 'Resor alam, boutique hotel, dan homestay ramah keluarga.',
    imageUrl:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-stone-900 via-emerald-900 to-stone-700',
  },
  {
    type: 'TRANSPORTATION',
    label: 'Transportasi',
    shortLabel: 'Transportasi',
    tagline: 'Shuttle wisata, sewa kendaraan lokal, dan panduan akses rute.',
    imageUrl:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-slate-900 via-cyan-900 to-slate-700',
  },
  {
    type: 'TOUR_GUIDE',
    label: 'Pemandu Wisata',
    shortLabel: 'Pemandu',
    tagline: 'Pemandu lokal tersertifikasi untuk pengalaman perjalanan mendalam.',
    imageUrl:
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-teal-950 via-emerald-800 to-teal-700',
  },
  {
    type: 'EVENT',
    label: 'Event & Festival',
    shortLabel: 'Event',
    tagline: 'Kalender budaya, festival kuliner, dan agenda seni tahunan.',
    imageUrl:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    gradient: 'from-orange-950 via-rose-900 to-amber-800',
  },
];

export const DOMAIN_META_MAP: Record<TourismItemType, TourismDomainMeta> = TOURISM_DOMAINS.reduce(
  (acc, item) => {
    acc[item.type] = item;
    return acc;
  },
  {} as Record<TourismItemType, TourismDomainMeta>,
);

export const MOCK_DISTRICTS = [
  { slug: 'lembah-hijau', name: 'Kec. Lembah Hijau' },
  { slug: 'pesisir-selatan', name: 'Kec. Pesisir Selatan' },
  { slug: 'kota-lama', name: 'Kec. Kota Lama' },
  { slug: 'bukit-utara', name: 'Kec. Bukit Utara' },
  { slug: 'teluk-timur', name: 'Kec. Teluk Timur' },
] as const;

export const MOCK_FACILITIES = [
  'Parkir Luas',
  'Mushola',
  'Toilet Bersih',
  'Wi-Fi',
  'Ramah Keluarga',
  'Akses Difabel',
  'Spot Foto',
  'Restoran / Kafe',
] as const;

export const MOCK_TOURISM_ITEMS: TourismItem[] = [
  {
    id: 'itm-001',
    slug: 'teras-kabut-lembah-hijau',
    itemType: 'DESTINATION',
    title: 'Teras Kabut & Curug Lembah Hijau',
    categoryName: 'Wisata Alam',
    districtSlug: 'lembah-hijau',
    districtName: 'Kec. Lembah Hijau',
    summary:
      'Panorama perbukitan bertingkat dengan air terjun alami bertirai kabut pagi dan jalur trekking ramah keluarga.',
    description:
      'Teras Kabut & Curug Lembah Hijau menyajikan lanskap hijau sejuk di ketinggian 950 mdpl. Pengunjung dapat menyusuri jembatan kayu yang tertata rapi menuju titik pandang matahari terbit, menikmati aliran air terjun yang jernih, hingga bersantai di gazebo bambu sambil mencicipi seduhan kopi kebun setempat. Kawasan ini dikelola bersama kelompok sadar wisata lokal dengan standar kebersihan dan keamanan terjaga.',
    address: 'Jl. Raya Perbukitan KM 12, Desa Tirta Asri, Kec. Lembah Hijau',
    operatingHours: 'Setiap hari, 06.00 – 17.30 WIB',
    contactPhone: '+62 812-3400-1101',
    priceMin: 15000,
    priceMax: 35000,
    priceUnit: 'orang',
    rating: 4.9,
    viewCount: 4820,
    facilities: ['Parkir Luas', 'Mushola', 'Toilet Bersih', 'Ramah Keluarga', 'Spot Foto', 'Restoran / Kafe'],
    tags: ['alam', 'fotografi', 'keluarga', 'sejuk', 'sunrise'],
    imageUrl:
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    ],
    fallbackGradient: 'from-emerald-950 via-emerald-800 to-teal-700',
    isFeatured: true,
    status: 'PUBLISHED',
    updatedAt: '2026-12-10',
  },
  {
    id: 'itm-002',
    slug: 'tanjung-karang-senja',
    itemType: 'DESTINATION',
    title: 'Pantai Tanjung Karang Senja',
    categoryName: 'Wisata Bahari',
    districtSlug: 'pesisir-selatan',
    districtName: 'Kec. Pesisir Selatan',
    summary:
      'Garis pantai berpasir lembut dengan gugusan karang alami, area snorkeling air jernih, dan panorama matahari terbenam.',
    description:
      'Pantai Tanjung Karang Senja menjadi destinasi favorit penikmat bahari dan senja. Saat air surut, laguna dangkal di sisi barat memunculkan kolam alami yang aman untuk keluarga. Di sisi timur tersedia perahu tradisional menuju titik terumbu karang dan dermaga kayu yang menjadi ikon fotografi daerah.',
    address: 'Kawasan Pesisir Indah, Desa Bahari Jaya, Kec. Pesisir Selatan',
    operatingHours: 'Setiap hari, 06.00 – 19.00 WIB',
    contactPhone: '+62 812-3400-1102',
    priceMin: 10000,
    priceMax: 25000,
    priceUnit: 'orang',
    rating: 4.8,
    viewCount: 5310,
    facilities: ['Parkir Luas', 'Mushola', 'Toilet Bersih', 'Ramah Keluarga', 'Spot Foto'],
    tags: ['pantai', 'sunset', 'bahari', 'snorkeling', 'keluarga'],
    imageUrl:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
    ],
    fallbackGradient: 'from-cyan-950 via-teal-800 to-sky-700',
    isFeatured: true,
    status: 'PUBLISHED',
    updatedAt: '2026-12-11',
  },
  {
    id: 'itm-003',
    slug: 'kampung-budaya-kota-lama',
    itemType: 'DESTINATION',
    title: 'Kawasan Pusaka & Kampung Budaya Kota Lama',
    categoryName: 'Wisata Budaya & Sejarah',
    districtSlug: 'kota-lama',
    districtName: 'Kec. Kota Lama',
    summary:
      'Koridor arsitektur warisan abad ke-19 lengkap dengan galeri kriya, sanggar batik tulis, dan tur jalan kaki sejarah.',
    description:
      'Menyusuri Kampung Budaya Kota Lama membawa wisatawan melintasi jejak sejarah perdagangan, rumah tradisional terawat, hingga lokakarya membatik dan ukir kayu langsung bersama perajin generasi ketiga. Cocok untuk wisata edukasi, solo traveler, dan pecinta arsitektur.',
    address: 'Jl. Merdeka Lama No. 18, Kec. Kota Lama',
    operatingHours: 'Selasa – Minggu, 08.00 – 21.00 WIB',
    contactPhone: '+62 812-3400-1103',
    priceMin: 0,
    priceMax: 20000,
    priceUnit: 'orang',
    rating: 4.7,
    viewCount: 3640,
    facilities: ['Mushola', 'Toilet Bersih', 'Wi-Fi', 'Akses Difabel', 'Spot Foto', 'Restoran / Kafe'],
    tags: ['budaya', 'sejarah', 'edukasi', 'solo', 'kriya'],
    imageUrl:
      'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-amber-950 via-stone-800 to-amber-800',
    isFeatured: true,
    status: 'PUBLISHED',
    updatedAt: '2026-12-09',
  },
  {
    id: 'itm-004',
    slug: 'danau-cermin-bukit-utara',
    itemType: 'DESTINATION',
    title: 'Danau Cermin Bukit Utara',
    categoryName: 'Wisata Alam',
    districtSlug: 'bukit-utara',
    districtName: 'Kec. Bukit Utara',
    summary:
      'Danau kawah tenang berair zamrud yang memantulkan langit pagi, ideal untuk kano santai dan piknik alam.',
    description:
      'Terletak di lereng utara yang tenang, Danau Cermin menawarkan suasana damai jauh dari keramaian. Wisatawan dapat menyewa perahu kano kayu, bersepeda menyusuri jalur lingkar danau sepanjang 3 km, atau menikmati suasana berkabut saat pagi hari.',
    address: 'Kawasan Lindung Bukit Utara, Kec. Bukit Utara',
    operatingHours: 'Setiap hari, 06.30 – 17.00 WIB',
    contactPhone: '+62 812-3400-1104',
    priceMin: 20000,
    priceMax: 50000,
    priceUnit: 'orang',
    rating: 4.8,
    viewCount: 2980,
    facilities: ['Parkir Luas', 'Mushola', 'Toilet Bersih', 'Spot Foto'],
    tags: ['alam', 'tenang', 'pasangan', 'danau', 'kano'],
    imageUrl:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-emerald-950 via-teal-900 to-cyan-800',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-08',
  },
  {
    id: 'itm-005',
    slug: 'pendopo-rasa-nusantara',
    itemType: 'CULINARY',
    title: 'Pendopo Rasa & Ikan Bakar Rempah Pesisir',
    categoryName: 'Kuliner Tradisional',
    districtSlug: 'pesisir-selatan',
    districtName: 'Kec. Pesisir Selatan',
    summary:
      'Sajian ikan laut segar bakar bumbu rempah khas daerah dengan sambal matah lokal di pendopo tepi pantai.',
    description:
      'Berdiri sejak 1998, Pendopo Rasa mengolah hasil tangkapan nelayan setempat setiap pagi menggunakan resep bumbu kuning bakar arang batok kelapa. Tersedia ruang makan keluarga terbuka menghadap laut serta paket sajian ramah rombongan.',
    address: 'Jl. Dermaga Nelayan No. 7, Kec. Pesisir Selatan',
    operatingHours: 'Setiap hari, 10.00 – 22.00 WIB',
    contactPhone: '+62 812-3400-2201',
    priceMin: 35000,
    priceMax: 120000,
    priceUnit: 'porsi',
    rating: 4.9,
    viewCount: 4120,
    facilities: ['Parkir Luas', 'Mushola', 'Toilet Bersih', 'Ramah Keluarga', 'Restoran / Kafe'],
    tags: ['kuliner', 'seafood', 'keluarga', 'tradisional', 'halal'],
    imageUrl:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-orange-950 via-amber-800 to-orange-700',
    isFeatured: true,
    status: 'PUBLISHED',
    updatedAt: '2026-12-12',
  },
  {
    id: 'itm-006',
    slug: 'kedai-kopi-kebun-serambi',
    itemType: 'CULINARY',
    title: 'Kedai Kopi Kebun & Jajanan Pasar Serambi',
    categoryName: 'Kopi & Kudapan Lokal',
    districtSlug: 'lembah-hijau',
    districtName: 'Kec. Lembah Hijau',
    summary:
      'Kopi single-origin lereng bukit yang diseduh manual bersama aneka kudapan tradisional hangat berlatar kebun hijau.',
    description:
      'Menghadirkan biji kopi arabika hasil panen petani lokal yang disangrai sendiri. Pengunjung dapat mencicipi wedang rempah, klepon gula aren, dan pisang goreng madu di teras kayu yang teduh dengan koneksi Wi-Fi stabil.',
    address: 'Jl. Kebun Kopi No. 4, Kec. Lembah Hijau',
    operatingHours: 'Setiap hari, 07.30 – 21.00 WIB',
    contactPhone: '+62 812-3400-2202',
    priceMin: 18000,
    priceMax: 65000,
    priceUnit: 'porsi',
    rating: 4.8,
    viewCount: 3180,
    facilities: ['Wi-Fi', 'Mushola', 'Toilet Bersih', 'Spot Foto', 'Restoran / Kafe'],
    tags: ['kuliner', 'kopi', 'santai', 'pasangan', 'solo'],
    imageUrl:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-stone-900 via-amber-900 to-stone-700',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-10',
  },
  {
    id: 'itm-007',
    slug: 'pasar-malam-kuliner-alun-alun',
    itemType: 'CULINARY',
    title: 'Sentra Kuliner Malam Alun-Alun Kota Lama',
    categoryName: 'Wisata Jajanan Malam',
    districtSlug: 'kota-lama',
    districtName: 'Kec. Kota Lama',
    summary:
      'Lebih dari 60 tenant UMKM menyajikan soto rempah, sate maranggi, serabi kuah, hingga minuman tradisional hangat.',
    description:
      'Sentra kuliner tertata rapi di sisi timur Alun-Alun dengan area pejalan kaki yang nyaman dan higienis. Harga sangat terjangkau, cocok untuk wisatawan hemat maupun rombongan yang ingin mencicipi beragam hidangan khas dalam satu kunjungan.',
    address: 'Kawasan Alun-Alun Timur, Kec. Kota Lama',
    operatingHours: 'Setiap hari, 17.00 – 23.00 WIB',
    contactPhone: '+62 812-3400-2203',
    priceMin: 12000,
    priceMax: 45000,
    priceUnit: 'porsi',
    rating: 4.7,
    viewCount: 3890,
    facilities: ['Parkir Luas', 'Mushola', 'Toilet Bersih', 'Akses Difabel', 'Ramah Keluarga'],
    tags: ['kuliner', 'hemat', 'malam', 'umkm', 'keluarga'],
    imageUrl:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-amber-950 via-orange-900 to-yellow-800',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-07',
  },
  {
    id: 'itm-008',
    slug: 'vila-rimba-embun-pagi',
    itemType: 'ACCOMMODATION',
    title: 'Vila Rimba & Eco-Lodge Embun Pagi',
    categoryName: 'Resor & Eco-Lodge',
    districtSlug: 'lembah-hijau',
    districtName: 'Kec. Lembah Hijau',
    summary:
      'Penginapan bernuansa kayu jati dan batu alam menghadap lembah hijau dengan sarapan menu tradisional segar.',
    description:
      'Dirancang dengan prinsip arsitektur berkelanjutan, setiap unit vila dilengkapi balkon pribadi menghadap perbukitan. Sangat dekat dengan kawasan Curug Lembah Hijau dan cocok bagi pasangan maupun keluarga yang mencari ketenangan.',
    address: 'Jl. Lereng Embun No. 21, Kec. Lembah Hijau',
    operatingHours: 'Resepsionis 24 Jam',
    contactPhone: '+62 812-3400-3301',
    priceMin: 450000,
    priceMax: 1150000,
    priceUnit: 'malam',
    rating: 4.9,
    viewCount: 2740,
    facilities: ['Parkir Luas', 'Wi-Fi', 'Ramah Keluarga', 'Restoran / Kafe', 'Spot Foto'],
    tags: ['akomodasi', 'alam', 'pasangan', 'keluarga', 'nyaman'],
    imageUrl:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-emerald-950 via-stone-800 to-emerald-800',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-11',
    checkInOut: 'Check-in 14.00 WIB • Check-out 12.00 WIB',
  },
  {
    id: 'itm-009',
    slug: 'homestay-griyo-kota-lama',
    itemType: 'ACCOMMODATION',
    title: 'Homestay Griyo Pusaka Kota Lama',
    categoryName: 'Homestay Budaya',
    districtSlug: 'kota-lama',
    districtName: 'Kec. Kota Lama',
    summary:
      'Penginapan rumah kolonial-tradisional yang hangat dan terjangkau, hanya 5 menit jalan kaki dari Kampung Budaya.',
    description:
      'Pilihan ideal untuk solo traveler maupun wisatawan hemat yang menginginkan lokasi strategis di pusat kota. Menyediakan kamar bersih ber-AC, halaman taman teduh, serta penyewaan sepeda gratis untuk berkeliling Kota Lama.',
    address: 'Jl. Melati Pusaka No. 11, Kec. Kota Lama',
    operatingHours: 'Resepsionis 06.00 – 23.00 WIB',
    contactPhone: '+62 812-3400-3302',
    priceMin: 180000,
    priceMax: 350000,
    priceUnit: 'malam',
    rating: 4.7,
    viewCount: 1950,
    facilities: ['Wi-Fi', 'Mushola', 'Toilet Bersih', 'Akses Difabel'],
    tags: ['akomodasi', 'hemat', 'budaya', 'solo', 'strategis'],
    imageUrl:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-stone-900 via-amber-900 to-stone-700',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-09',
    checkInOut: 'Check-in 13.00 WIB • Check-out 12.00 WIB',
  },
  {
    id: 'itm-010',
    slug: 'shuttle-wisata-trans-nusa',
    itemType: 'TRANSPORTATION',
    title: 'Shuttle Wisata Terpadu Koridor Utara–Selatan',
    categoryName: 'Angkutan Wisata Resmi',
    districtSlug: 'kota-lama',
    districtName: 'Kec. Kota Lama',
    summary:
      'Layanan bus medium ber-AC penghubung Terminal Pusat, Kota Lama, Lembah Hijau, hingga Pesisir Selatan.',
    description:
      'Dioperasikan dengan jadwal keberangkatan setiap 45 menit mulai pagi hingga sore hari. Mendukung pembayaran non-tunai (QRIS) dan dilengkapi ruang bagasi luas serta panduan rute wisata terpadu.',
    address: 'Halte Utama Alun-Alun, Kec. Kota Lama',
    operatingHours: 'Setiap hari, 06.30 – 18.30 WIB',
    contactPhone: '+62 812-3400-4401',
    priceMin: 15000,
    priceMax: 30000,
    priceUnit: 'perjalanan',
    rating: 4.6,
    viewCount: 2240,
    facilities: ['Akses Difabel', 'Ramah Keluarga', 'Wi-Fi'],
    tags: ['transportasi', 'hemat', 'shuttle', 'rute', 'publik'],
    imageUrl:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-slate-900 via-teal-900 to-slate-800',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-06',
    vehicleCapacity: '24 Penumpang • AC & QRIS',
  },
  {
    id: 'itm-011',
    slug: 'sewa-kendaraan-jelajah-lokal',
    itemType: 'TRANSPORTATION',
    title: 'Koperasi Sewa Mobil & Motor Jelajah Daerah',
    categoryName: 'Rental Kendaraan',
    districtSlug: 'teluk-timur',
    districtName: 'Kec. Teluk Timur',
    summary:
      'Armada terawat (city car, MPV keluarga, dan motor matik) dengan opsi pengemudi lokal berpengalaman.',
    description:
      'Layanan sewa kendaraan resmi binaan koperasi pariwisata daerah dengan tarif transparan, asuransi perjalanan, dan antar-jemput di stasiun maupun hotel. Sangat membantu untuk menjelajahi destinasi alam lintas kecamatan dalam satu hari.',
    address: 'Jl. Pelabuhan Timur No. 5, Kec. Teluk Timur',
    operatingHours: 'Setiap hari, 06.00 – 22.00 WIB',
    contactPhone: '+62 812-3400-4402',
    priceMin: 85000,
    priceMax: 550000,
    priceUnit: 'hari',
    rating: 4.8,
    viewCount: 1870,
    facilities: ['Parkir Luas', 'Ramah Keluarga'],
    tags: ['transportasi', 'keluarga', 'grup', 'fleksibel'],
    imageUrl:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-slate-950 via-cyan-950 to-slate-800',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-05',
    vehicleCapacity: 'Motor (2 org) / MPV (6–7 org) / HiAce (14 org)',
  },
  {
    id: 'itm-012',
    slug: 'himpunan-pemandu-wisata-lokal',
    itemType: 'TOUR_GUIDE',
    title: 'Pemandu Wisata Tersertifikasi — Raka Pratama & Tim',
    categoryName: 'Pemandu Alam & Budaya',
    districtSlug: 'kota-lama',
    districtName: 'Kec. Kota Lama',
    summary:
      'Pemandu bersertifikat BNSP spesialis sejarah Kota Lama, ekowisata perbukitan, dan wisata kuliner tersembunyi.',
    description:
      'Berpengalaman lebih dari 7 tahun mendampingi wisatawan domestik maupun mancanegara. Mampu menyusun itinerary fleksibel 1–3 hari, menjelaskan nilai sejarah & budaya lokal secara menarik, serta membantu dokumentasi perjalanan.',
    address: 'Pusat Informasi Wisata (TIC), Kec. Kota Lama',
    operatingHours: 'Berdasarkan Reservasi, 06.00 – 20.00 WIB',
    contactPhone: '+62 812-3400-5501',
    priceMin: 200000,
    priceMax: 450000,
    priceUnit: 'hari',
    rating: 4.9,
    viewCount: 1620,
    facilities: ['Ramah Keluarga', 'Spot Foto'],
    tags: ['pemandu', 'budaya', 'alam', 'edukasi', 'grup'],
    imageUrl:
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-teal-950 via-emerald-900 to-teal-800',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-11',
    guideLanguages: ['Bahasa Indonesia', 'English', 'Bahasa Daerah'],
    guideExperienceYears: 7,
  },
  {
    id: 'itm-013',
    slug: 'festival-lentera-pesisir-2027',
    itemType: 'EVENT',
    title: 'Festival Lentera & Seni Pesisir 2027',
    categoryName: 'Festival Budaya & Musik',
    districtSlug: 'pesisir-selatan',
    districtName: 'Kec. Pesisir Selatan',
    summary:
      'Perayaan tahunan yang memadukan parade perahu hias, panggung musik etnik modern, dan bazar kuliner pesisir.',
    description:
      'Diselenggarakan di sepanjang bibir Pantai Tanjung Karang Senja selama tiga hari berturut-turut. Menghadirkan seniman lokal, lokakarya kerajinan kerang, lomba fotografi senja, serta pelepasan lampion ramah lingkungan.',
    address: 'Panggung Terbuka Tanjung Karang, Kec. Pesisir Selatan',
    operatingHours: '15.00 – 22.30 WIB',
    contactPhone: '+62 812-3400-6601',
    priceMin: 0,
    priceMax: 25000,
    priceUnit: 'tiket',
    rating: 4.9,
    viewCount: 6150,
    facilities: ['Parkir Luas', 'Mushola', 'Toilet Bersih', 'Ramah Keluarga', 'Spot Foto'],
    tags: ['event', 'festival', 'budaya', 'malam', 'pantai'],
    imageUrl:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-orange-950 via-rose-900 to-amber-800',
    isFeatured: true,
    status: 'PUBLISHED',
    updatedAt: '2026-12-13',
    eventDate: '16 Jan 2027',
    eventEndDate: '18 Jan 2027',
  },
  {
    id: 'itm-014',
    slug: 'pekan-kopi-kriya-lembah-hijau',
    itemType: 'EVENT',
    title: 'Pekan Panen Kopi & Kriya Lembah Hijau',
    categoryName: 'Pameran UMKM & Kuliner',
    districtSlug: 'lembah-hijau',
    districtName: 'Kec. Lembah Hijau',
    summary:
      'Pameran kopi hasil kebun lokal, kompetisi seduh manual, pasar kriya bambu, dan akustik senja di kebun.',
    description:
      'Ajang temu petani kopi, perajin daerah, dan wisatawan dalam suasana alam perbukitan. Pengunjung dapat mengikuti sesi cupping kopi gratis, mencoba menenun kerajinan bambu, serta berbelanja produk UMKM unggulan.',
    address: 'Lapangan Desa Wisata Tirta Asri, Kec. Lembah Hijau',
    operatingHours: '09.00 – 20.00 WIB',
    contactPhone: '+62 812-3400-6602',
    priceMin: 0,
    priceMax: 15000,
    priceUnit: 'tiket',
    rating: 4.8,
    viewCount: 3420,
    facilities: ['Parkir Luas', 'Mushola', 'Toilet Bersih', 'Ramah Keluarga', 'Restoran / Kafe'],
    tags: ['event', 'kopi', 'kuliner', 'alam', 'umkm'],
    imageUrl:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80',
    ],
    fallbackGradient: 'from-emerald-950 via-amber-900 to-emerald-800',
    isFeatured: false,
    status: 'PUBLISHED',
    updatedAt: '2026-12-12',
    eventDate: '30 Jan 2027',
    eventEndDate: '1 Feb 2027',
  },
];

export function formatIdr(value: number): string {
  if (value === 0) return 'Gratis';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPriceRange(item: Pick<TourismItem, 'priceMin' | 'priceMax' | 'priceUnit'>): string {
  if (item.priceMin === 0 && item.priceMax === 0) return 'Gratis';
  if (item.priceMin === 0) return `Gratis – ${formatIdr(item.priceMax)} / ${item.priceUnit}`;
  if (item.priceMin === item.priceMax) return `${formatIdr(item.priceMin)} / ${item.priceUnit}`;
  return `${formatIdr(item.priceMin)} – ${formatIdr(item.priceMax)} / ${item.priceUnit}`;
}

export interface MockRecommendationInput {
  interests: string[];
  preferredTypes: TourismItemType[];
  districtSlug: string;
  budgetMax: number;
  requiredFacilities: string[];
  travelGroup: 'SOLO' | 'COUPLE' | 'FAMILY' | 'GROUP';
  notes: string;
}

export interface MockRecommendationEntry {
  item: TourismItem;
  matchScore: number;
  reason: string;
  matchedCriteria: string[];
}

/**
 * Simulasi Database-First Hybrid Recommendation (untuk pratinjau UI sebelum API terhubung):
 * 1) Filter kandidat terverifikasi dari data lokal
 * 2) Hitung skor deterministik berdasarkan preferensi
 * 3) Susun penjelasan personal berbasis fakta item
 */
export function runMockHybridRecommendation(input: MockRecommendationInput): {
  summary: string;
  results: MockRecommendationEntry[];
} {
  const published = MOCK_TOURISM_ITEMS.filter((item) => item.status === 'PUBLISHED');

  const scored = published
    .map((item) => {
      let score = 55;
      const matchedCriteria: string[] = [];

      if (input.preferredTypes.length > 0 && input.preferredTypes.includes(item.itemType)) {
        score += 18;
        matchedCriteria.push(`Kategori ${DOMAIN_META_MAP[item.itemType].shortLabel}`);
      }

      if (input.districtSlug && input.districtSlug !== 'all' && item.districtSlug === input.districtSlug) {
        score += 14;
        matchedCriteria.push(item.districtName);
      }

      if (item.priceMin <= input.budgetMax) {
        score += 12;
        matchedCriteria.push('Sesuai anggaran');
      } else {
        score -= 18;
      }

      const interestMatches = input.interests.filter((interest) =>
        item.tags.includes(interest.toLowerCase()),
      );
      if (interestMatches.length > 0) {
        score += Math.min(20, interestMatches.length * 10);
        matchedCriteria.push(`Minat: ${interestMatches.join(', ')}`);
      }

      const facilityMatches = input.requiredFacilities.filter((facility) =>
        item.facilities.includes(facility),
      );
      if (facilityMatches.length > 0) {
        score += Math.min(12, facilityMatches.length * 4);
        matchedCriteria.push(`${facilityMatches.length} fasilitas cocok`);
      }

      const groupTagMap: Record<MockRecommendationInput['travelGroup'], string> = {
        SOLO: 'solo',
        COUPLE: 'pasangan',
        FAMILY: 'keluarga',
        GROUP: 'grup',
      };
      if (item.tags.includes(groupTagMap[input.travelGroup])) {
        score += 8;
        matchedCriteria.push(`Cocok untuk ${input.travelGroup.toLowerCase()}`);
      }

      const normalizedScore = Math.max(45, Math.min(99, score));
      const criteriaText =
        matchedCriteria.length > 0
          ? matchedCriteria.slice(0, 3).join(', ')
          : 'popularitas & kelengkapan informasi';

      const reason = `${item.title} direkomendasikan karena selaras dengan ${criteriaText}. Kisaran biaya ${formatPriceRange(item)} di ${item.districtName}, dengan rating pengunjung ${item.rating.toFixed(1)}/5.`;

      return {
        item,
        matchScore: normalizedScore,
        reason,
        matchedCriteria,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);

  const interestSummary =
    input.interests.length > 0 ? input.interests.join(', ') : 'eksplorasi umum';

  return {
    summary: `Berdasarkan penyaringan data terverifikasi untuk minat ${interestSummary} dengan batas anggaran hingga ${formatIdr(input.budgetMax)}, sistem menyusun ${scored.length} rekomendasi terbaik yang saling melengkapi untuk rencana perjalanan Anda.`,
    results: scored,
  };
}
