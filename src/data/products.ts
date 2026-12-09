import { CourierOption, OrderRecord, PaymentMethod, Product, User } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_selene_moonlight_1796735936537.jpg';

export const CATEGORIES = [
  'Semua',
  'Dress',
  'Atasan',
  'Tas',
  'Sepatu',
  'Aksesori',
  'Kecantikan',
] as const;

export const DEMO_USERS: Record<'owner' | 'admin' | 'customer', User> = {
  owner: {
    id: 'usr-owner-01',
    name: 'Selena Maheswari',
    email: 'owner@selenecloset.id',
    role: 'owner',
    isDemo: true,
  },
  admin: {
    id: 'usr-admin-01',
    name: 'Sinta Wijaya',
    email: 'admin@selenecloset.id',
    role: 'admin',
    isDemo: true,
  },
  customer: {
    id: 'usr-cust-01',
    name: 'Nadia Larasati',
    email: 'nadia@selenecloset.id',
    role: 'customer',
    isDemo: true,
  },
};

export const ROLE_LABELS = {
  owner: 'Owner',
  admin: 'Admin',
  customer: 'Pengguna',
} as const;

export const PRODUCTS: Product[] = [
  {
    id: 'sln-001',
    name: 'Dusty Champagne Satin Slip Midi Dress',
    brand: 'Sandro Paris',
    category: 'Dress',
    size: 'S (LD 86 cm)',
    condition: 'Like New 98%',
    originalPrice: 3450000,
    prelovedPrice: 1280000,
    status: 'Tersedia',
    image: '/src/assets/images/product_silk_dress_1796735937292.jpg',
    description:
      'Gaun midi berpotongan bias-cut dari satin sutra bernuansa dusty champagne yang memantulkan cahaya lembut saat melangkah. Sangat anggun untuk makan malam romantis maupun acara semi-formal.',
    sellerNotes:
      'Baru dipakai satu kali selama 4 jam untuk acara resepsi indoor. Sudah melalui proses dry-clean profesional dan siap langsung dikenakan.',
    measurements: 'Lingkar Dada 86 cm · Lingkar Pinggang 72 cm · Panjang 114 cm · Tali bahu adjustable',
    flaws: 'Tidak ada noda, tidak ada benang tertarik, resleting samping berfungsi mulus.',
  },
  {
    id: 'sln-002',
    name: 'Ivory Organza Bow Blouse with Pearl Buttons',
    brand: 'Maje',
    category: 'Atasan',
    size: 'M (LD 94 cm)',
    condition: 'Like New 97%',
    originalPrice: 2650000,
    prelovedPrice: 890000,
    status: 'Tersedia',
    image: '/src/assets/images/product_linen_blouse_1796735937443.jpg',
    description:
      'Blus organza sutra berwarna ivory lembut dengan detail pita leher feminin, lengan bishop yang flowy, serta deretan kancing mutiara kecil di bagian depan dan manset.',
    sellerNotes:
      'Termasuk inner kamisol katun-sutra senada agar tidak menerawang. Warna ivory tetap cerah dan bersih.',
    measurements: 'Lingkar Dada 94 cm · Panjang Lengan 59 cm · Panjang Baju 61 cm',
    flaws: 'Semua kancing mutiara asli lengkap & kokoh. Tidak ada noda di kerah maupun ketiak.',
  },
  {
    id: 'sln-003',
    name: 'Structured Maroon Calfskin Baguette Bag',
    brand: 'Polène Paris',
    category: 'Tas',
    size: '24 × 13 × 6 cm',
    condition: 'Like New 96%',
    originalPrice: 7800000,
    prelovedPrice: 3650000,
    status: 'Tersedia',
    image: '/src/assets/images/product_leather_bag_1796735937384.jpg',
    description:
      'Tas bahu berstruktur tegas dari kulit anak sapi asli berwarna deep maroon dengan gesper champagne gold matte. Tali bahu dapat diatur untuk gaya shoulder bag maupun crossbody.',
    sellerNotes:
      'Kulit masih kokoh dan mempertahankan bentuk aslinya. Lengkap dengan dustbag original dan kartu perawatan.',
    measurements: 'Panjang 24 cm · Tinggi 13 cm · Lebar Alas 6 cm · Strap Drop 26–48 cm',
    flaws: 'Hanya goresan hairline sangat halus di bagian dalam pelat gesper (tidak terlihat saat dipakai).',
  },
  {
    id: 'sln-004',
    name: 'Champagne Satin Pointed Slingback Heels',
    brand: 'Aurelia Atelier',
    category: 'Sepatu',
    size: 'EU 38 (24 cm)',
    condition: 'Excellent 95%',
    originalPrice: 2900000,
    prelovedPrice: 1050000,
    status: 'Tersedia',
    image: '/src/assets/images/product_slingback_heels_1796735937216.jpg',
    description:
      'Sepatu hak kitten berujung runcing berlapis satin champagne dengan tali slingback berdetail gesper emas mungil. Memberikan siluet jenjang tanpa mengorbankan kenyamanan.',
    sellerNotes:
      'Dipakai dua kali di dalam ruangan berkarpet. Insole kulit asli empuk dan bersih, lengkap dengan kotak sepatu serta heel tips cadangan.',
    measurements: 'Insole 24 cm (Fit EU 38 normal) · Tinggi Hak 5 cm',
    flaws: 'Jejak pemakaian wajar tipis pada sol bawah bagian depan; ujung satin mulus tanpa kikisan.',
  },
  {
    id: 'sln-005',
    name: 'Baroque Pearl Crescent Drop Earrings',
    brand: 'Missoma London',
    category: 'Aksesori',
    size: 'Panjang 3.8 cm',
    condition: 'Like New 99%',
    originalPrice: 1850000,
    prelovedPrice: 720000,
    status: 'Tersedia',
    image: '/src/assets/images/product_pearl_earrings_1796735936468.jpg',
    description:
      'Anting gantung bulan sabit bertekstur tempaan halus berlapis emas vermeil 18k yang dipadukan dengan mutiara barok air tawar alami. Setiap mutiara memiliki siluet organik yang unik.',
    sellerNotes:
      'Sudah melalui proses sterilisasi ultrasonik dan diseka alkohol medis sebelum dikemas dalam pouch beludru baru.',
    measurements: 'Panjang Total 3.8 cm · Lebar Sabit 1.6 cm · Berat 4.2 gram/sisi',
    flaws: 'Kilau emas utuh tanpa oksidasi atau pudar.',
  },
  {
    id: 'sln-006',
    name: 'Rose Nocturne Eau de Parfum (Sisa 90%)',
    brand: 'Maison Lumière',
    category: 'Kecantikan',
    size: '50 ml (Sisa ±45 ml)',
    condition: 'Like New 90%',
    originalPrice: 2400000,
    prelovedPrice: 1150000,
    status: 'Tersedia',
    svgPlate: 'perfume',
    description:
      'Parfum floral-amber dengan aroma mawar Damaskus gelap, bergamot, dan sentuhan vanilla bourbon hangat. Wangi elegan yang tahan hingga 8 jam pada kulit.',
    sellerNotes:
      'Dibeli di butik resmi 4 bulan lalu dan selalu disimpan di lemari gelap bersuhu sejuk agar kualitas aroma tetap terjaga. Kotak asli masih tersedia.',
    measurements: 'Botol 50 ml · Volume tersisa sekitar 90% (±45 ml) · Batch code: ML2604A',
    flaws: 'Aroma masih segar dan otentik, tutup botol rapat sempurna tanpa goresan.',
  },
  {
    id: 'sln-007',
    name: 'Velvet Burgundy Wrap Midi Dress',
    brand: 'Reformation',
    category: 'Dress',
    size: 'M (LD 90–94 cm)',
    condition: 'Excellent 94%',
    originalPrice: 4100000,
    prelovedPrice: 1490000,
    status: 'Tersedia',
    svgPlate: 'velvet-dress',
    description:
      'Wrap dress berbahan silk-velvet mewah dalam warna maroon burgundy pekat yang memeluk siluet pinggang secara natural dengan drape lembut di bagian rok.',
    sellerNotes:
      'Cocok untuk makan malam perayaan atau acara malam hari. Bahan velvet terasa sejuk dan tidak kaku.',
    measurements: 'Lingkar Dada 90–94 cm · Lingkar Pinggang adjustable · Panjang 118 cm',
    flaws: 'Terdapat lipatan penyimpanan halus di bagian bawah rok (akan hilang sempurna dengan uap steamer).',
  },
  {
    id: 'sln-008',
    name: 'Fine Cashmere Dusty Rose Cardigan',
    brand: 'Massimo Dutti',
    category: 'Atasan',
    size: 'S–M (LD 96 cm)',
    condition: 'Good Condition 92%',
    originalPrice: 1950000,
    prelovedPrice: 640000,
    status: 'Tersedia',
    svgPlate: 'cardigan',
    description:
      'Kardigan rajut halus 100% kasmir berwarna dusty rose yang sangat ringan dan hangat, dilengkapi kancing mutiara kerang asli serta garis leher V yang rapi.',
    sellerNotes:
      'Sangat nyaman sebagai outer kantor maupun paduan gaun slip satin. Dicuci manual menggunakan deterjen khusus wol.',
    measurements: 'Lingkar Dada 96 cm · Panjang Lengan 58 cm · Panjang Baju 55 cm',
    flaws: 'Ada sedikit pilling mikro sangat halus di area lengan dalam (sudah dirapikan dengan fabric comb).',
  },
  {
    id: 'sln-009',
    name: 'Celestial Maroon Silk Twill Scarf 90',
    brand: 'Atelier Lune',
    category: 'Aksesori',
    size: '90 × 90 cm',
    condition: 'Like New 98%',
    originalPrice: 1600000,
    prelovedPrice: 580000,
    status: 'Tersedia',
    svgPlate: 'scarf',
    description:
      'Syal persegi dari 100% mulberry silk twill bermotif fase bulan dan rasi bintang dalam paduan warna maroon tua, krem gading, dan aksen emas champagne.',
    sellerNotes:
      'Tepi hand-rolled jahit tangan masih penuh dan membulat rapi. Dapat dikenakan sebagai syal leher, penutup rambut, atau aksesori gagang tas.',
    measurements: '90 cm × 90 cm · 100% Mulberry Silk Twill',
    flaws: 'Tidak ada tarikan benang, noda, maupun perubahan warna.',
  },
];

