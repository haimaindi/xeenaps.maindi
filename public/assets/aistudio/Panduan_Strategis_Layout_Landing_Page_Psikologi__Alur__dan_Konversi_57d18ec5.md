# Panduan Strategis Layout Landing Page: Psikologi, Alur, dan Konversi

*Disusun 5 Desember 2026 sebagai brief untuk Google AI Studio, AI builder lain, atau UI Designer. Berbasis riset Nielsen Norman Group (NN/g), Unbounce, W3C, Google, dan data perilaku konsumen Indonesia 2026.*

## 0. Cara memakai dokumen ini

Dokumen ini bertingkat. Bagian 1 sampai 9 berisi prinsip dan blueprint (kenapa dan apa). Bagian 10 dan 11 adalah versi siap pakai: prompt untuk AI Studio dan brief untuk UI Designer. Bagian 12 dan 13 mengatur pengukuran dan QA.

Jalur tercepat: isi brief di Bagian 3, tempel System Instructions dan master prompt dari Bagian 10, lalu audit hasilnya dengan checklist di Bagian 13.

Catatan jujur: banyak angka konversi yang beredar berasal dari studi vendor, studi kasus tunggal, atau data yang dilaporkan sendiri oleh pengguna. Anggap sebagai hipotesis awal yang harus diuji di traffic Anda sendiri, bukan hukum. Batasan lengkapnya ada di Bagian 14.

## 1. Ringkasan: 10 aturan inti

1. **Satu halaman, satu tujuan, satu aksi utama.** Semua elemen harus mendukung aksi itu.
2. **Tulis sebelum mendesain.** Urutan argumen menentukan layout, bukan sebaliknya.
3. **Cocokkan pesan dengan sumber traffic.** Headline melanjutkan janji iklan, email, atau postingan yang baru saja diklik.
4. **Hero menjawab lima pertanyaan dalam sekitar lima detik:** ini apa, untuk siapa, apa untungnya, kenapa harus percaya, dan langkah berikutnya apa.
5. **Lolos tes heading:** kalau orang hanya membaca semua heading, ceritanya tetap utuh dan meyakinkan.
6. **Urutkan section mengikuti urutan keraguan di kepala audiens**, bukan urutan fitur produk.
7. **Taruh bukti yang spesifik tepat di sebelah klaim dan CTA** yang ingin diperkuat.
8. **Kurangi pilihan:** navigasi minimal, tautan keluar sedikit, form sependek yang masih memenuhi kebutuhan bisnis.
9. **Mobile-first, cepat, dan mudah diketuk.**
10. **Ukur dan uji satu variabel per eksperimen.**

## 2. Fondasi psikologi: apa yang ditunjukkan riset

### 2.1 Perhatian menurun tajam setelah layar pertama

Studi eye-tracking NN/g (2018) menemukan sekitar 57% waktu melihat halaman dihabiskan di atas lipatan layar dan sekitar 74% di dua layar pertama. Pada 2010 angkanya sekitar 80%. Orang kini lebih terbiasa scroll, tetapi pola penurunan tajam setelah layar pertama tidak berubah. NN/g juga mencatat bahwa 100 piksel tepat di atas lipatan dilihat sekitar dua kali lebih banyak daripada 100 piksel tepat di bawahnya, dan bahwa orang scroll ketika ada alasan, yaitu harapan akan nilai di bawah.

Implikasi desain:

- Tugas layar pertama bukan memuat semuanya. Tugasnya memenangkan keputusan “lanjut atau pergi”, sekaligus memberi jalan bertindak bagi yang sudah siap.
- Setiap section di bawahnya harus merebut perhatian lagi lewat heading yang jelas.
- Hindari “ilusi selesai”, yaitu layar pertama yang tampak tuntas sehingga orang tidak sadar ada isi penting di bawah. Biarkan sebagian section berikutnya mengintip dan gunakan kalimat jembatan.

### 2.2 Orang memindai, bukan membaca

NN/g menjelaskan bahwa pola F muncul ketika teks panjang, tidak diformat, dan tanpa sinyal visual yang menuntun mata. Pola layer-cake, yaitu mata melompat dari heading ke heading, adalah cara memindai yang paling efektif, dan desain yang baik bisa mendorong orang ke sana. Prinsip dasarnya: orang mengambil jalur dengan usaha paling kecil.

Implikasi:

- Heading memuat kata kunci dan manfaat di awal kalimat.
- Satu ide per blok, paragraf pendek (maksimal 2 sampai 3 baris di mobile), daftar butir, penekanan tebal secukupnya.
- Variasikan ritme visual antar section (teks, visual, angka, kutipan) agar mata punya titik tambat.

### 2.3 Information scent dan message match

Teori information foraging (Pirolli dan Card) memandang orang seperti pencari makanan yang mengikuti “aroma” informasi. Kalau iklan menjanjikan A tetapi headline halaman bicara B, aroma itu putus. Visitor ragu apakah salah masuk, dan risiko yang dirasakan naik.

Praktiknya:

- Ulangi frasa atau janji dari iklan di headline, dengan kata yang sama, bukan sinonim.
- Pertahankan aset visual yang sama (produk, gambar, warna) dari iklan ke halaman.
- Satu segmen atau iklan berarti satu varian hero. Body bisa dipakai ulang, hero jangan.
- Halaman terima kasih adalah bagian dari alur. Lanjutkan nada dan janjinya.

