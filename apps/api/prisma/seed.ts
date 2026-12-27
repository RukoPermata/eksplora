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
  latitude: number;
  longitude: number;
  priceMin: number;
  priceMax: number;
  priceUnit: string;
  operatingHours: string;
  contactPhone: string;
  tags: string[];
  ratingAvg: number;
  isFeatured: boolean;
  viewCount: number;
  imageUrl: string;
  facilitySlugs: string[];
  eventDetail?: {
    startDate: Date;
    endDate: Date;
    organizer: string;
    ticketInfo: string;
  };
  tourGuideDetail?: {
    languages: string[];
    certificationNo: string;
    experienceYears: number;
    serviceArea: string;
  };
  transportationDetail?: {
    vehicleType: string;
    routeInfo: string;
    capacity: string;
    scheduleInfo: string;
  };
  accommodationDetail?: {
    starRating: number;
    checkInTime: string;
    checkOutTime: string;
    roomTypes: Array<{ name: string; capacity: number; price: number }>;
  };
}

const VERIFIED_IMAGES = {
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

const SEED_ITEMS: SeedItem[] = [
  // ================= 10 OBJEK WISATA KABUPATEN AGAM =================
  {
    slug: 'puncak-lawang',
    itemType: TourismItemType.DESTINATION,
    title: 'Puncak Lawang',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'matur',
    summary:
      'Gardu pandang tertinggi di kawasan Matur (±1.210 mdpl) dengan panorama langsung ke Danau Maninjau dan lokasi paralayang internasional.',
    description:
      'Puncak Lawang merupakan salah satu ikon wisata paling terkenal di Kabupaten Agam, terletak di Nagari Lawang, Kecamatan Matur. Dari ketinggian sekitar 1.210 meter di atas permukaan laut, pengunjung dapat menikmati bentangan biru Danau Maninjau yang dikelilingi perbukitan hijau Bukit Barisan. Kawasan ini juga menjadi titik lepas landas olahraga paralayang berstandar internasional, lengkap dengan gardu pandang, area santai keluarga, serta sajian kopi dan gula tebu tradisional Lawang.',
    address: 'Nagari Lawang, Kec. Matur, Kabupaten Agam, Sumatera Barat',
    latitude: -0.2649,
    longitude: 100.2449,
    priceMin: 20000,
    priceMax: 35000,
    priceUnit: 'orang',
    operatingHours: 'Setiap hari, 07.00 – 18.00 WIB',
    contactPhone: '+62 812-6700-1001',
    tags: ['alam', 'pegunungan', 'paralayang', 'keluarga', 'sunrise', 'spot-foto'],
    ratingAvg: 4.9,
    isFeatured: true,
    viewCount: 6420,
    imageUrl: VERIFIED_IMAGES.highland,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'spot-foto', 'restoran-kafe'],
  },
  {
    slug: 'lawang-park',
    itemType: TourismItemType.DESTINATION,
    title: 'Lawang Park',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'matur',
    summary:
      'Taman rekreasi alam ramah keluarga di lereng Matur yang menyuguhkan hamparan hutan pinus, area camping, dan lanskap Danau Maninjau.',
    description:
      'Berdekatan dengan Puncak Lawang, Lawang Park menghadirkan suasana wisata keluarga yang tertata rapi di tengah udara sejuk pegunungan. Tersedia jalur jalan santai, anjungan foto menghadap kaldera Maninjau, wahana luar ruang ringan, area berkemah, serta pilihan kedai kuliner lokal.',
    address: 'Jorong Gajah Mati, Nagari Lawang, Kec. Matur, Kabupaten Agam',
    latitude: -0.2611,
    longitude: 100.2468,
    priceMin: 20000,
    priceMax: 50000,
    priceUnit: 'orang',
    operatingHours: 'Setiap hari, 07.30 – 18.00 WIB',
    contactPhone: '+62 812-6700-1002',
    tags: ['alam', 'keluarga', 'camping', 'sejuk', 'spot-foto'],
    ratingAvg: 4.8,
    isFeatured: true,
    viewCount: 4890,
    imageUrl: VERIFIED_IMAGES.terrace,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'spot-foto', 'restoran-kafe'],
  },
  {
    slug: 'danau-maninjau',
    itemType: TourismItemType.DESTINATION,
    title: 'Danau Maninjau',
    categorySlug: 'wisata-danau-air',
    districtSlug: 'tanjung-raya',
    summary:
      'Danau kaldera vulkanik megah di Kecamatan Tanjung Raya dengan dermaga tenang, perahu wisata, dan desa nagari berbudaya.',
    description:
      'Danau Maninjau adalah danau vulkanik terluas di Kabupaten Agam yang terbentuk dari letusan purba. Dikelilingi nagari-nagari asri di tepian air, kawasan ini menawarkan pengalaman wisata santai mulai dari menyusuri pinggiran danau, berwisata perahu, menikmati ikan air tawar khas seperti rinuak dan pensi, hingga melihat suasana senja di balik bukit kaldera.',
    address: 'Kawasan Danau Maninjau, Kec. Tanjung Raya, Kabupaten Agam',
    latitude: -0.3267,
    longitude: 100.1842,
    priceMin: 0,
    priceMax: 25000,
    priceUnit: 'orang',
    operatingHours: 'Terbuka 24 jam',
    contactPhone: '+62 812-6700-1003',
    tags: ['danau', 'alam', 'sunset', 'keluarga', 'pasangan', 'kuliner'],
    ratingAvg: 4.9,
    isFeatured: true,
    viewCount: 7210,
    imageUrl: VERIFIED_IMAGES.lake,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'spot-foto', 'restoran-kafe'],
  },
  {
    slug: 'kelok-44',
    itemType: TourismItemType.DESTINATION,
    title: 'Kelok 44',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'tanjung-raya',
    summary:
      'Jalur ikonik berisi 44 tikungan berurutan yang menghubungkan perbukitan Matur menuju tepian Danau Maninjau dengan pemandangan spektakuler.',
    description:
      'Kelok 44 merupakan daya tarik perjalanan darat legendaris di Sumatera Barat sekaligus rute penting yang menghubungkan Bukittinggi–Matur dengan Danau Maninjau. Setiap tikungan memiliki penomoran resmi dan beberapa titik perhentian aman menawarkan lanskap sawah terasering serta birunya danau dari sudut berbeda.',
    address: 'Ruas Jalan Matur – Maninjau, Kec. Tanjung Raya, Kabupaten Agam',
    latitude: -0.2896,
    longitude: 100.2321,
    priceMin: 0,
    priceMax: 0,
    priceUnit: 'orang',
    operatingHours: 'Terbuka 24 jam',
    contactPhone: '+62 812-6700-1004',
    tags: ['alam', 'road-trip', 'hemat', 'spot-foto', 'pegunungan'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 4120,
    imageUrl: VERIFIED_IMAGES.natureRidge,
    facilitySlugs: ['parkir-luas', 'spot-foto'],
  },
  {
    slug: 'tabiang-takuruang',
    itemType: TourismItemType.DESTINATION,
    title: 'Tabiang Takuruang',
    categorySlug: 'wisata-lembah-ngarai',
    districtSlug: 'iv-koto',
    summary:
      'Tebing karst unik yang berdiri kokoh di tengah hamparan sawah dan aliran sungai jernih di Nagari Sianok Anam Suku.',
    description:
      'Tabiang Takuruang yang berada di Jorong Jambak, Nagari Sianok Anam Suku, Kecamatan IV Koto menghadirkan lanskap dramatis berupa bukit tebing batu kapur terisolasi yang dikelilingi persawahan hijau dan aliran sungai kecil. Tempat ini sangat digemari untuk fotografi pagi, wisata santai bersama pasangan atau keluarga, dan bersantai di kafe tepi sawah.',
    address: 'Jorong Jambak, Nagari Sianok Anam Suku, Kec. IV Koto, Kabupaten Agam',
    latitude: -0.3125,
    longitude: 100.3548,
    priceMin: 5000,
    priceMax: 15000,
    priceUnit: 'orang',
    operatingHours: 'Setiap hari, 07.00 – 18.00 WIB',
    contactPhone: '+62 812-6700-1005',
    tags: ['alam', 'lembah', 'spot-foto', 'pasangan', 'santai', 'hemat'],
    ratingAvg: 4.8,
    isFeatured: true,
    viewCount: 5340,
    imageUrl: VERIFIED_IMAGES.valley,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'spot-foto', 'restoran-kafe'],
  },
  {
    slug: 'puncak-kabun',
    itemType: TourismItemType.DESTINATION,
    title: 'Puncak Kabun',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'banuhampu',
    summary:
      'Destinasi panorama ketinggian di Sungai Landai yang memadukan kebun sejuk, pemandangan lembah hijau, dan udara pegunungan.',
    description:
      'Terletak di Jorong Sungai Landai, Nagari Cingkariang, Kecamatan Banuhampu, Puncak Kabun menjadi pilihan pelarian singkat yang menyegarkan. Pengunjung dapat menikmati suasana perbukitan yang tenang dengan latar Gunung Singgalang serta pemandangan kota dan persawahan dari ketinggian.',
    address: 'Jorong Sungai Landai, Nagari Cingkariang, Kec. Banuhampu, Kabupaten Agam',
    latitude: -0.3358,
    longitude: 100.3694,
    priceMin: 10000,
    priceMax: 25000,
    priceUnit: 'orang',
    operatingHours: 'Setiap hari, 08.00 – 18.00 WIB',
    contactPhone: '+62 812-6700-1006',
    tags: ['alam', 'pegunungan', 'hemat', 'keluarga', 'spot-foto'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 2480,
    imageUrl: VERIFIED_IMAGES.terrace,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'spot-foto'],
  },
  {
    slug: 'danau-tarusan-kamang',
    itemType: TourismItemType.DESTINATION,
    title: 'Danau Tarusan Kamang',
    categorySlug: 'wisata-danau-air',
    districtSlug: 'kamang-magek',
    summary:
      'Fenomena danau karst langka di Kamang Mudiak yang secara alami dapat berubah antara hamparan danau air jernih dan padang rumput hijau.',
    description:
      'Danau Tarusan Kamang berada di Nagari Kamang Mudiak, Kecamatan Kamang Magek. Keunikan hidrologi karstnya membuat kawasan ini bisa terisi air membentuk danau tenang, lalu pada periode tertentu menyusut menjadi padang sabana hijau yang memukau. Cocok bagi wisatawan pecinta geowisata, fotografi alam, dan piknik santai.',
    address: 'Nagari Kamang Mudiak, Kec. Kamang Magek, Kabupaten Agam',
    latitude: -0.2286,
    longitude: 100.4083,
    priceMin: 10000,
    priceMax: 20000,
    priceUnit: 'orang',
    operatingHours: 'Setiap hari, 07.00 – 18.00 WIB',
    contactPhone: '+62 812-6700-1007',
    tags: ['danau', 'alam', 'unik', 'geowisata', 'hemat', 'keluarga'],
    ratingAvg: 4.7,
    isFeatured: false,
    viewCount: 3150,
    imageUrl: VERIFIED_IMAGES.lakeBoat,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'spot-foto'],
  },
  {
    slug: 'wisata-sajuta-janjang',
    itemType: TourismItemType.DESTINATION,
    title: 'Wisata Sajuta Janjang',
    categorySlug: 'wisata-alam-pegunungan',
    districtSlug: 'banuhampu',
    summary:
      'Jalur tangga wisata yang membentang di lereng Gunung Singgalang, sering dijuluki Tembok Besar versi Ranah Minang.',
    description:
      'Wisata Sajuta Janjang di Nagari Pakan Sinayan, Kecamatan Banuhampu menghadirkan jalur ribuan anak tangga yang menanjak di sisi Gunung Singgalang. Sepanjang pendakian ringan ini, wisatawan disuguhi hamparan perkebunan sayuran, udara pegunungan segar, dan bentang lembah Agam dari ketinggian.',
    address: 'Nagari Pakan Sinayan, Kec. Banuhampu, Kabupaten Agam',
    latitude: -0.3519,
    longitude: 100.3472,
    priceMin: 10000,
    priceMax: 20000,
    priceUnit: 'orang',
    operatingHours: 'Setiap hari, 07.00 – 17.30 WIB',
    contactPhone: '+62 812-6700-1008',
    tags: ['alam', 'trekking', 'pegunungan', 'hemat', 'olahraga', 'solo'],
    ratingAvg: 4.6,
    isFeatured: false,
    viewCount: 2890,
    imageUrl: VERIFIED_IMAGES.heritage,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'spot-foto'],
  },
  {
    slug: 'air-terjun-langkuik-tinggi',
    itemType: TourismItemType.DESTINATION,
    title: 'Air Terjun Langkuik Tinggi',
    categorySlug: 'wisata-danau-air',
    districtSlug: 'malalak',
    summary:
      'Air terjun tersembunyi setinggi hampir 100 meter di hutan tropis Malalak yang menjadi destinasi favorit pecinta trekking alam.',
    description:
      'Air Terjun Langkuik Tinggi terletak di kawasan hutan asri Nagari Malalak Selatan, Kecamatan Malalak. Dikelilingi dinding tebing hijau dan vegetasi tropis lebat, aliran airnya yang menjulang tinggi menciptakan kabut sejuk di kolam dasar. Wisatawan disarankan menggunakan alas kaki trekking dan didampingi pemandu lokal untuk keamanan maksimal.',
    address: 'Jorong Nyiur, Nagari Malalak Selatan, Kec. Malalak, Kabupaten Agam',
    latitude: -0.4158,
    longitude: 100.2896,
    priceMin: 10000,
    priceMax: 25000,
    priceUnit: 'orang',
    operatingHours: 'Setiap hari, 07.30 – 16.30 WIB',
    contactPhone: '+62 812-6700-1009',
    tags: ['alam', 'air-terjun', 'trekking', 'petualangan', 'solo', 'grup'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 3260,
    imageUrl: VERIFIED_IMAGES.waterfall,
    facilitySlugs: ['parkir-luas', 'spot-foto'],
  },
  {
    slug: 'ngarai-sianok',
    itemType: TourismItemType.DESTINATION,
    title: 'Ngarai Sianok (Sisi Kabupaten Agam)',
    categorySlug: 'wisata-lembah-ngarai',
    districtSlug: 'iv-koto',
    summary:
      'Lembah curam berdinding tebing hijau yang membentang di perbatasan Kabupaten Agam dan Bukittinggi dengan panorama sawah dan sungai.',
    description:
      'Bagian lembah dan nagari-nagari bersejarah Ngarai Sianok seperti Nagari Sianok Anam Suku dan Koto Gadang berada secara administratif di Kecamatan IV Koto, Kabupaten Agam. Pemandangan dinding tebing curam, hamparan sawah hijau, dan udara pagi berkabut menjadikannya salah satu lanskap ikonik Sumatera Barat.',
    address: 'Nagari Sianok Anam Suku & Koto Gadang, Kec. IV Koto, Kabupaten Agam',
    latitude: -0.3106,
    longitude: 100.3589,
    priceMin: 0,
    priceMax: 15000,
    priceUnit: 'orang',
    operatingHours: 'Setiap hari, 06.00 – 18.00 WIB',
    contactPhone: '+62 812-6700-1010',
    tags: ['alam', 'lembah', 'sejarah', 'keluarga', 'budaya', 'hemat', 'spot-foto'],
    ratingAvg: 4.9,
    isFeatured: true,
    viewCount: 6890,
    imageUrl: VERIFIED_IMAGES.valley,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'spot-foto', 'restoran-kafe'],
  },

  // ================= 4 KULINER KHAS (CULINARY) =================
  {
    slug: 'itiak-lado-mudo-koto-gadang',
    itemType: TourismItemType.CULINARY,
    title: 'Itiak Lado Mudo Koto Gadang',
    categorySlug: 'kuliner-minang-agam',
    districtSlug: 'iv-koto',
    summary:
      'Sajian bebek ungkep bumbu cabai hijau khas Koto Gadang yang gurih, harum rempah, dan menjadi ikon kuliner Kabupaten Agam.',
    description:
      'Itiak Lado Mudo merupakan kuliner warisan dari kawasan Koto Gadang dan Ngarai Sianok di Kecamatan IV Koto. Daging itik muda dimasak perlahan bersama cabai hijau tumbuk, serai, daun jeruk, dan rempah Minang sehingga empuk serta kaya rasa.',
    address: 'Jl. Raya Koto Gadang – Sianok, Kec. IV Koto, Kabupaten Agam',
    latitude: -0.3142,
    longitude: 100.3511,
    priceMin: 35000,
    priceMax: 85000,
    priceUnit: 'porsi',
    operatingHours: 'Setiap hari, 09.30 – 20.30 WIB',
    contactPhone: '+62 812-6700-2001',
    tags: ['kuliner', 'budaya', 'tradisional', 'halal', 'keluarga'],
    ratingAvg: 4.9,
    isFeatured: true,
    viewCount: 4410,
    imageUrl: VERIFIED_IMAGES.culinary1,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'restoran-kafe'],
  },
  {
    slug: 'rinuak-pensi-tepi-maninjau',
    itemType: TourismItemType.CULINARY,
    title: 'Palai Rinuak & Pensi Tepi Danau Maninjau',
    categorySlug: 'kuliner-minang-agam',
    districtSlug: 'tanjung-raya',
    summary:
      'Olahan ikan rinuak dan kerang air tawar pensi endemik Danau Maninjau yang dipanggang dalam daun pisang berbumbu kunyit.',
    description:
      'Ikan rinuak dan pensi hanya hidup alami di perairan jernih Danau Maninjau. Di kedai tepi danau Kecamatan Tanjung Raya, wisatawan dapat mencicipi palai rinuak hangat, peyek rinuak renyah, hingga tumis pensi pedas manis sambil menikmati pemandangan danau.',
    address: 'Kawasan Dermaga Nagari Maninjau, Kec. Tanjung Raya, Kabupaten Agam',
    latitude: -0.3189,
    longitude: 100.2201,
    priceMin: 15000,
    priceMax: 45000,
    priceUnit: 'porsi',
    operatingHours: 'Setiap hari, 08.00 – 21.00 WIB',
    contactPhone: '+62 812-6700-2002',
    tags: ['kuliner', 'danau', 'hemat', 'tradisional', 'halal'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 3580,
    imageUrl: VERIFIED_IMAGES.culinary2,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'restoran-kafe'],
  },
  {
    slug: 'kopi-lereng-singgalang-matur',
    itemType: TourismItemType.CULINARY,
    title: 'Kedai Kopi & Gula Tebu Puncak Lawang',
    categorySlug: 'kopi-kudapan-lokal',
    districtSlug: 'matur',
    summary:
      'Seduhan kopi dataran tinggi dan teh tradisional ditemani kudapan gula tebu hangat dengan latar pemandangan awan Danau Maninjau.',
    description:
      'Nikmati suasana berkabut pagi di Kecamatan Matur dengan secangkir kopi sangrai lokal, teh talua hangat, serta olahan gula tebu tradisional dari kebun sekitar Nagari Lawang.',
    address: 'Jl. Puncak Lawang No. 8, Kec. Matur, Kabupaten Agam',
    latitude: -0.2662,
    longitude: 100.2442,
    priceMin: 15000,
    priceMax: 40000,
    priceUnit: 'porsi',
    operatingHours: 'Setiap hari, 07.00 – 20.00 WIB',
    contactPhone: '+62 812-6700-2003',
    tags: ['kuliner', 'kopi', 'santai', 'pasangan', 'solo', 'hemat'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 2910,
    imageUrl: VERIFIED_IMAGES.coffee,
    facilitySlugs: ['wi-fi', 'mushola', 'toilet-bersih', 'spot-foto', 'restoran-kafe'],
  },
  {
    slug: 'katupek-gulai-paku-banuhampu',
    itemType: TourismItemType.CULINARY,
    title: 'Katupek Gulai Paku Pagi Banuhampu',
    categorySlug: 'kuliner-minang-agam',
    districtSlug: 'banuhampu',
    summary:
      'Sarapan khas Ranah Minang berupa ketupat lembut dengan kuah santan daun pakis muda yang gurih dan aromatik.',
    description:
      'Menjadi pilihan sarapan favorit sebelum mendaki Sajuta Janjang atau berkunjung ke Puncak Kabun. Disajikan segar setiap pagi bersama kerupuk merah dan telur rebus bumbu.',
    address: 'Pasar Nagari Cingkariang, Kec. Banuhampu, Kabupaten Agam',
    latitude: -0.3412,
    longitude: 100.3724,
    priceMin: 12000,
    priceMax: 25000,
    priceUnit: 'porsi',
    operatingHours: 'Setiap hari, 06.00 – 11.30 WIB',
    contactPhone: '+62 812-6700-2004',
    tags: ['kuliner', 'sarapan', 'hemat', 'tradisional', 'halal'],
    ratingAvg: 4.7,
    isFeatured: false,
    viewCount: 2140,
    imageUrl: VERIFIED_IMAGES.culinary2,
    facilitySlugs: ['parkir-luas', 'toilet-bersih', 'restoran-kafe'],
  },

  // ================= 2 AKOMODASI (ACCOMMODATION) =================
  {
    slug: 'nuansa-maninjau-eco-lodge',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Resort & Eco-Lodge Tepi Danau Maninjau',
    categorySlug: 'resor-eco-lodge',
    districtSlug: 'tanjung-raya',
    summary:
      'Penginapan bernuansa alam di perbukitan tepi danau dengan balkon pribadi menghadap kaldera Maninjau dan sarapan tradisional.',
    description:
      'Akomodasi nyaman untuk keluarga maupun pasangan yang ingin menikmati malam tenang di tepian Danau Maninjau serta kemudahan akses menuju rute Kelok 44 dan Puncak Lawang.',
    address: 'Nagari Sungai Batang, Kec. Tanjung Raya, Kabupaten Agam',
    latitude: -0.3155,
    longitude: 100.2145,
    priceMin: 450000,
    priceMax: 1200000,
    priceUnit: 'malam',
    operatingHours: 'Resepsionis 24 Jam',
    contactPhone: '+62 812-6700-3001',
    tags: ['akomodasi', 'danau', 'keluarga', 'pasangan', 'alam'],
    ratingAvg: 4.9,
    isFeatured: false,
    viewCount: 3120,
    imageUrl: VERIFIED_IMAGES.villa1,
    facilitySlugs: ['parkir-luas', 'wi-fi', 'ramah-keluarga', 'restoran-kafe', 'spot-foto'],
    accommodationDetail: {
      starRating: 4,
      checkInTime: '14:00 WIB',
      checkOutTime: '12:00 WIB',
      roomTypes: [
        { name: 'Deluxe Lake View', capacity: 2, price: 650000 },
        { name: 'Family Cottage', capacity: 4, price: 1150000 },
      ],
    },
  },
  {
    slug: 'homestay-kabut-puncak-lawang',
    itemType: TourismItemType.ACCOMMODATION,
    title: 'Homestay & Glamping Puncak Lawang',
    categorySlug: 'homestay-nagari',
    districtSlug: 'matur',
    summary:
      'Penginapan kayu hangat dekat titik paralayang Puncak Lawang yang ideal untuk menikmati matahari terbit di atas hamparan awan.',
    description:
      'Dikelola bersama masyarakat Nagari Lawang, homestay ini menyediakan kamar nyaman berhawa pegunungan tanpa perlu AC serta layanan api unggun dan sarapan kopi kebun lokal.',
    address: 'Nagari Lawang, Kec. Matur, Kabupaten Agam',
    latitude: -0.2638,
    longitude: 100.2457,
    priceMin: 220000,
    priceMax: 550000,
    priceUnit: 'malam',
    operatingHours: 'Resepsionis 06.00 – 23.00 WIB',
    contactPhone: '+62 812-6700-3002',
    tags: ['akomodasi', 'hemat', 'pegunungan', 'sunrise', 'solo', 'pasangan'],
    ratingAvg: 4.7,
    isFeatured: false,
    viewCount: 2430,
    imageUrl: VERIFIED_IMAGES.villa2,
    facilitySlugs: ['parkir-luas', 'wi-fi', 'mushola', 'toilet-bersih', 'ramah-keluarga'],
    accommodationDetail: {
      starRating: 3,
      checkInTime: '13:00 WIB',
      checkOutTime: '12:00 WIB',
      roomTypes: [
        { name: 'Kamar Kayu Standar', capacity: 2, price: 220000 },
        { name: 'Tenda Glamping Valley', capacity: 3, price: 480000 },
      ],
    },
  },

  // ================= 2 TRANSPORTASI (TRANSPORTATION) =================
  {
    slug: 'shuttle-bukittinggi-matur-maninjau',
    itemType: TourismItemType.TRANSPORTATION,
    title: 'Travel & Shuttle Rute Bukittinggi – Matur – Maninjau',
    categorySlug: 'angkutan-wisata-resmi',
    districtSlug: 'matur',
    summary:
      'Layanan angkutan wisata berjadwal yang menghubungkan Bukittinggi, Kec. IV Koto, Puncak Lawang, Kelok 44, hingga Danau Maninjau.',
    description:
      'Solusi transportasi praktis bagi wisatawan tanpa kendaraan pribadi untuk menjangkau destinasi utama Kabupaten Agam dengan pengemudi lokal berpengalaman melewati jalur tanjakan dan Kelok 44.',
    address: 'Terminal Wisata Matur & Simpang IV Koto, Kabupaten Agam',
    latitude: -0.2735,
    longitude: 100.2815,
    priceMin: 35000,
    priceMax: 75000,
    priceUnit: 'perjalanan',
    operatingHours: 'Setiap hari, 06.30 – 18.00 WIB',
    contactPhone: '+62 812-6700-4001',
    tags: ['transportasi', 'hemat', 'rute', 'keluarga', 'solo'],
    ratingAvg: 4.7,
    isFeatured: false,
    viewCount: 1920,
    imageUrl: VERIFIED_IMAGES.bus,
    facilitySlugs: ['ramah-keluarga', 'akses-difabel'],
    transportationDetail: {
      vehicleType: 'Minibus Wisata AC (Elf / HiAce)',
      routeInfo: 'Bukittinggi – IV Koto – Matur – Puncak Lawang – Kelok 44 – Maninjau',
      capacity: '12–16 penumpang per keberangkatan',
      scheduleInfo: 'Berangkat setiap 60 menit (06.30 – 18.00 WIB)',
    },
  },
  {
    slug: 'rental-mobil-motor-jelajah-agam',
    itemType: TourismItemType.TRANSPORTATION,
    title: 'Koperasi Rental Mobil & Motor Jelajah Agam',
    categorySlug: 'rental-kendaraan',
    districtSlug: 'banuhampu',
    summary:
      'Sewa armada terawat (MPV keluarga, city car, motor) dengan opsi sopir lokal ramah untuk tur lintas kecamatan Kabupaten Agam.',
    description:
      'Cocok untuk menjelajahi Danau Tarusan Kamang, Sajuta Janjang, Puncak Kabun, hingga Air Terjun Langkuik Tinggi dalam satu rencana perjalanan fleksibel.',
    address: 'Jl. Padang Lua – Banuhampu, Kec. Banuhampu, Kabupaten Agam',
    latitude: -0.3321,
    longitude: 100.3812,
    priceMin: 90000,
    priceMax: 600000,
    priceUnit: 'hari',
    operatingHours: 'Setiap hari, 06.00 – 22.00 WIB',
    contactPhone: '+62 812-6700-4002',
    tags: ['transportasi', 'fleksibel', 'keluarga', 'grup'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 1650,
    imageUrl: VERIFIED_IMAGES.car,
    facilitySlugs: ['parkir-luas', 'ramah-keluarga'],
    transportationDetail: {
      vehicleType: 'Motor Matik, MPV Keluarga, & Van Wisata',
      routeInfo: 'Antar-jemput area Agam, Bukittinggi, dan Bandara Minangkabau',
      capacity: '2 orang (motor) hingga 14 orang (HiAce)',
      scheduleInfo: 'Reservasi fleksibel 24 jam',
    },
  },

  // ================= 2 PEMANDU WISATA (TOUR_GUIDE) =================
  {
    slug: 'pemandu-trekking-langkuik-paralayang',
    itemType: TourismItemType.TOUR_GUIDE,
    title: 'Pemandu Ekowisata & Trekking Agam — Hendri Saputra',
    categorySlug: 'pemandu-alam-budaya',
    districtSlug: 'malalak',
    summary:
      'Pemandu bersertifikat spesialis jalur trekking Air Terjun Langkuik Tinggi, pendakian ringan Sajuta Janjang, dan koordinasi paralayang.',
    description:
      'Berpengalaman mendampingi wisatawan domestik dan mancanegara menyusuri alam perbukitan Agam dengan standar keselamatan lapangan, pengenalan flora lokal, dan dokumentasi perjalanan.',
    address: 'Basecamp Wisata Malalak Selatan, Kec. Malalak, Kabupaten Agam',
    latitude: -0.4112,
    longitude: 100.2934,
    priceMin: 200000,
    priceMax: 450000,
    priceUnit: 'hari',
    operatingHours: 'Sesuai reservasi, 06.00 – 19.00 WIB',
    contactPhone: '+62 812-6700-5001',
    tags: ['pemandu', 'trekking', 'alam', 'petualangan', 'grup'],
    ratingAvg: 4.9,
    isFeatured: false,
    viewCount: 1480,
    imageUrl: VERIFIED_IMAGES.guide,
    facilitySlugs: ['ramah-keluarga', 'spot-foto'],
    tourGuideDetail: {
      languages: ['Bahasa Indonesia', 'Bahasa Minang', 'English'],
      certificationNo: 'BNSP-PW-AGAM-2025-018',
      experienceYears: 8,
      serviceArea: 'Malalak, Matur, Banuhampu, Tanjung Raya',
    },
  },
  {
    slug: 'pemandu-sejarah-budaya-sianok',
    itemType: TourismItemType.TOUR_GUIDE,
    title: 'Pemandu Sejarah & Budaya Koto Gadang — Nadia Rahman',
    categorySlug: 'pemandu-alam-budaya',
    districtSlug: 'iv-koto',
    summary:
      'Tur jalan kaki sejarah Ngarai Sianok, Tabiang Takuruang, kerajinan perak Koto Gadang, dan wisata kuliner tradisional Minangkabau.',
    description:
      'Membantu wisatawan memahami filosofi adat Alam Takambang Jadi Guru, arsitektur rumah gadang, dan kisah tokoh sejarah asal Agam dalam rute setengah hari maupun penuh.',
    address: 'Pusat Informasi Wisata Nagari Koto Gadang, Kec. IV Koto, Kabupaten Agam',
    latitude: -0.3138,
    longitude: 100.3522,
    priceMin: 175000,
    priceMax: 350000,
    priceUnit: 'hari',
    operatingHours: 'Sesuai reservasi, 07.30 – 18.00 WIB',
    contactPhone: '+62 812-6700-5002',
    tags: ['pemandu', 'budaya', 'sejarah', 'kuliner', 'edukasi', 'keluarga'],
    ratingAvg: 4.9,
    isFeatured: false,
    viewCount: 1390,
    imageUrl: VERIFIED_IMAGES.heritage,
    facilitySlugs: ['ramah-keluarga'],
    tourGuideDetail: {
      languages: ['Bahasa Indonesia', 'English'],
      certificationNo: 'BNSP-PW-AGAM-2025-042',
      experienceYears: 6,
      serviceArea: 'IV Koto, Kamang Magek, Banuhampu',
    },
  },

  // ================= 2 EVENT & FESTIVAL (EVENT) =================
  {
    slug: 'festival-pesona-danau-maninjau-2027',
    itemType: TourismItemType.EVENT,
    title: 'Festival Pesona Danau Maninjau 2027',
    categorySlug: 'festival-budaya-olahraga',
    districtSlug: 'tanjung-raya',
    summary:
      'Agenda pariwisata tahunan di tepi Danau Maninjau memadukan seni tradisi Minangkabau, lomba perahu hias, dan bazar kuliner rinuak.',
    description:
      'Diselenggarakan di kawasan Danau Maninjau Kecamatan Tanjung Raya sebagai ajang promosi potensi pariwisata dan UMKM Kabupaten Agam. Pengunjung dapat menikmati pertunjukan randai, musik talempong, pawai budaya nagari, serta pasar kuliner khas.',
    address: 'Kawasan Dermaga Utama Danau Maninjau, Kec. Tanjung Raya, Kabupaten Agam',
    latitude: -0.3204,
    longitude: 100.2195,
    priceMin: 0,
    priceMax: 20000,
    priceUnit: 'tiket',
    operatingHours: '09.00 – 22.00 WIB',
    contactPhone: '+62 812-6700-6001',
    tags: ['event', 'festival', 'budaya', 'danau', 'kuliner', 'keluarga'],
    ratingAvg: 4.9,
    isFeatured: true,
    viewCount: 5120,
    imageUrl: VERIFIED_IMAGES.festival,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'spot-foto'],
    eventDetail: {
      startDate: new Date('2027-02-12T02:00:00Z'),
      endDate: new Date('2027-02-14T15:00:00Z'),
      organizer: 'Dinas Pariwisata Pemuda dan Olahraga Kabupaten Agam',
      ticketInfo: 'Area terbuka gratis, registrasi khusus untuk tribun utama & lomba.',
    },
  },
  {
    slug: 'agam-paralayang-puncak-lawang-2027',
    itemType: TourismItemType.EVENT,
    title: 'Kejuaraan Paralayang & Pekan Budaya Puncak Lawang',
    categorySlug: 'festival-budaya-olahraga',
    districtSlug: 'matur',
    summary:
      'Kompetisi paralayang lintas negara di langit Puncak Lawang lengkap dengan pameran kopi kebun, gula tebu, dan hiburan akustik.',
    description:
      'Menggabungkan atraksi olahraga dirgantara kelas internasional dengan promosi produk ekonomi kreatif nagari se-Kabupaten Agam. Penonton dapat menyaksikan puluhan atlet melayang di atas lanskap Danau Maninjau.',
    address: 'Arena Lepas Landas Puncak Lawang, Kec. Matur, Kabupaten Agam',
    latitude: -0.2647,
    longitude: 100.2451,
    priceMin: 15000,
    priceMax: 35000,
    priceUnit: 'tiket',
    operatingHours: '08.00 – 18.00 WIB',
    contactPhone: '+62 812-6700-6002',
    tags: ['event', 'paralayang', 'pegunungan', 'olahraga', 'budaya', 'spot-foto'],
    ratingAvg: 4.8,
    isFeatured: false,
    viewCount: 4230,
    imageUrl: VERIFIED_IMAGES.coast,
    facilitySlugs: ['parkir-luas', 'mushola', 'toilet-bersih', 'ramah-keluarga', 'spot-foto', 'restoran-kafe'],
    eventDetail: {
      startDate: new Date('2027-04-09T01:00:00Z'),
      endDate: new Date('2027-04-11T11:00:00Z'),
      organizer: 'Disparpora Kabupaten Agam & Komunitas Paralayang Sumbar',
      ticketInfo: 'Tiket masuk kawasan wisata berlaku untuk seluruh rangkaian acara.',
    },
  },
];

