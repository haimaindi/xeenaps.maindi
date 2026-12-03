import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, X } from 'lucide-react';
import type { CurrencyMode, LanguageMode, TierId } from '../types/landing';
import { ADDON_OPTIONS } from './PricingSection';
import { WhatsAppIcon } from './WhatsAppIcon';

interface OrderRequestModalProps {
  isOpen: boolean;
  initialTier: TierId;
  currency: CurrencyMode;
  lang: LanguageMode;
  onClose: () => void;
}

export function OrderRequestModal({
  isOpen,
  initialTier,
  currency,
  lang,
  onClose,
}: OrderRequestModalProps) {
  const [selectedTier, setSelectedTier] = useState<TierId>(initialTier);
  const [fullName, setFullName] = useState('');
  const [emailChoice, setEmailChoice] = useState<'self' | 'team'>('team');
  const [role, setRole] = useState<'lecturer' | 'grad' | 'undergrad' | 'independent'>('lecturer');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [includePriority, setIncludePriority] = useState(false);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedTier(initialTier);
    setSubmitted(false);
    setErrorMsg('');
    setCopied(false);
  }, [initialTier, isOpen]);

  if (!isOpen) {
    return null;
  }

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const getTierDisplay = (tier: TierId) => {
    if (tier === 'basic') {
      return currency === 'IDR' ? 'Basic (Rp 399.000)' : 'Basic ($49)';
    }
    if (tier === 'plus') {
      return currency === 'IDR' ? 'Plus (Rp 849.000)' : 'Plus ($109)';
    }
    return currency === 'IDR' ? 'Pro (Rp 999.000)' : 'Pro ($129)';
  };

  const formattedUpdateDate = new Date().toLocaleDateString(
    lang === 'id' ? 'id-ID' : 'en-US',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  );

  const buildOrderSummary = () => {
    const addOnTitles = ADDON_OPTIONS.filter((a) => selectedAddOns.includes(a.id))
      .map((a) => (lang === 'id' ? a.titleId : a.titleEn))
      .join(', ');

    const roleTextId =
      role === 'lecturer'
        ? 'Dosen / Peneliti Kampus'
        : role === 'grad'
          ? 'Mahasiswa S2 / S3 / PPDS Kedokteran'
          : role === 'undergrad'
            ? 'Mahasiswa S1 / Penyusun Skripsi'
            : 'Peneliti Independen / Pembelajar Aktif';

    const roleTextEn =
      role === 'lecturer'
        ? 'University Lecturer / Researcher'
        : role === 'grad'
          ? 'Master / PhD / Medical Candidate'
          : role === 'undergrad'
            ? 'Undergraduate Student'
            : 'Independent Researcher / Active Learner';

    if (lang === 'id') {
      return [
        `Halo CS Xeenaps by Maindi, saya ingin mengamankan slot harga diskon Batch 1 (update per ${formattedUpdateDate}) untuk aplikasi Xeenaps pribadi:`,
        `- Nama: ${fullName.trim()}`,
        `- Profesi/Peran: ${roleTextId}`,
        `- Paket Dipilih: ${getTierDisplay(selectedTier)}`,
        `- Add-On Tambahan: ${addOnTitles || 'Belum ada'}${includePriority && addOnTitles ? ' (Diskon 10% Member Priority)' : ''}`,
        `- Xeenaps Priority (Rp 25.000/bln): ${includePriority ? 'Ya, ikut daftar Priority' : 'Tidak'}`,
        `- Akun Email Khusus Aplikasi: ${
          emailChoice === 'team'
            ? 'Mohon dibuatkan email baru oleh tim Xeenaps'
            : 'Saya akan membuat email baru sendiri'
        }`,
        `- Catatan: ${notes.trim() || '-'}`,
        ``,
        `Mohon informasi ketersediaan 7 slot tersisa, langkah pembayaran, dan antrean setup aplikasinya. Terima kasih.`,
      ].join('\n');
    }

    return [
      `Hello Xeenaps by Maindi CS Team, I would like to claim a Batch 1 discount spot (updated ${formattedUpdateDate}) for my private Xeenaps app:`,
      `- Name: ${fullName.trim()}`,
      `- Role: ${roleTextEn}`,
      `- Selected Tier: ${getTierDisplay(selectedTier)}`,
      `- Add-Ons: ${addOnTitles || 'None'}${includePriority && addOnTitles ? ' (10% Priority Discount)' : ''}`,
      `- Xeenaps Priority ($3/mo): ${includePriority ? 'Yes, join Priority' : 'No'}`,
      `- Dedicated App Email: ${
        emailChoice === 'team'
          ? 'Please have your team create a new email for me'
          : 'I will create a new email myself'
      }`,
      `- Notes: ${notes.trim() || '-'}`,
      ``,
      `Please confirm one of the 7 remaining spots, payment details, and my setup queue position. Thank you.`,
    ].join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();

    if (!trimmedName) {
      setErrorMsg(
        lang === 'id' ? 'Mohon isi nama lengkap Anda.' : 'Please enter your full name.',
      );
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummary());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/6285743147338?text=${encodeURIComponent(
    buildOrderSummary(),
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs px-4 py-6 sm:px-6 sm:py-10"
    >
      <div className="w-full sm:max-w-xl max-h-full flex flex-col bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6 border-b border-slate-100 shrink-0">
          <div className="space-y-1">
            <h2
              id="order-modal-title"
              className="text-lg font-bold text-slate-900 leading-snug"
            >
              {lang === 'id'
                ? 'Formulir Pemesanan Aplikasi Xeenaps'
                : 'Xeenaps Private App Order Form'}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === 'id'
                ? `Harga diskon per ${formattedUpdateDate} · 8/15 slot terisi (sisa 7 slot)`
                : `Discount pricing as of ${formattedUpdateDate} · 8/15 claimed (7 spots left)`}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup' : 'Close'}
            className="inline-flex items-center justify-center min-h-11 min-w-11 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
            <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5 space-y-4">
              {/* Tier Selector */}
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-slate-900">
                  {lang === 'id' ? 'Paket Aplikasi' : 'App Tier'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['basic', 'plus', 'pro'] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={`min-h-11 px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        selectedTier === tier
                          ? 'bg-sky-900 border-sky-900 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {tier === 'basic' ? 'Basic' : tier === 'plus' ? 'Plus' : 'Pro'}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-500 font-mono">
                  {getTierDisplay(selectedTier)}
                </p>
              </div>

              {/* Full Name */}
              <div className="space-y-1.5 min-w-0">
                <label
                  htmlFor="order-fullname"
                  className="block text-sm font-semibold text-slate-900"
                >
                  {lang === 'id' ? 'Nama & Gelar' : 'Full Name & Title'}{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  id="order-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Mis. Dr. Ahmad Fauzi, M.T.'
                      : 'e.g. Dr. Ahmad Fauzi, M.T.'
                  }
                  className="w-full min-w-0 min-h-11 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-sky-900 focus:outline-none text-base font-normal text-slate-800 placeholder:text-slate-400 placeholder:font-normal"
                />
              </div>

              {/* Role Select */}
              <div className="space-y-1.5">
                <label
                  htmlFor="order-role"
                  className="block text-sm font-semibold text-slate-900"
                >
                  {lang === 'id' ? 'Profesi / Peran' : 'Role / Profession'}
                </label>
                <select
                  id="order-role"
                  value={role}
                  onChange={(e) =>
                    setRole(e.target.value as 'lecturer' | 'grad' | 'undergrad' | 'independent')
                  }
                  className="w-full min-w-0 min-h-11 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-sky-900 focus:outline-none text-base font-normal text-slate-800"
                >
                  <option value="lecturer">
                    {lang === 'id'
                      ? 'Dosen / Peneliti Kampus'
                      : 'University Lecturer / Researcher'}
                  </option>
                  <option value="grad">
                    {lang === 'id'
                      ? 'Mahasiswa S2 / S3 / PPDS Kedokteran'
                      : 'Master / PhD / Medical Candidate'}
                  </option>
                  <option value="undergrad">
                    {lang === 'id'
                      ? 'Mahasiswa S1 / Penyusun Skripsi'
                      : 'Undergraduate Student'}
                  </option>
                  <option value="independent">
                    {lang === 'id'
                      ? 'Peneliti Independen / Pembelajar Aktif'
                      : 'Independent Researcher / Active Learner'}
                  </option>
                </select>
              </div>

              {/* Dedicated Email Preference */}
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-slate-900">
                  {lang === 'id'
                    ? 'Akun Email Baru Khusus Aplikasi'
                    : 'Dedicated New Email for This App'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEmailChoice('team')}
                    className={`min-h-11 px-3 py-2 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                      emailChoice === 'team'
                        ? 'bg-sky-50 border-sky-900 text-sky-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {lang === 'id'
                      ? 'Buatkan email baru oleh tim kami'
                      : 'Have our team create a new email'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmailChoice('self')}
                    className={`min-h-11 px-3 py-2 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                      emailChoice === 'self'
                        ? 'bg-sky-50 border-sky-900 text-sky-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {lang === 'id'
                      ? 'Saya akan buat email baru sendiri'
                      : 'I will create a new email myself'}
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  {lang === 'id'
                    ? 'Agar data aplikasi terpisah dari data pribadi maupun pengguna lain dan memudahkan maintenance.'
                    : 'Keeps your app data completely separated from other accounts and simplifies maintenance.'}
                </p>
              </div>

              {/* Optional Add-ons */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-900">
                  {lang === 'id'
                    ? 'Add-On Sekali Bayar (Opsional)'
                    : 'One-Time Add-Ons (Optional)'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ADDON_OPTIONS.map((addon) => (
                    <label
                      key={addon.id}
                      className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAddOns.includes(addon.id)}
                        onChange={() => toggleAddOn(addon.id)}
                        className="mt-1 w-4 h-4 accent-sky-900 shrink-0"
                      />
                      <span className="text-xs text-slate-700 leading-snug">
                        <span className="font-semibold block text-slate-900">
                          {lang === 'id' ? addon.titleId : addon.titleEn}
                        </span>
                        <span className="font-mono text-sky-900">
                          {currency === 'IDR' ? addon.priceIdr : addon.priceUsd}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50/60 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePriority}
                  onChange={(e) => setIncludePriority(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-sky-900 shrink-0"
                />
                <span className="text-xs text-slate-700 leading-snug">
                  <span className="font-semibold text-slate-900">
                    {lang === 'id'
                      ? 'Gabung Xeenaps Priority (Opsional)'
                      : 'Join Xeenaps Priority (Optional)'}
                  </span>{' '}
                  ·{' '}
                  {currency === 'IDR'
                    ? lang === 'id'
                      ? 'Rp 25.000/bln'
                      : 'Rp 25,000/mo'
                    : lang === 'id'
                      ? '$3/bln'
                      : '$3/mo'}{' '}
                  <span className="text-slate-500">
                    (
                    {lang === 'id'
                      ? 'Prioritas Maintenance, Free Konsultasi & Diskon 10% semua Add-On'
                      : 'Priority Maintenance, Free Consultation & 10% Off all Add-Ons'}
                    )
                  </span>
                </span>
              </label>

              {/* Notes */}
              <div className="space-y-1.5">
                <label
                  htmlFor="order-notes"
                  className="block text-sm font-semibold text-slate-900"
                >
                  {lang === 'id' ? 'Catatan Tambahan' : 'Additional Notes'}
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'id'
                      ? 'Mis. Pertanyaan atau jadwal konsultasi yang diinginkan...'
                      : 'e.g. Any questions or preferred consultation time...'
                  }
                  className="w-full min-w-0 min-h-20 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-sky-900 focus:outline-none text-base font-normal text-slate-800 placeholder:text-slate-400 placeholder:font-normal"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-rose-600">{errorMsg}</p>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="grid grid-cols-2 gap-2.5 px-5 py-4 sm:px-6 border-t border-slate-100 bg-slate-50/70 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold cursor-pointer"
              >
                {lang === 'id' ? 'Batal' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="min-h-11 px-4 py-2.5 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold cursor-pointer"
              >
                {lang === 'id' ? 'Buat Pesan WhatsApp' : 'Prepare WhatsApp Order'}
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5 space-y-5">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">
                    {lang === 'id'
                      ? 'Template Pesan WhatsApp Siap Dikirim'
                      : 'WhatsApp Message Template Ready'}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {lang === 'id'
                      ? 'Klik tombol di bawah untuk langsung menghubungi CS (+62 857-4314-7338) dengan teks pesanan otomatis, melakukan pembayaran, lalu masuk antrean setup aplikasi.'
                      : 'Click below to message our CS team (+62 857-4314-7338) with your pre-filled order summary, complete payment, and enter the setup queue.'}
                  </p>
                </div>
              </div>

              <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {buildOrderSummary()}
              </pre>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 px-5 py-4 sm:px-6 border-t border-slate-100 bg-slate-50/70 shrink-0">
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer"
              >
                <Copy className="w-4 h-4 shrink-0" />
                <span>
                  {copied
                    ? lang === 'id'
                      ? 'Tersalin'
                      : 'Copied'
                    : lang === 'id'
                      ? 'Salin Teks'
                      : 'Copy Message'}
                </span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{lang === 'id' ? 'Kirim ke WhatsApp CS' : 'Send via WhatsApp CS'}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