### 2.4 Beban kognitif dan attention ratio

Oli Gardner (Unbounce) memperkenalkan attention ratio: jumlah elemen yang bisa diklik dibanding jumlah tujuan kampanye. Idealnya 1:1. Beberapa studi kasus yang sering dikutip: Yuppiechef melaporkan konversi berlipat dua setelah menghapus navigasi (rasio 15:1 menjadi 3:1), dan VWO melaporkan kenaikan 100% setelah rasio turun dari 13:1 ke 3:1. Data korelasi dari Landing Page Analyzer Unbounce (dilaporkan sendiri oleh pengguna) juga menunjukkan halaman berating 1:1 rata-rata mengungguli halaman dengan rasio 5:1 atau lebih. Ini studi kasus dan data tidak terkontrol, jadi uji di konteks Anda. Gardner sendiri mengakui pengecualian: banyak tautan yang menuju tujuan yang sama, atau navigasi anchor di dalam halaman.

Aturan praktis:

- Hapus navigasi global dan footer panjang pada halaman kampanye. Sisakan logo dan tautan legal.
- CTA boleh berulang, asalkan semuanya menuju aksi yang sama.
- Hindari carousel otomatis, pop-up bertingkat, dan banyak gaya tombol. Semua itu menambah pilihan tanpa menambah keyakinan.

### 2.5 Prinsip persuasi Cialdini: taruh di titik keputusan yang tepat

Tujuh prinsip Cialdini (reciprocity, commitment, social proof, authority, liking, scarcity, unity) paling berguna ketika dipetakan ke momen keraguan tertentu di halaman:

- **Reciprocity:** beri sesuatu dulu (contoh hasil, tool, panduan, konsultasi awal) sebelum meminta komitmen besar.
- **Commitment dan consistency:** mulai dari permintaan kecil (klik cek harga, kuis 3 pertanyaan, chat WhatsApp) sebelum permintaan besar. Pecah form panjang jadi langkah.
- **Social proof:** angka pengguna, ulasan, testimoni. Paling kuat bila datang dari orang yang mirip target Anda.
- **Authority:** tunjukkan bukti keahlian (data, sertifikasi, liputan, kredensial), bukan sekadar klaim “terbaik”.
- **Liking:** wajah dan suara manusia yang nyata, cerita pendiri, bahasa yang sama dengan audiens.
- **Scarcity:** hanya bila nyata (kuota, tenggat sungguhan). Timer palsu yang di-reset merusak kepercayaan.
- **Unity:** identitas bersama (komunitas, profesi, daerah) membuat audiens merasa “ini orang kita”.

Menumpuk dua atau tiga prinsip pada satu momen keputusan (misalnya testimoni spesifik, garansi, lalu CTA) masuk akal secara psikologis, tetapi perlakukan sebagai hipotesis untuk diuji. Syarat mutlaknya: semua bukti harus asli.

### 2.6 Kepercayaan: spesifik, bisa diverifikasi, tepat sasaran

- NN/g mencatat kesalahan kecil seperti typo, tautan rusak, dan tampilan yang rusak cepat mengikis kredibilitas. Kualitas eksekusi adalah sinyal kepercayaan pertama.
- Bukti paling kuat itu spesifik (angka, nama, foto, hasil), bisa diverifikasi (logo klien nyata, tautan), dan menjawab keraguan di momen itu. Ulasan generik seperti “bagus, recommended” nyaris tidak menambah informasi.
- Riset Baymard menunjukkan orang sangat mengandalkan ulasan (hingga 95% subjek di pengujian mereka). Lencana keamanan bekerja terutama lewat pengenalan merek, dan menumpuk banyak badge bisa justru menurunkan kredibilitas.
- Rating sempurna 5,0 cenderung dicurigai. Beberapa studi ulasan melaporkan puncak kepercayaan di kisaran 4,2 sampai 4,7 (sumber sekunder, anggap hipotesis).
- Jangan menjanjikan hasil yang tidak bisa Anda kendalikan. Itu menurunkan kredibilitas, bukan menaikkannya.

## 3. Brief wajib sebelum satu piksel pun didesain

Kalau poin di bawah kosong, AI maupun desainer akan mengisinya dengan hal generik. Isi semuanya:

1. **Tujuan konversi tunggal** (misalnya klik WhatsApp, daftar webinar, beli paket A) dan metrik suksesnya.
2. **Audiens inti:** siapa, dalam situasi apa saat datang, masalah yang paling terasa, dan kata-kata yang mereka pakai sendiri.
3. **Tingkat kesadaran audiens:** belum sadar masalah, sadar masalah, sadar ada solusi, atau sudah kenal produk Anda. Ini menentukan isi dan panjang halaman.
4. **Sumber traffic dan pesan pra-klik:** salin teks iklan, keyword, subject email, atau bio persis seperti aslinya.
5. **Penawaran:** apa yang didapat, harga atau paket, bonus, syarat, garansi.
6. **Pembeda nyata dan buktinya:** angka, testimoni asli, logo klien, studi kasus, foto atau video asli.
7. **Lima keberatan teratas** (mahal, takut tertipu, ribet, tidak cocok untuk saya, nanti saja) beserta jawabannya.
8. **Batasan:** brand (warna, font, tone), klaim yang dilarang, bahasa, dan perangkat dominan.

