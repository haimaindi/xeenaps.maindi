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
      'Pengisian metadata otomatis (Autofill), pembelajaran aktif dengan berbagai mode Spaced Repetition, terintegrasi AI untuk membuat Peta Pikiran (MindMap), Visual, Audio & Video belajar, Penampil Dokumen Interaktif, Pembuatan Soal, Presentasi (PPT), Catatan, Konsultasi AI, dan Pencarian Metadata Pintar.',
    summaryEn:
      'Automatic reference autofill, Active Learning with multiple Spaced Repetition modes, AI-generated MindMaps, Visuals, Audio & Video, Interactive Document Viewer, Question & PPT creation, Notes, AI Consultation, and Smart Search Metadata.',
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
  const [filter, setFilter] = useState<ModuleFilter>('all');

  const filteredModules =
    filter === 'all' ? MODULES : MODULES.filter((item) => item.tier === filter);

  return (
    <section id="modules" className="py-14 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id'
                ? 'Alur Kerja Terhubung · Bukan Sekadar Fitur Terpisah'
                : 'Connected Academic Pipeline · Far Beyond Isolated Tools'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
              {lang === 'id'
                ? 'Semua yang Anda butuhkan untuk belajar, meneliti, mengajar, dan berkarya, saling tersambung otomatis.'
                : 'Everything you need to study, research, teach, and build your academic career, automatically connected.'}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === 'id'
                ? 'Cocok untuk mahasiswa, dosen, peneliti, dan pembelajar aktif yang ingin cara kerja lebih pintar tanpa mengulang input data di banyak aplikasi.'
                : 'Built for students, lecturers, researchers, and active learners who want a smarter workflow without re-entering data across multiple apps.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Filter Paket Fitur' : 'Filter Feature Tier'}
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-11 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'id' ? 'Semua Fitur' : 'All Features'}
            </button>
            <button
              type="button"
              onClick={() => setFilter('basic')}
              className={`min-h-11 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'basic'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Basic
            </button>
            <button
              type="button"
              onClick={() => setFilter('plus')}
              className={`min-h-11 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'plus'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Plus
            </button>
            <button
              type="button"
              onClick={() => setFilter('pro')}
              className={`min-h-11 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === 'pro'
                  ? 'bg-white text-sky-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Pro
            </button>
          </div>
        </div>

        {/* 3-Stage Value Pipeline Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1">
            <p className="text-xs font-mono font-semibold text-sky-900">
              {lang === 'id' ? 'Tahap 01 · Basic, Plus & Pro' : 'Stage 01 · Basic, Plus & Pro'}
            </p>
            <h3 className="text-sm font-bold text-slate-900">
              {lang === 'id' ? 'Temukan & Kuasai Materi' : 'Discover & Master Material'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Cari jurnal PICO/PEO/SPIDER, simpan di Smart Library, lalu ubah menjadi MindMap, Audio/Video, PPT, Soal, dan Spaced Repetition.'
                : 'Find papers via PICO/PEO/SPIDER, save to Smart Library, and turn them into MindMaps, Audio/Video, PPTs, Quizzes, and Spaced Repetition.'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1">
            <p className="text-xs font-mono font-semibold text-sky-900">
              {lang === 'id' ? 'Tahap 02 · Plus & Pro' : 'Stage 02 · Plus & Pro'}
            </p>
            <h3 className="text-sm font-bold text-slate-900">
              {lang === 'id' ? 'Riset & Publikasi Sistematis' : 'Systematic Research & Publishing'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Saring literatur ala Ray*an, temukan research gap lewat AI Brainstorming, kelola log riset, hingga arsip publikasi & LoA.'
                : 'Screen papers Ray*an-style, uncover research gaps with AI Brainstorming, and track research logs alongside publication LoAs.'}
            </p>
          </div>

          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 space-y-1">
            <p className="text-xs font-mono font-semibold text-sky-900">
              {lang === 'id' ? 'Tahap 03 · Eksklusif Pro' : 'Stage 03 · Pro Exclusive'}
            </p>
            <h3 className="text-sm font-bold text-slate-900">
              {lang === 'id'
                ? 'Mengajar, Bank Soal & CV Otomatis'
                : 'Teaching, Exam Bank & Auto-CV'}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Fitur karier akademik yang tidak ada di tools gratis: kalender & laporan mengajar, bank soal ujian, rekam aktivitas, dan CV siap cetak.'
                : 'Career tools unavailable in free stacks: class calendars & workload reports, exam banks, activity records, and instant CVs.'}
            </p>
          </div>
        </div>

        {/* Clean Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredModules.map((mod) => (
            <article
              key={mod.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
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

        {/* App Tour Callout */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'id'
                ? 'Ingin merasakan langsung tampilan & cara kerja Xeenaps?'
                : 'Want to try the Xeenaps interface and workflow yourself?'}
            </h3>
            <p className="text-sm text-slate-600">
              {lang === 'id'
                ? 'Coba App Tour interaktif secara langsung tanpa harus mendaftar akun.'
                : 'Explore our interactive App Tour right away with zero registration.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAppTour}
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 rounded-xl bg-sky-900 hover:bg-sky-950 text-white text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{lang === 'id' ? 'Buka App Tour' : 'Launch App Tour'}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
