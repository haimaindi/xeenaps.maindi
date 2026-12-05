import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { LanguageMode, ModuleFilter, ModuleItem } from '../types/landing';

interface ModulesSectionProps {
  lang: LanguageMode;
  onOpenAppTour: () => void;
}

const MODULES: ModuleItem[] = [
  {
    id: 'smart-library',
    tier: 'basic',
    nameId: 'Smart Library (Lebih Pintar dari Zot*ro / Mend*ley)',
    nameEn: 'Smart Library (Smarter than Zot*ro / Mend*ley)',
    summaryId:
      'Mendukung hampir semua jenis file dan link referensi, lengkap dengan pengisian metadata otomatis (Autofill), pembelajaran aktif berbagai mode Spaced Repetition, terintegrasi AI untuk membuat MindMap, Visual, Audio & Video belajar, Penampil Dokumen Interaktif, Pembuatan Soal, Presentasi (PPT), Catatan, Konsultasi AI, dan Pencarian Metadata Pintar.',
    summaryEn:
      'Supports almost any file format and reference link, complete with automatic metadata Autofill, Active Learning with multiple Spaced Repetition modes, AI-generated MindMaps, Visuals, Audio & Video, Interactive Document Viewer, Question & PPT creation, Notes, AI Consultation, and Smart Search Metadata.',
    highlightId: 'Tersedia di Basic, Plus & Pro',
    highlightEn: 'Included in Basic, Plus & Pro',
  },
  {
    id: 'find-literature',
    tier: 'basic',
    nameId: 'Pencarian Literatur (Umum, PICO, PEO & SPIDER)',
    nameEn: 'Find Literature (General, PICO, PEO & SPIDER)',
    summaryId:
      'Akses pencarian literatur kredibel langsung di dalam aplikasi untuk menemukan berbagai jurnal akses terbuka (open access) dengan jauh lebih mudah dalam mode Umum, PICO, PEO, maupun SPIDER.',
    summaryEn:
      'Search credible literature directly inside the app to discover open-access papers effortlessly using General, PICO, PEO, and SPIDER modes.',
    highlightId: 'Tersedia di Basic, Plus & Pro',
    highlightEn: 'Included in Basic, Plus & Pro',
  },
  {
    id: 'dashboard-folders-notebook',
    tier: 'basic',
    nameId: 'Beranda Ringkas, Folder & Buku Catatan',
    nameEn: 'Dashboard, Folders & Notebook',
    summaryId:
      'Ringkasan progres belajar harian, penataan koleksi ke dalam folder yang rapi, serta buku catatan digital yang terhubung langsung ke referensi Anda.',
    summaryEn:
      'Daily study progress overview, structured folder organization, and a digital Notebook connected directly to your references.',
    highlightId: 'Tersedia di Basic, Plus & Pro',
    highlightEn: 'Included in Basic, Plus & Pro',
  },
  {
    id: 'literature-review',
    tier: 'plus',
    nameId: 'Tinjauan Literatur ala Ray*an',
    nameEn: 'Ray*an-Style Literature Review',
    summaryId:
      'Proses penyaringan dan tinjauan literatur sistematis ala Ray*an yang cepat dan terstruktur langsung di dalam aplikasi Anda sendiri.',
    summaryEn:
      'Fast, structured systematic literature screening and review workflow inspired by Ray*an right inside your personal app.',
    highlightId: 'Tersedia di Plus & Pro',
    highlightEn: 'Included in Plus & Pro',
  },
  {
    id: 'brainstorming',
    tier: 'plus',
    nameId: 'Brainstorming Ide Riset Berbantuan AI',
    nameEn: 'AI-Assisted Brainstorming for Research Idea',
    summaryId:
      'Gali, validasi, dan susun ide penelitian baru secara terarah dengan bantuan asisten AI sebelum mulai menulis proposal atau artikel ilmiah.',
    summaryEn:
      'Explore, refine, and structure fresh research ideas with AI-assisted brainstorming before drafting your proposal or paper.',
    highlightId: 'Tersedia di Plus & Pro',
    highlightEn: 'Included in Plus & Pro',
  },
  {
    id: 'research-management',
    tier: 'plus',
    nameId: 'Manajemen Data Riset',
    nameEn: 'Research Data Management',
    summaryId:
      'Kelola seluruh catatan riset, jadwal kerja penelitian, progres eksperimen, hingga pengumpulan data pendukung secara rapi dan terpusat.',
    summaryEn:
      'Organize research notes, project timelines, experimental logs, and supporting research data in one structured space.',
    highlightId: 'Tersedia di Plus & Pro',
    highlightEn: 'Included in Plus & Pro',
  },
  {
    id: 'publication-data',
    tier: 'plus',
    nameId: 'Manajemen Data Publikasi',
    nameEn: 'Publication Data',
    summaryId:
      'Catat dan kelola riwayat naskah serta publikasi ilmiah Anda lengkap dengan daftar sitasi dan arsip dokumen penerimaan naskah.',
    summaryEn:
      'Track your scientific manuscripts and published papers cleanly alongside citations and acceptance document archives.',
    highlightId: 'Tersedia di Plus & Pro',
    highlightEn: 'Included in Plus & Pro',
  },
  {
    id: 'teaching-management',
    tier: 'pro',
    nameId: 'Manajemen Pengajaran Lengkap',
    nameEn: 'Comprehensive Teaching Management',
    summaryId:
      'Pengelolaan kegiatan mengajar secara menyeluruh mulai dari kalender kelas, materi pertemuan, catatan perkuliahan, hingga rekap laporan mengajar.',
    summaryEn:
      'Complete teaching management covering class calendars, lecture materials, session logs, and ready-to-use teaching workload reports.',
    highlightId: 'Khusus Pro',
    highlightEn: 'Pro Exclusive',
  },
  {
    id: 'question-bank',
    tier: 'pro',
    nameId: 'Bank Soal & Mode Latihan Ujian',
    nameEn: 'Question Bank & Focused Exam Mode',
    summaryId:
      'Buat dan simpan bank soal berkualitas langsung dari materi Anda, lengkap dengan mode latihan soal yang fokus dan terstruktur.',
    summaryEn:
      'Build and organize high-quality question banks directly from your study materials, complete with focused practice exam mode.',
    highlightId: 'Khusus Pro',
    highlightEn: 'Pro Exclusive',
  },
  {
    id: 'activities-record',
    tier: 'pro',
    nameId: 'Rekam Aktivitas Akademik (Publikasi, Hibah, Seminar, Penghargaan)',
    nameEn: 'Activities Record (Publications, Grants, Seminars, Awards)',
    summaryId:
      'Rekam seluruh riwayat aktivitas akademik seperti publikasi, hibah penelitian, seminar, sertifikat penghargaan, dan pengabdian dalam satu arsip rapi.',
    summaryEn:
      'Record your full academic portfolio including publications, grants, seminars, awardee milestones, and certificates.',
    highlightId: 'Khusus Pro',
    highlightEn: 'Pro Exclusive',
  },
  {
    id: 'cv-generator',
    tier: 'pro',
    nameId: 'Pembuat CV Otomatis',
    nameEn: 'Automated CV Generator',
    summaryId:
      'Buat CV akademik maupun profesional secara instan dengan pilihan tata letak siap cetak yang tersambung langsung dengan data profil dan aktivitas Anda.',
    summaryEn:
      'Generate print-ready academic and professional CVs instantly, synced automatically with your profile and recorded activities.',
    highlightId: 'Khusus Pro',
    highlightEn: 'Pro Exclusive',
  },
];

