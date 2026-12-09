import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowLeftRight,
  LogOut,
  Search,
  ShoppingBag,
  User as UserIcon,
  X,
} from 'lucide-react';
import { DEMO_USERS, ROLE_LABELS } from '../data/products';
import { AppView, User, UserRole } from '../types';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  user: User;
  currentView: AppView;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  wishlistCount: number;
  cartCount: number;
  onOpenCart: () => void;
  onSwitchRole: (user: User) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  currentView,
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  wishlistCount,
  cartCount,
  onOpenCart,
  onSwitchRole,
  onLogout,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const desktopLinks =
    user.role === 'owner'
      ? [
          { id: 'overview', label: 'Ringkasan Bisnis' },
          { id: 'products', label: 'Kelola Katalog' },
          { id: 'orders', label: 'Semua Pesanan' },
          { id: 'account', label: 'Akun Owner' },
        ]
      : user.role === 'admin'
        ? [
            { id: 'products', label: 'Kelola Produk' },
            { id: 'orders', label: 'Pesanan Masuk' },
            { id: 'preview', label: 'Etalase' },
            { id: 'account', label: 'Akun Admin' },
          ]
        : [
            { id: 'home', label: 'Koleksi' },
            { id: 'wishlist', label: `Wishlist (${wishlistCount})` },
            { id: 'orders', label: 'Pesanan Saya' },
            { id: 'account', label: 'Akun' },
          ];

  const defaultTabForRole: Record<UserRole, string> = {
    owner: 'overview',
    admin: 'products',
    customer: 'home',
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F8]/95 backdrop-blur-md border-b border-[#E9DADA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab(defaultTabForRole[user.role])}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B0F1A] rounded-lg min-h-[44px] flex items-center"
          aria-label="Selene Closet Beranda"
        >
          <BrandMark variant="dark" size="sm" />
        </button>

        {/* Zone 2: Desktop Navigation / Search */}
        <div className="hidden md:flex items-center gap-6 flex-1 justify-center">
          <nav className="flex items-center gap-5 text-sm font-medium">
            {desktopLinks.map((link) => {
              const isActive = currentView === 'main' && activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onSelectTab(link.id)}
                  className={`py-1.5 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'border-[#6B0F1A] text-[#6B0F1A] font-semibold'
                      : 'border-transparent text-[#2B2B2B]/70 hover:text-[#6B0F1A]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {user.role === 'customer' && currentView === 'main' && activeTab === 'home' && (
            <div className="relative w-64 lg:w-72">
              <Search
                className="w-4 h-4 text-[#2B2B2B]/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari dress, tas, brand..."
                aria-label="Cari produk preloved"
                className="w-full rounded-xl border border-[#E5D5D5] bg-white pl-9 pr-8 py-1.5 text-sm text-[#2B2B2B] placeholder:text-[#2B2B2B]/45 focus:outline-none focus:border-[#6B0F1A]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#2B2B2B]/50 hover:text-[#6B0F1A]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Zone 3: Role Context + Cart (Customer) + Profile Switcher */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Role label on mobile & desktop */}
          <span className="text-xs font-semibold text-[#6B0F1A] px-2.5 py-1 rounded-lg bg-[#F4E6E6]/80 whitespace-nowrap">
            {ROLE_LABELS[user.role]}
          </span>

          {user.role === 'customer' && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Keranjang belanja (${cartCount} item)`}
              className="relative min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white px-3 sm:px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Keranjang</span>
              <span className="tabular-nums inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-[#D4AF37] text-[#2B2B2B] text-xs font-bold">
                {cartCount}
              </span>
            </button>
          )}

          {/* Desktop Profile & Quick Role Switch Menu */}
          <div className="relative hidden md:block" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label="Menu Profil & Ganti Peran"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#E5D5D5] bg-white hover:border-[#6B0F1A]/40 px-3 py-2 text-sm font-medium text-[#2B2B2B] transition-colors whitespace-nowrap shrink-0"
            >
              <UserIcon className="w-4 h-4 text-[#6B0F1A]" />
              <span className="max-w-[110px] truncate">{user.name}</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border border-[#EADCDC] shadow-xl py-2 z-50">
                <div className="px-4 py-2.5 border-b border-[#F4E6E6]">
                  <p className="text-sm font-semibold text-[#2B2B2B] truncate">{user.name}</p>
                  <p className="text-xs text-[#2B2B2B]/60 truncate">{user.email}</p>
                </div>

                <div className="px-3 py-2 border-b border-[#F4E6E6] space-y-1">
                  <p className="px-1 text-[11px] font-semibold uppercase tracking-wider text-[#2B2B2B]/50 flex items-center gap-1.5">
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>Ganti Peran Akses</span>
                  </p>
                  {(['customer', 'admin', 'owner'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSwitchRole(DEMO_USERS[r]);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                        user.role === r
                          ? 'bg-[#F4E6E6] text-[#6B0F1A] font-semibold'
                          : 'text-[#2B2B2B]/80 hover:bg-[#FAF8F8]'
                      }`}
                    >
                      <span>{ROLE_LABELS[r]}</span>
                      <span className="text-[11px] text-[#2B2B2B]/50">
                        {DEMO_USERS[r].name.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-[#6B0F1A] hover:bg-[#F4E6E6]/60 transition-colors text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar ke Halaman Login</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
