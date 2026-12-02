import { OptionKey, Question, QuestionOption } from '../../types/cat';

type RawTKA = {
  subtopic: string;
  question: string;
  opts: [string, string, string, string, string];
  ans: OptionKey;
  explanation: string;
};

const KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

function toOptions(opts: [string, string, string, string, string]): QuestionOption[] {
  return opts.map((text, idx) => ({ key: KEYS[idx], text }));
}

function makeTKA(item: RawTKA, id: number): Question {
  return {
    id,
    category: 'tka',
    categoryName: 'Tes Kemampuan Akademik (TKA)',
    subtopic: item.subtopic,
    question: item.question,
    options: toOptions(item.opts),
    correctAnswer: item.ans,
    explanation: item.explanation,
  };
}

// 1. Sinonim (20 soal, 5 opsi A-E)
const SINONIM_ITEMS: [string, string, [string, string, string, string], string][] = [
  ['AKUNTABEL', 'Dapat dipertanggungjawabkan', ['Tersembunyi', 'Sementara', 'Tidak terukur', 'Sepihak'], 'Akuntabel berarti dapat dipertanggungjawabkan secara transparan dan objektif.'],
  ['KOLABORASI', 'Kerja sama', ['Persaingan', 'Pemisahan', 'Penolakan', 'Pembubaran'], 'Kolaborasi bermakna kerja sama antarpihak untuk mencapai tujuan bersama.'],
  ['KONVERGENSI', 'Penyatuan menuju satu tujuan', ['Pemisahan arah', 'Penundaan', 'Penghapusan', 'Pertentangan'], 'Konvergensi berarti pemusatan atau penyatuan berbagai sektor menuju satu sasaran bersama.'],
  ['SWAKELOLA', 'Dikelola sendiri secara mandiri', ['Dikelola pihak asing', 'Diserahkan kontraktor', 'Ditunda', 'Diprivatisasi'], 'Swakelola berarti perencanaan dan pelaksanaan kegiatan dilakukan sendiri secara mandiri.'],
  ['REVITALISASI', 'Menghidupkan atau menggiatkan kembali', ['Pembubaran total', 'Pengurangan dana', 'Pemindahan', 'Penutupan'], 'Revitalisasi adalah proses menghidupkan atau menggiatkan kembali sesuatu yang kurang berdaya.'],
  ['REKOGNISI', 'Pengakuan', ['Penolakan', 'Penghapusan', 'Pengabaian', 'Pembatalan'], 'Rekognisi berarti pengakuan secara resmi (dalam UU Desa: pengakuan hak asal-usul).'],
  ['ADVOKASI', 'Pembelaan atau pendampingan', ['Penghukuman', 'Pengabaian', 'Pembiaran', 'Penyerahan'], 'Advokasi adalah tindakan membela, memperjuangkan, atau mendampingi kepentingan masyarakat.'],
  ['EVALUASI', 'Penilaian', ['Pelaksanaan', 'Pencegahan', 'Penghentian', 'Pembentukan'], 'Evaluasi berarti penilaian atas capaian kinerja atau pelaksanaan program.'],
  ['VERIFIKASI', 'Pemeriksaan kebenaran', ['Pemalsuan', 'Pengabaian', 'Penolakan', 'Penghapusan'], 'Verifikasi adalah pemeriksaan tentang kebenaran laporan, pernyataan, atau dokumen.'],
  ['KONSOLIDASI', 'Penguatan dan penyatuan', ['Perpecahan', 'Pelemahan', 'Penundaan', 'Penghapusan'], 'Konsolidasi berarti perbuatan memperteguh, memperkuat, atau menyatukan.'],
  ['VALIDITAS', 'Kesahihan', ['Keraguan', 'Kelemahan', 'Ketidakpastian', 'Keterlambatan'], 'Validitas berarti sifat sahih atau sesuai dengan kenyataan dan aturan.'],
  ['DISPARITAS', 'Kesenjangan atau perbedaan', ['Kesamaan', 'Keseimbangan', 'Persatuan', 'Kesetaraan'], 'Disparitas bermakna perbedaan atau jarak kesenjangan antarwilayah/kelompok.'],
  ['SINERGI', 'Keterpaduan kerja sama', ['Pertikaian', 'Keterpisahan', 'Kemunduran', 'Kemandekan'], 'Sinergi adalah kegiatan atau operasi gabungan yang menghasilkan dampak lebih besar.'],
  ['OTONOM', 'Berdiri sendiri / berwenang mengatur diri', ['Bergantung penuh', 'Terkekang', 'Terpusat', 'Terisolasi'], 'Otonom berarti memiliki kewenangan mengatur dan mengurus rumah tangganya sendiri.'],
  ['EFISIEN', 'Tepat guna dan hemat sumber daya', ['Boros', 'Lambat', 'Berbelit', 'Sembarangan'], 'Efisien berarti mampu menjalankan tugas dengan tepat, cermat, dan tidak membuang waktu/biaya.'],
  ['KREDIBEL', 'Dapat dipercaya', ['Diragukan', 'Fiktif', 'Tertutup', 'Meragukan'], 'Kredibel berarti memiliki reputasi dan integritas sehingga dapat dipercaya.'],
  ['AFIRMASI', 'Peneguhan atau dukungan khusus', ['Penolakan', 'Pengurangan', 'Penghapusan', 'Penyangkalan'], 'Afirmasi berarti peneguhan, penetapan positif, atau keberpihakan kebijakan khusus.'],
  ['INOVASI', 'Pembaruan', ['Kebiasaan lama', 'Kemandekan', 'Pengulangan', 'Kemunduran'], 'Inovasi adalah pengenalan hal-hal baru atau pembaruan metode/gagasan.'],
  ['INTEGRITAS', 'Kejujuran dan keutuhan prinsip', ['Kecurangan', 'Kebohongan', 'Ketidakjujuran', 'Kepalsuan'], 'Integritas bermakna mutu dan keadaan yang menunjukkan kesatuan utuh antara kejujuran dan tindakan.'],
  ['PROGRESIF', 'Maju dan terus meningkat', ['Mundur', 'Terhenti', 'Kaku', 'Pasif'], 'Progresif berarti ke arah kemajuan atau berhaluan perbaikan ke depan.'],
];

