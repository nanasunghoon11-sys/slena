import React, { useEffect } from 'react';
import { Check, Heart, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { formatRupiah } from '../data/products';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  isInCart: boolean;
  readOnly?: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isWishlisted,
  isInCart,
  readOnly = false,
  onClose,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
}) => {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const discountPct = Math.round(
    ((product.originalPrice - product.prelovedPrice) / product.originalPrice) * 100
  );
  const isSold = product.status === 'Terjual';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6 bg-[#1C070A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAF8F8] rounded-t-3xl md:rounded-2xl border border-[#EADCDC] shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Bottom Sheet Grab Handle */}
        <div className="md:hidden col-span-full bg-white pt-3 pb-1 flex justify-center sticky top-0 z-20">
          <div className="w-10 h-1.5 rounded-full bg-[#DFCACA]" aria-hidden="true" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute right-4 top-4 z-20 w-11 h-11 rounded-full bg-white/95 border border-[#EADCDC] text-[#2B2B2B] hover:text-[#6B0F1A] flex items-center justify-center shadow-sm transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image Column */}
        <div className="bg-[#F2ECEA] aspect-[4/3] md:aspect-auto md:min-h-[460px] relative">
          <ProductVisual
            image={product.image}
            svgPlate={product.svgPlate}
            name={product.name}
            className={`w-full h-full object-cover ${isSold ? 'opacity-70 grayscale-[20%]' : ''}`}
          />
          <span className="absolute left-4 top-4 bg-white/95 text-[#6B0F1A] text-xs font-semibold px-3 py-1 rounded-lg shadow-xs">
            {isSold ? 'Terjual' : product.condition}
          </span>
        </div>

        {/* Right Details & Contiguous Purchase Module */}
        <div className="p-5 sm:p-8 flex flex-col justify-between space-y-6 bg-white">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#2B2B2B]/60 font-medium pr-10">
              <span>{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.size}</span>
            </div>

            <h2
              id="modal-product-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2B2B] leading-snug"
            >
              {product.name}
            </h2>

            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <span className="text-2xl font-bold text-[#6B0F1A] tabular-nums">
                {formatRupiah(product.prelovedPrice)}
              </span>
              <span className="text-sm text-[#2B2B2B]/45 line-through tabular-nums">
                {formatRupiah(product.originalPrice)}
              </span>
              <span className="text-xs font-semibold text-[#6B0F1A] tabular-nums">
                Hemat {discountPct}%
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#2B2B2B]/80">{product.description}</p>

            {/* Honest Seller Notes */}
            <div className="rounded-2xl bg-[#F4E6E6]/55 border border-[#E7D3D3] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6B0F1A]">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Catatan Jujur Penjual</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#2B2B2B]/85">
                {product.sellerNotes}
              </p>
              <div className="pt-2 border-t border-[#E5CECE] space-y-1.5 text-xs text-[#2B2B2B]/75">
                <p>
                  <span className="font-semibold text-[#2B2B2B]">Detail Ukuran: </span>
                  {product.measurements}
                </p>
                <p>
                  <span className="font-semibold text-[#2B2B2B]">Catatan Minus: </span>
                  {product.flaws}
                </p>
              </div>
            </div>
          </div>

          {/* Purchase CTA Stack */}
          {!readOnly && (
            <div className="pt-4 border-t border-[#F4E6E6] space-y-3">
              {isSold ? (
                <div className="rounded-xl bg-[#F4E6E6] px-4 py-3 text-center text-sm font-semibold text-[#6B0F1A]">
                  Item preloved eksklusif ini sudah terjual.
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={isWishlisted ? 'Hapus dari wishlist' : 'Simpan ke wishlist'}
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border transition-colors shrink-0 ${
                        isWishlisted
                          ? 'border-[#6B0F1A] bg-[#F4E6E6] text-[#6B0F1A]'
                          : 'border-[#DFCACA] bg-white text-[#2B2B2B]/75 hover:border-[#6B0F1A] hover:text-[#6B0F1A]'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#6B0F1A]' : ''}`} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      disabled={isInCart}
                      className={`flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                        isInCart
                          ? 'border-[#D4AF37] bg-[#F4E6E6]/60 text-[#6B0F1A] cursor-default'
                          : 'border-[#6B0F1A] bg-white text-[#6B0F1A] hover:bg-[#F4E6E6]/60'
                      }`}
                    >
                      {isInCart ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Sudah di Keranjang</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Tambah ke Keranjang</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBuyNow(product)}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white font-semibold text-sm px-5 py-3 transition-colors shadow-sm"
                  >
                    <span>Beli Sekarang</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
