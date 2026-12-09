import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  FileImage,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { formatRupiah } from '../data/products';
import { OrderRecord, PaymentConfirmation } from '../types';

interface PaymentConfirmationViewProps {
  order: OrderRecord;
  onBack: () => void;
  onSubmitConfirmation: (orderNumber: string, confirmation: PaymentConfirmation) => void;
  onPayLater: () => void;
  onNotify: (msg: string) => void;
}

const SOURCE_OPTIONS = [
  'BCA Mobile / KlikBCA',
  'Mandiri Livin',
  'BNI / BRI Mobile',
  'GoPay',
  'OVO',
  'ShopeePay',
  'QRIS M-Banking',
];

function buildDemoReceiptSvgDataUrl(orderNumber: string, amount: number, source: string): string {
  const formatted = formatRupiah(amount);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220">
    <rect width="360" height="220" rx="14" fill="#FAF8F8" stroke="#D4AF37" stroke-width="2"/>
    <rect x="0" y="0" width="360" height="44" rx="14" fill="#6B0F1A"/>
    <text x="20" y="27" fill="#FFFFFF" font-family="Georgia, serif" font-size="14" font-weight="bold">BUKTI PEMBAYARAN TERVERIFIKASI</text>
    <text x="20" y="76" fill="#2B2B2B" font-family="sans-serif" font-size="12" opacity="0.65">Penerima</text>
    <text x="340" y="76" text-anchor="end" fill="#2B2B2B" font-family="sans-serif" font-size="12" font-weight="bold">Selene Closet Official</text>
    <text x="20" y="104" fill="#2B2B2B" font-family="sans-serif" font-size="12" opacity="0.65">Nomor Pesanan</text>
    <text x="340" y="104" text-anchor="end" fill="#6B0F1A" font-family="sans-serif" font-size="12" font-weight="bold">${orderNumber}</text>
    <text x="20" y="132" fill="#2B2B2B" font-family="sans-serif" font-size="12" opacity="0.65">Metode</text>
    <text x="340" y="132" text-anchor="end" fill="#2B2B2B" font-family="sans-serif" font-size="12" font-weight="bold">${source}</text>
    <line x1="20" y1="152" x2="340" y2="152" stroke="#EADCDC" stroke-width="1"/>
    <text x="20" y="182" fill="#2B2B2B" font-family="sans-serif" font-size="13" font-weight="bold">Total Transfer</text>
    <text x="340" y="184" text-anchor="end" fill="#6B0F1A" font-family="sans-serif" font-size="16" font-weight="bold">${formatted}</text>
    <text x="20" y="204" fill="#1D5E34" font-family="sans-serif" font-size="11" font-weight="bold">STATUS: BERHASIL</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const PaymentConfirmationView: React.FC<PaymentConfirmationViewProps> = ({
  order,
  onBack,
  onSubmitConfirmation,
  onPayLater,
  onNotify,
}) => {
  const [senderName, setSenderName] = useState(order.shipping.recipientName);
  const [sourceMethod, setSourceMethod] = useState(
    order.payment.id === 'qris'
      ? 'QRIS M-Banking'
      : order.payment.id === 'ewallet'
        ? 'GoPay'
        : 'BCA Mobile / KlikBCA'
  );
  const [amountPaid, setAmountPaid] = useState(String(order.total));
  const [proofImageUrl, setProofImageUrl] = useState<string | undefined>(undefined);
  const [proofLabel, setProofLabel] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const paymentTargetCode =
    order.payment.id === 'va'
      ? '8801 0812 8890 4412'
      : order.payment.id === 'ewallet'
        ? '0812 8890 4412'
        : 'ID1026889012345';

  const handleCopyCode = () => {
    const clean = paymentTargetCode.replace(/\s+/g, '');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(clean).catch(() => {});
    }
    setCopiedCode(true);
    onNotify('Kode pembayaran berhasil disalin.');
    window.setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setProofLabel(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProofImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUseDemoReceipt = () => {
    setError(null);
    const demoUrl = buildDemoReceiptSvgDataUrl(order.orderNumber, order.total, sourceMethod);
    setProofImageUrl(demoUrl);
    setProofLabel(`Struk Demo ${order.orderNumber}.svg`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!senderName.trim()) {
      setError('Mohon isi nama pemilik rekening atau akun e-wallet pengirim.');
      return;
    }

    const numericAmount = Number(amountPaid);
    if (!numericAmount || numericAmount <= 0) {
      setError('Mohon masukkan nominal transfer yang valid.');
      return;
    }

    if (!proofImageUrl && !proofLabel) {
      setError('Mohon unggah bukti transfer atau gunakan contoh bukti demo untuk verifikasi.');
      return;
    }

    const confirmation: PaymentConfirmation = {
      senderName: senderName.trim(),
      sourceMethod,
      amountPaid: numericAmount,
      confirmedAt: new Intl.DateTimeFormat('id-ID', {
        dateStyle: 'long',
        timeStyle: 'short',
      }).format(new Date()),
      proofImageUrl,
      proofLabel: proofLabel || `Bukti Pembayaran ${order.orderNumber}`,
      notes: notes.trim() || undefined,
    };

    onSubmitConfirmation(order.orderNumber, confirmation);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#6B0F1A] hover:text-[#800000] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali</span>
      </button>

      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#6B0F1A]">
          Langkah Terakhir
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#2B2B2B]">
          Konfirmasi Pembayaran
        </h1>
        <p className="text-sm text-[#2B2B2B]/65">
          Selesaikan pembayaran untuk pesanan{' '}
          <span className="font-semibold text-[#6B0F1A] tabular-nums">{order.orderNumber}</span>{' '}
          lalu kirimkan bukti transaksimu.
        </p>
      </div>

      {/* Payment Instruction Card */}
      <section className="rounded-2xl bg-gradient-to-br from-[#4D0A13] via-[#6B0F1A] to-[#800000] text-white p-5 sm:p-7 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15">
          <div>
            <p className="text-xs text-[#F4E6E6]/80">Total Tagihan</p>
            <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums mt-0.5">
              {formatRupiah(order.total)}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs text-[#F4E6E6]/80">Metode Dipilih</p>
            <p className="text-sm font-semibold text-[#D4AF37] mt-0.5">{order.payment.name}</p>
          </div>
        </div>

        {order.payment.id === 'qris' ? (
          <div className="flex flex-col sm:flex-row items-center gap-5 bg-white text-[#2B2B2B] rounded-xl p-4 sm:p-5">
            <div className="w-36 h-36 rounded-xl border-2 border-[#6B0F1A] p-2.5 bg-white shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full" aria-label="Kode QRIS Selene Closet">
                <rect x="4" y="4" width="26" height="26" fill="none" stroke="#6B0F1A" strokeWidth="5" />
                <rect x="11" y="11" width="12" height="12" fill="#6B0F1A" />
                <rect x="70" y="4" width="26" height="26" fill="none" stroke="#6B0F1A" strokeWidth="5" />
                <rect x="77" y="11" width="12" height="12" fill="#6B0F1A" />
                <rect x="4" y="70" width="26" height="26" fill="none" stroke="#6B0F1A" strokeWidth="5" />
                <rect x="11" y="77" width="12" height="12" fill="#6B0F1A" />
                <rect x="38" y="8" width="8" height="8" fill="#2B2B2B" />
                <rect x="52" y="8" width="10" height="8" fill="#2B2B2B" />
                <rect x="38" y="22" width="14" height="8" fill="#2B2B2B" />
                <rect x="8" y="38" width="10" height="10" fill="#2B2B2B" />
                <rect x="24" y="42" width="12" height="12" fill="#6B0F1A" />
                <rect x="44" y="38" width="14" height="14" fill="#D4AF37" />
                <rect x="64" y="40" width="12" height="8" fill="#2B2B2B" />
                <rect x="82" y="38" width="12" height="14" fill="#2B2B2B" />
                <rect x="38" y="60" width="12" height="10" fill="#2B2B2B" />
                <rect x="56" y="58" width="10" height="14" fill="#2B2B2B" />
                <rect x="72" y="62" width="20" height="10" fill="#6B0F1A" />
                <rect x="40" y="78" width="16" height="14" fill="#2B2B2B" />
                <rect x="64" y="80" width="12" height="12" fill="#2B2B2B" />
                <rect x="82" y="78" width="12" height="16" fill="#6B0F1A" />
              </svg>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6B0F1A]">
                QRIS Resmi · Selene Closet Boutique
              </p>
              <p className="text-sm font-medium text-[#2B2B2B]">
                Pindai menggunakan GoPay, OVO, ShopeePay, DANA, atau aplikasi m-banking pilihanmu.
              </p>
              <p className="text-xs text-[#2B2B2B]/65 tabular-nums">NMID: {paymentTargetCode}</p>
            </div>
          </div>
        ) : (
          <div className="bg-white/10 border border-white/20 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#F4E6E6]/80">
                {order.payment.id === 'va'
                  ? 'Nomor Virtual Account (BCA / Mandiri)'
                  : 'Nomor Tujuan E-Wallet Selene Closet'}
              </p>
              <p className="text-lg sm:text-xl font-bold tracking-wider text-white tabular-nums mt-0.5">
                {paymentTargetCode}
              </p>
              <p className="text-xs text-[#F4E6E6]/80 mt-0.5">a.n. Selene Closet Official</p>
            </div>

            <button
              type="button"
              onClick={handleCopyCode}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#F4E6E6] text-[#6B0F1A] text-xs font-semibold px-4 py-2 transition-colors shrink-0"
            >
              {copiedCode ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin Nomor</span>
                </>
              )}
            </button>
          </div>
        )}
      </section>

      {/* Confirmation Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-[#EADCDC] p-5 sm:p-7 space-y-5 shadow-xs"
      >
        <div className="flex items-center gap-2 pb-3 border-b border-[#F4E6E6]">
          <ShieldCheck className="w-5 h-5 text-[#6B0F1A]" />
          <h2 className="font-serif text-xl font-semibold text-[#2B2B2B]">
            Formulir Bukti Transfer
          </h2>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl bg-[#F4E6E6] border border-[#6B0F1A]/30 px-4 py-3 text-sm text-[#6B0F1A]"
          >
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="conf-sender" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
              Nama Pengirim / Pemilik Akun
            </label>
            <input
              id="conf-sender"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Nama di rekening / e-wallet"
              className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] focus:outline-none focus:border-[#6B0F1A]"
            />
          </div>

          <div>
            <label htmlFor="conf-source" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
              Bank / E-Wallet Asal
            </label>
            <select
              id="conf-source"
              value={sourceMethod}
              onChange={(e) => setSourceMethod(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-3.5 py-2.5 text-sm text-[#2B2B2B] focus:outline-none focus:border-[#6B0F1A]"
            >
              {SOURCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="conf-amount" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
            Nominal Ditransfer (Rp)
          </label>
          <input
            id="conf-amount"
            type="number"
            value={amountPaid}
            onChange={(e) => setAmountPaid(e.target.value)}
            className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm font-semibold text-[#6B0F1A] tabular-nums focus:outline-none focus:border-[#6B0F1A]"
          />
        </div>

        {/* Receipt Upload Area */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-[#2B2B2B]">Unggah Bukti Pembayaran</span>
            <button
              type="button"
              onClick={handleUseDemoReceipt}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B0F1A] hover:underline"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Gunakan Contoh Struk Demo</span>
            </button>
          </div>

          {proofImageUrl ? (
            <div className="rounded-xl border border-[#EADCDC] bg-[#FAF8F8] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D5E34] truncate">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span className="truncate">{proofLabel}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setProofImageUrl(undefined);
                    setProofLabel('');
                  }}
                  className="text-[#6B0F1A] font-semibold hover:underline shrink-0"
                >
                  Ganti
                </button>
              </div>
              <img
                src={proofImageUrl}
                alt="Pratinjau bukti pembayaran"
                referrerPolicy="no-referrer"
                className="max-h-56 w-auto mx-auto rounded-lg border border-[#EADCDC] object-contain bg-white"
              />
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#DFCACA] hover:border-[#6B0F1A]/50 bg-[#FAF8F8] p-6 cursor-pointer transition-colors text-center">
              <span className="w-11 h-11 rounded-full bg-[#F4E6E6] text-[#6B0F1A] flex items-center justify-center">
                <Upload className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold text-[#2B2B2B]">
                Pilih Foto atau Screenshot Struk
              </span>
              <span className="text-xs text-[#2B2B2B]/55 inline-flex items-center gap-1">
                <FileImage className="w-3.5 h-3.5" />
                <span>Format JPG, PNG, atau WEBP</span>
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
          )}
        </div>

        <div>
          <label htmlFor="conf-notes" className="block text-sm font-medium text-[#2B2B2B] mb-1.5">
            Catatan Tambahan (Opsional)
          </label>
          <input
            id="conf-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: Transfer dari rekening atas nama Ibu"
            className="w-full min-h-[44px] rounded-xl border border-[#DFCACA] bg-[#FAF8F8] px-4 py-2.5 text-sm text-[#2B2B2B] focus:outline-none focus:border-[#6B0F1A]"
          />
        </div>

        <div className="pt-2 space-y-2.5">
          <button
            type="submit"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B0F1A] hover:bg-[#800000] text-white font-semibold text-sm px-5 py-3.5 transition-colors shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
            <span>Kirim Konfirmasi Pembayaran</span>
          </button>

          <button
            type="button"
            onClick={onPayLater}
            className="w-full min-h-[44px] inline-flex items-center justify-center rounded-xl border border-[#DFCACA] bg-white hover:bg-[#FAF8F8] text-[#2B2B2B]/80 font-medium text-sm px-5 py-2.5 transition-colors"
          >
            Bayar Nanti (Simpan ke Pesanan Saya)
          </button>
        </div>
      </form>
    </main>
  );
};
