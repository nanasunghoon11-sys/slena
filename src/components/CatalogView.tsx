import React, { useRef } from 'react';
import { ArrowDown, Check, Heart, Plus, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import { CATEGORIES, HERO_IMAGE, formatRupiah } from '../data/products';
import { Category, Product } from '../types';
import { CrescentMoonIcon } from './BrandMark';
import { ProductVisual } from './ProductVisual';

interface CatalogViewProps {
  products: Product[];
  selectedCategory: Category;
  onSelectCategory: (cat: Category) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  wishlistOnly: boolean;
  onClearWishlistFilter: () => void;
  wishlistIds: string[];
  cartIds: string[];
  readOnly?: boolean;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenCart: () => void;
  onSelectProduct: (product: Product) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  wishlistOnly,
  onClearWishlistFilter,
  wishlistIds,
  cartIds,
  readOnly = false,
  onToggleWishlist,
  onAddToCart,
  onOpenCart,
  onSelectProduct,
}) => {
  const catalogRef = useRef<HTMLElement>(null);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-8 sm:space-y-14">
      {/* Mobile Search Input */}
      <div className="md:hidden relative">
        <Search
          className="w-4 h-4 text-[#2B2B2B]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari dress, tas kulit, heels, atau brand..."
          aria-label="Cari produk preloved"
          className="w-full min-h-[44px] rounded-2xl border border-[#E5D5D5] bg-white pl-10 pr-10 py-2.5 text-sm text-[#2B2B2B] placeholder:text-[#2B2B2B]/45 focus:outline-none focus:border-[#6B0F1A]"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Hapus pencarian"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[#2B2B2B]/50 hover:text-[#6B0F1A]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Storefront Hero Banner (Hidden when viewing Wishlist tab directly) */}
      {!wishlistOnly && (
        <section
          aria-label="Koleksi Utama Selene Closet"
          className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#4D0A13] via-[#6B0F1A] to-[#800000] text-white shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-[#D4AF37]">
              <CrescentMoonIcon className="w-4 h-4" />
              <span>Give Pre-loved Treasures a Second Glow</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl xl:text-5xl font-semibold leading-[1.15] text-white">
              Curated Preloved Fashion Under the Moonlight
            </h1>

            <p className="text-sm sm:text-base text-[#F4E6E6]/90 leading-relaxed max-w-lg">
              Koleksi busana, tas kulit, sepatu, aksesori, dan kecantikan wanita terkurasi dalam kondisi prima. Setiap potong hadir eksklusif satu buah.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-white hover:bg-[#F4E6E6] text-[#6B0F1A] font-semibold text-sm px-5 py-2.5 transition-colors shadow-sm whitespace-nowrap"
              >
                <span>Jelajahi Koleksi</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#F4E6E6]/75">
                Kurasi jujur · Siap kirim hari ini
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[210px] sm:min-h-[300px] lg:min-h-full">
            <img
              src={HERO_IMAGE}
              alt="Kurasi gaun sutra maroon dan tas kulit elegan Selene Closet"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#730B17] to-transparent"
              aria-hidden="true"
            />
          </div>
        </section>
      )}

      {/* Catalog Section */}
      <section ref={catalogRef} id="katalog" className="space-y-6 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2B2B]">
              {wishlistOnly ? 'Wishlist Pilihanmu' : 'Koleksi Terkurasi'}
            </h2>
            <p className="text-sm text-[#2B2B2B]/65 mt-1 tabular-nums">
              Menampilkan {products.length} harta karun preloved
              {wishlistOnly ? ' yang kamu simpan' : ''}
            </p>
          </div>

          {wishlistOnly && (
            <button
              type="button"
              onClick={onClearWishlistFilter}
              className="self-start md:self-auto min-h-[44px] inline-flex items-center text-sm font-medium text-[#6B0F1A] hover:underline underline-offset-4"
            >
              Lihat Semua Koleksi
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        {!wishlistOnly && (
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
            role="tablist"
            aria-label="Filter kategori produk"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#6B0F1A] text-white shadow-xs'
                      : 'bg-white border border-[#EADCDC] text-[#2B2B2B]/80 hover:border-[#6B0F1A]/40 hover:text-[#6B0F1A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="rounded-2xl border border-[#EADCDC] bg-white p-10 text-center space-y-3">
            <p className="font-serif text-xl font-semibold text-[#2B2B2B]">
              {wishlistOnly
                ? 'Belum ada item di Wishlist kamu'
                : 'Tidak ada koleksi yang sesuai pencarian'}
            </p>
            <p className="text-sm text-[#2B2B2B]/65 max-w-md mx-auto">
              {wishlistOnly
                ? 'Ketuk ikon hati pada produk yang kamu suka untuk menyimpannya di sini.'
                : 'Coba kata kunci lain atau lihat seluruh kategori yang tersedia di Selene Closet.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onClearWishlistFilter();
                onSelectCategory('Semua');
                onSearchChange('');
              }}
              className="mt-2 min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white text-sm font-semibold px-5 py-2.5 transition-colors"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {products.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const isInCart = cartIds.includes(product.id);
              const isSold = product.status === 'Terjual';

              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-[#EADCDC] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Visual Slot */}
                  <div className="relative aspect-[4/3] bg-[#F2ECEA] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="w-full h-full block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6B0F1A]"
                      aria-label={`Lihat detail ${product.name}`}
                    >
                      <ProductVisual
                        image={product.image}
                        svgPlate={product.svgPlate}
                        name={product.name}
                        className={`transition-transform duration-300 group-hover:scale-[1.03] ${
                          isSold ? 'opacity-65 grayscale-[30%]' : ''
                        }`}
                      />
                    </button>

                    {/* Single subtle condition tag */}
                    <span className="pointer-events-none absolute left-3 top-3 bg-white/95 text-[#6B0F1A] text-[11px] font-semibold px-2.5 py-1 rounded-lg shadow-xs">
                      {isSold ? 'Terjual' : product.condition}
                    </span>

                    {/* Wishlist Toggle */}
                    {!readOnly && (
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={
                          isWishlisted
                            ? `Hapus ${product.name} dari wishlist`
                            : `Simpan ${product.name} ke wishlist`
                        }
                        className="absolute right-2.5 top-2.5 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#6B0F1A] flex items-center justify-center shadow-xs transition-transform active:scale-95"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isWishlisted ? 'fill-[#6B0F1A] text-[#6B0F1A]' : 'text-[#2B2B2B]/70'
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Card Details */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
                    <div className="space-y-1">
                      <p className="text-[12px] uppercase tracking-wider text-[#2B2B2B]/55 font-medium truncate">
                        {product.brand} · {product.size}
                      </p>
                      <h3 className="text-base font-semibold text-[#2B2B2B] leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-[#6B0F1A] transition-colors line-clamp-1"
                        >
                          {product.name}
                        </button>
                      </h3>
                    </div>

                    <div className="pt-2.5 border-t border-[#F4E6E6] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-base font-bold text-[#6B0F1A] tabular-nums">
                          {formatRupiah(product.prelovedPrice)}
                        </p>
                        <p className="text-xs text-[#2B2B2B]/45 line-through tabular-nums">
                          {formatRupiah(product.originalPrice)}
                        </p>
                      </div>

                      {!readOnly &&
                        (isSold ? (
                          <span className="text-xs font-semibold text-[#2B2B2B]/50 px-3 py-2">
                            Habis
                          </span>
                        ) : isInCart ? (
                          <button
                            type="button"
                            onClick={onOpenCart}
                            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37] bg-[#F4E6E6]/65 text-[#6B0F1A] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Di Keranjang</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAddToCart(product)}
                            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Keranjang</span>
                          </button>
                        ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Curatorial Promise Section */}
      {!wishlistOnly && (
        <section
          aria-label="Keunggulan Kurasi Selene Closet"
          className="rounded-2xl bg-[#F4E6E6]/55 border border-[#EADCDC] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
        >
          <div className="space-y-2">
            <div className="w-9 h-9 rounded-lg bg-white border border-[#EADCDC] flex items-center justify-center text-[#6B0F1A]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#2B2B2B]">
              Inspeksi & Keaslian Terjamin
            </h3>
            <p className="text-sm text-[#2B2B2B]/70 leading-relaxed">
              Setiap tas, gaun, dan aksesori diperiksa detail jahitan, material, dan nomor serinya sebelum masuk etalase Selene.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-9 h-9 rounded-lg bg-white border border-[#EADCDC] flex items-center justify-center text-[#6B0F1A]">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#2B2B2B]">
              Catatan Jujur Tanpa Ditutupi
            </h3>
            <p className="text-sm text-[#2B2B2B]/70 leading-relaxed">
              Ukuran asli dan setiap jejak pemakaian sekecil apa pun ditulis secara terbuka agar kamu berbelanja dengan tenang.
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-9 h-9 rounded-lg bg-white border border-[#EADCDC] flex items-center justify-center text-[#6B0F1A]">
              <CrescentMoonIcon className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#2B2B2B]">
              Bersih & Siap Dikenakan
            </h3>
            <p className="text-sm text-[#2B2B2B]/70 leading-relaxed">
              Seluruh busana telah melalui uap higienis atau dry-clean lembut sehingga tiba dalam keadaan wangi dan rapi.
            </p>
          </div>
        </section>
      )}
    </main>
  );
};
