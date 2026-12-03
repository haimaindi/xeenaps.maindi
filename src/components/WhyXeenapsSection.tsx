import type { LanguageMode } from '../types/landing';

interface WhyXeenapsSectionProps {
  lang: LanguageMode;
}

export function WhyXeenapsSection({ lang }: WhyXeenapsSectionProps) {
  return (
    <section id="why-xeenaps" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Honest Comparison: Fragmented Free Tools vs Integrated Xeenaps */}
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id'
                ? 'Mengapa Tidak Pakai Tools Gratis Saja?'
                : 'Why Not Just Piece Together Free Tools?'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
              {lang === 'id'
                ? 'G*ogle Drive, Zot*ro, Mend*ley, Notebo*kLM, Cha*GPT, Gem*ni, Cla*de, dan Not*on memang hebat. Masalahnya, mereka tidak saling berbicara.'
                : 'G*ogle Drive, Zot*ro, Mend*ley, Notebo*kLM, Cha*GPT, Gem*ni, Cla*de, and Not*on are great on their own. The problem is they never talk to each other.'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'id'
                ? 'Menggabungkan banyak aplikasi gratis memang Rp 0 di awal, tetapi Anda membayarnya dengan jam kerja yang habis untuk upload ulang PDF, copy-paste antar-tab, limit harian saat deadline, serta data riset dan pengajaran yang tercecer.'
                : 'Piecing together free apps costs $0 upfront, but you pay for it in hours lost re-uploading PDFs, copy-pasting across tabs, hitting daily free limits during deadlines, and scattered research or teaching records.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Old Fragmented Way */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="space-y-1 border-b border-slate-100 pb-4">
                <p className="text-xs font-semibold text-slate-500">
                  {lang === 'id'
                    ? 'Cara Lama · Terpecah di Banyak Tab'
                    : 'The Old Way · Split Across Many Tabs'}
                </p>
                <h3 className="text-lg font-bold text-slate-900">
                  {lang === 'id'
                    ? 'Kombinasi 6+ Tools Gratis Terpisah'
                    : 'Stacking 6+ Disconnected Free Tools'}
                </h3>
              </div>

              <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-slate-400 shrink-0">01.</span>
                  <span>
                    {lang === 'id'
                      ? 'Harus download PDF lalu upload ulang berkali-kali: simpan di GDr*ve, rapikan sitasi di Zot*ro/Mend*ley, upload ke Notebo*kLM, lalu copy-paste ke Cha*GPT, Gem*ni, Cla*de, dan Not*on.'
                      : 'Repeatedly download and re-upload PDFs: store in GDr*ve, organize citations in Zot*ro/Mend*ley, upload to Notebo*kLM, then copy-paste into Cha*GPT, Gem*ni, Cla*de, and Not*on.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-slate-400 shrink-0">02.</span>
                  <span>
                    {lang === 'id'
                      ? 'Zot*ro gratis mentok 300 MB (cepat penuh), sedangkan Cha*GPT, Gem*ni, dan Cla*de gratis sering terkena batas upload dan pesan harian saat riset sedang padat.'
                      : 'Free Zot*ro caps out at 300 MB, while free Cha*GPT, Gem*ni, and Cla*de tiers hit tight daily message and upload limits right before deadlines.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-slate-400 shrink-0">03.</span>
                  <span>
                    {lang === 'id'
                      ? 'Tidak ada alur otomatis dari pencarian PICO/PEO/SPIDER, screening ala Ray*an, Spaced Repetition, dan Bank Soal hingga manajemen mengajar dan pembuat CV dari rekam aktivitas.'
                      : 'No built-in connected pipeline from PICO/PEO/SPIDER search, Ray*an-style screening, Spaced Repetition, and Question Banks to teaching management and activity-synced CVs.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-slate-400 shrink-0">04.</span>
                  <span>
                    {lang === 'id'
                      ? 'File akademik bercampur dengan dokumen pribadi di akun utama, atau berisiko hilang jika memakai akun kampus setelah lulus atau pindah instansi.'
                      : 'Academic files mix with personal documents on your main account, or risk deactivation if stored on a university account after graduation.'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Integrated Xeenaps Way */}
            <div className="bg-white border-2 border-sky-900 rounded-2xl p-6 sm:p-7 space-y-4 shadow-sm">
              <div className="space-y-1 border-b border-slate-100 pb-4">
                <p className="text-xs font-semibold text-sky-900">
                  {lang === 'id'
                    ? 'Cara Xeenaps · Satu Ekosistem Terhubung'
                    : 'The Xeenaps Way · One Connected Ecosystem'}
                </p>
                <h3 className="text-lg font-bold text-sky-900">
                  {lang === 'id'
                    ? '1 Aplikasi Pribadi dari Hulu ke Hilir'
                    : '1 Private App from Discovery to Career'}
                </h3>
              </div>

              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-sky-900 shrink-0">01.</span>
                  <span>
                    {lang === 'id'
                      ? 'Input sekali, olah di mana saja: 1 PDF referensi langsung bisa menjadi MindMap, Visual, Audio/Video belajar, PPT, Bank Soal, dan bahan Spaced Repetition.'
                      : 'Enter once, use everywhere: one PDF reference immediately powers MindMaps, Visuals, Audio/Video lessons, PPTs, Question Banks, and Spaced Repetition.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-sky-900 shrink-0">02.</span>
                  <span>
                    {lang === 'id'
                      ? 'Kapasitas awal lega 2.250 MB (±1.100–1.500+ PDF jurnal, 7,5x lebih besar dari Zot*ro gratis) tanpa sewa bulanan, ditambah AI terintegrasi di dalam ruang kerja Anda.'
                      : 'Generous 2,250 MB starting storage (approx. 1,100–1,500+ journal PDFs, 7.5x Zot*ro free) with zero monthly rent, plus built-in AI right inside your workspace.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-sky-900 shrink-0">03.</span>
                  <span>
                    {lang === 'id'
                      ? 'Pipa akademik lengkap: dari pencarian PICO/PEO/SPIDER dan screening ala Ray*an hingga riset, publikasi, jadwal mengajar, rekam aktivitas, dan CV otomatis.'
                      : 'Complete academic pipeline: from PICO/PEO/SPIDER search and Ray*an-style screening to research logs, publications, teaching reports, and automated CVs.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-sky-900 shrink-0">04.</span>
                  <span>
                    {lang === 'id'
                      ? 'Database dan penyimpanan pribadi terpisah total serta fleksibel diakses kapan pun lewat Desktop, Laptop, Tablet, maupun Smartphone tanpa install aplikasi berat.'
                      : 'Fully isolated private database and storage, accessible anytime via browser across Desktop, Laptop, Tablet, and Smartphone with real-time sync.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 5 Core Advantages */}
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id'
                ? 'Keunggulan Utama · Kepemilikan, Kapasitas & Fleksibilitas'
                : 'Core Advantages · Ownership, Capacity & Flexibility'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
              {lang === 'id'
                ? 'Dirancang untuk ketenangan kerja akademik jangka panjang, bukan aplikasi sewaan bulanan.'
                : 'Built for long-term academic peace of mind, not another monthly rental tool.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-sky-900">01.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id' ? 'Sekali Bayar untuk Selamanya' : 'Pay Once, Keep Forever'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Tidak ada tagihan berulang tiap bulan untuk memakai aplikasi. Anda beli sekali, aplikasi pribadi siap langsung digunakan seterusnya tanpa takut akses terkunci.'
                  : 'Zero mandatory recurring bills just to keep your app active. Pay once and retain full access to your personal workspace indefinitely.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-sky-900">02.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'Storage Awal 2.250 MB (±1.100–1.500+ PDF)'
                  : '2,250 MB Initial Storage (~1,100–1,500+ PDFs)'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Lebih dari 7,5x lebih lega dibanding kuota gratis Zot*ro (300 MB). Data teks catatan, soal, jadwal, dan CV hampir tidak memakan kuota. Penuh? Tinggal Add-On Extra Storage sekali bayar.'
                  : 'Over 7.5x larger than free 300 MB Zot*ro storage. Text notes, exams, schedules, and CVs barely use space. When full, expand once with no monthly storage rent.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-sky-900">03.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'AI Terintegrasi Tanpa Langganan AI Bulanan'
                  : 'Built-In AI Without Monthly AI Fees'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Gunakan AI langsung di dalam materi untuk MindMap, Audio/Video, PPT, Soal, dan Brainstorming. Bila kuota AI habis karena riset intensif, cukup beli Add-On Extra AI Key sekali bayar.'
                  : 'Use AI directly inside your library for MindMaps, Audio/Video, PPTs, Quizzes, and Brainstorming. Need more capacity? Extend once with Extra AI Key.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5">
              <p className="text-xs font-mono font-semibold text-sky-900">04.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'Satu Pengguna, Satu Aplikasi Steril'
                  : 'One User, One Isolated Private App'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Setiap pembeli mendapat instansi aplikasi dengan database dan penyimpanan terpisah. Data riset aman dari risiko tercampur dan tetap aman meski Anda lulus atau pindah kampus.'
                  : 'Every buyer receives a dedicated app instance with isolated database and storage, keeping your work separate, private, and safe across institutions.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2.5 md:col-span-2 lg:col-span-2">
              <p className="text-xs font-mono font-semibold text-sky-900">05.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'Akses Fleksibel Kapan Pun & Di Mana Pun (Desktop, Laptop, Tablet & Smartphone)'
                  : 'Flexible Anywhere Access (Desktop, Laptop, Tablet & Smartphone)'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Tidak terikat di satu komputer seperti aplikasi referensi desktop lama. Buka lewat Laptop atau Desktop saat bekerja mendalam (Literature Review, analisis PDF, penyusunan riset dan CV), lalu lanjutkan langsung dari Smartphone atau Tablet saat di kelas, klinik, atau perjalanan untuk latihan soal, Spaced Repetition, dan cek jadwal secara otomatis.'
                  : 'Never locked to a single computer like legacy desktop tools. Work deeply on Desktop or Laptop for Literature Reviews, PDF analysis, and CV drafting, then switch seamlessly to Tablet or Smartphone in class, clinics, or transit for Spaced Repetition, Exam Mode, and schedule checks with automatic sync.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