Prinsip Gardner yang layak dikutip ulang: jangan mendesain sebelum menulis. Copy kampanye seharusnya menentukan desain halaman, bukan sebaliknya.

## 4. Blueprint alur: tulang punggung narasi

Busur emosi yang dituju: **Perhatian, lalu Relevansi (“ini untuk saya”), lalu Pengakuan masalah, lalu Harapan (solusi), lalu Keyakinan (cara kerja dan bukti), lalu Rasa aman (keberatan dan garansi), lalu Aksi.**

Aturan sambungan agar audiens tidak kehilangan konteks:

- Setiap section menjawab satu pertanyaan di kepala audiens dan berakhir dengan kalimat jembatan yang memancing pertanyaan berikutnya.
- Pakai istilah yang konsisten. Jangan mengganti nama penawaran, paket, atau fitur antar section.
- Ulangi kata kunci janji utama di hero, penawaran, dan CTA penutup.

### 4.1 Hero (layar pertama)

- **Pertanyaan audiens:** Apakah ini tempat yang benar, dan apakah ini untuk saya?
- **Isi:** headline berbasis hasil (idealnya sekitar 10 kata, mencerminkan iklan), subheadline 1 sampai 2 kalimat, CTA utama (kata kerja ditambah hasil), visual produk atau hasil yang nyata, satu elemen bukti (rating, jumlah pengguna, atau logo), dan micro-copy pengurang risiko seperti “Gratis, tanpa kartu kredit”.
- **Layout:** satu fokus. Desktop: teks di kiri, visual di kanan. Mobile: ditumpuk, dengan CTA terlihat tanpa scroll dan sebagian section berikutnya mengintip.
- **Psikologi:** message match, liking, social proof ringan, pengurangan risiko.

### 4.2 Strip bukti cepat

- **Pertanyaan:** Apakah orang lain sudah memakai ini?
- **Isi:** 4 sampai 6 logo klien nyata, atau 3 angka kunci (jumlah pengguna, rating, tahun beroperasi).
- **Psikologi:** social proof dan authority.

### 4.3 Masalah

- **Pertanyaan:** Apakah mereka paham situasi saya?
- **Isi:** 2 sampai 3 pain point dengan bahasa audiens, tanpa dramatisasi berlebihan.
- **Catatan:** boleh dipangkas untuk audiens hangat yang sudah sadar solusi.

### 4.4 Solusi dan cara kerja

- **Pertanyaan:** Bagaimana ini bekerja, dan seberapa sulit?
- **Isi:** tiga langkah bernomor dengan ikon atau visual sederhana.
- **Psikologi:** menurunkan persepsi usaha dan risiko.

### 4.5 Manfaat (bukan daftar fitur)

- **Pertanyaan:** Apa yang berubah untuk saya?
- **Isi:** 3 sampai 5 manfaat. Tiap manfaat diikuti fitur atau bukti pendukungnya, bukan sebaliknya. Dua belas fitur sekaligus adalah beban kognitif.

### 4.6 Bukti mendalam

- **Pertanyaan:** Apakah ini benar-benar berhasil untuk orang seperti saya?
- **Isi:** testimoni spesifik dengan foto, nama, konteks, dan hasil terukur. Tambahkan before-after, studi kasus singkat, atau video demo pendek.
- **Layout:** letakkan tepat sebelum CTA kedua.

### 4.7 Penawaran dan harga

- **Pertanyaan:** Berapa, dapat apa, dan paket mana yang cocok?
- **Isi:** harga transparan dalam rupiah, paket yang direkomendasikan ditandai jelas, rincian isi paket, metode pembayaran terlihat, dan jangkar harga hanya bila nyata.

### 4.8 Keberatan dan pembalik risiko

- **Pertanyaan:** Bagaimana kalau saya salah memilih?
- **Isi:** FAQ akordeon dari 5 sampai 7 keberatan nyata, garansi atau kebijakan refund yang spesifik, dan kontak manusia.

### 4.9 CTA penutup

- **Pertanyaan:** Oke, langkah berikutnya apa?
- **Isi:** ringkasan janji utama (ulang headline), satu CTA, urgensi jujur bila ada, dan kontak alternatif yang tujuannya sama (misalnya WhatsApp).

### 4.10 Footer minimal

Identitas usaha, kontak, tautan legal. Tanpa menu penuh.

### Penempatan CTA

CTA utama muncul di hero, lalu diulang setelah bukti mendalam (4.6), setelah penawaran (4.7), dan di penutup (4.9). Semuanya menuju aksi yang sama. Di mobile, pertimbangkan sticky CTA bar yang muncul setelah hero lewat dan tidak menutupi konten atau form. Ini praktik umum, tetapi uji dampaknya.

Untuk traffic hangat atau produk sederhana, gabungkan 4.3 sampai 4.5 menjadi satu section ringkas.

## 5. Aturan layout dan visual