// 2. Antonim (20 soal, 5 opsi A-E)
const ANTONIM_ITEMS: [string, string, [string, string, string, string], string][] = [
  ['INKLUSIF', 'Eksklusif', ['Terbuka', 'Partisipatif', 'Menyeluruh', 'Merangkul'], 'Inklusif (terbuka bagi semua) berlawanan dengan Eksklusif (tertutup/khusus golongan tertentu).'],
  ['TRANSPARAN', 'Tertutup / Buram', ['Jelas', 'Terbuka', 'Nyata', 'Terang'], 'Transparan (terbuka/jelas) berlawanan dengan Tertutup atau Buram.'],
  ['MANDIRI', 'Dependen (bergantung)', ['Otonom', 'Swadaya', 'Berdaulat', 'Tangguh'], 'Mandiri (berdiri sendiri) berlawanan dengan Dependen (bergantung pada pihak lain).'],
  ['STAGNAN', 'Progresif / Berkembang', ['Macet', 'Statis', 'Tetap', 'Mandek'], 'Stagnan (terhenti/tidak bergerak) berlawanan dengan Progresif/Berkembang.'],
  ['PARTISIPATIF', 'Apatis / Pasif', ['Aktif', 'Kooperatif', 'Terlibat', 'Proaktif'], 'Partisipatif (ikut serta aktif) berlawanan dengan Apatis/Pasif.'],
  ['SENTRALISASI', 'Desentralisasi', ['Pemusatan', 'Penyatuan', 'Konsentrasi', 'Penggabungan'], 'Sentralisasi (pemusatan wewenang) berlawanan dengan Desentralisasi (pelimpahan wewenang).'],
  ['HOMOGEN', 'Heterogen', ['Seragam', 'Sejenis', 'Sama', 'Identik'], 'Homogen (seragam/sejenis) berlawanan dengan Heterogen (beragam/bermacam-macam).'],
  ['SURPLUS', 'Defisit', ['Berlebih', 'Untung', 'Melimpah', 'Sisa lebih'], 'Surplus (kelebihan anggaran/hasil) berlawanan dengan Defisit (kekurangan).'],
  ['OBJEKTIF', 'Subjektif', ['Netral', 'Faktual', 'Adil', 'Imparsial'], 'Objektif (berdasarkan fakta/netral) berlawanan dengan Subjektif (berdasarkan selera/bias pribadi).'],
  ['KONSTRUKTIF', 'Destruktif', ['Membangun', 'Positif', 'Produktif', 'Solutif'], 'Konstruktif (bersifat membangun) berlawanan dengan Destruktif (bersifat merusak).'],
  ['OPTIMIS', 'Pesimis', ['Yakin', 'Percaya diri', 'Bersemangat', 'Antusias'], 'Optimis (berpengharapan baik) berlawanan dengan Pesimis (mudah putus asa/ragu).'],
  ['AKURAT', 'Meleset / Keliru', ['Tepat', 'Cermat', 'Presisi', 'Teliti'], 'Akurat (tepat/cermat) berlawanan dengan Meleset atau Keliru.'],
  ['KONKRET', 'Abstrak', ['Nyata', 'Berwujud', 'Jelas', 'Riil'], 'Konkret (nyata/berwujud) berlawanan dengan Abstrak (tidak berwujud/konseptual).'],
  ['PRIMER', 'Sekunder', ['Utama', 'Pokok', 'Mendasar', 'Inti'], 'Primer (utama/pertama) berlawanan dengan Sekunder (kedua/tambahan).'],
  ['KONSISTEN', 'Plin-plan / Inkonsisten', ['Tetap', 'Stabil', 'Taat asas', 'Teguh'], 'Konsisten (tetap/taat asas) berlawanan dengan Plin-plan atau Inkonsisten.'],
  ['LEGAL', 'Ilegal', ['Sah', 'Resmi', 'Halal', 'Diakui hukum'], 'Legal (sah menurut hukum) berlawanan dengan Ilegal (melanggar hukum).'],
  ['DINAMIS', 'Statis', ['Bergerak', 'Lincah', 'Adaptif', 'Fleksibel'], 'Dinamis (penuh gerak/berkembang) berlawanan dengan Statis (diam/tidak berubah).'],
  ['MAYORITAS', 'Minoritas', ['Sebagian besar', 'Dominan', 'Umum', 'Terbanyak'], 'Mayoritas (jumlah terbanyak) berlawanan dengan Minoritas (jumlah lebih sedikit).'],
  ['PREVENTIF', 'Kuratif / Represif', ['Pencegahan', 'Antisipatif', 'Waspada', 'Siaga'], 'Preventif (bersifat mencegah sebelum terjadi) berlawanan dengan Kuratif/Represif (setelah terjadi).'],
  ['SINKRON', 'Tumpang tindih / Tidak selaras', ['Selaras', 'Serasi', 'Sejalan', 'Cocok'], 'Sinkron (selaras/sejalan) berlawanan dengan Tumpang tindih atau Tidak selaras.'],
];

// 3. Analogi Kata (20 soal, 5 opsi A-E)
const ANALOGI_ITEMS: [string, string, [string, string, string, string], string][] = [
  ['DESA : KEPALA DESA = KECAMATAN : ...', 'Camat', ['Bupati', 'Lurah', 'Gubernur', 'Sekretaris'], 'Hubungan wilayah administrasi dan pemimpinnya: Desa dipimpin Kepala Desa, Kecamatan dipimpin Camat.'],
  ['BPD : PENGAWASAN = PEMERINTAH DESA : ...', 'Pelaksanaan', ['Pemilihan', 'Pembubaran', 'Penilaian', 'Peradilan'], 'BPD menjalankan fungsi pengawasan/legislasi, Pemerintah Desa menjalankan fungsi pelaksanaan/eksekutif.'],
  ['RPJMDES : 6 TAHUN = RKPDES : ...', '1 Tahun', ['1 Bulan', '3 Tahun', '5 Tahun', '8 Tahun'], 'RPJMDes adalah rencana jangka menengah (6 tahun), RKPDes adalah rencana kerja tahunan (1 tahun).'],
  ['BENDAHARA : KAS = ARSIPARIS : ...', 'Dokumen', ['Gedung', 'Kendaraan', 'Proyek', 'Jembatan'], 'Bendahara mengelola kas, arsiparis mengelola dokumen/arsip.'],
  ['STUNTING : GIZI = KEMISKINAN EKSTREM : ...', 'Pendapatan / Kesejahteraan', ['Olahraga', 'Pariwisata', 'Transportasi', 'Kesenian'], 'Stunting erat dengan kekurangan gizi kronis, kemiskinan ekstrem erat dengan rendahnya pendapatan dasar.'],
  ['DOKTER : STETOSKOP = PENULIS : ...', 'Pena / Komputer', ['Kamar', 'Obat', 'Panggung', 'Cangkul'], 'Hubungan profesi dan alat kerjanya: Dokter memakai stetoskop, penulis memakai pena/komputer.'],
  ['PETANI : SAWAH = NELAYAN : ...', 'Laut', ['Hutan', 'Gunung', 'Pasar', 'Kantor'], 'Hubungan profesi dan tempat kerjanya: Petani bekerja di sawah, nelayan bekerja di laut.'],
  ['APBN : NEGARA = APBDES : ...', 'Desa', ['Provinsi', 'Kabupaten', 'Kecamatan', 'BUMN'], 'APBN adalah anggaran pendapatan & belanja negara, APBDes adalah anggaran pendapatan & belanja desa.'],
  ['BULAN : TAHUN = DETIK : ...', 'Menit', ['Hari', 'Minggu', 'Abad', 'Jam tangan'], 'Bulan adalah satuan penyusun langsung tahun, detik adalah satuan penyusun langsung menit.'],
  ['KAYU : MEJA = KAIN : ...', 'Baju', ['Benang', 'Mesin jahit', 'Toko', 'Kapas'], 'Hubungan bahan baku menjadi barang jadi: Kayu diolah menjadi meja, kain diolah menjadi baju.'],
  ['LAPAR : MAKAN = HAUS : ...', 'Minum', ['Tidur', 'Berlari', 'Duduk', 'Mandi'], 'Lapar diatasi dengan makan, haus diatasi dengan minum.'],
  ['GURU : SEKOLAH = PENDAMPING LOKAL DESA : ...', 'Desa', ['Provinsi', 'Kementerian', 'Pengadilan', 'Rumah sakit'], 'Guru bertugas di sekolah, Pendamping Lokal Desa bertugas langsung di desa.'],
  ['BENIH : TANAMAN = RENCANA : ...', 'Realisasi / Pelaksanaan', ['Kegagalan', 'Penundaan', 'Hambatan', 'Penghentian'], 'Benih tumbuh menjadi tanaman, rencana diwujudkan menjadi realisasi/pelaksanaan.'],
  ['KEMARAU : KEKERINGAN = HUJAN DERAS : ...', 'Banjir', ['Panas', 'Debu', 'Gurun', 'Angin sepoi'], 'Hubungan sebab-akibat: Kemarau panjang menyebabkan kekeringan, hujan deras dapat menyebabkan banjir.'],
  ['PADI : BERAS = KEDELAI : ...', 'Tempe / Tahu', ['Jagung', 'Tepung terigu', 'Gula pasir', 'Minyak bumi'], 'Padi diolah menjadi beras, kedelai diolah menjadi tempe/tahu.'],
  ['KOMPAS : ARAH = TERMOMETER : ...', 'Suhu', ['Berat', 'Panjang', 'Kecepatan', 'Tekanan'], 'Kompas alat pengukur/penunjuk arah, termometer alat pengukur suhu.'],
  ['MUSYAWARAH : MUFAKAT = PEMILIHAN : ...', 'Suara terbanyak / Pemenang', ['Perdebatan', 'Keributan', 'Penundaan', 'Pembatalan'], 'Tujuan musyawarah adalah mufakat, tujuan pemilihan adalah menentukan suara terbanyak/pemenang.'],
  ['PERPUSTAKAAN : BUKU = MUSEUM : ...', 'Benda bersejarah', ['Sayuran', 'Obat-obatan', 'Kendaraan umum', 'Alat berat'], 'Perpustakaan menyimpan buku, museum menyimpan benda bersejarah.'],
  ['BUMDES : EKONOMI DESA = POSYANDU : ...', 'Kesehatan ibu dan anak', ['Keamanan desa', 'Pajak daerah', 'Pembangunan jalan', 'Peradilan adat'], 'BUMDes fokus pada ekonomi desa, Posyandu fokus pada kesehatan ibu dan anak.'],
  ['UNDANG-UNDANG : DPR & PRESIDEN = PERATURAN DESA : ...', 'Kepala Desa & BPD', ['Camat & Sekcam', 'Bupati & Gubernur', 'RT & RW', 'Direktur BUMDes'], 'UU dibentuk DPR bersama Presiden, Peraturan Desa dibentuk Kepala Desa bersama BPD.'],
];

