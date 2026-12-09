import React from 'react';
import {
  BarChart3,
  ClipboardList,
  Heart,
  Home,
  Package,
  Store,
  User as UserIcon,
} from 'lucide-react';
import { AdminTab, CustomerTab, OwnerTab, UserRole } from '../types';

interface MobileBottomNavProps {
  role: UserRole;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  wishlistCount: number;
  pendingOrdersCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  role,
  activeTab,
  onSelectTab,
  wishlistCount,
  pendingOrdersCount,
}) => {
  const customerItems: { id: CustomerTab; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, badge: wishlistCount },
    { id: 'orders', label: 'Pesanan', icon: ClipboardList },
    { id: 'account', label: 'Akun', icon: UserIcon },
  ];

  const adminItems: { id: AdminTab; label: string; icon: typeof Package; badge?: number }[] = [
    { id: 'products', label: 'Produk', icon: Package },
    { id: 'orders', label: 'Pesanan', icon: ClipboardList, badge: pendingOrdersCount },
    { id: 'preview', label: 'Etalase', icon: Store },
    { id: 'account', label: 'Akun', icon: UserIcon },
  ];

  const ownerItems: { id: OwnerTab; label: string; icon: typeof BarChart3; badge?: number }[] = [
    { id: 'overview', label: 'Ringkasan', icon: BarChart3 },
    { id: 'products', label: 'Katalog', icon: Package },
    { id: 'orders', label: 'Pesanan', icon: ClipboardList, badge: pendingOrdersCount },
    { id: 'account', label: 'Akun', icon: UserIcon },
  ];

  const items =
    role === 'owner' ? ownerItems : role === 'admin' ? adminItems : customerItems;

  return (
    <nav
      aria-label="Navigasi Utama Aplikasi"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-[#EADCDC]"
    >
      <div className="grid grid-cols-4 h-full max-w-lg mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                isActive ? 'text-[#6B0F1A]' : 'text-[#2B2B2B]/55 hover:text-[#6B0F1A]'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.8]'}`} />
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#6B0F1A] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[11px] leading-tight whitespace-nowrap ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
