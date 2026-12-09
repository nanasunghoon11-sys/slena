import React from 'react';
import {
  ArrowRight,
  ClipboardList,
  Crown,
  Package,
  Shield,
  TrendingUp,
} from 'lucide-react';
import { formatRupiah } from '../data/products';
import { OrderRecord, OwnerTab, Product } from '../types';

interface OwnerOverviewViewProps {
  products: Product[];
  orders: OrderRecord[];
  onNavigateTab: (tab: OwnerTab) => void;
}

export const OwnerOverviewView: React.FC<OwnerOverviewViewProps> = ({
  products,
  orders,
  onNavigateTab,
}) => {
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const netCommission = Math.round(totalRevenue * 0.25);
  const activeProducts = products.filter((p) => p.status === 'Tersedia').length;
  const pendingOrders = orders.filter(
    (o) => o.status === 'Menunggu Verifikasi' || o.status === 'Dikemas'
  ).length;

  // Compute category sales share from orders
  const categoryTotals: Record<string, number> = {};
  for (const order of orders) {
    for (const item of order.items) {
      categoryTotals[item.category] =
        (categoryTotals[item.category] || 0) + item.prelovedPrice;
    }
  }
  const categoryEntries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const maxCategoryValue = categoryEntries[0]?.[1] || 1;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      {/* Owner Welcome Banner */}
      <section className="rounded-2xl bg-gradient-to-br from-[#4D0A13] via-[#6B0F1A] to-[#800000] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
            <Crown className="w-4 h-4" />
            <span>Dashboard Eksekutif Owner</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold">
            Ringkasan Performa Selene Closet
          </h1>
          <p className="text-sm text-[#F4E6E6]/85">
            Pantau arus pendapatan kurasi, ketersediaan koleksi, dan operasional toko dalam satu layar.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateTab('products')}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-[#F4E6E6] text-[#6B0F1A] text-xs sm:text-sm font-semibold px-4 py-2 transition-colors"
          >
            <Package className="w-4 h-4" />
            <span>Kelola Katalog</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('orders')}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/70 bg-[#520A14]/60 hover:bg-[#520A14] text-white text-xs sm:text-sm font-semibold px-4 py-2 transition-colors"
          >
            <ClipboardList className="w-4 h-4 text-[#D4AF37]" />
            <span>Proses Pesanan</span>
          </button>
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section aria-label="Metrik Utama Bisnis" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#EADCDC] p-4 sm:p-5 space-y-1.5 shadow-xs">
          <p className="text-xs font-medium text-[#2B2B2B]/60">Total Omzet</p>
          <p className="text-lg sm:text-2xl font-bold text-[#6B0F1A] tabular-nums">
            {formatRupiah(totalRevenue)}
          </p>
          <p className="text-[11px] text-[#2B2B2B]/55 tabular-nums">
            Dari {orders.length} transaksi
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EADCDC] p-4 sm:p-5 space-y-1.5 shadow-xs">
          <p className="text-xs font-medium text-[#2B2B2B]/60">Laba Kurasi (25%)</p>
          <p className="text-lg sm:text-2xl font-bold text-[#2B2B2B] tabular-nums">
            {formatRupiah(netCommission)}
          </p>
          <p className="text-[11px] text-[#1D5E34] font-medium">Estimasi margin bersih</p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EADCDC] p-4 sm:p-5 space-y-1.5 shadow-xs">
          <p className="text-xs font-medium text-[#2B2B2B]/60">Koleksi Aktif</p>
          <p className="text-lg sm:text-2xl font-bold text-[#2B2B2B] tabular-nums">
            {activeProducts} item
          </p>
          <p className="text-[11px] text-[#2B2B2B]/55 tabular-nums">
            Total etalase {products.length} item
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EADCDC] p-4 sm:p-5 space-y-1.5 shadow-xs">
          <p className="text-xs font-medium text-[#2B2B2B]/60">Perlu Diproses</p>
          <p className="text-lg sm:text-2xl font-bold text-[#6B0F1A] tabular-nums">
            {pendingOrders} pesanan
          </p>
          <p className="text-[11px] text-[#2B2B2B]/55">Menunggu kirim / kemas</p>
        </div>
      </section>

      {/* Two-Column Breakdown & Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Performance */}
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#EADCDC] p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#6B0F1A]" />
              <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
                Kontribusi Penjualan per Kategori
              </h2>
            </div>
          </div>

          <div className="space-y-4">
            {categoryEntries.length === 0 ? (
              <p className="text-sm text-[#2B2B2B]/60">Belum ada data penjualan kategori.</p>
            ) : (
              categoryEntries.map(([cat, amount]) => {
                const widthPct = Math.max(12, Math.round((amount / maxCategoryValue) * 100));
                return (
                  <div key={cat} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#2B2B2B]">{cat}</span>
                      <span className="font-semibold text-[#6B0F1A] tabular-nums">
                        {formatRupiah(amount)}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#F4E6E6] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#6B0F1A] to-[#D4AF37]"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Store Operations & Recent Orders */}
        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#EADCDC] p-5 sm:p-6 space-y-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
              Aktivitas Terkini
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('orders')}
              className="text-xs font-semibold text-[#6B0F1A] inline-flex items-center gap-1 hover:underline"
            >
              <span>Semua</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-xl bg-[#FAF8F8] border border-[#EADCDC] p-3.5 flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-[#6B0F1A] text-white flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#2B2B2B]">Admin Operasional Bertugas</p>
              <p className="text-[11px] text-[#2B2B2B]/65 truncate">
                Sinta Wijaya · Kurasi & Pengiriman
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#F4E6E6]">
            {orders.slice(0, 4).map((order) => (
              <div key={order.orderNumber} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#2B2B2B] truncate">
                    {order.shipping.recipientName}
                  </p>
                  <p className="text-xs text-[#2B2B2B]/55 tabular-nums">
                    {order.orderNumber} · {order.status}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#6B0F1A] tabular-nums shrink-0">
                  {formatRupiah(order.total)}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
