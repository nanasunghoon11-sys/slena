import React, { useState } from 'react';
import {
  CheckCircle2,
  Eye,
  MapPin,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { formatRupiah } from '../data/products';
import { OrderRecord, OrderStatus, PaymentConfirmation } from '../types';

interface OrderManagementViewProps {
  orders: OrderRecord[];
  onUpdateOrderStatus: (orderNumber: string, status: OrderStatus) => void;
}

const ORDER_STATUSES: OrderStatus[] = [
  'Menunggu Pembayaran',
  'Menunggu Verifikasi',
  'Dikemas',
  'Dikirim',
  'Selesai',
];

export const OrderManagementView: React.FC<OrderManagementViewProps> = ({
  orders,
  onUpdateOrderStatus,
}) => {
  const [filter, setFilter] = useState<'Semua' | OrderStatus>('Semua');
  const [previewProof, setPreviewProof] = useState<{
    orderNumber: string;
    confirmation: PaymentConfirmation;
  } | null>(null);

  const filtered = orders.filter((order) =>
    filter === 'Semua' ? true : order.status === filter
  );

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2B2B]">
          Manajemen Pesanan & Verifikasi Pembayaran
        </h1>
        <p className="text-sm text-[#2B2B2B]/65 mt-1 tabular-nums">
          Periksa bukti konfirmasi pembayaran pembeli dan perbarui status pengiriman ({orders.length} total pesanan).
        </p>
      </div>

      {/* Status Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(['Semua', ...ORDER_STATUSES] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              filter === status
                ? 'bg-[#6B0F1A] text-white'
                : 'bg-white border border-[#EADCDC] text-[#2B2B2B]/75 hover:border-[#6B0F1A]/40'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#EADCDC] p-10 text-center text-sm text-[#2B2B2B]/65">
          Belum ada pesanan pada status {filter}.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => (
            <article
              key={order.orderNumber}
              className="bg-white rounded-2xl border border-[#EADCDC] p-5 space-y-4 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#F4E6E6]">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-bold text-[#6B0F1A] tabular-nums">
                      {order.orderNumber}
                    </span>
                    <span className="text-xs text-[#2B2B2B]/55 tabular-nums">
                      {order.createdAt}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#2B2B2B] mt-1">
                    {order.shipping.recipientName}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {order.status === 'Menunggu Verifikasi' && (
                    <button
                      type="button"
                      onClick={() => onUpdateOrderStatus(order.orderNumber, 'Dikemas')}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                      <span>Verifikasi & Kemas</span>
                    </button>
                  )}

                  <label htmlFor={`status-${order.orderNumber}`} className="sr-only">
                    Ubah status pesanan {order.orderNumber}
                  </label>
                  <select
                    id={`status-${order.orderNumber}`}
                    value={order.status}
                    onChange={(e) =>
                      onUpdateOrderStatus(order.orderNumber, e.target.value as OrderStatus)
                    }
                    className="min-h-[44px] rounded-xl border border-[#6B0F1A]/35 bg-[#F4E6E6]/45 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#6B0F1A] focus:outline-none focus:border-[#6B0F1A]"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Payment Confirmation Box */}
              {order.paymentConfirmation ? (
                <div className="rounded-xl bg-[#F4E6E6]/50 border border-[#E5CECE] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 text-xs">
                    <p className="font-semibold text-[#6B0F1A] inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                      <span>Konfirmasi Pembayaran Diterima</span>
                    </p>
                    <p className="text-[#2B2B2B]/80">
                      Pengirim: <span className="font-semibold">{order.paymentConfirmation.senderName}</span> ·{' '}
                      {order.paymentConfirmation.sourceMethod} ·{' '}
                      <span className="font-semibold tabular-nums">
                        {formatRupiah(order.paymentConfirmation.amountPaid)}
                      </span>
                    </p>
                    <p className="text-[#2B2B2B]/60 tabular-nums">
                      Dikirim {order.paymentConfirmation.confirmedAt} · {order.paymentConfirmation.proofLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setPreviewProof({
                        orderNumber: order.orderNumber,
                        confirmation: order.paymentConfirmation!,
                      })
                    }
                    className="min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-[#DFCACA] hover:border-[#6B0F1A] px-3.5 py-1.5 text-xs font-semibold text-[#6B0F1A] transition-colors shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Bukti</span>
                  </button>
                </div>
              ) : (
                <div className="rounded-xl bg-[#FAF8F8] border border-[#EADCDC] px-3.5 py-2.5 text-xs text-[#2B2B2B]/60">
                  Pembeli belum mengirimkan bukti konfirmasi pembayaran.
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#2B2B2B]/75">
                <div className="space-y-1.5">
                  <p className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#6B0F1A] shrink-0" />
                    <span className="tabular-nums">{order.shipping.whatsapp}</span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#6B0F1A] shrink-0 mt-0.5" />
                    <span>
                      {order.shipping.address}, {order.shipping.city} {order.shipping.postalCode}
                    </span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#6B0F1A] shrink-0" />
                    <span>
                      {order.courier.name} · {order.payment.name.split('(')[0].trim()}
                    </span>
                  </p>
                </div>

                <div className="space-y-1.5 bg-[#FAF8F8] rounded-xl p-3.5 border border-[#F4E6E6]">
                  <p className="text-xs font-semibold text-[#2B2B2B] flex items-center gap-1.5">
                    <PackageCheck className="w-3.5 h-3.5 text-[#6B0F1A]" />
                    <span>Item Dibeli ({order.items.length})</span>
                  </p>
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2 text-xs">
                      <span className="truncate">{item.name}</span>
                      <span className="tabular-nums font-medium shrink-0">
                        {formatRupiah(item.prelovedPrice)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#EADCDC] flex justify-between font-bold text-[#6B0F1A] text-sm">
                    <span>Total Pesanan</span>
                    <span className="tabular-nums">{formatRupiah(order.total)}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Proof Modal */}
      {previewProof && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6 bg-[#1C070A]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Detail Bukti Pembayaran"
          onClick={() => setPreviewProof(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-t-3xl md:rounded-2xl border border-[#EADCDC] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:hidden pt-3 pb-1 flex justify-center">
              <div className="w-10 h-1.5 rounded-full bg-[#DFCACA]" aria-hidden="true" />
            </div>

            <div className="px-5 py-4 border-b border-[#F4E6E6] flex items-center justify-between">
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#2B2B2B]">
                  Bukti Pembayaran {previewProof.orderNumber}
                </h2>
                <p className="text-xs text-[#2B2B2B]/60">
                  {previewProof.confirmation.proofLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProof(null)}
                aria-label="Tutup pratinjau bukti"
                className="w-10 h-10 rounded-full hover:bg-[#F4E6E6] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {previewProof.confirmation.proofImageUrl ? (
                <img
                  src={previewProof.confirmation.proofImageUrl}
                  alt={`Bukti transfer ${previewProof.orderNumber}`}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-72 object-contain rounded-xl border border-[#EADCDC] bg-[#FAF8F8]"
                />
              ) : (
                <div className="rounded-xl border border-[#EADCDC] bg-[#FAF8F8] p-5 text-center space-y-1.5">
                  <ShieldCheck className="w-8 h-8 text-[#6B0F1A] mx-auto" />
                  <p className="text-sm font-semibold text-[#2B2B2B]">
                    {previewProof.confirmation.proofLabel}
                  </p>
                  <p className="text-xs text-[#2B2B2B]/65">
                    Diverifikasi otomatis dari kanal {previewProof.confirmation.sourceMethod}.
                  </p>
                </div>
              )}

              <div className="rounded-xl bg-[#FAF8F8] border border-[#F4E6E6] p-3.5 space-y-1.5 text-xs">
                <p>
                  <span className="text-[#2B2B2B]/60">Pengirim: </span>
                  <span className="font-semibold text-[#2B2B2B]">
                    {previewProof.confirmation.senderName}
                  </span>
                </p>
                <p>
                  <span className="text-[#2B2B2B]/60">Sumber Dana: </span>
                  <span className="font-semibold text-[#2B2B2B]">
                    {previewProof.confirmation.sourceMethod}
                  </span>
                </p>
                <p className="tabular-nums">
                  <span className="text-[#2B2B2B]/60">Nominal: </span>
                  <span className="font-bold text-[#6B0F1A]">
                    {formatRupiah(previewProof.confirmation.amountPaid)}
                  </span>
                </p>
                {previewProof.confirmation.notes && (
                  <p>
                    <span className="text-[#2B2B2B]/60">Catatan: </span>
                    <span className="text-[#2B2B2B]">{previewProof.confirmation.notes}</span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