export function ModulesSection({ lang, onOpenAppTour }: ModulesSectionProps) {
  const [filter, setFilter] = useState<ModuleFilter>('basic');

  const filteredModules =
    filter === 'all' ? MODULES : MODULES.filter((item) => item.tier === filter);

  return (
    <section id="modules" className="py-14 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Clean Vertical Header */}
        <div className="max-w-4xl space-y-2.5">
          <p className="text-xs font-semibold text-sky-900">
            {lang === 'id'
              ? 'Kerja Sekali, Kepakai Berkali-Kali'
              : 'Work Once, Reuse Everywhere'}
          </p>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 leading-snug text-balance">
            {lang === 'id'
              ? 'Tidak perlu lagi mengetik ulang data yang sama dari tahap belajar sampai bikin CV.'
              : 'Stop re-entering the same academic data from early study to your final CV.'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            {lang === 'id'
              ? 'Semua fitur dari aplikasi terpisah disatukan di sini secara simpel. Setiap referensi, catatan riset, hingga jadwal mengajar tersimpan rapi, mudah dicari lagi, dan siap dimanfaatkan ulang.'
              : 'Tools usually split across apps come together cleanly here. Every reference, research note, and teaching log stays organized, searchable, and ready to reuse.'}
          </p>
        </div>

        {/* 3 Interactive Stage Selector Cards (Full Picture Without Cognitive Overload) */}
        <div
          role="tablist"
          aria-label={lang === 'id' ? 'Tahap Alur Kerja Xeenaps' : 'Xeenaps Workflow Stages'}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'basic'}
            onClick={() => setFilter('basic')}
            className={`text-left rounded-2xl border p-5 space-y-2 transition-all cursor-pointer ${
              filter === 'basic'
                ? 'border-sky-900 bg-sky-50/70 ring-1 ring-sky-900 shadow-xs'
                : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-sky-900">
                {lang === 'id' ? 'Tahap 01 · Basic (3 Modul)' : 'Stage 01 · Basic (3 Modules)'}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {filter === 'basic' ? (lang === 'id' ? 'Aktif' : 'Active') : '->'}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'id' ? 'Temukan & Kuasai Materi' : 'Discover & Master Material'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Smart Library (multi-file & link), Pencarian PICO/PEO/SPIDER, MindMap, Audio/Video, PPT, Soal & Spaced Repetition.'
                : 'Smart Library (multi-file & links), PICO/PEO/SPIDER search, MindMaps, Audio/Video, PPTs, Quizzes & Spaced Repetition.'}
            </p>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'plus'}
            onClick={() => setFilter('plus')}
            className={`text-left rounded-2xl border p-5 space-y-2 transition-all cursor-pointer ${
              filter === 'plus'
                ? 'border-sky-900 bg-sky-50/70 ring-1 ring-sky-900 shadow-xs'
                : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-sky-900">
                {lang === 'id' ? 'Tahap 02 · Plus (4 Modul)' : 'Stage 02 · Plus (4 Modules)'}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {filter === 'plus' ? (lang === 'id' ? 'Aktif' : 'Active') : '->'}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'id' ? 'Riset & Publikasi Sistematis' : 'Systematic Research & Publishing'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Tinjauan ala Ray*an, AI Brainstorming Ide Riset, Manajemen Data Riset & Arsip Publikasi.'
                : 'Ray*an-style screening, AI Research Brainstorming, Research Data Logs & Publication Archives.'}
            </p>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={filter === 'pro'}
            onClick={() => setFilter('pro')}
            className={`text-left rounded-2xl border p-5 space-y-2 transition-all cursor-pointer ${
              filter === 'pro'
                ? 'border-sky-900 bg-sky-50/70 ring-1 ring-sky-900 shadow-xs'
                : 'border-slate-200 bg-sky-50/30 hover:border-sky-300 hover:bg-sky-50/50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-sky-900">
                {lang === 'id' ? 'Tahap 03 · Pro (4 Modul)' : 'Stage 03 · Pro (4 Modules)'}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {filter === 'pro' ? (lang === 'id' ? 'Aktif' : 'Active') : '->'}
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'id' ? 'Mengajar, Bank Soal & Auto-CV' : 'Teaching, Exam Bank & Auto-CV'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Manajemen Mengajar Lengkap, Bank Soal & Latihan Ujian, Rekam Aktivitas & CV Otomatis.'
                : 'Teaching Management, Question Bank & Exam Mode, Activities Record & Automated CV Generator.'}
            </p>
          </button>
        </div>

        {/* Filter Bar + Show All Option */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold text-slate-500">
            {filter === 'all'
              ? lang === 'id'
                ? 'Menampilkan seluruh 11 modul Xeenaps:'
                : 'Showing all 11 Xeenaps modules:'
              : filter === 'basic'
                ? lang === 'id'
                  ? 'Detail Tahap 01 (Paket Basic, Plus & Pro):'
                  : 'Stage 01 Details (Included in Basic, Plus & Pro):'
                : filter === 'plus'
                  ? lang === 'id'
                    ? 'Detail Tahap 02 (Paket Plus & Pro):'
                    : 'Stage 02 Details (Included in Plus & Pro):'
                  : lang === 'id'
                    ? 'Detail Tahap 03 (Eksklusif Paket Pro):'
                    : 'Stage 03 Details (Pro Exclusive):'}
          </p>

          <button
            type="button"
            onClick={() => setFilter(filter === 'all' ? 'basic' : 'all')}
            className="min-h-11 px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-sky-900 transition-colors cursor-pointer"
          >
            {filter === 'all'
              ? lang === 'id'
                ? 'Ringkas per Tahap'
                : 'View by Stage'
              : lang === 'id'
                ? 'Lihat Semua 11 Modul Sekaligus'
                : 'Show All 11 Modules'}
          </button>
        </div>

        {/* Focused Module Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            filteredModules.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          } gap-4 sm:gap-5`}
        >
          {filteredModules.map((mod) => (
            <article
              key={mod.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 flex flex-col justify-between gap-3 hover:border-slate-300 transition-colors"
            >
              <div className="space-y-2">
                <p className="text-xs font-semibold text-sky-900">
                  {lang === 'id' ? mod.highlightId : mod.highlightEn}
                </p>
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {lang === 'id' ? mod.nameId : mod.nameEn}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lang === 'id' ? mod.summaryId : mod.summaryEn}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* App Tour Callout + Bridge to ROI */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'id'
                ? 'Ingin merasakan langsung tampilan & cara kerja Xeenaps?'
                : 'Want to try the Xeenaps interface and workflow yourself?'}
            </h3>
            <p className="text-sm text-slate-600">
              {lang === 'id'
                ? 'Coba App Tour interaktif langsung tanpa daftar akun, atau cek berapa jam dan biaya yang Anda hemat di bawah.'
                : 'Explore our interactive App Tour with zero registration, or calculate your time and cost savings below.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#roi-calculator"
              className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold whitespace-nowrap transition-colors"
            >
              {lang === 'id' ? 'Hitung ROI Anda' : 'Calculate ROI'}
            </a>
            <button
              type="button"
              onClick={onOpenAppTour}
              className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold whitespace-nowrap cursor-pointer transition-colors"
            >
              <span>{lang === 'id' ? 'Buka App Tour' : 'Launch App Tour'}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
