import React from 'react';
import {
  ArrowRight,
  Crown,
  LogOut,
  Shield,
  ShoppingBag,
  User as UserIcon,
} from 'lucide-react';
import { DEMO_USERS, ROLE_LABELS } from '../data/products';
import { User, UserRole } from '../types';

interface AccountRoleViewProps {
  user: User;
  onSwitchRole: (user: User) => void;
  onLogout: () => void;
}

const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  customer: 'Menjelajahi katalog kurasi, menyimpan wishlist, berbelanja, dan memantau pengiriman pesanan.',
  admin: 'Mengelola stok produk preloved (tambah, edit, hapus, tandai terjual) serta memperbarui status pesanan.',
  owner: 'Memantau omzet, estimasi margin kurasi, performa kategori, serta kontrol penuh seluruh operasional butik.',
};

export const AccountRoleView: React.FC<AccountRoleViewProps> = ({
  user,
  onSwitchRole,
  onLogout,
}) => {
  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Profile Card */}
      <section className="bg-white rounded-2xl border border-[#EADCDC] p-6 space-y-5 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#6B0F1A] text-white flex items-center justify-center shrink-0">
            {user.role === 'owner' ? (
              <Crown className="w-6 h-6 text-[#D4AF37]" />
            ) : user.role === 'admin' ? (
              <Shield className="w-6 h-6" />
            ) : (
              <UserIcon className="w-6 h-6" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B0F1A]">
              Peran Aktif: {ROLE_LABELS[user.role]}
            </p>
            <h1 className="font-serif text-2xl font-semibold text-[#2B2B2B] truncate">
              {user.name}
            </h1>
            <p className="text-sm text-[#2B2B2B]/65 truncate">{user.email}</p>
          </div>
        </div>

        <p className="text-sm text-[#2B2B2B]/80 leading-relaxed pt-4 border-t border-[#F4E6E6]">
          {ROLE_DESCRIPTIONS[user.role]}
        </p>
      </section>

      {/* Instant Role Switcher */}
      <section className="bg-white rounded-2xl border border-[#EADCDC] p-6 space-y-4 shadow-xs">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
            Ganti Akses Peran
          </h2>
          <p className="text-xs sm:text-sm text-[#2B2B2B]/65 mt-1">
            Uji pengalaman aplikasi Selene Closet secara langsung dari sudut pandang Pengguna, Admin, maupun Owner.
          </p>
        </div>

        <div className="space-y-2.5">
          {(
            [
              {
                role: 'customer' as const,
                title: 'Pengguna (Pembeli)',
                subtitle: 'Belanja, Wishlist, Keranjang & Checkout',
                icon: ShoppingBag,
              },
              {
                role: 'admin' as const,
                title: 'Admin Operasional',
                subtitle: 'Tambah/Edit Produk & Proses Pesanan',
                icon: Shield,
              },
              {
                role: 'owner' as const,
                title: 'Owner Butik',
                subtitle: 'Laporan Omzet, Margin & Kontrol Penuh',
                icon: Crown,
              },
            ]
          ).map((item) => {
            const Icon = item.icon;
            const active = user.role === item.role;
            return (
              <button
                key={item.role}
                type="button"
                onClick={() => onSwitchRole(DEMO_USERS[item.role])}
                className={`w-full min-h-[56px] flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#6B0F1A] bg-[#F4E6E6]/65'
                    : 'border-[#EADCDC] bg-[#FAF8F8] hover:border-[#6B0F1A]/45'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      active ? 'bg-[#6B0F1A] text-white' : 'bg-white border border-[#EADCDC] text-[#6B0F1A]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#2B2B2B] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#2B2B2B]/60 truncate">{item.subtitle}</p>
                  </div>
                </div>
                {active ? (
                  <span className="text-xs font-semibold text-[#6B0F1A] shrink-0">Aktif</span>
                ) : (
                  <ArrowRight className="w-4 h-4 text-[#6B0F1A] shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Sign Out */}
      <button
        type="button"
        onClick={onLogout}
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#6B0F1A] bg-white hover:bg-[#F4E6E6] text-[#6B0F1A] font-semibold text-sm px-5 py-3 transition-colors"
      >
        <LogOut className="w-4 h-4" />
        <span>Keluar ke Halaman Login</span>
      </button>
    </main>
  );
};
