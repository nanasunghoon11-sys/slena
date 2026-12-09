import React, { useEffect } from 'react';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatRupiah } from '../data/products';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: Product[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onProceedCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onProceedCheckout,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.prelovedPrice, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end bg-[#1C070A]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja Selene Closet"
      onClick={onClose}
    >
      <div
        className="w-full md:max-w-md bg-[#FAF8F8] max-h-[88vh] md:max-h-full md:h-full rounded-t-3xl md:rounded-none flex flex-col shadow-2xl border-t md:border-t-0 md:border-l border-[#EADCDC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Grab Handle */}
        <div className="md:hidden bg-white rounded-t-3xl pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-[#DFCACA]" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="px-6 py-4 md:py-5 bg-white border-b border-[#EADCDC] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
              Keranjang Belanja
            </h2>
            <p className="text-xs text-[#2B2B2B]/60 mt-0.5 tabular-nums">
              {items.length} harta karun preloved terpilih
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="w-11 h-11 rounded-full hover:bg-[#F4E6E6] text-[#2B2B2B] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3.5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F4E6E6] flex items-center justify-center text-[#6B0F1A]">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <div className="space-y-1 max-w-xs">
                <p className="font-serif text-lg font-semibold text-[#2B2B2B]">
                  Keranjangmu Masih Kosong
                </p>
                <p className="text-sm text-[#2B2B2B]/65">
                  Semua koleksi di Selene Closet hanya tersedia 1 buah per item. Temukan favoritmu sebelum dimiliki orang lain.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white text-sm font-semibold px-5 py-2.5 transition-colors"
              >
                Jelajahi Koleksi
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 bg-white rounded-2xl border border-[#EADCDC] p-3.5"
              >
                <div className="w-22 h-20 rounded-xl overflow-hidden shrink-0 bg-[#F2ECEA]">
                  <ProductVisual
                    image={item.image}
                    svgPlate={item.svgPlate}
                    name={item.name}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#2B2B2B]/55 font-medium truncate">
                      {item.brand} · {item.size}
                    </p>
                    <h3 className="text-sm font-semibold text-[#2B2B2B] line-clamp-1 mt-0.5">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="text-sm font-bold text-[#6B0F1A] tabular-nums">
                        {formatRupiah(item.prelovedPrice)}
                      </p>
                      <p className="text-[11px] text-[#2B2B2B]/50">1 pcs · Eksklusif</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Hapus ${item.name} dari keranjang`}
                      className="min-w-[44px] min-h-[44px] rounded-xl text-[#2B2B2B]/55 hover:text-[#6B0F1A] hover:bg-[#F4E6E6]/70 flex items-center justify-center transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 sm:p-6 bg-white border-t border-[#EADCDC] space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#2B2B2B]/75">Subtotal Produk</span>
              <span className="text-lg font-bold text-[#6B0F1A] tabular-nums">
                {formatRupiah(subtotal)}
              </span>
            </div>
            <p className="text-xs text-[#2B2B2B]/55">
              Ongkos kirim dan metode pembayaran dipilih pada langkah berikutnya.
            </p>
            <button
              type="button"
              onClick={onProceedCheckout}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white font-semibold text-sm px-5 py-3.5 transition-colors shadow-sm"
            >
              <span>Lanjut ke Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