- **Hierarki:** urutan perhatian yang diinginkan adalah headline, CTA, visual, subheadline, lalu sisanya. Tes squint: sipitkan mata atau kecilkan tampilan. Yang masih menonjol seharusnya headline dan CTA.
- **Ritme:** satu ide per layar mobile, whitespace lega, dan latar section yang bergantian (terang, lembut, gelap) sebagai penanda pergantian topik.
- **Tipografi:** maksimal dua keluarga font, body minimal 16px di mobile, skala heading yang konsisten, lebar baris sekitar 55 sampai 75 karakter.
- **Warna:** satu warna aksi yang khusus dipakai untuk CTA. Kontras teks minimal 4,5:1 (WCAG AA).
- **CTA:** kata kerja ditambah hasil (“Mulai konsultasi gratis”, bukan “Submit”). Target ketuk minimal 24 x 24 CSS px (WCAG 2.2 AA), idealnya 44 sampai 48 px. Siapkan state hover, focus, disabled, dan loading.
- **Isyarat arah:** arah pandang foto, garis, atau panah yang mengarah ke CTA membantu menuntun mata, selama tidak berlebihan.
- **Gambar:** foto asli atau produk nyata lebih dipercaya daripada stok generik. Setiap visual harus punya fungsi: menjelaskan, membuktikan, atau membangkitkan emosi yang relevan.
- **Gerak:** hanya untuk menjelaskan hubungan atau perubahan status. Hormati prefers-reduced-motion. Tidak ada carousel otomatis.
- **Form:** data Leadpages (6.300 halaman, 90 hari sampai November 2026) menunjukkan form 2 dan 3 field punya median tertinggi (sekitar 6,3%), dibanding median semua form 1,99%. Form 1 field sering hanya kotak email di footer, jadi jangan dibaca mentah-mentah. Studi lama HubSpot (40.000 halaman) menemukan textarea dan dropdown paling menekan konversi. Namun beberapa studi kasus menunjukkan pengurangan field bisa menurunkan konversi bila motivasi tinggi, jadi minta hanya yang benar-benar dibutuhkan untuk tindak lanjut. Bila butuh lebih dari 5 sampai 6 jawaban, uji form multi-step dengan indikator progres, pertanyaan mudah dulu, data kontak terakhir. Jelaskan apa yang terjadi setelah submit.

## 6. Berapa panjang halaman?

Tidak ada panjang ideal. Panjang ditentukan oleh tingkat kesadaran audiens, harga dan risiko, kompleksitas penawaran, sumber traffic, dan seberapa dikenal merek Anda.

- **Cenderung pendek:** penawaran sederhana, risiko kecil, harga rendah, audiens hangat (retargeting, email, sudah kenal), traffic mobile.
- **Cenderung panjang:** produk kompleks atau mahal, banyak keberatan, audiens dingin, merek belum dikenal.
- **Cara memutuskan:** hitung berapa keberatan yang harus dijawab sebelum orang nyaman bertindak. Satu keberatan kira-kira satu section. Dua keberatan berarti halaman pendek, delapan keberatan berarti halaman panjang.
- **Bukti dari studi kasus:** Highrise melaporkan kenaikan sign-up 37,5% setelah memperpanjang halaman (klaim pihak ketiga). Sebaliknya, uji Michael Aagaard menunjukkan versi pendek kalah untuk penawaran kompleks berharga tinggi. Kesimpulannya: halaman pendek gagal bila dangkal, bukan karena pendek.
- **Desain untuk dua tipe pembaca:** pemindai cepat (heading, CTA, bukti) dan pembaca teliti (detail di bawah atau di akordeon).

## 7. Konteks Indonesia (verifikasi dengan data Anda sendiri)

- **WhatsApp:** riset yang dikutip detikInet (27 Mei 2026) menyebut 81% konsumen Indonesia memilih WhatsApp sebagai kanal utama menghubungi bisnis, dengan pola belanja chat-first dan risiko kehilangan lead bila telat membalas. Implikasi: jadikan click-to-chat WhatsApp (dengan pesan terisi otomatis berisi nama paket atau halaman asal) sebagai CTA utama atau CTA sekunder bertujuan sama. Tampilkan jam operasional dan janji waktu balas.
- **Metode pembayaran:** laporan Xendit dan Cube (Oktober 2026, 1.000 responden Indonesia) menemukan 51% membatalkan pembelian online dalam tiga bulan terakhir karena metode bayar yang diinginkan tidak tersedia. Bank Indonesia mencatat transaksi QRIS tumbuh 75,8% secara tahunan di triwulan III 2026, dengan 70,6 juta pengguna. Implikasi: tampilkan logo metode bayar (QRIS, e-wallet, transfer atau virtual account, kartu, dan COD atau cicilan bila relevan) sebelum checkout, bukan di akhir.
- **Kepercayaan:** analisis Bisnis.com (Januari 2026) menyebut kepercayaan sebagai pendorong utama belanja online 2026. Implikasi: tampilkan identitas nyata (nama usaha, alamat, kontak, foto tim), kebijakan refund yang jelas, ulasan asli, dan bukti sosial lokal.
- **Mobile:** di data Unbounce, 83% kunjungan landing page berasal dari mobile, sementara desktop mengonversi sekitar 8% lebih baik. Anggap mayoritas audiens Anda mobile dan cek analytics Anda. Desain mobile bukan versi desktop yang diperkecil.
- **Bahasa:** pilih satu register (misalnya “Anda” formal atau “kamu” santai) dan pertahankan di seluruh halaman. Sesuaikan campuran istilah Inggris dengan audiens, jangan sampai membuat orang awam bingung.

