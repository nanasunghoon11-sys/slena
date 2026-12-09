import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Lock, MapPin, Truck } from 'lucide-react';
import {
  COURIER_OPTIONS,
  PAYMENT_METHODS,
  SERVICE_FEE,
  formatRupiah,
} from '../data/products';
import {
  CourierOption,
  OrderRecord,
  PaymentMethod,
  Product,
  ShippingAddress,
  User,
} from '../types';
import { ProductVisual } from './ProductVisual';

interface CheckoutViewProps {
  user: User;
  items: Product[];
  onBackToCatalog: () => void;
  onCompleteOrder: (order: OrderRecord) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  user,
  items,
  onBackToCatalog,
  onCompleteOrder,
}) => {
  const [shipping, setShipping] = useState<ShippingAddress>({
    recipientName: user.name,
    whatsapp: '081288904412',
    address: 'Jl. Kemang Raya No. 48B, Bangka, Mampang Prapatan',
    city: 'Jakarta Selatan',
    postalCode: '12730',
  });

  const [selectedCourier, setSelectedCourier] = useState<CourierOption>(COURIER_OPTIONS[0]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(PAYMENT_METHODS[0]);
  const [formError, setFormError] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.prelovedPrice, 0);
  const total = subtotal + selectedCourier.price + SERVICE_FEE;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (
      !shipping.recipientName.trim() ||
      !shipping.whatsapp.trim() ||
      !shipping.address.trim() ||
      !shipping.city.trim() ||
      !shipping.postalCode.trim()
    ) {
      setFormError('Mohon lengkapi seluruh informasi alamat pengiriman terlebih dahulu.');
      return;
    }

    if (items.length === 0) {
      setFormError('Keranjang belanja kamu kosong. Silakan pilih produk terlebih dahulu.');
      return;
    }

    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    const order: OrderRecord = {
      orderNumber: `#SLN-${randomDigits}`,
      createdAt: new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'long',
        timeStyle: 'short',
      }).format(new Date()),
      customerEmail: user.email,
      status: 'Menunggu Pembayaran',
      items: [...items],
      shipping: { ...shipping },
      courier: selectedCourier,
      payment: selectedPayment,
      subtotal,
      shippingFee: selectedCourier.price,
      serviceFee: SERVICE_FEE,
      total,
    };

    onCompleteOrder(order);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToCatalog}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#6B0F1A] hover:text-[#800000] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali Belanja</span>
      </button>

      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2B2B2B]">
          Checkout Pesanan
        </h1>
        <p className="text-sm text-[#2B2B2B]/65 mt-1">
          Lengkapi detail pengiriman dan pilih metode pembayaran pilihanmu.
        </p>
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-6 rounded-xl bg-[#F4E6E6] border border-[#6B0F1A]/30 px-4 py-3 text-sm text-[#6B0F1A]"
        >
          {formError}
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Shipping Info */}
          <section className="bg-white rounded-xl border border-[#EADCDC] p-6 space-y-5">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#F4E6E6]">
              <MapPin className="w-5 h-5 text-[#6B0F1A]" />
              <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
                Informasi Pengiriman
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ship-name" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
                  Nama Penerima
                </label>
                <input
                  id="ship-name"
                  type="text"
                  value={shipping.recipientName}
                  onChange={(e) => setShipping({ ...shipping, recipientName: e.target.value })}
                  placeholder="Nama lengkap penerima"
                  className="w-full rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] focus:outline-none focus:border-[#6B0F1A] focus:ring-2 focus:ring-[#6B0F1A]/15"
                />
              </div>

              <div>
                <label htmlFor="ship-wa" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
                  Nomor WhatsApp
                </label>
                <input
                  id="ship-wa"
                  type="tel"
                  value={shipping.whatsapp}
                  onChange={(e) => setShipping({ ...shipping, whatsapp: e.target.value })}
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] tabular-nums focus:outline-none focus:border-[#6B0F1A] focus:ring-2 focus:ring-[#6B0F1A]/15"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ship-address" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
                Alamat Lengkap
              </label>
              <textarea
                id="ship-address"
                rows={3}
                value={shipping.address}
                onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                placeholder="Nama jalan, nomor rumah, RT/RW, patokan"
                className="w-full rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] focus:outline-none focus:border-[#6B0F1A] focus:ring-2 focus:ring-[#6B0F1A]/15"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ship-city" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
                  Kota / Kabupaten
                </label>
                <input
                  id="ship-city"
                  type="text"
                  value={shipping.city}
                  onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                  placeholder="Contoh: Jakarta Selatan"
                  className="w-full rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] focus:outline-none focus:border-[#6B0F1A] focus:ring-2 focus:ring-[#6B0F1A]/15"
                />
              </div>

              <div>
                <label htmlFor="ship-postal" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
                  Kode Pos
                </label>
                <input
                  id="ship-postal"
                  type="text"
                  value={shipping.postalCode}
                  onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })}
                  placeholder="12730"
                  className="w-full rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] tabular-nums focus:outline-none focus:border-[#6B0F1A] focus:ring-2 focus:ring-[#6B0F1A]/15"
                />
              </div>
            </div>
          </section>

          {/* Courier Selection */}
          <section className="bg-white rounded-xl border border-[#EADCDC] p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#F4E6E6]">
              <Truck className="w-5 h-5 text-[#6B0F1A]" />
              <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
                Kurir Pengiriman
              </h2>
            </div>

            <div className="space-y-3">
              {COURIER_OPTIONS.map((courier) => {
                const active = selectedCourier.id === courier.id;
                return (
                  <label
                    key={courier.id}
                    className={`flex items-center justify-between gap-4 rounded-xl border p-4 cursor-pointer transition-colors ${
                      active
                        ? 'border-[#6B0F1A] bg-[#F4E6E6]/45'
                        : 'border-[#EADCDC] hover:border-[#6B0F1A]/45'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="courier"
                        checked={active}
                        onChange={() => setSelectedCourier(courier)}
                        className="mt-1 accent-[#6B0F1A]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#2B2B2B]">{courier.name}</p>
                        <p className="text-xs text-[#2B2B2B]/60 mt-0.5">{courier.estimate}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-[#6B0F1A] tabular-nums shrink-0">
                      {formatRupiah(courier.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Payment Methods */}
          <section className="bg-white rounded-xl border border-[#EADCDC] p-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#F4E6E6]">
              <CreditCard className="w-5 h-5 text-[#6B0F1A]" />
              <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
                Metode Pembayaran
              </h2>
            </div>

            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => {
                const active = selectedPayment.id === method.id;
                return (
                  <label
                    key={method.id}
                    className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                      active
                        ? 'border-[#6B0F1A] bg-[#F4E6E6]/45'
                        : 'border-[#EADCDC] hover:border-[#6B0F1A]/45'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={active}
                      onChange={() => setSelectedPayment(method)}
                      className="mt-1 accent-[#6B0F1A]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#2B2B2B]">{method.name}</p>
                      <p className="text-xs text-[#2B2B2B]/60 mt-0.5">{method.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Summary Column */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white rounded-xl border border-[#EADCDC] p-6 space-y-5">
          <h2 className="font-serif text-xl font-semibold text-[#2B2B2B] pb-3 border-b border-[#F4E6E6]">
            Ringkasan Pembayaran
          </h2>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="w-14 h-12 rounded-lg overflow-hidden bg-[#F2ECEA] shrink-0">
                  <ProductVisual
                    image={item.image}
                    svgPlate={item.svgPlate}
                    name={item.name}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#2B2B2B] truncate">{item.name}</p>
                  <p className="text-xs text-[#2B2B2B]/55 truncate">
                    {item.brand} · {item.size}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#2B2B2B] tabular-nums shrink-0">
                  {formatRupiah(item.prelovedPrice)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#F4E6E6] space-y-2.5 text-sm">
            <div className="flex items-center justify-between text-[#2B2B2B]/75">
              <span>Subtotal Produk ({items.length} item)</span>
              <span className="tabular-nums font-medium text-[#2B2B2B]">
                {formatRupiah(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#2B2B2B]/75">
              <span>Ongkos Kirim ({selectedCourier.name.split(' ')[0]})</span>
              <span className="tabular-nums font-medium text-[#2B2B2B]">
                {formatRupiah(selectedCourier.price)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#2B2B2B]/75">
              <span>Biaya Layanan Kurasi</span>
              <span className="tabular-nums font-medium text-[#2B2B2B]">
                {formatRupiah(SERVICE_FEE)}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EADCDC] flex items-center justify-between">
            <span className="text-base font-semibold text-[#2B2B2B]">Total Tagihan</span>
            <span className="text-2xl font-bold text-[#6B0F1A] tabular-nums">
              {formatRupiah(total)}
            </span>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white font-semibold text-sm px-5 py-3.5 transition-colors shadow-sm"
          >
            <Lock className="w-4 h-4 text-[#D4AF37]" />
            <span>Bayar Sekarang</span>
          </button>

          <p className="text-xs text-center text-[#2B2B2B]/55">
            Garansi keaslian & pengembalian dana penuh jika kondisi tidak sesuai catatan penjual.
          </p>
        </aside>
      </form>
    </main>
  );
};