async function main() {
  console.log('Memulai seeding database Eksplora (Kabupaten Agam, Sumatera Barat)...');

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

  // 3. Districts (6 Kecamatan Kabupaten Agam)
  const districtsData = [
    { slug: 'matur', name: 'Kec. Matur', description: 'Dataran tinggi Puncak Lawang dan gerbang atas Danau Maninjau.' },
    { slug: 'tanjung-raya', name: 'Kec. Tanjung Raya', description: 'Kawasan kaldera Danau Maninjau dan rute Kelok 44.' },
    { slug: 'iv-koto', name: 'Kec. IV Koto', description: 'Lembah Ngarai Sianok, Tabiang Takuruang, dan Nagari Koto Gadang.' },
    { slug: 'banuhampu', name: 'Kec. Banuhampu', description: 'Lereng Gunung Singgalang dengan Puncak Kabun dan Sajuta Janjang.' },
    { slug: 'kamang-magek', name: 'Kec. Kamang Magek', description: 'Kawasan geowisata karst Danau Tarusan Kamang.' },
    { slug: 'malalak', name: 'Kec. Malalak', description: 'Hutan tropis asri dan lokasi Air Terjun Langkuik Tinggi.' },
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
    { slug: 'kopi-kudapan-lokal', name: 'Kopi & Kudapan Lokal', itemType: TourismItemType.CULINARY, icon: 'coffee' },
    { slug: 'resor-eco-lodge', name: 'Resor & Eco-Lodge', itemType: TourismItemType.ACCOMMODATION, icon: 'hotel' },
    { slug: 'homestay-nagari', name: 'Homestay Nagari', itemType: TourismItemType.ACCOMMODATION, icon: 'home' },
    { slug: 'angkutan-wisata-resmi', name: 'Angkutan Wisata Resmi', itemType: TourismItemType.TRANSPORTATION, icon: 'bus' },
    { slug: 'rental-kendaraan', name: 'Rental Kendaraan', itemType: TourismItemType.TRANSPORTATION, icon: 'car' },
    { slug: 'pemandu-alam-budaya', name: 'Pemandu Alam & Budaya', itemType: TourismItemType.TOUR_GUIDE, icon: 'user-check' },
    { slug: 'festival-budaya-olahraga', name: 'Festival Budaya & Olahraga', itemType: TourismItemType.EVENT, icon: 'calendar' },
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

  // 6. Tourism Items (22 record: 10 destinasi Agam + 5 domain pelengkap FR-01)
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
        latitude: item.latitude,
        longitude: item.longitude,
        priceMin: item.priceMin,
        priceMax: item.priceMax,
        priceUnit: item.priceUnit,
        operatingHours: item.operatingHours,
        contactPhone: item.contactPhone,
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
        latitude: item.latitude,
        longitude: item.longitude,
        priceMin: item.priceMin,
        priceMax: item.priceMax,
        priceUnit: item.priceUnit,
        operatingHours: item.operatingHours,
        contactPhone: item.contactPhone,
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

    // Sync fasilitas
    await prisma.tourismItemFacility.deleteMany({
      where: { tourismItemId: record.id },
    });
    for (const fSlug of item.facilitySlugs) {
      const facilityId = facilityMap.get(fSlug);
      if (facilityId) {
        await prisma.tourismItemFacility.create({
          data: { tourismItemId: record.id, facilityId },
        });
      }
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
        update: item.eventDetail,
        create: { tourismItemId: record.id, ...item.eventDetail },
      });
    }
    if (item.tourGuideDetail) {
      await prisma.tourGuideDetail.upsert({
        where: { tourismItemId: record.id },
        update: item.tourGuideDetail,
        create: { tourismItemId: record.id, ...item.tourGuideDetail },
      });
    }
    if (item.transportationDetail) {
      await prisma.transportationDetail.upsert({
        where: { tourismItemId: record.id },
        update: item.transportationDetail,
        create: { tourismItemId: record.id, ...item.transportationDetail },
      });
    }
    if (item.accommodationDetail) {
      await prisma.accommodationDetail.upsert({
        where: { tourismItemId: record.id },
        update: item.accommodationDetail,
        create: { tourismItemId: record.id, ...item.accommodationDetail },
      });
    }
  }

  // 7. Sample Analytics & AI Log (hanya jika belum ada agar idempotent)
  const existingSearchLogs = await prisma.searchLog.count();
  if (existingSearchLogs === 0) {
    await prisma.searchLog.createMany({
      data: [
        { queryText: 'puncak lawang', filtersJson: { type: 'DESTINATION' }, resultCount: 2 },
        { queryText: 'danau maninjau', filtersJson: { district: 'tanjung-raya' }, resultCount: 4 },
        { queryText: 'itiak lado mudo', filtersJson: { type: 'CULINARY' }, resultCount: 1 },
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
          budgetMax: 100000,
          travelGroup: 'FAMILY',
        },
        candidateItemIds: seededItemIds.slice(0, 5),
        recommendedItems: [
          { slug: 'puncak-lawang', matchScore: 96, reason: 'Cocok untuk wisata keluarga & panorama Danau Maninjau.' },
          { slug: 'danau-maninjau', matchScore: 94, reason: 'Akses ramah keluarga dan kuliner lokal rinuak/pensi.' },
          { slug: 'itiak-lado-mudo-koto-gadang', matchScore: 90, reason: 'Kuliner khas unggulan Kabupaten Agam sesuai anggaran.' },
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
  if (existingDaily === 0 && seededItemIds.length >= 3) {
    await prisma.analyticsDailySummary.createMany({
      data: [
        { date: today, tourismItemId: seededItemIds[0], totalViews: 184, uniqueVisitors: 142, totalSearches: 63, aiRecommendationsCount: 28 },
        { date: today, tourismItemId: seededItemIds[2], totalViews: 215, uniqueVisitors: 171, totalSearches: 79, aiRecommendationsCount: 34 },
        { date: today, tourismItemId: seededItemIds[9], totalViews: 198, uniqueVisitors: 156, totalSearches: 71, aiRecommendationsCount: 25 },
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