// 4. Silogisme & Penalaran Analitis (30 soal, 5 opsi A-E)
const LOGIKA_ITEMS: RawTKA[] = [
  {
    subtopic: 'Silogisme',
    question: 'Semua Tenaga Pendamping Profesional wajib menjaga netralitas politik.\nSebagian warga Desa Makmur adalah Tenaga Pendamping Profesional.\nKesimpulan yang paling tepat adalah...',
    opts: [
      'Semua warga Desa Makmur wajib menjaga netralitas politik',
      'Sebagian warga Desa Makmur wajib menjaga netralitas politik',
      'Tidak ada warga Desa Makmur yang menjadi TPP',
      'Semua yang menjaga netralitas politik adalah warga Desa Makmur',
      'Sebagian TPP bukan warga negara Indonesia',
    ],
    ans: 'B',
    explanation: 'Premis "Semua A adalah B" dan "Sebagian C adalah A" menghasilkan kesimpulan sah: "Sebagian C adalah B".',
  },
  {
    subtopic: 'Silogisme',
    question: 'Jika APBDes ditetapkan sebelum 31 Desember, maka Dana Desa Tahap I cair tepat waktu.\nDana Desa Tahap I di Desa X tidak cair tepat waktu.\nKesimpulan yang sah adalah...',
    opts: [
      'APBDes Desa X ditetapkan sebelum 31 Desember',
      'APBDes Desa X tidak ditetapkan sebelum 31 Desember',
      'Desa X tidak memiliki Kepala Desa',
      'Dana Desa Tahap II pasti ikut tertunda',
      'Semua desa di kecamatan tersebut terlambat',
    ],
    ans: 'B',
    explanation: 'Kaidah Modus Tollens: Jika P → Q dan ~Q, maka kesimpulannya ~P (APBDes tidak ditetapkan sebelum 31 Desember).',
  },
  {
    subtopic: 'Silogisme',
    question: 'Tidak ada anggota BPD yang boleh menjadi Direktur BUMDes.\nPak Hendra adalah Direktur BUMDes Sinar Jaya.\nKesimpulan yang tepat adalah...',
    opts: [
      'Pak Hendra adalah anggota BPD',
      'Pak Hendra bukan anggota BPD',
      'Pak Hendra adalah Kepala Desa',
      'Sebagian Direktur BUMDes adalah anggota BPD',
      'Pak Hendra adalah perangkat desa',
    ],
    ans: 'B',
    explanation: 'Karena himpunan anggota BPD dan Direktur BUMDes saling lepas, Pak Hendra (Direktur BUMDes) pasti bukan anggota BPD.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Semua desa yang rutin memutakhirkan SDGs Desa memiliki perencanaan RKPDes yang akurat.\nSemua desa dengan perencanaan RKPDes yang akurat mampu menyerap Dana Desa secara efektif.\nKesimpulan yang sah adalah...',
    opts: [
      'Sebagian desa yang memutakhirkan SDGs Desa tidak efektif menyerap Dana Desa',
      'Semua desa yang rutin memutakhirkan SDGs Desa mampu menyerap Dana Desa secara efektif',
      'Hanya desa besar yang bisa memutakhirkan SDGs Desa',
      'Tidak ada hubungan antara SDGs Desa dan Dana Desa',
      'Semua desa yang efektif pasti sudah menjadi Desa Mandiri',
    ],
    ans: 'B',
    explanation: 'Silogisme hipotetis (A → B dan B → C, maka A → C).',
  },
  {
    subtopic: 'Silogisme',
    question: 'Semua BUMDes berbadan hukum dapat mengakses kredit perbankan.\nBUMDes Maju Bersama belum berbadan hukum.\nKesimpulan yang sah adalah...',
    opts: [
      'BUMDes Maju Bersama pasti sudah mendapat kredit perbankan',
      'BUMDes Maju Bersama belum termasuk kelompok BUMDes berbadan hukum',
      'BUMDes Maju Bersama harus dibubarkan',
      'Semua BUMDes tidak dapat mengakses kredit perbankan',
      'BUMDes Maju Bersama tidak boleh memiliki usaha',
    ],
    ans: 'B',
    explanation: 'Dari premis hanya dapat disimpulkan secara sah bahwa BUMDes Maju Bersama belum termasuk kelompok berbadan hukum.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Dalam evaluasi 4 desa (P, Q, R, S): Desa P menyerahkan RKPDes lebih awal dari Desa Q. Desa R paling akhir. Desa S lebih awal dari Desa P. Urutan dari yang paling awal adalah...',
    opts: ['S – P – Q – R', 'P – S – Q – R', 'S – Q – P – R', 'Q – P – S – R', 'R – Q – P – S'],
    ans: 'A',
    explanation: 'S > P > Q dan R paling akhir → urutan S – P – Q – R.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Lima kader (Ani, Budi, Citra, Dedi, Eka) duduk berjajar. Ani di ujung kiri (kursi 1). Citra tepat di kanan Ani. Dedi tepat di antara Budi dan Eka. Siapakah yang duduk di kursi ke-4?',
    opts: ['Ani', 'Citra', 'Dedi', 'Budi', 'Eka'],
    ans: 'C',
    explanation: 'Kursi 1 = Ani, Kursi 2 = Citra. Tersisa kursi 3, 4, 5 untuk Budi, Dedi, Eka dengan Dedi di tengah → Dedi pasti di kursi ke-4.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Jadwal kunjungan PD ke 3 desa (A, B, C) pada Senin, Selasa, Rabu:\n- Desa B dikunjungi tepat sehari setelah Desa A.\n- Desa C tidak dikunjungi hari Rabu.\nDesa manakah yang dikunjungi pada hari Selasa?',
    opts: ['Desa A', 'Desa B', 'Desa C', 'Desa A atau C', 'Tidak dapat ditentukan'],
    ans: 'A',
    explanation: 'Karena C bukan Rabu, dan (A, B) harus berurutan, maka C = Senin, A = Selasa, B = Rabu.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Empat desa (K, L, M, N) memiliki kepadatan berbeda: K lebih padat dari L. M lebih padat dari K. N tidak lebih padat dari L. Desa yang paling sedikit penduduknya adalah...',
    opts: ['Desa K', 'Desa L', 'Desa M', 'Desa N', 'Desa K dan L'],
    ans: 'D',
    explanation: 'Urutan: M > K > L ≥ N → Desa N paling sedikit.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Empat proyek (Jalan, Irigasi, Posyandu, Pasar) dikerjakan berurutan pada TW 1–4:\n- Posyandu sebelum Jalan.\n- Irigasi tepat setelah Posyandu.\n- Pasar pada TW 4.\nProyek yang dikerjakan pada TW 2 adalah...',
    opts: ['Posyandu', 'Irigasi', 'Jalan', 'Pasar', 'Posyandu atau Jalan'],
    ans: 'B',
    explanation: 'Pasar = TW 4. Urutan TW 1–3: Posyandu (1), Irigasi (2), Jalan (3). Jadi TW 2 = Irigasi.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Setiap kegiatan PKTD wajib melibatkan tenaga kerja lokal desa.\nPembangunan saluran irigasi di Desa Lestari adalah kegiatan PKTD.\nKesimpulan yang benar adalah...',
    opts: [
      'Pembangunan saluran irigasi di Desa Lestari wajib melibatkan tenaga kerja lokal desa',
      'Pembangunan saluran irigasi tidak boleh memakai bahan lokal',
      'Semua proyek di Desa Lestari adalah PKTD',
      'Tenaga kerja lokal hanya bekerja di saluran irigasi',
      'Proyek tersebut harus diserahkan kepada kontraktor luar',
    ],
    ans: 'A',
    explanation: 'Modus Ponens: Semua PKTD → libatkan warga lokal. Irigasi = PKTD → wajib libatkan warga lokal.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Jika musim kemarau berkepanjangan, maka debit air embung desa menurun.\nJika debit air embung desa menurun, maka hasil panen padi berkurang.\nKesimpulan yang tepat adalah...',
    opts: [
      'Jika musim kemarau berkepanjangan, maka hasil panen padi berkurang',
      'Jika hasil panen berkurang, pasti karena kemarau',
      'Musim kemarau tidak memengaruhi embung desa',
      'Embung desa selalu kering setiap tahun',
      'Hasil panen padi selalu meningkat saat kemarau',
    ],
    ans: 'A',
    explanation: 'Silogisme hipotetis: P → Q dan Q → R menghasilkan P → R.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Sebagian peserta CAT TPP berasal dari jurusan Ilmu Sosial.\nSemua peserta CAT TPP berusia minimal 25 tahun.\nKesimpulan yang sah adalah...',
    opts: [
      'Semua lulusan Ilmu Sosial berusia 25 tahun',
      'Sebagian peserta yang berusia minimal 25 tahun berasal dari jurusan Ilmu Sosial',
      'Tidak ada peserta dari jurusan Ilmu Alam',
      'Semua peserta CAT TPP berasal dari jurusan Ilmu Sosial',
      'Peserta di bawah 25 tahun boleh mendaftar jika dari Ilmu Sosial',
    ],
    ans: 'B',
    explanation: 'Irisan "sebagian peserta (Ilmu Sosial)" berada di dalam himpunan "semua peserta (usia ≥ 25 tahun)".',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Skor tryout 4 pelamar: Nilai Rina lebih tinggi dari Tono. Nilai Sari lebih tinggi dari Rina. Nilai Udin di antara Tono dan Rina. Urutan dari nilai tertinggi ke terendah adalah...',
    opts: [
      'Sari – Rina – Udin – Tono',
      'Rina – Sari – Udin – Tono',
      'Sari – Udin – Rina – Tono',
      'Tono – Udin – Rina – Sari',
      'Sari – Rina – Tono – Udin',
    ],
    ans: 'A',
    explanation: 'Sari > Rina > Udin > Tono.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Dalam satu tim pendamping kecamatan ada 4 orang (F, G, H, I) yang hadir rapat bergiliran. F datang sebelum G. H datang setelah I. G datang tepat sebelum I. Siapa yang datang paling akhir?',
    opts: ['F', 'G', 'H', 'I', 'F atau G'],
    ans: 'C',
    explanation: 'Urutan kedatangan: F < G < I < H. Maka H datang paling akhir.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Semua Perdes harus disepakati bersama oleh Kepala Desa dan BPD.\nRancangan aturan X tidak disepakati oleh BPD.\nKesimpulan yang benar adalah...',
    opts: [
      'Rancangan aturan X bukan merupakan Perdes yang sah',
      'Kepala Desa boleh menetapkan X sebagai Perdes tanpa BPD',
      'BPD harus dibubarkan',
      'Rancangan aturan X otomatis menjadi Undang-Undang',
      'Semua aturan desa tidak memerlukan BPD',
    ],
    ans: 'A',
    explanation: 'Karena syarat mutlak Perdes adalah kesepakatan bersama Kades dan BPD, maka X tidak dapat menjadi Perdes yang sah.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Jika KPM aktif mendata sasaran 1.000 HPK, maka data stunting desa akurat.\nKPM di Desa Sentosa aktif mendata sasaran 1.000 HPK.\nKesimpulan yang sah adalah...',
    opts: [
      'Data stunting di Desa Sentosa akurat',
      'Desa Sentosa tidak memiliki balita',
      'Stunting di Desa Sentosa langsung nol dalam sehari',
      'KPM tidak perlu melapor ke Musdes',
      'Data stunting desa lain tidak akurat',
    ],
    ans: 'A',
    explanation: 'Kaidah Modus Ponens: P → Q dan P benar, maka Q benar.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Tiga dusun (Utara, Tengah, Selatan) mendapat giliran Musdus pada Kamis, Jumat, Sabtu. Dusun Selatan tidak boleh hari Jumat. Dusun Utara dilaksanakan sehari sebelum Dusun Selatan. Hari apakah Musdus Dusun Tengah?',
    opts: ['Kamis', 'Jumat', 'Sabtu', 'Kamis atau Sabtu', 'Tidak dapat ditentukan'],
    ans: 'A',
    explanation: 'Selatan ≠ Jumat, dan Utara tepat sebelum Selatan → satu-satunya kemungkinan Utara = Jumat, Selatan = Sabtu. Maka Tengah = Kamis.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Tidak ada perangkat desa yang boleh merangkap sebagai Pendamping Lokal Desa.\nPak Anton adalah Sekretaris Desa.\nSekretaris Desa adalah perangkat desa.\nKesimpulan yang sah adalah...',
    opts: [
      'Pak Anton tidak boleh merangkap sebagai Pendamping Lokal Desa',
      'Pak Anton boleh menjadi PLD di desa sebelah',
      'Pak Anton bukan perangkat desa',
      'Semua PLD adalah Sekretaris Desa',
      'Sebagian Sekretaris Desa boleh merangkap PLD',
    ],
    ans: 'A',
    explanation: 'Pak Anton ∈ Perangkat Desa, dan Perangkat Desa ∩ PLD = ∅, maka Pak Anton tidak boleh merangkap PLD.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Harga 4 komoditas BUMDes per kg: Kopi lebih mahal dari Cokelat. Lada lebih mahal dari Kopi. Kemiri lebih murah dari Cokelat. Komoditas termurah kedua adalah...',
    opts: ['Lada', 'Kopi', 'Cokelat', 'Kemiri', 'Kopi dan Cokelat'],
    ans: 'C',
    explanation: 'Urutan termahal ke termurah: Lada > Kopi > Cokelat > Kemiri. Jadi termurah kedua adalah Cokelat.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Semua pelamar TPP minimal berusia 25 tahun.\nDina berusia 23 tahun.\nKesimpulan yang tepat adalah...',
    opts: [
      'Dina belum memenuhi syarat usia pelamar TPP',
      'Dina boleh mendaftar khusus jenjang TAPM',
      'Dina sudah memenuhi syarat administrasi',
      'Sebagian pelamar berusia 23 tahun',
      'Syarat usia hanya berlaku untuk PLD',
    ],
    ans: 'A',
    explanation: 'Karena syarat mutlak usia minimal 25 tahun dan Dina baru 23 tahun, maka Dina belum memenuhi syarat usia.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Jarak 4 desa dari kantor kecamatan: Desa W lebih jauh dari Desa X. Desa Y lebih dekat dari Desa X. Desa Z lebih jauh dari Desa W. Desa yang paling dekat dengan kantor kecamatan adalah...',
    opts: ['Desa W', 'Desa X', 'Desa Y', 'Desa Z', 'Desa X dan Y'],
    ans: 'C',
    explanation: 'Urutan terjauh ke terdekat: Z > W > X > Y. Jadi yang paling dekat adalah Desa Y.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Semua laporan DRP harus diverifikasi setiap bulan.\nSebagian laporan bulan November belum diverifikasi.\nKesimpulan yang paling tepat adalah...',
    opts: [
      'Sebagian laporan bulan November masih menunggu proses verifikasi sesuai kewajiban bulanan',
      'Tidak ada laporan DRP yang diverifikasi',
      'Semua laporan November sudah selesai diverifikasi',
      'Verifikasi DRP hanya dilakukan setahun sekali',
      'Laporan yang belum diverifikasi bukan DRP',
    ],
    ans: 'A',
    explanation: 'Dari kedua premis, laporan yang belum diverifikasi tetap wajib diselesaikan verifikasinya sesuai ketentuan bulanan.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Lima dokumen (A, B, C, D, E) disusun bertumpuk dari bawah (1) ke atas (5). A di paling bawah. E tepat di atas C. B tepat di bawah D. Jika C di posisi ke-2, dokumen apakah yang berada paling atas (posisi 5)?',
    opts: ['A', 'B', 'C', 'D', 'E'],
    ans: 'D',
    explanation: 'Posisi 1 = A, Posisi 2 = C, maka E (tepat di atas C) = Posisi 3. Tersisa 4 dan 5 untuk B di bawah D → B = 4, D = 5 (paling atas).',
  },
  {
    subtopic: 'Silogisme',
    question: 'Jika BUMDes mengelola unit air bersih dengan baik, maka PADes meningkat.\nTernyata PADes tidak meningkat.\nKesimpulan yang sah adalah...',
    opts: [
      'BUMDes belum mengelola unit air bersih dengan baik',
      'BUMDes pasti sudah bangkrut',
      'Desa tidak memiliki sumber air',
      'PADes hanya berasal dari air bersih',
      'BUMDes harus ditutup',
    ],
    ans: 'A',
    explanation: 'Modus Tollens: P → Q dan ~Q menghasilkan ~P.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Empat kelompok tani (T1, T2, T3, T4) mendapat bantuan bibit: T2 mendapat lebih banyak dari T1. T4 mendapat lebih sedikit dari T3. T3 mendapat lebih sedikit dari T1. Kelompok mana yang mendapat bibit paling banyak?',
    opts: ['T1', 'T2', 'T3', 'T4', 'T1 dan T2'],
    ans: 'B',
    explanation: 'Urutan: T2 > T1 > T3 > T4. Jadi T2 mendapat paling banyak.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Semua desa berstatus Mandiri memiliki nilai IDM di atas 0,8155.\nDesa Sukamaju memiliki nilai IDM 0,8420.\nKesimpulan yang tepat adalah...',
    opts: [
      'Desa Sukamaju memenuhi ambang batas nilai IDM Desa Mandiri',
      'Desa Sukamaju berstatus Desa Tertinggal',
      'Nilai IDM Desa Sukamaju paling rendah se-Indonesia',
      'Semua desa memiliki nilai IDM 0,8420',
      'Desa Sukamaju tidak menerima Dana Desa',
    ],
    ans: 'A',
    explanation: 'Karena 0,8420 > 0,8155, Desa Sukamaju memenuhi ambang batas status Desa Mandiri.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Enam peserta duduk melingkar menghadap meja (urut searah jarum jam: 1–6). A duduk di posisi 1, berhadapan langsung dengan D (posisi 4). B di sebelah kanan A (posisi 2). C berhadapan dengan B. Di posisi manakah C duduk?',
    opts: ['Posisi 2', 'Posisi 3', 'Posisi 4', 'Posisi 5', 'Posisi 6'],
    ans: 'D',
    explanation: 'Pada lingkaran 6 kursi, pasangan berhadapan adalah (1,4), (2,5), (3,6). Karena B di posisi 2, maka C di posisi 5.',
  },
  {
    subtopic: 'Silogisme',
    question: 'Sebagian warga desa adalah penerima BLT Dana Desa.\nSemua penerima BLT Dana Desa ditetapkan melalui Musdesus.\nKesimpulan yang sah adalah...',
    opts: [
      'Semua warga desa ditetapkan melalui Musdesus',
      'Sebagian warga desa ditetapkan melalui Musdesus',
      'Tidak ada warga desa yang menerima BLT',
      'Semua peserta Musdesus adalah penerima BLT',
      'BLT Dana Desa tidak memerlukan Musdesus',
    ],
    ans: 'B',
    explanation: 'Sebagian warga ∈ Penerima BLT, dan Penerima BLT ⊂ Ditetapkan Musdesus → Sebagian warga desa ditetapkan melalui Musdesus.',
  },
  {
    subtopic: 'Penalaran Analitis',
    question: 'Waktu tempuh dari rumah PLD ke 3 desa: ke Desa Melati 25 menit, ke Desa Mawar 15 menit lebih lama dari Melati, dan ke Desa Anggrek 10 menit lebih cepat dari Mawar. Berapa menit waktu tempuh ke Desa Anggrek?',
    opts: ['20 menit', '25 menit', '30 menit', '35 menit', '40 menit'],
    ans: 'C',
    explanation: 'Melati = 25 menit. Mawar = 25 + 15 = 40 menit. Anggrek = 40 − 10 = 30 menit.',
  },
];