## 8. Guardrail performa dan aksesibilitas

- **Core Web Vitals (batas “baik”, persentil ke-75):** LCP 2,5 detik atau kurang, INP 200 ms atau kurang, CLS 0,1 atau kurang.
- **Praktik:** prioritaskan gambar hero tanpa lazy-load, pakai gambar berukuran responsif, tetapkan width dan height gambar agar layout tidak melompat, batasi font dua keluarga dengan fallback, hindari library berat, dan tunda video sampai ada interaksi.
- **Aksesibilitas:** satu h1 dengan hierarki heading yang logis, kontras minimal 4,5:1, target ketuk besar, fokus keyboard terlihat, label form yang jelas, alt text bermakna, dan penghormatan pada prefers-reduced-motion.

## 9. Anti-pattern: penyebab audiens kehilangan konteks

- Hero abstrak penuh jargon yang tidak menjawab “ini apa dan untuk siapa”.
- Headline yang tidak nyambung dengan iklan yang diklik.
- Beberapa CTA dengan tujuan berbeda yang bersaing.
- Navigasi penuh dan footer panjang di halaman kampanye.
- Daftar fitur muncul sebelum masalah dan manfaat dijelaskan.
- Testimoni generik, foto stok, atau angka yang tidak bisa diverifikasi.
- Timer atau kuota palsu.
- Form panjang di awal untuk audiens dingin.
- Urutan section acak dan istilah yang berganti-ganti antar section.
- Teks di atas gambar ramai atau kontras rendah.
- Carousel otomatis dan pop-up yang menutupi konten.
- Harga dan metode pembayaran disembunyikan sampai akhir.
- Mendesain dengan lorem ipsum, lalu copy ditempel belakangan.
- Halaman lambat karena video dan animasi berat.

## 10. Prompt siap pakai untuk Google AI Studio (Build mode)

### 10.1 Cara kerja yang efektif di Build mode

Build mode membuat aplikasi lengkap dari satu prompt (frontend React secara default), lalu bisa disempurnakan lewat chat, mode anotasi, atau edit kode langsung. Tips berikut dirangkum dari dokumentasi resmi dan panduan developer advocate Google AI:

- **Rancang dulu, bangun kemudian.** Bila punya preferensi visual, iterasi gambar rancangan lebih dulu (misalnya di Stitch), lalu berikan ke agent sebagai referensi.
- **Isi System Instructions.** Ini aturan persisten sepanjang sesi, jadi aturan layout tidak berubah-ubah di tengah jalan.
- **Pisahkan file per section atau komponen**, dan minta Design.md di root berisi struktur halaman serta alasan tiap section. Ini mengurangi risiko agent lupa bagian awal atau merombak yang tidak diminta.
- **Satu prompt, satu perubahan.** Untuk perubahan visual, pakai Annotate (gambar langsung di preview) dan sertakan penjelasan teks.
- **Pakai Checkpoints.** Bila agent gagal memperbaiki setelah sekitar dua putaran, kembali ke versi sebelumnya daripada berdebat terus. Simpan versi milestone ke GitHub.
- **Form:** minta handler placeholder dulu, sambungkan ke layanan form atau backend belakangan. Jangan menaruh kunci API rahasia di kode sisi klien.
- Fitur AI Studio berubah cepat, jadi cek tampilan terbarunya.

### 10.2 System Instructions (tempel sekali, berlaku untuk semua proyek landing page)

```
Kamu adalah senior conversion designer sekaligus front-end engineer. Tugasmu membangun landing page berkonversi tinggi, bukan website company profile.

PRINSIP WAJIB
1. Satu halaman = satu tujuan konversi = satu jenis CTA utama. Semua CTA mengarah ke aksi yang sama.
2. Copy-first: tulis outline pesan tiap section lebih dulu (di Design.md), baru bangun UI. Jangan pakai lorem ipsum atau teks generik. Bila data kurang, tulis placeholder bertanda [ISI: ...].
3. Urutan section mengikuti urutan keraguan audiens: relevansi, masalah, solusi dan cara kerja, manfaat, bukti, penawaran, keberatan dan garansi, CTA penutup.
4. Hero menjawab dalam 5 detik: ini apa, untuk siapa, apa manfaatnya, kenapa percaya, apa langkah berikutnya. Headline melanjutkan janji sumber traffic.
5. Tiap section = satu pertanyaan audiens + satu heading bermakna. Membaca semua heading saja harus memberi cerita utuh. Akhiri section dengan kalimat jembatan ke section berikutnya.
6. Kurangi pilihan: tanpa navigasi global di halaman kampanye, tanpa carousel otomatis, tanpa pop-up, maksimal satu gaya tombol utama.
7. Bukti spesifik (angka, nama, foto, hasil) diletakkan dekat klaim dan CTA. Jangan mengarang testimoni, angka, atau logo klien. Pakai placeholder yang jelas.
8. Mobile-first (mulai dari lebar 360 sampai 390px). Target ketuk minimal 44px, teks body minimal 16px, kontras teks minimal 4.5:1.
9. Performa: target LCP <= 2.5s, CLS <= 0.1, INP <= 200ms. Prioritaskan gambar hero, tentukan width dan height gambar, minim dependensi, font maksimal 2 keluarga dengan fallback.
10. Aksesibilitas: satu h1, hierarki heading logis, label form, fokus keyboard terlihat, alt text, hormati prefers-reduced-motion.

CARA KERJA
- Pisahkan kode per section atau komponen. Jangan satu file raksasa.
- Pertahankan Design.md: struktur halaman, tujuan dan pertanyaan audiens tiap section, keputusan desain.
- Pada setiap revisi, ubah hanya yang diminta. Jangan menulis ulang section lain.
- Setelah selesai, laporkan singkat: apa yang dibuat, asumsi yang diambil, dan placeholder yang masih harus diisi.
```

