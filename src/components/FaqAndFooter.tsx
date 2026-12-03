import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { LanguageMode } from '../types/landing';
import { BrandLogoImage } from './BrandLogoImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FaqAndFooterProps {
  lang: LanguageMode;
  xeenapsLogoUrl: string;
  maindiLogoUrl: string;
  onOpenAppTour: () => void;
}

interface FaqEntry {
  qId: string;
  qEn: string;
  aId: string;
  aEn: string;
}

const FAQS: FaqEntry[] = [
  {
    qId: 'Apa yang saya terima saat membeli Xeenaps?',
    qEn: 'What do I receive when purchasing Xeenaps?',
    aId: 'Anda menerima satu aplikasi pribadi yang sudah jadi dan siap langsung digunakan. Semua sudah disiapkan oleh tim kami hingga Anda tinggal login dan langsung bekerja.',
    aEn: 'You receive a complete, ready-to-use personal application. Everything is prepared by our team so you can simply sign in and start working.',
  },
  {
    qId: 'Mengapa saya perlu membuat akun email baru untuk aplikasi ini?',
    qEn: 'Why do I need a dedicated new email account for this app?',
    aId: 'Karena Xeenaps menerapkan sistem satu user satu aplikasi dengan database dan penyimpanan pribadi masing-masing. Menggunakan email khusus (dibuat sendiri atau dibuatkan tim kami) memastikan data Anda terpisah total dari data pengguna lain dan memudahkan proses maintenance bila diperlukan.',
    aEn: 'Because Xeenaps gives every buyer a private app with its own separate database and storage. Using a dedicated email (created by you or our team) keeps your data completely isolated and makes maintenance straightforward.',
  },
  {
    qId: 'Bagaimana jika kapasitas penyimpanan atau batas pemakaian AI saya habis?',
    qEn: 'What happens if my storage space or AI usage limit runs out?',
    aId: 'Anda tidak perlu membayar langganan bulanan. Cukup beli Add-On Extra Storage atau Add-On Extra AI Key seharga Rp 150.000 ($15) sekali bayar per upgrade kapan pun limit Anda penuh—sehingga kapasitas dan pemakaian AI terasa seperti tanpa batas.',
    aEn: 'You never have to pay a monthly subscription. Simply purchase the one-time Extra Storage or Extra AI Key Add-On at Rp 150,000 ($15) per upgrade whenever needed—giving you virtually unlimited space and extended AI usage.',
  },
  {
    qId: 'Apa keuntungan Xeenaps Priority dan bagaimana biaya maintenance-nya?',
    qEn: 'What are the benefits of Xeenaps Priority and how does maintenance work?',
    aId: 'Dengan berlangganan opsional Xeenaps Priority Rp 25.000/bulan ($3/bln), Anda mendapat Prioritas Maintenance, Free Konsultasi, dan Diskon 10% untuk semua Add-On. Biaya maintenance di luar itu menyesuaikan tingkat kesulitan—namun jika kendala terjadi karena kesalahan developer, perbaikannya 100% gratis.',
    aEn: 'With optional Xeenaps Priority at Rp 25,000/mo ($3/mo), you receive Priority Maintenance, Free Consultation, and a 10% discount on all Add-Ons. Standard maintenance fees depend on complexity—however, if an issue is caused by a developer error, it is 100% free.',
  },
  {
    qId: 'Apakah bisa naik paket dari Basic ke Plus atau Pro di kemudian hari?',
    qEn: 'Can I upgrade from Basic to Plus or Pro later on?',
    aId: 'Bisa. Perpindahan dari Basic ke Plus, Plus ke Pro, maupun Basic ke Pro dikenakan biaya selisih harga paket ditambah Rp 150.000 ($15). Member Xeenaps Priority mendapat diskon 10% untuk biaya ini.',
    aEn: 'Yes. Upgrading from Basic to Plus, Plus to Pro, or Basic to Pro simply costs the tier price difference plus Rp 150,000 ($15). Xeenaps Priority members receive 10% off this upgrade fee.',
  },
];

export function FaqAndFooter({
  lang,
  xeenapsLogoUrl,
  maindiLogoUrl,
  onOpenAppTour,
}: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const footerWaHref = `https://wa.me/6285743147338?text=${encodeURIComponent(
    lang === 'id'
      ? 'Halo CS Xeenaps by Maindi, saya ingin bertanya tentang aplikasi Xeenaps.'
      : 'Hello Xeenaps by Maindi CS, I have a question about the Xeenaps app.',
  )}`;

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 text-center">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id' ? 'Pertanyaan Umum' : 'Frequently Asked Questions'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900">
              {lang === 'id'
                ? 'Kepemilikan, Add-On & Pemeliharaan'
                : 'Ownership, Add-Ons & Maintenance'}
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white overflow-hidden">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.qEn}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-14 px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                      {lang === 'id' ? item.qId : item.qEn}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-sky-900' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                      {lang === 'id' ? item.aId : item.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quiet Footer with Dynamic Maindi & Xeenaps Logos */}
      <footer className="bg-slate-50 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <BrandLogoImage
                  src={xeenapsLogoUrl}
                  alt="Xeenaps"
                  brand="xeenaps"
                  sizeClassName="h-8 w-auto"
                />
                <p className="text-xs text-slate-500">Smart Personal Learning Platform</p>
              </div>

              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>

              <div className="flex items-center gap-2">
                <BrandLogoImage
                  src={maindiLogoUrl}
                  alt="Maindi Logo"
                  brand="maindi"
                  sizeClassName="w-7 h-7"
                />
                <div>
                  <p className="text-sm font-bold text-slate-800">Maindi</p>
                  <p className="text-xs text-slate-500">
                    {lang === 'id' ? 'Produk Resmi dari Maindi' : 'A Product by Maindi'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600">
              <a href="#why-xeenaps" className="hover:text-sky-900 transition-colors">
                {lang === 'id' ? 'Keunggulan' : 'Overview'}
              </a>
              <a href="#modules" className="hover:text-sky-900 transition-colors">
                {lang === 'id' ? 'Fitur' : 'Features'}
              </a>
              <a href="#pricing" className="hover:text-sky-900 transition-colors">
                {lang === 'id' ? 'Harga' : 'Pricing'}
              </a>
              <button
                type="button"
                onClick={onOpenAppTour}
                className="text-sky-900 font-semibold hover:underline cursor-pointer"
              >
                App Tour
              </button>
              <a
                href={footerWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold hover:text-emerald-800"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>CS +62 857-4314-7338</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} Xeenaps by Maindi.{' '}
              {lang === 'id' ? 'Semua hak cipta dilindungi.' : 'All rights reserved.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 font-mono">
              <span>xeenaps.maindi.com</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