// Deterministic option builder with 5 unique options where correct answer is placed at a varied key (A..E)
function buildNumericQuestion(
  id: number,
  subtopic: string,
  question: string,
  correctText: string,
  distractors: [string, string, string, string],
  explanation: string,
  seedIdx: number
): Question {
  const pos = seedIdx % 5; // 0..4 -> A..E
  const arr = [...distractors];
  arr.splice(pos, 0, correctText);
  return {
    id,
    category: 'tka',
    categoryName: 'Tes Kemampuan Akademik (TKA)',
    subtopic,
    question,
    options: KEYS.map((key, i) => ({ key, text: arr[i] })),
    correctAnswer: KEYS[pos],
    explanation,
  };
}

function generateNumericBank(): Question[] {
  const list: Question[] = [];
  let seq = 1000;

  // A. 20 Deret Angka (4 per paket)
  const deretSeeds: [string, string, [string, string, string, string], string][] = [
    ['4, 7, 12, 19, 28, ...', '39', ['35', '37', '41', '43'], 'Selisih ganjil berturut-turut: +3, +5, +7, +9, +11 → 28 + 11 = 39.'],
    ['2, 6, 12, 20, 30, ...', '42', ['38', '40', '44', '46'], 'Selisih genap berturut-turut: +4, +6, +8, +10, +12 → 30 + 12 = 42.'],
    ['3, 5, 8, 13, 21, ...', '34', ['29', '31', '32', '36'], 'Deret Fibonacci (jumlah 2 suku sebelumnya): 13 + 21 = 34.'],
    ['5, 10, 8, 16, 14, 28, ...', '26', ['24', '30', '32', '56'], 'Pola ×2 lalu −2 bergantian: 28 − 2 = 26.'],
    ['100, 95, 85, 70, 50, ...', '25', ['20', '30', '35', '15'], 'Pola −5, −10, −15, −20, −25 → 50 − 25 = 25.'],
    ['2, 4, 8, 16, 32, ...', '64', ['48', '56', '60', '72'], 'Deret geometri rasio ×2: 32 × 2 = 64.'],
    ['1, 4, 9, 16, 25, ...', '36', ['32', '34', '38', '49'], 'Bilangan kuadrat sempurna (1², 2², 3², 4², 5², 6² = 36).'],
    ['7, 11, 15, 19, 23, ...', '27', ['25', '26', '28', '29'], 'Deret aritmatika beda +4: 23 + 4 = 27.'],
    ['81, 27, 9, 3, ...', '1', ['0', '2', '3', '1/3'], 'Deret geometri bagi 3 (÷3): 3 ÷ 3 = 1.'],
    ['6, 9, 15, 24, 39, ...', '63', ['54', '58', '60', '65'], 'Pola Fibonacci: 24 + 39 = 63.'],
    ['10, 13, 19, 28, 40, ...', '55', ['50', '52', '54', '58'], 'Selisih kelipatan 3: +3, +6, +9, +12, +15 → 40 + 15 = 55.'],
    ['50, 48, 44, 38, 30, ...', '20', ['18', '22', '24', '26'], 'Pola −2, −4, −6, −8, −10 → 30 − 10 = 20.'],
    ['3, 6, 12, 24, 48, ...', '96', ['72', '84', '90', '100'], 'Pola perkalian ×2: 48 × 2 = 96.'],
    ['11, 14, 12, 15, 13, 16, ...', '14', ['12', '13', '15', '17'], 'Pola +3 lalu −2 bergantian: 16 − 2 = 14.'],
    ['1, 3, 7, 15, 31, ...', '63', ['47', '55', '61', '65'], 'Pola ×2 + 1: 31 × 2 + 1 = 63.'],
    ['64, 32, 16, 8, ...', '4', ['2', '3', '5', '6'], 'Deret geometri ÷2: 8 ÷ 2 = 4.'],
    ['2, 5, 11, 20, 32, ...', '47', ['42', '44', '45', '50'], 'Selisih +3, +6, +9, +12, +15 → 32 + 15 = 47.'],
    ['90, 82, 74, 66, 58, ...', '50', ['48', '52', '54', '46'], 'Deret aritmatika beda −8: 58 − 8 = 50.'],
    ['4, 8, 6, 12, 10, 20, ...', '18', ['16', '22', '24', '40'], 'Pola ×2 lalu −2 bergantian: 20 − 2 = 18.'],
    ['2, 3, 5, 8, 12, 17, ...', '23', ['21', '22', '24', '25'], 'Selisih +1, +2, +3, +4, +5, +6 → 17 + 6 = 23.'],
  ];
  deretSeeds.forEach(([seqStr, ans, dist, exp], i) => {
    list.push(
      buildNumericQuestion(
        seq++,
        'Deret Angka',
        `Tentukan angka selanjutnya dari deret berikut: ${seqStr}`,
        ans,
        dist,
        exp,
        i
      )
    );
  });

  // B. 15 Persentase & Anggaran Desa (3 per paket)
  const pctConfigs = [
    { pagu: 900, p1: 20, p2: 3, label: 'selisih anggaran ketahanan pangan (20%) dan operasional Pemdes (3%)' },
    { pagu: 800, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 1000, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 850, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 1200, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 600, p1: 25, p2: 0, label: 'alokasi 25% untuk infrastruktur prioritas' },
    { pagu: 750, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 1100, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 950, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 1400, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 700, p1: 20, p2: 3, label: 'selisih alokasi ketahanan pangan (20%) dan operasional (3%)' },
    { pagu: 1500, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 500, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 1250, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 1000, p1: 20, p2: 3, label: 'selisih alokasi ketahanan pangan (20%) dan operasional (3%)' },
  ];
  pctConfigs.forEach((c, i) => {
    const pct = c.p2 > 0 ? c.p1 - c.p2 : c.p1;
    const val = (c.pagu * pct) / 100; // in millions
    const fmt = (m: number) => `Rp${(m * 1_000_000).toLocaleString('id-ID')}`;
    const ans = fmt(val);
    const d1 = fmt(Math.max(1, val - 10));
    const d2 = fmt(val + 10);
    const d3 = fmt(val + 20);
    const d4 = fmt(Math.max(2, val - 5));
    list.push(
      buildNumericQuestion(
        seq++,
        'Persentase & Anggaran',
        `Pagu Dana Desa suatu desa adalah ${fmt(c.pagu)}. Berapakah nominal ${c.label}?`,
        ans,
        [d1, d2, d3, d4],
        `Persentase = ${pct}%. Nominal = ${pct}% × ${fmt(c.pagu)} = ${ans}.`,
        i + 1
      )
    );
  });

  // C. 15 Perbandingan Senilai & Berbalik Nilai (3 per paket)
  const ratioConfigs: [number, number, number, string][] = [
    [12, 15, 10, 'pekerja rabat beton'],
    [8, 18, 12, 'pekerja drainase'],
    [10, 12, 8, 'pekerja embung desa'],
    [15, 16, 12, 'pekerja jalan usaha tani'],
    [9, 20, 15, 'pekerja talud desa'],
    [14, 15, 10, 'pekerja saluran irigasi'],
    [16, 15, 12, 'pekerja jembatan desa'],
    [6, 20, 10, 'pekerja posyandu'],
    [12, 14, 8, 'pekerja pasar desa'],
    [18, 10, 12, 'pekerja sumur bor'],
    [10, 18, 15, 'pekerja sanitasi'],
    [20, 9, 12, 'pekerja lumbung pangan'],
    [8, 15, 10, 'pekerja MCK komunal'],
    [15, 12, 9, 'pekerja rabat beton'],
    [12, 20, 16, 'pekerja jalan desa'],
  ];
  ratioConfigs.forEach(([w1, d1, d2, job], i) => {
    const w2 = (w1 * d1) / d2;
    list.push(
      buildNumericQuestion(
        seq++,
        'Perbandingan Berbalik Nilai',
        `Pekerjaan ${job} skema PKTD selesai oleh ${w1} orang dalam ${d1} hari. Agar selesai dalam ${d2} hari, berapa total pekerja yang dibutuhkan?`,
        `${w2} pekerja`,
        [`${w2 - 2} pekerja`, `${w2 + 2} pekerja`, `${w2 + 4} pekerja`, `${Math.max(1, w2 - 4)} pekerja`],
        `Perbandingan berbalik nilai: ${w1} × ${d1} = x × ${d2} → x = ${w1 * d1} / ${d2} = ${w2} pekerja.`,
        i + 2
      )
    );
  });

  // D. 15 Aritmatika Cepat & Aljabar (3 per paket)
  const arithConfigs: [string, number, string][] = [
    ['25% × 480 + 15 × 6', 210, '25% × 480 = 120; 15 × 6 = 90; 120 + 90 = 210.'],
    ['(18 × 12) − (18 × 2)', 180, 'Sifat distributif: 18 × (12 − 2) = 18 × 10 = 180.'],
    ['20% × 650 + 14 × 5', 200, '20% × 650 = 130; 14 × 5 = 70; 130 + 70 = 200.'],
    ['(24 × 15) − (24 × 5)', 240, '24 × (15 − 5) = 24 × 10 = 240.'],
    ['3/4 × 320 + 60', 300, '3/4 × 320 = 240; 240 + 60 = 300.'],
    ['12² − 44 + 25 × 2', 150, '144 − 44 + 50 = 150.'],
    ['35 × 8 − 80', 200, '280 − 80 = 200.'],
    ['50% × 340 + 30% × 100', 200, '170 + 30 = 200.'],
    ['15² − 125 + 40', 140, '225 − 125 + 40 = 140.'],
    ['(32 × 17) − (32 × 7)', 320, '32 × (17 − 7) = 32 × 10 = 320.'],
    ['40% × 450 − 30', 150, '180 − 30 = 150.'],
    ['2/5 × 400 + 90', 250, '160 + 90 = 250.'],
    ['16 × 15 − 100', 140, '240 − 100 = 140.'],
    ['(45 × 14) − (45 × 4)', 450, '45 × (14 − 4) = 45 × 10 = 450.'],
    ['75% × 200 + 25% × 400', 250, '150 + 100 = 250.'],
  ];
  arithConfigs.forEach(([expr, ans, exp], i) => {
    list.push(
      buildNumericQuestion(
        seq++,
        'Aritmatika Cepat',
        `Hasil dari ${expr} adalah...`,
        `${ans}`,
        [`${ans - 20}`, `${ans - 10}`, `${ans + 10}`, `${ans + 20}`],
        exp,
        i + 3
      )
    );
  });

  // E. 20 Soal Cerita Kecepatan, Rata-rata, Aljabar & Rasio (4 per paket)
  const wordProblems: [string, string, string, [string, string, string, string], string][] = [
    ['Jarak & Waktu', 'Seorang PLD menempuh jarak 45 km dengan kecepatan rata-rata 30 km/jam. Jika berangkat pukul 07.30 WIB, pukul berapa ia tiba?', '09.00 WIB', ['08.30 WIB', '08.45 WIB', '09.15 WIB', '09.30 WIB'], 'Waktu = 45/30 = 1,5 jam (1 jam 30 menit). 07.30 + 01.30 = 09.00 WIB.'],
    ['Rata-rata', 'Nilai IDM 4 desa berturut-turut adalah 0,72; 0,76; 0,80; dan 0,84. Berapa rata-rata nilai IDM keempat desa tersebut?', '0,78', ['0,75', '0,76', '0,79', '0,80'], '(0,72 + 0,76 + 0,80 + 0,84) / 4 = 3,12 / 4 = 0,78.'],
    ['Persentase Kenaikan', 'Omzet BUM Desa tahun 2025 sebesar Rp80.000.000, lalu naik 25% pada 2026. Berapa omzet tahun 2026?', 'Rp100.000.000', ['Rp90.000.000', 'Rp95.000.000', 'Rp105.000.000', 'Rp110.000.000'], 'Naik 25% = Rp20.000.000 → Rp80.000.000 + Rp20.000.000 = Rp100.000.000.'],
    ['Aljabar Linear', 'Jika 3x + 15 = 60, maka nilai dari 2x − 5 adalah...', '25', ['15', '20', '30', '35'], '3x = 45 → x = 15 → 2(15) − 5 = 25.'],
    ['Persentase Penurunan', 'Kasus stunting di Desa Harmoni turun dari 40 balita menjadi 28 balita. Berapa persen penurunannya?', '30%', ['20%', '25%', '28%', '35%'], 'Turun 12 balita → (12/40) × 100% = 30%.'],
    ['Rasio Anggaran', 'Perbandingan anggaran Pembangunan dan Pemberdayaan adalah 5 : 3 dengan jumlah Rp640.000.000. Berapa anggaran Pemberdayaan?', 'Rp240.000.000', ['Rp200.000.000', 'Rp280.000.000', 'Rp320.000.000', 'Rp400.000.000'], '(3 / 8) × Rp640.000.000 = Rp240.000.000.'],
    ['Persentase Bagian', 'Dari 160 peserta Musdes, 45% adalah perempuan. Berapa jumlah peserta laki-laki yang hadir?', '88 orang', ['72 orang', '80 orang', '84 orang', '92 orang'], 'Laki-laki = 55% × 160 = 88 orang.'],
    ['Bagi Hasil BUMDes', 'Laba bersih BUMDes Rp60.000.000: 35% ke PADes, 40% tambah modal, sisanya dana sosial. Berapa nominal dana sosial?', 'Rp15.000.000', ['Rp12.000.000', 'Rp18.000.000', 'Rp21.000.000', 'Rp24.000.000'], 'Sisa = 25% × Rp60.000.000 = Rp15.000.000.'],
    ['HOK PKTD', 'Proyek drainase Rp120.000.000 (porsi upah PKTD 50%). Jika upah Rp100.000/hari selama 20 hari, berapa rata-rata pekerja per hari?', '30 pekerja', ['20 pekerja', '25 pekerja', '35 pekerja', '40 pekerja'], 'Upah = Rp60.000.000 → 600 HOK / 20 hari = 30 pekerja/hari.'],
    ['Sistem Persamaan', 'Jumlah dua bilangan adalah 90 dan selisihnya 18. Berapakah bilangan yang lebih besar?', '54', ['48', '50', '52', '56'], '2a = 90 + 18 = 108 → a = 54.'],
    ['Jarak & Waktu', 'Pendamping Desa berkendara 60 km selama 1 jam 15 menit. Berapa kecepatan rata-ratanya?', '48 km/jam', ['40 km/jam', '45 km/jam', '50 km/jam', '54 km/jam'], '1 jam 15 menit = 1,25 jam. v = 60 / 1,25 = 48 km/jam.'],
    ['Perbandingan Senilai', 'Membangun 40 m drainase butuh 160 sak semen. Berapa sak semen untuk 65 m drainase spesifikasi sama?', '260 sak', ['240 sak', '250 sak', '270 sak', '280 sak'], '4 sak/m × 65 m = 260 sak.'],
    ['Pecahan Populasi', 'Dari 320 KK di desa, 3/8 bekerja sebagai petani dan 1/4 peternak. Berapa total KK petani dan peternak?', '200 KK', ['180 KK', '190 KK', '210 KK', '220 KK'], '120 + 80 = 200 KK.'],
    ['Aljabar Linear', 'Jika 4y − 12 = 68, maka nilai dari y + 10 adalah...', '30', ['20', '25', '28', '35'], '4y = 80 → y = 20 → y + 10 = 30.'],
    ['Rata-rata Gabungan', 'Rata-rata nilai tryout 4 pelamar adalah 75. Setelah pelamar ke-5 bergabung dengan nilai 85, berapa rata-rata baru?', '77', ['76', '78', '79', '80'], 'Total = (4×75) + 85 = 385. Rata-rata = 385 / 5 = 77.'],
    ['Persentase Diskon', 'Kantor desa membeli printer seharga Rp2.500.000 dengan diskon 12%. Berapa harga yang harus dibayar?', 'Rp2.200.000', ['Rp2.100.000', 'Rp2.150.000', 'Rp2.250.000', 'Rp2.300.000'], 'Diskon = 12% × Rp2.500.000 = Rp300.000 → Bayar = Rp2.200.000.'],
    ['Rasio Populasi', 'Perbandingan jumlah warga Dusun A dan Dusun B adalah 4 : 5. Jika selisihnya 120 jiwa, berapa jumlah warga Dusun B?', '600 jiwa', ['480 jiwa', '520 jiwa', '560 jiwa', '640 jiwa'], 'Selisih rasio = 1 → 120 jiwa. Dusun B = 5 × 120 = 600 jiwa.'],
    ['Kecepatan', 'Jarak dua desa 36 km ditempuh sepeda motor dengan kecepatan 48 km/jam. Berapa menit waktu tempuhnya?', '45 menit', ['35 menit', '40 menit', '50 menit', '55 menit'], 'Waktu = 36/48 = 3/4 jam = 45 menit.'],
    ['Pecahan & Desimal', 'Nilai dari 0,75 + 3/4 + 50% adalah...', '2,0', ['1,5', '1,75', '2,25', '2,5'], '0,75 + 0,75 + 0,50 = 2,0.'],
    ['Sistem Persamaan', 'Harga 2 rim kertas dan 1 kotak spidol Rp140.000. Jika harga 1 rim kertas Rp55.000, berapa harga 1 kotak spidol?', 'Rp30.000', ['Rp25.000', 'Rp35.000', 'Rp40.000', 'Rp45.000'], '2(55.000) + s = 140.000 → 110.000 + s = 140.000 → s = Rp30.000.'],
  ];
  wordProblems.forEach(([sub, q, ans, dist, exp], i) => {
    list.push(buildNumericQuestion(seq++, sub, q, ans, dist, exp, i + 4));
  });

  return list;
}

