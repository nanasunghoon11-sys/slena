import React from 'react';
import { motion } from 'motion/react';
import { Check, Package, ShieldCheck, ShoppingBag } from 'lucide-react';
import { formatRupiah } from '../data/products';
import { OrderRecord } from '../types';
import { CrescentMoonIcon } from './BrandMark';

interface OrderSuccessViewProps {
  order: OrderRecord;
  onReturnToStore: () => void;
}

export const OrderSuccessView: React.FC<OrderSuccessViewProps> = ({
  order,
  onReturnToStore,
}) => {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-2xl border border-[#EADCDC] p-6 sm:p-10 shadow-sm space-y-8"
      >
        {/* Success Checkmark Animation */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-20 h-20 rounded-full bg-[#F4E6E6] border-2 border-[#D4AF37] flex items-center justify-center relative"
          >
            <div className="w-14 h-14 rounded-full bg-[#6B0F1A] flex items-center justify-center text-white">
              <Check className="w-7 h-7 stroke-[2.5]" />
            </div>
          </motion.div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#6B0F1A]">
              <CrescentMoonIcon className="w-4 h-4" />
              <span>Pembayaran Dikonfirmasi</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2B2B2B]">
              Terima Kasih, Bukti Pembayaranmu Telah Kami Terima!
            </h1>
            <p className="text-sm text-[#2B2B2B]/70 max-w-md mx-auto">
              Tim admin Selene Closet sedang memverifikasi pembayaranmu dan menyiapkan pengemasan cantik untuk koleksimu.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 rounded-xl bg-[#FAF8F8] border border-[#EADCDC] px-5 py-2.5 text-sm">
            <span className="text-[#2B2B2B]/65">Nomor Pesanan:</span>
            <span className="font-bold text-[#6B0F1A] tabular-nums">{order.orderNumber}</span>
          </div>
        </div>

        {/* Payment Confirmation Summary */}
        {order.paymentConfirmation && (
          <div className="rounded-xl bg-[#F4E6E6]/55 border border-[#E7D3D3] p-4 sm:p-5 space-y-2 text-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6B0F1A]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Rincian Konfirmasi Pembayaran · {order.status}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs sm:text-sm text-[#2B2B2B]/80">
              <p>
                <span className="font-semibold text-[#2B2B2B]">Pengirim: </span>
                {order.paymentConfirmation.senderName}
              </p>
              <p>
                <span className="font-semibold text-[#2B2B2B]">Via: </span>
                {order.paymentConfirmation.sourceMethod}
              </p>
              <p className="tabular-nums">
                <span className="font-semibold text-[#2B2B2B]">Nominal: </span>
                {formatRupiah(order.paymentConfirmation.amountPaid)}
              </p>
              <p className="tabular-nums">
                <span className="font-semibold text-[#2B2B2B]">Waktu: </span>
                {order.paymentConfirmation.confirmedAt}
              </p>
            </div>
          </div>
        )}

        {/* Receipt Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#F4E6E6] text-sm">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55">
              Alamat Pengiriman
            </p>
            <p className="font-semibold text-[#2B2B2B]">{order.shipping.recipientName}</p>
            <p className="text-[#2B2B2B]/75 tabular-nums">{order.shipping.whatsapp}</p>
            <p className="text-[#2B2B2B]/75 leading-relaxed">
              {order.shipping.address}, {order.shipping.city} {order.shipping.postalCode}
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55">
                Kurir & Metode Pembayaran
              </p>
              <p className="font-semibold text-[#2B2B2B]">{order.courier.name}</p>
              <p className="text-[#2B2B2B]/75">{order.payment.name}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55">
                Waktu Pesanan
              </p>
              <p className="text-[#2B2B2B]/75 tabular-nums">{order.createdAt}</p>
            </div>
          </div>
        </div>

        {/* Itemized List */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]/55">
            <Package className="w-4 h-4 text-[#6B0F1A]" />
            <span>Item Pesanan ({order.items.length})</span>
          </div>
          <div className="space-y-2">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between text-sm py-2 border-b border-[#FAF8F8] last:border-0"
              >
                <div className="min-w-0 pr-4">
                  <p className="font-medium text-[#2B2B2B] truncate">{item.name}</p>
                  <p className="text-xs text-[#2B2B2B]/55">
                    {item.brand} · {item.size}
                  </p>
                </div>
                <span className="font-semibold text-[#2B2B2B] tabular-nums shrink-0">
                  {formatRupiah(item.prelovedPrice)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#EADCDC] flex items-center justify-between">
            <span className="text-sm font-semibold text-[#2B2B2B]">Total Dibayar</span>
            <span className="text-xl font-bold text-[#6B0F1A] tabular-nums">
              {formatRupiah(order.total)}
            </span>
          </div>
        </div>

        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={onReturnToStore}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white font-semibold text-sm px-6 py-3.5 transition-colors shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Kembali Belanja di Selene Closet</span>
          </button>
        </div>
      </motion.div>
    </main>
  );
};
