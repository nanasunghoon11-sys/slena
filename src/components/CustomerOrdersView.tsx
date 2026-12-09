import React from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Package,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { formatRupiah } from '../data/products';
import { OrderRecord, OrderStatus } from '../types';
import { ProductVisual } from './ProductVisual';

interface CustomerOrdersViewProps {
  orders: OrderRecord[];
  onExploreCatalog: () => void;
  onConfirmPayment: (order: OrderRecord) => void;
}

const STATUS_STYLE: Record<OrderStatus, string> = {
  'Menunggu Pembayaran': 'bg-[#FFF5F5] border-[#6B0F1A]/40 text-[#6B0F1A]',
  'Menunggu Verifikasi': 'bg-[#FAF8F8] border-[#DFCACA] text-[#6B0F1A]',
  Dikemas: 'bg-[#F4E6E6] border-[#E0C2C2] text-[#6B0F1A]',
  Dikirim: 'bg-[#FFF8E7] border-[#D4AF37]/60 text-[#7A5B0B]',
  Selesai: 'bg-[#EEF5F0] border-[#B6D4BE] text-[#1D5E34]',
};

const StatusIcon: React.FC<{ status: OrderStatus }> = ({ status }) => {
  if (status === 'Selesai') return <CheckCircle2 className="w-3.5 h-3.5" />;
  if (status === 'Dikirim') return <Truck className="w-3.5 h-3.5" />;
  if (status === 'Dikemas') return <Package className="w-3.5 h-3.5" />;
  if (status === 'Menunggu Pembayaran') return <CreditCard className="w-3.5 h-3.5" />;
  return <Clock className="w-3.5 h-3.5" />;
};

export const CustomerOrdersView: React.FC<CustomerOrdersViewProps> = ({
  orders,
  onExploreCatalog,
  onConfirmPayment,
}) => {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2B2B]">
          Pesanan Saya
        </h1>
        <p className="text-sm text-[#2B2B2B]/65 mt-1 tabular-nums">
          Pantau konfirmasi pembayaran, pengemasan, dan pengiriman koleksimu ({orders.length} pesanan).
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#EADCDC] p-10 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#F4E6E6] text-[#6B0F1A] flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-sm mx-auto">
            <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
              Belum Ada Riwayat Pesanan
            </h2>
            <p className="text-sm text-[#2B2B2B]/65">
              Mulai berbelanja gaun, tas kulit, atau aksesori preloved pilihan di etalase Selene Closet.
            </p>
          </div>
          <button
            type="button"
            onClick={onExploreCatalog}
            className="min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white text-sm font-semibold px-6 py-2.5 transition-colors"
          >
            Jelajahi Koleksi
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article
              key={order.orderNumber}
              className="bg-white rounded-2xl border border-[#EADCDC] p-5 space-y-4 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F4E6E6]">
                <div>
                  <p className="text-sm font-bold text-[#6B0F1A] tabular-nums">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs text-[#2B2B2B]/60 tabular-nums">{order.createdAt}</p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold ${
                    STATUS_STYLE[order.status]
                  }`}
                >
                  <StatusIcon status={order.status} />
                  <span>{order.status}</span>
                </span>
              </div>

              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3.5">
                    <div className="w-16 h-14 rounded-xl overflow-hidden bg-[#F2ECEA] shrink-0">
                      <ProductVisual
                        image={item.image}
                        svgPlate={item.svgPlate}
                        name={item.name}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#2B2B2B] truncate">{item.name}</p>
                      <p className="text-xs text-[#2B2B2B]/60 truncate">
                        {item.brand} · {item.size}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#2B2B2B] tabular-nums shrink-0">
                      {formatRupiah(item.prelovedPrice)}
                    </span>
                  </div>
                ))}
              </div>

              {order.paymentConfirmation && (
                <div className="rounded-xl bg-[#FAF8F8] border border-[#EADCDC] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#1D5E34] font-medium">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      Bukti transfer terkirim ({order.paymentConfirmation.sourceMethod})
                    </span>
                  </span>
                  <span className="text-[#2B2B2B]/55 tabular-nums hidden sm:inline">
                    {order.paymentConfirmation.confirmedAt}
                  </span>
                </div>
              )}

              <div className="pt-3 border-t border-[#F4E6E6] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-[#2B2B2B]/65">Total Tagihan:</span>
                  <span className="font-bold text-[#6B0F1A] tabular-nums">
                    {formatRupiah(order.total)}
                  </span>
                </div>

                {order.status === 'Menunggu Pembayaran' ? (
                  <button
                    type="button"
                    onClick={() => onConfirmPayment(order)}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white text-xs sm:text-sm font-semibold px-4 py-2 transition-colors shadow-xs"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Konfirmasi Pembayaran</span>
                  </button>
                ) : (
                  <span className="text-xs text-[#2B2B2B]/60">
                    {order.courier.name.split(' ')[0]} · {order.payment.name.split('(')[0].trim()}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};