// Assemble 175 unique TKA questions (90 Verbal/Logika + 85 Numerik = 175 -> 35 per package x 5)
export function getTkaQuestionsForPackage(packageIndex: number): Question[] {
  const sinonim = SINONIM_ITEMS.map(([word, ans, dist, exp], i) =>
    buildNumericQuestion(
      i + 1,
      'Sinonim',
      `Sinonim (persamaan kata) dari kata "${word}" adalah...`,
      ans,
      dist,
      exp,
      i
    )
  );
  const antonim = ANTONIM_ITEMS.map(([word, ans, dist, exp], i) =>
    buildNumericQuestion(
      i + 1,
      'Antonim',
      `Antonim (lawan kata) dari kata "${word}" adalah...`,
      ans,
      dist,
      exp,
      i + 2
    )
  );
  const analogi = ANALOGI_ITEMS.map(([prompt, ans, dist, exp], i) =>
    buildNumericQuestion(i + 1, 'Analogi Kata', prompt, ans, dist, exp, i + 1)
  );
  const logika = LOGIKA_ITEMS.map((item, i) => makeTKA(item, i + 1));
  const numerik = generateNumericBank(); // 85 questions

  // Slice cleanly per package (0..4):
  // 4 Sinonim + 4 Antonim + 4 Analogi + 6 Logika + 17 Numerik = 35 TKA per package!
  const p = packageIndex % 5;
  const pick = <T,>(arr: T[], count: number): T[] => {
    const start = p * count;
    return arr.slice(start, start + count);
  };

  // Numerik has 20 deret (4/pkg), 15 pct (3/pkg), 15 ratio (3/pkg), 15 arith (3/pkg), 20 word (4/pkg) = 17/pkg
  const deretSlice = numerik.slice(0, 20).slice(p * 4, p * 4 + 4);
  const pctSlice = numerik.slice(20, 35).slice(p * 3, p * 3 + 3);
  const ratioSlice = numerik.slice(35, 50).slice(p * 3, p * 3 + 3);
  const arithSlice = numerik.slice(50, 65).slice(p * 3, p * 3 + 3);
  const wordSlice = numerik.slice(65, 85).slice(p * 4, p * 4 + 4);

  return [
    ...pick(sinonim, 4),
    ...pick(antonim, 4),
    ...pick(analogi, 4),
    ...pick(logika, 6),
    ...deretSlice,
    ...pctSlice,
    ...ratioSlice,
    ...arithSlice,
    ...wordSlice,
  ];
}
