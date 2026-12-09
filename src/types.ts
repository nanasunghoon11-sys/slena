export type Category =
  | 'Semua'
  | 'Dress'
  | 'Atasan'
  | 'Tas'
  | 'Sepatu'
  | 'Aksesori'
  | 'Kecantikan';

export type SvgPlateType = 'perfume' | 'velvet-dress' | 'cardigan' | 'scarf';

export type ProductStatus = 'Tersedia' | 'Terjual';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Exclude<Category, 'Semua'>;
  size: string;
  condition: string;
  originalPrice: number;
  prelovedPrice: number;
  status: ProductStatus;
  image?: string;
  svgPlate?: SvgPlateType;
  description: string;
  sellerNotes: string;
  measurements: string;
  flaws: string;
}

export type UserRole = 'owner' | 'admin' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isDemo?: boolean;
}

export interface CourierOption {
  id: 'reguler' | 'next-day' | 'instant';
  name: string;
  estimate: string;
  price: number;
}

export interface PaymentMethod {
  id: 'va' | 'ewallet' | 'qris';
  name: string;
  description: string;
}

export interface ShippingAddress {
  recipientName: string;
  whatsapp: string;
  address: string;
  city: string;
  postalCode: string;
}

export type OrderStatus =
  | 'Menunggu Pembayaran'
  | 'Menunggu Verifikasi'
  | 'Dikemas'
  | 'Dikirim'
  | 'Selesai';

export interface PaymentConfirmation {
  senderName: string;
  sourceMethod: string;
  amountPaid: number;
  confirmedAt: string;
  proofImageUrl?: string;
  proofLabel: string;
  notes?: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerEmail: string;
  status: OrderStatus;
  items: Product[];
  shipping: ShippingAddress;
  courier: CourierOption;
  payment: PaymentMethod;
  subtotal: number;
  shippingFee: number;
  serviceFee: number;
  total: number;
  paymentConfirmation?: PaymentConfirmation;
}

export type CustomerTab = 'home' | 'wishlist' | 'orders' | 'account';
export type AdminTab = 'products' | 'orders' | 'preview' | 'account';
export type OwnerTab = 'overview' | 'products' | 'orders' | 'account';

export type AppView = 'auth' | 'main' | 'checkout' | 'payment-confirm' | 'success';
