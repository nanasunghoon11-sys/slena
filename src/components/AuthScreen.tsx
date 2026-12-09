import React, { useState } from 'react';
import { ArrowRight, Crown, Eye, EyeOff, Shield, ShoppingBag, User as UserIcon } from 'lucide-react';
import { DEMO_USERS, HERO_IMAGE } from '../data/products';
import { User, UserRole } from '../types';
import { BrandMark } from './BrandMark';

interface AuthScreenProps {
  onLoginSuccess: (user: User) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'register' && name.trim().length < 2) {
      setError('Mohon masukkan nama lengkap kamu terlebih dahulu.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Kata sandi minimal terdiri dari 6 karakter.');
      return;
    }

    const displayName =
      mode === 'register'
        ? name.trim()
        : email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

    onLoginSuccess({
      id: `usr-${Date.now()}`,
      name: displayName || 'Sahabat Selene',
      email: email.trim().toLowerCase(),
      role: mode === 'register' ? 'customer' : selectedRole,
      isDemo: false,
    });
  };

  const handleDemoLogin = (role: UserRole) => {
    onLoginSuccess(DEMO_USERS[role]);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#FAF8F8]">
      {/* Left Editorial Panel (Desktop) */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 xl:p-16 bg-[#6B0F1A] text-white overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Koleksi busana dan tas preloved kurasi Selene Closet"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#2A0509]/95 via-[#4E0B14]/70 to-[#6B0F1A]/80"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <BrandMark variant="light" size="lg" showTagline />
        </div>

        <div className="relative z-10 max-w-lg space-y-6 my-auto py-12">
          <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF37]">
            Aplikasi Butik Preloved Wanita
          </p>
          <h1 className="font-serif text-4xl xl:text-5xl font-semibold leading-tight text-white">
            Pesona Koleksi Pilihan yang Bersinar Kembali
          </h1>
          <p className="text-base leading-relaxed text-[#F4E6E6]/90">
            Satu aplikasi mobile terintegrasi untuk pembeli berburu barang kurasi, admin mengelola stok & pesanan, dan owner memantau performa butik secara langsung.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-[#F4E6E6]/80 border-t border-white/15 pt-6">
          <span>Akses Pengguna</span>
          <span aria-hidden="true">·</span>
          <span>Operasional Admin</span>
          <span aria-hidden="true">·</span>
          <span>Analitik Owner</span>
        </div>
      </div>

      {/* Right Mobile-First Auth Panel */}
      <div className="flex flex-col justify-center items-center px-4 py-6 sm:px-10 lg:px-16">
        <div className="w-full max-w-md space-y-5">
          {/* Mobile Brand Header Banner */}
          <div className="lg:hidden rounded-2xl bg-gradient-to-br from-[#520A14] via-[#6B0F1A] to-[#800000] p-6 text-white shadow-sm relative overflow-hidden">
            <div className="relative z-10 flex flex-col items-start">
              <BrandMark variant="light" size="md" showTagline />
              <p className="text-xs text-[#F4E6E6]/85 mt-3 leading-relaxed">
                Aplikasi belanja preloved & manajemen butik Selene Closet.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#EADCDC] p-5 sm:p-7 shadow-sm space-y-5">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 p-1 bg-[#F4E6E6]/70 rounded-xl" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`min-h-[44px] text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-[#6B0F1A] text-white shadow-sm'
                    : 'text-[#6B0F1A]/80 hover:text-[#6B0F1A]'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
                className={`min-h-[44px] text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-[#6B0F1A] text-white shadow-sm'
                    : 'text-[#6B0F1A]/80 hover:text-[#6B0F1A]'
                }`}
              >
                Daftar Akun
              </button>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#2B2B2B]">
                {mode === 'login' ? 'Masuk ke Aplikasi' : 'Buat Akun Pembeli'}
              </h2>
              <p className="text-xs sm:text-sm text-[#2B2B2B]/65 mt-1">
                {mode === 'login'
                  ? 'Pilih peran akses atau gunakan tombol masuk cepat di bawah.'
                  : 'Daftar untuk mulai menyimpan wishlist dan berbelanja koleksi eksklusif.'}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-[#F4E6E6] border border-[#6B0F1A]/25 px-4 py-3 text-sm text-[#6B0F1A]"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'login' && (
                <div>
                  <span className="block text-xs font-medium text-[#2B2B2B]/75 mb-1.5">
                    Masuk Sebagai
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'customer', label: 'Pengguna' },
                        { id: 'admin', label: 'Admin' },
                        { id: 'owner', label: 'Owner' },
                      ] as const
                    ).map((roleOption) => {
                      const active = selectedRole === roleOption.id;
                      return (
                        <button
                          key={roleOption.id}
                          type="button"
                          onClick={() => setSelectedRole(roleOption.id)}
                          className={`min-h-[44px] rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap ${
                            active
                              ? 'border-[#6B0F1A] bg-[#F4E6E6] text-[#6B0F1A]'
                              : 'border-[#DFCACA] bg-[#FAF8F8] text-[#2B2B2B]/75 hover:border-[#6B0F1A]/40'
                          }`}
                        >
                          {roleOption.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-name" className="block text-sm font-medium text-[#2B2B2B] mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Clarissa Putri"
                    className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] placeholder:text-[#2B2B2B]/40 focus:outline-none focus:border-[#6B0F1A] focus:ring-2 focus:ring-[#6B0F1A]/15"
                  />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-sm font-medium text-[#2B2B2B] mb-1">
                  Alamat Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] placeholder:text-[#2B2B2B]/40 focus:outline-none focus:border-[#6B0F1A] focus:ring-2 focus:ring-[#6B0F1A]/15"
                />
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-sm font-medium text-[#2B2B2B] mb-1">
                  Kata Sandi
                </label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] pl-4 pr-11 py-2.5 text-sm text-[#2B2B2B] placeholder:text-[#2B2B2B]/40 focus:outline-none focus:border-[#6B0F1A] focus:ring-2 focus:ring-[#6B0F1A]/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-[#2B2B2B]/55 hover:text-[#6B0F1A] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white font-semibold text-sm px-5 py-3 transition-colors shadow-sm"
              >
                <span>{mode === 'login' ? 'Masuk ke Selene Closet' : 'Daftar Sekarang'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Role Access */}
            <div className="pt-4 border-t border-[#F4E6E6] space-y-2.5">
              <p className="text-xs font-semibold text-[#2B2B2B]/65 text-center">
                Akses Cepat Demo (Sekali Ketuk)
              </p>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('customer')}
                  className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-[#DFCACA] bg-[#FAF8F8] hover:bg-[#F4E6E6]/65 hover:border-[#6B0F1A]/40 px-4 py-2.5 text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#F4E6E6] text-[#6B0F1A] flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#2B2B2B] truncate">
                        Masuk sebagai Pengguna
                      </p>
                      <p className="text-[11px] text-[#2B2B2B]/60 truncate">
                        Nadia Larasati · Belanja, Wishlist & Checkout
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6B0F1A] shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoLogin('admin')}
                  className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-[#DFCACA] bg-[#FAF8F8] hover:bg-[#F4E6E6]/65 hover:border-[#6B0F1A]/40 px-4 py-2.5 text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#6B0F1A] text-white flex items-center justify-center shrink-0">
                      <Shield className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#2B2B2B] truncate">
                        Masuk sebagai Admin
                      </p>
                      <p className="text-[11px] text-[#2B2B2B]/60 truncate">
                        Sinta Wijaya · Kelola Produk & Status Pesanan
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6B0F1A] shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDemoLogin('owner')}
                  className="w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37] bg-[#F4E6E6]/45 hover:bg-[#F4E6E6] px-4 py-2.5 text-left transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#D4AF37] text-[#2B2B2B] flex items-center justify-center shrink-0">
                      <Crown className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#6B0F1A] truncate">
                        Masuk sebagai Owner
                      </p>
                      <p className="text-[11px] text-[#2B2B2B]/65 truncate">
                        Selena Maheswari · Omzet, Laba & Kontrol Penuh
                      </p>
                    </div>
                  </div>
                  <UserIcon className="w-4 h-4 text-[#6B0F1A] shrink-0 hidden" aria-hidden="true" />
                  <ArrowRight className="w-4 h-4 text-[#6B0F1A] shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