### 10.3 Master prompt (ganti semua tanda kurung siku)

```
Bangun landing page satu halaman dalam Bahasa Indonesia.

KONTEKS
- Bisnis/produk: [...]
- Tujuan konversi tunggal: [misalnya klik tombol WhatsApp untuk konsultasi]. Metrik sukses: [...]
- Audiens: [siapa, situasi saat datang, masalah utama, kata-kata yang mereka pakai]
- Tingkat kesadaran: [belum sadar masalah / sadar masalah / sadar solusi / sadar produk]
- Sumber traffic dan teks iklan persis: [salin teks asli]. Headline harus melanjutkan janji ini.
- Penawaran: [apa yang didapat, harga atau paket, bonus, garansi, syarat]
- Bukti yang tersedia: [angka, testimoni asli, logo klien, studi kasus, foto atau video asli]
- 5 keberatan utama: [1, 2, 3, 4, 5]
- Brand: warna [...], font [...], tone [santai / profesional], klaim yang dilarang [...]

STRUKTUR (urut, jangan diubah)
1. Hero: headline berbasis hasil (maksimal sekitar 10 kata), subheadline 1 sampai 2 kalimat, 1 CTA utama dengan micro-copy pengurang risiko, visual [...], 1 elemen bukti.
2. Strip bukti cepat (logo atau angka kunci).
3. Masalah (2 sampai 3 pain point dengan bahasa audiens).
4. Cara kerja (3 langkah bernomor).
5. Manfaat (3 sampai 5, tiap manfaat dengan bukti atau fitur pendukung).
6. Bukti mendalam (testimoni spesifik dengan foto, nama, hasil; before-after).
7. Penawaran dan harga (rupiah, paket, isi paket, metode pembayaran terlihat).
8. FAQ akordeon dari 5 keberatan, garansi atau kebijakan refund, kontak manusia.
9. CTA penutup (ulang janji utama, 1 CTA, urgensi hanya jika nyata).
10. Footer minimal (identitas usaha, kontak, legal).
Tambahkan sticky CTA bar di mobile yang muncul setelah hero keluar layar dan tidak menutupi konten atau form.

ATURAN LAYOUT
- Satu ide per layar mobile, whitespace lega, latar section bergantian sebagai titik tambat.
- Hierarki: headline, lalu CTA, lalu visual, lalu subheadline. Tes squint harus menonjolkan headline dan CTA.
- Satu warna aksi khusus CTA. Teks tombol berupa kata kerja + hasil. Tinggi tombol minimal 48px.
- CTA diulang di: hero, setelah bukti mendalam, setelah penawaran, dan penutup. Semuanya ke aksi yang sama.
- Tanpa navigasi global. Selain CTA, hanya tautan legal.
- [Jika ada form] hanya [2 sampai 3] field: [...]. Label jelas, validasi inline, jelaskan apa yang terjadi setelah submit. Pakai handler placeholder.
- [Jika WhatsApp] tautan wa.me dengan pesan terisi otomatis: [teks pesan].

KELUARAN
- Tulis Design.md dulu (tujuan dan pertanyaan audiens tiap section), lalu bangun.
- Komponen terpisah per section.
- Semua teks final dalam Bahasa Indonesia. Tandai [ISI: ...] untuk data yang belum saya berikan.
- Di akhir, tampilkan checklist 10 prinsip di System Instructions: mana yang terpenuhi, mana yang belum.
```

### 10.4 Prompt lanjutan (kirim satu per satu)

**Audit tanpa mengubah kode:**

```
Audit halaman saat ini terhadap 10 prinsip di System Instructions. Jangan ubah kode dulu. Untuk tiap prinsip beri status lulus atau gagal, bukti singkat dari halaman, dan perbaikan konkret. Periksa khusus: (a) apakah hero menjawab lima pertanyaan dalam lima detik, (b) apakah membaca semua heading saja sudah menyampaikan cerita utuh, (c) apakah headline cocok dengan teks iklan [salin teks], (d) jumlah elemen yang bisa diklik dibanding jumlah tujuan konversi. Tunggu persetujuan saya sebelum mengubah.
```

**Revisi hero saja:**

