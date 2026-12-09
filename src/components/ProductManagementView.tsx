import React, { useState } from 'react';
import {
  Check,
  Edit3,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES, formatRupiah } from '../data/products';
import { Category, Product, ProductStatus, SvgPlateType } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductManagementViewProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
}

const VISUAL_PRESETS: { label: string; image?: string; svgPlate?: SvgPlateType }[] = [
  { label: 'Foto Studio: Gaun Satin', image: '/src/assets/images/product_silk_dress_1796735937292.jpg' },
  { label: 'Foto Studio: Blus Organza', image: '/src/assets/images/product_linen_blouse_1796735937443.jpg' },
  { label: 'Foto Studio: Tas Kulit Maroon', image: '/src/assets/images/product_leather_bag_1796735937384.jpg' },
  { label: 'Foto Studio: Slingback Heels', image: '/src/assets/images/product_slingback_heels_1796735937216.jpg' },
  { label: 'Foto Studio: Anting Mutiara', image: '/src/assets/images/product_pearl_earrings_1796735936468.jpg' },
  { label: 'Ilustrasi: Parfum Mewah', svgPlate: 'perfume' },
  { label: 'Ilustrasi: Velvet Dress', svgPlate: 'velvet-dress' },
  { label: 'Ilustrasi: Kardigan Kasmir', svgPlate: 'cardigan' },
  { label: 'Ilustrasi: Syal Sutra', svgPlate: 'scarf' },
];

