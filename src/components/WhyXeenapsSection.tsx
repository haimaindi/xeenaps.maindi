import type { LanguageMode } from '../types/landing';

interface WhyXeenapsSectionProps {
  lang: LanguageMode;
}

export function WhyXeenapsSection({ lang }: WhyXeenapsSectionProps) {
  return (
    <section id="why-xeenaps" className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Honest Comparison: Fragmented Free Tools vs Integrated Xeenaps */}
        <div className="space-y-8">
          <div className="max-w-4xl space-y-2.5">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id'
                ? 'Jujur Saja, Tools Gratis Itu Mahal di Waktu'
                : 'Honest Comparison · Why Separate Free Tools Fall Short'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 leading-snug text-balance">
              {lang === 'id'
                ? 'Aplikasi lain memang bagus. Masalahnya, Anda yang capek memakai dan menyambungkannya.'
                : 'Other apps work well on their own. The problem is you get exhausted using and connecting them.'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              {lang === 'id'
                ? 'Menggabungkan G*ogle Drive, Zot*ro, Mend*ley, Notebo*kLM, Cha*GPT, Gem*ni, Cla*de, dan Not*on memang Rp 0 di awal. Tapi waktu Anda habis untuk upload ulang materi, copy-paste antar tab, mentok limit AI, dan mencari file atau link yang tercecer.'
                : 'Combining G*ogle Drive, Zot*ro, Mend*ley, Notebo*kLM, Cha*GPT, Gem*ni, Cla*de, and Not*on costs $0 upfront, yet eats your hours with repeated uploads, tab switching, AI limits, and scattered files or links.'}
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
                      ? 'Upload ulang berkali-kali: simpan file atau link di GDr*ve, sitasi di Zot*ro/Mend*ley, pindah ke Notebo*kLM, lalu copy-paste ke Cha*GPT dan Not*on.'
                      : 'Endless re-uploads: store files or links in GDr*ve, cite in Zot*ro/Mend*ley, move to Notebo*kLM, then copy-paste into Cha*GPT and Not*on.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-slate-400 shrink-0">02.</span>
                  <span>
                    {lang === 'id'
                      ? 'Mentok kuota saat deadline: Zot*ro gratis terbatas 300 MB, sementara akun AI gratis cepat habis batas pesan dan upload hariannya.'
                      : 'Caps hit during deadlines: free Zot*ro stops at 300 MB while free AI tiers quickly hit daily message and upload caps.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-slate-400 shrink-0">03.</span>
                  <span>
                    {lang === 'id'
                      ? 'Susah dicari & dipakai ulang: catatan, soal, jadwal mengajar, dan portofolio tercecer sehingga harus menyusun lagi dari nol.'
                      : 'Hard to find and reuse: notes, quizzes, teaching logs, and portfolios sit apart, forcing you to rebuild from scratch.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-slate-400 shrink-0">04.</span>
                  <span>
                    {lang === 'id'
                      ? 'Data berisiko bercampur atau hilang: file riset tercampur file pribadi, atau rawan hilang jika akun kampus nonaktif.'
                      : 'Mixed or at-risk files: academic work mixes with personal files or risks loss if a campus email expires.'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Integrated Xeenaps Way */}
            <div className="bg-white border-2 border-sky-900 rounded-2xl p-6 sm:p-7 space-y-4 shadow-sm">
              <div className="space-y-1 border-b border-slate-100 pb-4">
                <p className="text-xs font-semibold text-sky-900">
                  {lang === 'id'
                    ? 'Cara Xeenaps · Simpel, Tertata & Terhubung'
                    : 'The Xeenaps Way · Simple, Organized & Connected'}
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
                      ? 'Simpan referensi sekali, langsung jadi bahan belajar: hampir semua jenis file maupun link otomatis siap diolah menjadi MindMap, Visual, Audio/Video, PPT, Soal, dan Spaced Repetition.'
                      : 'Save any reference once for instant study tools: almost any file format or link turns cleanly into MindMaps, Visuals, Audio/Video, PPTs, Quizzes, and Spaced Repetition.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-sky-900 shrink-0">02.</span>
                  <span>
                    {lang === 'id'
                      ? 'Kapasitas lega 2.250 MB + baca tautan GDr*ve: 7,5x lebih besar dari Zot*ro gratis, dan link GDr*ve langsung terbaca tanpa memakan kuota upload.'
                      : '2,250 MB storage + direct GDr*ve links: 7.5x larger than free Zot*ro, plus read any GDr*ve link without consuming upload quota.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-sky-900 shrink-0">03.</span>
                  <span>
                    {lang === 'id'
                      ? 'Tersimpan rapi, mudah dicari & dipakai ulang: pencarian PICO/PEO/SPIDER dan screening ala Ray*an terhubung langsung hingga mengajar dan Auto-CV.'
                      : 'Organized, searchable & reusable: PICO/PEO/SPIDER search and Ray*an-style screening connect cleanly through teaching logs and Auto-CV.'}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-sky-900 shrink-0">04.</span>
                  <span>
                    {lang === 'id'
                      ? 'Privat & bisa di-install di semua perangkat: database terpisah, bisa dibuka di browser atau di-install di Desktop, Laptop, Tablet, dan Smartphone.'
                      : 'Private & installable everywhere: isolated database, usable in browser or installable on Desktop, Laptop, Tablet, and Smartphone.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 6 Core Advantages */}
        <div className="space-y-7">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold text-sky-900">
              {lang === 'id'
                ? 'Keunggulan Utama · Kepemilikan, Kapasitas & Fleksibilitas'
                : 'Core Advantages · Ownership, Capacity & Flexibility'}
            </p>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
              {lang === 'id'
                ? 'Dibuat supaya Anda fokus belajar, meneliti, dan mengajar, bukan pusing bayar langganan tiap bulan.'
                : 'Built so you can focus on learning, research, and teaching without monthly subscription headaches.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">01.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id' ? 'Sekali Bayar, Aplikasi Jadi Milik Anda' : 'Pay Once, Keep Your App'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Tanpa tagihan berulang tiap bulan untuk memakai aplikasi. Bayar sekali di awal, dan aplikasi pribadi siap digunakan jangka panjang tanpa takut akses terkunci sewa.'
                  : 'Zero recurring monthly bills to keep your app open. Pay once upfront and use your private workspace long-term without subscription lock-in.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">02.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'Kapasitas Super Lega'
                  : 'Super Generous Storage Capacity'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Storage awal 2.250 MB (±1.100-1.500+ PDF) plus baca referensi langsung dari tautan GDr*ve mana pun tanpa upload ke sistem. Butuh ruang ekstra? Ada Add-On Extra Storage sekali bayar.'
                  : '2,250 MB starting space (~1,100-1,500+ PDFs) plus direct GDr*ve link reading without using upload quota. Need more? Add Extra Storage once.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">03.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'AI Terintegrasi & Extra AI Usage Sekali Bayar'
                  : 'Built-In AI & One-Time Extra AI Usage'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'AI langsung mengolah materi menjadi MindMap, Audio/Video, PPT, Soal, dan Brainstorming. Butuh kapasitas lebih besar? Order Add-On Extra AI Usage sekali bayar untuk menaikkan batasnya.'
                  : 'AI transforms materials into MindMaps, Audio/Video, PPTs, Quizzes, and Brainstorming. Need more capacity? Order Extra AI Usage once to raise limits.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">04.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'Satu Pengguna, Satu Aplikasi Pribadi'
                  : 'One User, One Isolated Private App'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Setiap pembeli mendapat aplikasi terpisah dengan database dan penyimpanan sendiri. Data tersusun rapi, aman dari risiko tercampur, dan tetap milik Anda meski pindah instansi.'
                  : 'Every buyer gets a separate app with isolated database and storage. Work stays organized, private, and safe across graduation or job changes.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">05.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'Bisa Di-install di Semua Perangkat'
                  : 'Installable Across All Devices'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Buka atau install langsung di Desktop, Laptop, Tablet, hingga Smartphone layaknya aplikasi ringan. Kerja mendalam di layar besar lalu lanjutkan saat di kelas atau perjalanan dengan sinkronisasi otomatis.'
                  : 'Open or install on Desktop, Laptop, Tablet, and Smartphone like a lightweight native app. Work deeply on large screens and continue in class or transit with automatic sync.'}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
              <p className="text-xs font-mono font-semibold text-sky-900">06.</p>
              <h3 className="text-base font-bold text-slate-900 leading-snug">
                {lang === 'id'
                  ? 'Bukan Cuma PDF: Simpan Hampir Semua File & Link'
                  : 'Beyond PDFs: Store Almost Any File & Link'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'id'
                  ? 'Materi belajar, riset, dan mengajar tidak melulu PDF. Simpan slide presentasi, dokumen Word, tabel data, gambar, audio/video, hingga link artikel dan GDr*ve dalam satu koleksi rapi yang mudah dicari kapan saja.'
                  : 'Real study, research, and teaching are multimodal. Store slides, Word docs, spreadsheets, images, audio/video, plus web articles and GDr*ve links in one searchable library ready to reuse anytime.'}
              </p>
            </div>
          </div>

          {/* Section Bridge */}
          <p className="text-sm font-medium text-slate-600">
            {lang === 'id'
              ? 'Lalu, modul apa saja yang otomatis saling menyambungkan data Anda dari awal belajar hingga karier akademik? Lihat alurnya di bawah.'
              : 'Curious how your data connects automatically from initial study to academic career? Explore the 3-stage workflow below.'}{' '}
            <a href="#modules" className="text-sky-900 font-semibold hover:underline">
              {lang === 'id' ? 'Lihat 11 modul terhubung' : 'Explore 11 connected modules'}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