```
Ubah hanya Hero. Headline baru: [...]. Pertahankan struktur dan semua section lain persis seperti sekarang. Pastikan CTA terlihat tanpa scroll pada lebar 360px.
```

**Pemeriksaan mobile:**

```
Periksa tampilan pada lebar 360px dan 390px. Cari: teks terpotong, target ketuk di bawah 44px, tombol tertutup sticky bar, dan section yang terlalu padat. Perbaiki hanya masalah itu.
```

**Varian untuk A/B test:**

```
Buat varian B dengan satu perubahan saja: [headline / teks CTA / urutan bukti]. Semua elemen lain identik. Pilih varian lewat parameter URL ?v=b.
```

**Performa:**

```
Optimalkan performa tanpa mengubah tampilan: prioritaskan gambar hero, tentukan width dan height semua gambar, lazy-load gambar di bawah layar pertama, kurangi dependensi, lalu laporkan perkiraan dampaknya pada LCP dan CLS.
```

## 11. Handoff untuk UI Designer

**Urutan kerja**

1. Brief (Bagian 3) dan outline copy: tulis heading dan CTA tiap section lebih dulu.
2. Wireframe grayscale mobile (sekitar 390px), lalu desktop (sekitar 1440px). Fokus pada urutan dan hierarki, belum warna.
3. High-fidelity dengan token desain.
4. Prototype klik dan uji.

**Yang diserahkan**

- Frame per section, dinamai sesuai pertanyaan audiens (misalnya 04-Cara-Kerja: Bagaimana ini bekerja?).
- Token: warna (termasuk satu warna aksi), tipografi, spacing berbasis 4 atau 8 px, radius, elevasi.
- Komponen dan state: tombol (default, hover, focus, active, disabled, loading), input (error, sukses), akordeon, kartu testimoni, sticky CTA.
- Aturan responsif: breakpoint (misalnya 360, 768, 1280), perilaku stack, urutan di mobile.
- Anotasi satu baris per section: tujuan psikologisnya dan metrik yang diamati.
- Copy CTA final, aset, alt text, dan daftar event tracking.

**Uji sebelum dikembangkan**

- **Tes 5 detik:** tunjukkan hero selama 5 detik ke 5 orang dari target audiens, lalu tanya: ini apa, untuk siapa, dan apa yang akan kamu lakukan berikutnya?
- **Tes squint:** headline dan CTA harus tetap menonjol.
- **Tes heading:** baca hanya heading dari atas ke bawah. Apakah ceritanya utuh?
- **Tes perangkat nyata:** ketuk semua kontrol dengan jempol di HP kelas menengah dengan jaringan biasa.

## 12. Pengukuran dan A/B testing

- **Rumus:** conversion rate = konversi dibagi pengunjung halaman, dikali 100. Bandingkan hanya dengan aksi konversi yang sama.
- **Benchmark orientasi** (Unbounce, data Q4 2024, sekitar 41.000 halaman dan 464 juta kunjungan): median semua industri 6,6%, dan 10% ke atas dianggap baik. Per industri: pendidikan 8,4%, finance dan asuransi 8,3%, hukum 6,3%, jasa profesional 6,1%, kesehatan 5,1%, travel 4,8%, e-commerce 4,2%, SaaS 3,8%. Per kanal: email sekitar 19,3%, paid social 12%, paid search 10,9%. Pakai untuk orientasi, bukan target mutlak.
- **Metrik diagnosis:** scroll depth per section; klik CTA per posisi; form start versus submit (start rendah berarti masalah di penawaran atau visibilitas, start tinggi tetapi submit rendah berarti gesekan di form); bounce di hero; waktu muat.
- **Urutan prioritas eksperimen:** (1) message match dan headline hero, (2) penawaran dan copy CTA, (3) bukti sosial dan posisinya, (4) urutan dan panjang section, (5) form, (6) visual.
- **Disiplin tes:** satu variabel per tes, hipotesis dan metrik ditulis sebelum mulai, jalankan minimal satu siklus mingguan penuh, dan jangan berhenti hanya karena satu varian tampak unggul di awal. Traffic kecil? Uji perubahan besar (penawaran, headline), bukan warna tombol.
- Heatmap dan rekaman sesi menunjukkan apa yang terjadi, tetapi tidak menjelaskan kenapa. Kombinasikan dengan wawancara atau survei singkat.

## 13. Checklist QA sebelum publish

**Pesan**

- Apakah headline mengulang janji sumber traffic?
- Apakah hero menjawab: ini apa, untuk siapa, apa untungnya, kenapa percaya, langkah berikutnya?
- Apakah hanya ada satu tujuan dan satu jenis CTA?
- Apakah istilah penawaran konsisten di semua section?

**Alur**

- Apakah membaca semua heading saja memberi cerita utuh?
- Apakah tiap section menjawab satu pertanyaan dan punya kalimat jembatan?
- Apakah 5 keberatan utama terjawab sebelum CTA penutup?

**Layout**

- Apakah tes squint menonjolkan headline dan CTA?
- Apakah hanya ada satu gaya tombol utama dan tidak ada navigasi global?
- Apakah CTA muncul di hero, setelah bukti, dan setelah penawaran?
- Apakah form hanya meminta yang benar-benar dibutuhkan?