export const ProductManagementView: React.FC<ProductManagementViewProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ProductStatus>('Semua');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<Exclude<Category, 'Semua'>>('Dress');
  const [size, setSize] = useState('');
  const [condition, setCondition] = useState('Like New 98%');
  const [originalPrice, setOriginalPrice] = useState('');
  const [prelovedPrice, setPrelovedPrice] = useState('');
  const [description, setDescription] = useState('');
  const [sellerNotes, setSellerNotes] = useState('');
  const [measurements, setMeasurements] = useState('');
  const [flaws, setFlaws] = useState('');
  const [visualIndex, setVisualIndex] = useState(0);
  const [formError, setFormError] = useState<string | null>(null);

  const openAddForm = () => {
    setEditingProduct(null);
    setName('');
    setBrand('');
    setCategory('Dress');
    setSize('S (LD 88 cm)');
    setCondition('Like New 98%');
    setOriginalPrice('2500000');
    setPrelovedPrice('950000');
    setDescription('');
    setSellerNotes('Sudah melalui proses uap higienis dan pengecekan kualitas kurator.');
    setMeasurements('Lingkar Dada 88 cm · Panjang 110 cm');
    setFlaws('Tidak ada minus atau noda.');
    setVisualIndex(0);
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setBrand(product.brand);
    setCategory(product.category);
    setSize(product.size);
    setCondition(product.condition);
    setOriginalPrice(String(product.originalPrice));
    setPrelovedPrice(String(product.prelovedPrice));
    setDescription(product.description);
    setSellerNotes(product.sellerNotes);
    setMeasurements(product.measurements);
    setFlaws(product.flaws);
    const idx = VISUAL_PRESETS.findIndex(
      (p) => (product.image && p.image === product.image) || (product.svgPlate && p.svgPlate === product.svgPlate)
    );
    setVisualIndex(idx >= 0 ? idx : 0);
    setFormError(null);
    setIsFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim() || !brand.trim() || !size.trim()) {
      setFormError('Nama produk, brand, dan ukuran wajib diisi.');
      return;
    }

    const orig = Number(originalPrice);
    const prel = Number(prelovedPrice);
    if (!orig || !prel || prel <= 0 || orig < prel) {
      setFormError('Harga asli dan harga preloved harus berupa angka valid (harga asli >= harga preloved).');
      return;
    }

    const visual = VISUAL_PRESETS[visualIndex] || VISUAL_PRESETS[0];

    if (editingProduct) {
      onUpdateProduct({
        ...editingProduct,
        name: name.trim(),
        brand: brand.trim(),
        category,
        size: size.trim(),
        condition: condition.trim() || 'Like New 95%',
        originalPrice: orig,
        prelovedPrice: prel,
        image: visual.image,
        svgPlate: visual.svgPlate,
        description: description.trim() || editingProduct.description,
        sellerNotes: sellerNotes.trim() || editingProduct.sellerNotes,
        measurements: measurements.trim() || editingProduct.measurements,
        flaws: flaws.trim() || editingProduct.flaws,
      });
    } else {
      const newProduct: Product = {
        id: `sln-${Date.now().toString().slice(-5)}`,
        name: name.trim(),
        brand: brand.trim(),
        category,
        size: size.trim(),
        condition: condition.trim() || 'Like New 95%',
        originalPrice: orig,
        prelovedPrice: prel,
        status: 'Tersedia',
        image: visual.image,
        svgPlate: visual.svgPlate,
        description:
          description.trim() ||
          'Koleksi preloved terkurasi dengan kualitas bahan terjaga dan desain feminin elegan.',
        sellerNotes:
          sellerNotes.trim() ||
          'Sudah diperiksa tim kurator Selene Closet dan siap dikenakan.',
        measurements: measurements.trim() || size.trim(),
        flaws: flaws.trim() || 'Tidak ada cacat terlihat.',
      };
      onAddProduct(newProduct);
    }

    setIsFormOpen(false);
  };

  const filtered = products.filter((p) => {
    if (statusFilter !== 'Semua' && p.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  const availableCount = products.filter((p) => p.status === 'Tersedia').length;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2B2B]">
            Kelola Katalog Produk
          </h1>
          <p className="text-sm text-[#2B2B2B]/65 mt-1 tabular-nums">
            {availableCount} item tersedia · {products.length - availableCount} terjual
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white text-sm font-semibold px-5 py-2.5 transition-colors shadow-xs whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Produk</span>
        </button>
      </div>

      {/* Search & Status Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#2B2B2B]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama produk atau brand..."
            className="w-full min-h-[44px] rounded-xl border border-[#E5D5D5] bg-white pl-10 pr-4 py-2 text-sm text-[#2B2B2B] focus:outline-none focus:border-[#6B0F1A]"
          />
        </div>

        <div className="flex items-center gap-2">
          {(['Semua', 'Tersedia', 'Terjual'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                statusFilter === status
                  ? 'bg-[#6B0F1A] text-white'
                  : 'bg-white border border-[#EADCDC] text-[#2B2B2B]/75 hover:border-[#6B0F1A]/40'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Product Rows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((product) => {
          const isSold = product.status === 'Terjual';
          return (
            <article
              key={product.id}
              className="bg-white rounded-2xl border border-[#EADCDC] p-4 flex gap-4 shadow-xs"
            >
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-[#F2ECEA] shrink-0">
                <ProductVisual
                  image={product.image}
                  svgPlate={product.svgPlate}
                  name={product.name}
                  className={isSold ? 'opacity-60 grayscale-[30%]' : ''}
                />
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[11px] uppercase tracking-wider text-[#2B2B2B]/55 font-medium truncate">
                      {product.brand} · {product.category}
                    </p>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0 ${
                        isSold
                          ? 'bg-[#F4E6E6] text-[#6B0F1A]'
                          : 'bg-[#EEF5F0] text-[#1D5E34]'
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                  <h2 className="text-sm font-semibold text-[#2B2B2B] line-clamp-1 mt-0.5">
                    {product.name}
                  </h2>
                  <p className="text-sm font-bold text-[#6B0F1A] tabular-nums mt-1">
                    {formatRupiah(product.prelovedPrice)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateProduct({
                        ...product,
                        status: isSold ? 'Tersedia' : 'Terjual',
                      })
                    }
                    className="min-h-[36px] inline-flex items-center gap-1 rounded-lg border border-[#DFCACA] bg-[#FAF8F8] hover:border-[#6B0F1A] px-2.5 py-1 text-xs font-medium text-[#2B2B2B] transition-colors"
                  >
                    <Check className="w-3.5 h-3.5 text-[#6B0F1A]" />
                    <span>{isSold ? 'Aktifkan' : 'Tandai Terjual'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditForm(product)}
                    aria-label={`Edit ${product.name}`}
                    className="min-h-[36px] inline-flex items-center gap-1 rounded-lg border border-[#DFCACA] bg-white hover:border-[#6B0F1A] px-2.5 py-1 text-xs font-medium text-[#2B2B2B] transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#6B0F1A]" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteProduct(product.id)}
                    aria-label={`Hapus ${product.name}`}
                    className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[#DFCACA] bg-white hover:bg-[#F4E6E6] text-[#6B0F1A] transition-colors ml-auto"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Add / Edit Product Bottom Sheet / Modal */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6 bg-[#1C070A]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={editingProduct ? 'Edit Produk Preloved' : 'Tambah Produk Preloved'}
          onClick={() => setIsFormOpen(false)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-t-3xl md:rounded-2xl border border-[#EADCDC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:hidden pt-3 pb-1 flex justify-center">
              <div className="w-10 h-1.5 rounded-full bg-[#DFCACA]" aria-hidden="true" />
            </div>

            <div className="px-6 py-4 border-b border-[#F4E6E6] flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
                {editingProduct ? 'Edit Produk Preloved' : 'Tambah Produk Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Tutup form produk"
                className="w-10 h-10 rounded-full hover:bg-[#F4E6E6] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              {formError && (
                <div className="rounded-xl bg-[#F4E6E6] border border-[#6B0F1A]/25 px-4 py-3 text-sm text-[#6B0F1A]">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                  Nama Produk
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Silk Midi Dress Champagne"
                  className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6B0F1A]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                    Brand
                  </label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Contoh: Sandro"
                    className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6B0F1A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                    Kategori
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Exclude<Category, 'Semua'>)}
                    className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3 py-2 text-sm focus:outline-none focus:border-[#6B0F1A]"
                  >
                    {CATEGORIES.filter((c) => c !== 'Semua').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                    Ukuran
                  </label>
                  <input
                    type="text"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    placeholder="Contoh: M (LD 92 cm)"
                    className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6B0F1A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                    Kondisi Barang
                  </label>
                  <input
                    type="text"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    placeholder="Like New 98%"
                    className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6B0F1A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                    Harga Asli (Rp)
                  </label>
                  <input
                    type="number"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2 text-sm tabular-nums focus:outline-none focus:border-[#6B0F1A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                    Harga Preloved (Rp)
                  </label>
                  <input
                    type="number"
                    value={prelovedPrice}
                    onChange={(e) => setPrelovedPrice(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2 text-sm tabular-nums focus:outline-none focus:border-[#6B0F1A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                  Tampilan Visual Katalog
                </label>
                <select
                  value={visualIndex}
                  onChange={(e) => setVisualIndex(Number(e.target.value))}
                  className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3 py-2 text-sm focus:outline-none focus:border-[#6B0F1A]"
                >
                  {VISUAL_PRESETS.map((preset, idx) => (
                    <option key={preset.label} value={idx}>
                      {preset.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                  Deskripsi Produk
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ceritakan bahan, potongan, dan kecocokan gaya..."
                  className="w-full rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6B0F1A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#2B2B2B] mb-1">
                  Catatan Jujur Penjual & Minus
                </label>
                <textarea
                  rows={2}
                  value={flaws}
                  onChange={(e) => setFlaws(e.target.value)}
                  placeholder="Contoh: Tidak ada noda, resleting mulus..."
                  className="w-full rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2 text-sm focus:outline-none focus:border-[#6B0F1A]"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white font-semibold text-sm px-5 py-3 transition-colors shadow-sm"
              >
                {editingProduct ? 'Simpan Perubahan' : 'Publikasikan ke Etalase'}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