export const COURIER_OPTIONS: CourierOption[] = [
  {
    id: 'reguler',
    name: 'Reguler (JNE / SiCepat)',
    estimate: 'Estimasi tiba 2–4 hari kerja',
    price: 15000,
  },
  {
    id: 'next-day',
    name: 'Next Day (JNE YES / Paxel)',
    estimate: 'Estimasi tiba besok hari',
    price: 28000,
  },
  {
    id: 'instant',
    name: 'Instant Courier (Same Day 3 Jam)',
    estimate: 'Khusus area Jabodetabek',
    price: 40000,
  },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'va',
    name: 'Transfer Virtual Account (BCA / Mandiri)',
    description: 'Verifikasi otomatis dalam 1 menit tanpa bukti transfer manual.',
  },
  {
    id: 'ewallet',
    name: 'E-Wallet (GoPay / OVO / ShopeePay)',
    description: 'Bayar langsung melalui aplikasi dompet digital pilihanmu.',
  },
  {
    id: 'qris',
    name: 'QRIS Seluruh Bank & Aplikasi',
    description: 'Pindai satu kode QRIS dari m-banking atau e-wallet mana pun.',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    orderNumber: '#SLN-202641',
    createdAt: '6 Desember 2026, 14.20',
    customerEmail: 'nadia@selenecloset.id',
    status: 'Dikirim',
    items: [PRODUCTS[0]],
    shipping: {
      recipientName: 'Nadia Larasati',
      whatsapp: '081288904412',
      address: 'Jl. Kemang Raya No. 48B, Bangka',
      city: 'Jakarta Selatan',
      postalCode: '12730',
    },
    courier: COURIER_OPTIONS[1],
    payment: PAYMENT_METHODS[0],
    subtotal: 1280000,
    shippingFee: 28000,
    serviceFee: 2000,
    total: 1310000,
    paymentConfirmation: {
      senderName: 'Nadia Larasati',
      sourceMethod: 'BCA Mobile',
      amountPaid: 1310000,
      confirmedAt: '6 Desember 2026, 14.25',
      proofLabel: 'Bukti Transfer BCA #TRX-88210',
      notes: 'Sudah transfer sesuai total tagihan.',
    },
  },
  {
    orderNumber: '#SLN-202658',
    createdAt: '7 Desember 2026, 19.05',
    customerEmail: 'clarissa@gmail.com',
    status: 'Menunggu Verifikasi',
    items: [PRODUCTS[2], PRODUCTS[4]],
    shipping: {
      recipientName: 'Clarissa Putri',
      whatsapp: '081377552190',
      address: 'Jl. Dago Pakar Barat No. 12',
      city: 'Bandung',
      postalCode: '40198',
    },
    courier: COURIER_OPTIONS[0],
    payment: PAYMENT_METHODS[2],
    subtotal: 4370000,
    shippingFee: 15000,
    serviceFee: 2000,
    total: 4387000,
    paymentConfirmation: {
      senderName: 'Clarissa Putri',
      sourceMethod: 'QRIS GoPay',
      amountPaid: 4387000,
      confirmedAt: '7 Desember 2026, 19.12',
      proofLabel: 'Struk QRIS #QR-99214',
      notes: 'Pembayaran via QRIS berhasil.',
    },
  },
  {
    orderNumber: '#SLN-202672',
    createdAt: '8 Desember 2026, 09.15',
    customerEmail: 'amelia.ratna@yahoo.com',
    status: 'Selesai',
    items: [PRODUCTS[3]],
    shipping: {
      recipientName: 'Amelia Ratna',
      whatsapp: '08119204558',
      address: 'Jl. Darmo Permai Selatan IV No. 9',
      city: 'Surabaya',
      postalCode: '60226',
    },
    courier: COURIER_OPTIONS[0],
    payment: PAYMENT_METHODS[1],
    subtotal: 1050000,
    shippingFee: 15000,
    serviceFee: 2000,
    total: 1067000,
    paymentConfirmation: {
      senderName: 'Amelia Ratna',
      sourceMethod: 'OVO',
      amountPaid: 1067000,
      confirmedAt: '8 Desember 2026, 09.18',
      proofLabel: 'Bukti E-Wallet OVO #OVO-44102',
    },
  },
];

export const SERVICE_FEE = 2000;

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