**Kepercayaan**

- Apakah testimoni dan angka asli, spesifik, dan bisa diverifikasi?
- Apakah harga, metode pembayaran, garansi, dan identitas usaha terlihat?
- Apakah urgensi (jika ada) benar-benar nyata?

**Teknis**

- Apakah LCP 2,5 detik atau kurang, CLS 0,1 atau kurang, dan INP 200 ms atau kurang di perangkat mobile nyata?
- Apakah target ketuk minimal 44px dan kontras minimal 4,5:1?
- Apakah satu h1, label form, alt text, dan fokus keyboard sudah beres?
- Apakah event tracking untuk CTA, scroll, dan form sudah terpasang?
- Apakah tampilan sudah diperiksa di 360px, 390px, tablet, dan desktop?

## 14. Batasan riset ini

- Banyak angka konversi berasal dari blog vendor (Unbounce, Leadpages, Instapage) yang punya kepentingan komersial. Attention ratio bersumber dari studi kasus dan data yang dilaporkan sendiri. Benchmark median bukan target.
- Riset eye-tracking NN/g sangat kuat, tetapi bukan khusus tentang landing page berorientasi konversi.
- Data Indonesia berasal dari laporan media atas riset pihak ketiga. Metodologi lengkapnya tidak diperiksa.
- Beberapa rekomendasi (sticky CTA, penumpukan prinsip Cialdini, rentang rating 4,2 sampai 4,7, jangkar harga) adalah pola umum atau hipotesis, bukan temuan pasti.
- Fitur dan antarmuka AI Studio berubah cepat. Dokumentasi resmi adalah rujukan terbaru.

## 15. Sumber

**Perilaku dan perhatian (NN/g)**

- Scrolling and Attention: https://www.nngroup.com/articles/scrolling-and-attention/
- The Fold Manifesto: https://nngroup.com/articles/page-fold-manifesto
- F-Shaped Pattern of Reading: https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
- Text Scanning Patterns: https://nngroup.com/articles/text-scanning-patterns-eyetracking/

**Benchmark, message match, attention ratio**

- Landing page statistics (ringkasan Unbounce): https://www.clickminded.com/landing-page-statistics/ dan https://colorlib.com/wp/landing-page-statistics/
- Message match (Leadpages): https://leadpages.com/blog/landing-page-message-match
- Information scent (CXL): https://cxl.com/high-user-engagement/
- Attention ratio (Unbounce glossary): https://unbounce.com/?p=27315
- Attention ratio (Venture Harbour): https://ventureharbour.com/?p=7299
- Oli Gardner, Roadtrip 2015: https://unbounce.com/roadtrip/chi/Oli\_Gardner\_Roadtrip2015.pdf

**Form, panjang halaman, persuasi, kepercayaan**

- Form fields (Leadpages): https://leadpages.com/blog/form-optimization-techniques
- Form fields (HubSpot): https://blog.hubspot.com/blog/tabid/6307/bid/6746/which-types-of-form-fields-lower-landing-page-conversions.aspx
- Form length studies (Venture Harbour): https://ventureharbour.com/how-form-length-impacts-conversion-rates/
- Long vs short (CXL): https://cxl.com/long-form-or-short-form/
- Long-form sales pages (Instapage): https://instapage.com/blog/when-to-use-long-form-sales-pages
- Cialdini untuk konversi (CXL): https://cxl.com/blog/how-to-use-cialdinis-6-principles-of-persuasion-to-boost-conversions/
- Persuasion pada landing page (Unbounce): https://unbounce.com/?p=23683
- Baymard, e-commerce CRO: https://baymard.com/learn/ecommerce-cro
- Trust signals (Linear Design): https://lineardesign.com/blog/trust-signals/

**Standar teknis**

- Core Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds
- WCAG 2.2 Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- WCAG Target Size (Enhanced): https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced

**Konteks Indonesia**

- WhatsApp dan layanan pelanggan (detikInet): https://inet.detik.com/business/d-8507546/whatsapp-jadi-raja-customer-service-di-indonesia-telat-balas-chat-bisa-hilangkan-cuan/amp
- Metode pembayaran dan pembatalan (Selular.ID, laporan Xendit dan Cube): https://selular.id/2026/10/51-konsumen-indonesia-batal-belanja-online-gara-gara-metode-pembayaran/
- Pertumbuhan QRIS (JawaPos, data BI): https://www.jawapos.com/ekonomi-digital/2611160203/qris-tumbuh-758-persen-ojk-dan-bi-soroti-keamanan-transaksi-digital?page=all
- Tren konsumen eCommerce 2026 (Bisnis.com): https://ekonomi.bisnis.com/read/20260115/12/1944613/lima-perilaku-konsumen-ini-ubah-lanskap-ecommerce-indonesia

**Google AI Studio**

- Dokumentasi Build mode: https://ai.google.dev/gemini-api/docs/aistudio-build-mode
- Tips vibe coding (Google AI, DEV): https://dev.to/googleai/vibe-coding-in-google-ai-studio-my-tips-to-prompt-better-and-create-amazing-apps-3kcp
- Codelab Vibe Code with Gemini: https://codelabs.developers.google.com/vibe-code-with-gemini-in-aistudio
