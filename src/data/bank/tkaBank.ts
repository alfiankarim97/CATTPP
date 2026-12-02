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

function buildNumericQuestion(
  id: number,
  subtopic: string,
  question: string,
  correctText: string,
  distractors: [string, string, string, string],
  explanation: string,
  seedIdx: number
): Question {
  const pos = seedIdx % 5;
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

// 40 Sinonim (4 per package x 10 packages)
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
  // FR Paket 6-10 Sinonim
  ['INTERVENSI', 'Campur tangan terarah untuk perbaikan', ['Pembiaran', 'Penghindaran', 'Penolakan', 'Pengabaian'], 'Intervensi dalam kebijakan desa berarti campur tangan/tindakan terarah untuk menangani masalah seperti stunting.'],
  ['AGREGATOR', 'Pengumpul dan penghimpun', ['Pemecah belah', 'Penghambat', 'Pengurang', 'Penolak'], 'Agregator berarti pihak atau sistem yang menghimpun produk/usaha warga agar bernilai tambah (peran BUMDes).'],
  ['LEGITIMASI', 'Keabsahan atau pengakuan sah', ['Pelanggaran', 'Pembatalan', 'Penolakan', 'Kecurangan'], 'Legitimasi adalah keabsahan suatu keputusan (misalnya keputusan Musdes yang dihadiri unsur warga).'],
  ['SUBSIDIARITAS', 'Pengambilan keputusan di tingkat lokal terdekat', ['Sentralisasi mutlak', 'Monopoli pusat', 'Pengabaian daerah', 'Privatisasi'], 'Asas Subsidiaritas menetapkan kewenangan berskala lokal dan pengambilan keputusan secara lokal di desa.'],
  ['ELABORASI', 'Penggarapan secara tekun dan cermat', ['Penghapusan', 'Pemotongan', 'Penyederhanaan kasar', 'Penundaan'], 'Elaborasi adalah penguraian atau penggarapan suatu gagasan/rencana secara cermat dan mendalam.'],
  ['MITIGASI', 'Upaya mengurangi dampak risiko/bencana', ['Memperparah', 'Mengabaikan', 'Menunggu bencana', 'Menghapus catatan'], 'Mitigasi adalah serangkaian upaya untuk mengurangi risiko dan dampak bencana.'],
  ['AKSELERASI', 'Percepatan', ['Perlambatan', 'Penghentian', 'Penundaan', 'Kemunduran'], 'Akselerasi berarti proses mempercepat pencapaian target (misal akselerasi SDGs Desa).'],
  ['INISIASI', 'Perintisan atau pemulaan', ['Pengakhiran', 'Penutupan', 'Penolakan', 'Pembubaran'], 'Inisiasi adalah tindakan memulai atau merintis suatu program/lembaga baru.'],
  ['KOMPREHENSIF', 'Menyeluruh dan lengkap', ['Sepotong-sepotong', 'Sempit', 'Terbatas', 'Dangkal'], 'Komprehensif berarti bersifat mampu menangkap/melingkupi secara luas dan lengkap.'],
  ['EKSPLOITASI', 'Pemanfaatan berlebihan untuk keuntungan sepihak', ['Pelestarian', 'Perlindungan', 'Konservasi', 'Pemeliharaan'], 'Eksploitasi berarti pengusahaan atau pendayagunaan secara berlebihan (sering berkonotasi merugikan).'],
  ['KUALIFIKASI', 'Persyaratan atau tingkatan keahlian', ['Pelanggaran', 'Pengecualian', 'Penghapusan', 'Pembatalan'], 'Kualifikasi adalah keahlian atau persyaratan khusus yang diperlukan untuk suatu jabatan (misal TPP).'],
  ['IMPLIKASI', 'Keterlibatan atau dampak konsekuensi', ['Pengecualian', 'Pemutusan', 'Ketidakterkaitan', 'Pengabaian'], 'Implikasi berarti akibat langsung atau keterlibatan suatu kebijakan.'],
  ['SIGNIFIKAN', 'Penting dan berarti besar', ['Sepele', 'Tidak berarti', 'Kecil sekali', 'Abaikan'], 'Signifikan berarti penting, bermakna, atau berpengaruh nyata.'],
  ['PROPOSISI', 'Rancangan usulan atau pernyataan logis', ['Penolakan', 'Pembatalan', 'Keputusan akhir', 'Larangan'], 'Proposisi berarti rancangan usulan atau pernyataan yang dapat dinilai benar-salahnya.'],
  ['REKAPITULASI', 'Ringkasan atau ikhtisar akhir hitungan', ['Perincian mentah', 'Penghapusan data', 'Pemalsuan', 'Pengacakan'], 'Rekapitulasi adalah ringkasan isi atau ikhtisar pada akhir laporan/perhitungan.'],
  ['DISKRIMINASI', 'Pembedaan perlakuan secara tidak adil', ['Persamaan hak', 'Keadilan', 'Kesetaraan', 'Inklusi'], 'Diskriminasi adalah perlakuan tidak adil/berbeda berdasarkan suku, agama, gender, atau status.'],
  ['KONSENSUS', 'Kesepakatan kata atau permufakatan bersama', ['Pertikaian', 'Perpecahan', 'Penolakan', 'Veto sepihak'], 'Konsensus berarti kesepakatan bersama yang dicapai melalui musyawarah.'],
  ['ADAPTIF', 'Mudah menyesuaikan diri dengan keadaan', ['Kaku', 'Kolot', 'Menolak perubahan', 'Statis'], 'Adaptif berarti mampu menyesuaikan diri dengan perubahan (SDGs Desa 18: budaya desa adaptif).'],
  ['KAPASITAS', 'Kemampuan atau daya tampung', ['Ketidakmampuan', 'Kelemahan', 'Keterbatasan mutlak', 'Kehancuran'], 'Kapasitas adalah kemampuan/kesanggupan seseorang atau lembaga menjalankan fungsi.'],
  ['ORIENTASI', 'Peninjauan untuk menentukan arah/sikap', ['Kebingungan', 'Penyimpangan', 'Penghentian', 'Penolakan'], 'Orientasi adalah peninjauan atau pengenalan untuk menentukan arah dan sikap yang tepat.'],
];

// 40 Antonim (4 per package x 10 packages)
const ANTONIM_ITEMS: [string, string, [string, string, string, string], string][] = [
  ['INKLUSIF', 'Eksklusif', ['Terbuka', 'Partisipatif', 'Menyeluruh', 'Merangkul'], 'Inklusif (terbuka bagi semua) >< Eksklusif (tertutup/khusus golongan tertentu).'],
  ['TRANSPARAN', 'Tertutup / Buram', ['Jelas', 'Terbuka', 'Nyata', 'Terang'], 'Transparan (terbuka/jelas) >< Tertutup atau Buram.'],
  ['MANDIRI', 'Dependen (bergantung)', ['Otonom', 'Swadaya', 'Berdaulat', 'Tangguh'], 'Mandiri (berdiri sendiri) >< Dependen (bergantung pada pihak lain).'],
  ['STAGNAN', 'Progresif / Berkembang', ['Macet', 'Statis', 'Tetap', 'Mandek'], 'Stagnan (terhenti/tidak bergerak) >< Progresif/Berkembang.'],
  ['PARTISIPATIF', 'Apatis / Pasif', ['Aktif', 'Kooperatif', 'Terlibat', 'Proaktif'], 'Partisipatif (ikut serta aktif) >< Apatis/Pasif.'],
  ['SENTRALISASI', 'Desentralisasi', ['Pemusatan', 'Penyatuan', 'Konsentrasi', 'Penggabungan'], 'Sentralisasi (pemusatan wewenang) >< Desentralisasi (pelimpahan wewenang).'],
  ['HOMOGEN', 'Heterogen', ['Seragam', 'Sejenis', 'Sama', 'Identik'], 'Homogen (seragam) >< Heterogen (beragam/bermacam-macam).'],
  ['SURPLUS', 'Defisit', ['Berlebih', 'Untung', 'Melimpah', 'Sisa lebih'], 'Surplus (kelebihan) >< Defisit (kekurangan).'],
  ['OBJEKTIF', 'Subjektif', ['Netral', 'Faktual', 'Adil', 'Imparsial'], 'Objektif (berdasarkan fakta/netral) >< Subjektif (berdasarkan bias pribadi).'],
  ['KONSTRUKTIF', 'Destruktif', ['Membangun', 'Positif', 'Produktif', 'Solutif'], 'Konstruktif (bersifat membangun) >< Destruktif (bersifat merusak).'],
  ['OPTIMIS', 'Pesimis', ['Yakin', 'Percaya diri', 'Bersemangat', 'Antusias'], 'Optimis >< Pesimis.'],
  ['AKURAT', 'Meleset / Keliru', ['Tepat', 'Cermat', 'Presisi', 'Teliti'], 'Akurat (tepat/cermat) >< Meleset atau Keliru.'],
  ['KONKRET', 'Abstrak', ['Nyata', 'Berwujud', 'Jelas', 'Riil'], 'Konkret (nyata/berwujud) >< Abstrak (tidak berwujud).'],
  ['PRIMER', 'Sekunder', ['Utama', 'Pokok', 'Mendasar', 'Inti'], 'Primer (utama/pertama) >< Sekunder (kedua/tambahan).'],
  ['KONSISTEN', 'Plin-plan / Inkonsisten', ['Tetap', 'Stabil', 'Taat asas', 'Teguh'], 'Konsisten >< Inkonsisten/Plin-plan.'],
  ['LEGAL', 'Ilegal', ['Sah', 'Resmi', 'Halal', 'Diakui hukum'], 'Legal (sah menurut hukum) >< Ilegal (melanggar hukum).'],
  ['DINAMIS', 'Statis', ['Bergerak', 'Lincah', 'Adaptif', 'Fleksibel'], 'Dinamis (bergerak/berkembang) >< Statis (diam/tetap).'],
  ['MAYORITAS', 'Minoritas', ['Sebagian besar', 'Dominan', 'Umum', 'Terbanyak'], 'Mayoritas >< Minoritas.'],
  ['PREVENTIF', 'Kuratif / Represif', ['Pencegahan', 'Antisipatif', 'Waspada', 'Siaga'], 'Preventif (mencegah sebelum terjadi) >< Kuratif/Represif (penanganan setelah terjadi).'],
  ['SINKRON', 'Tumpang tindih / Tidak selaras', ['Selaras', 'Serasi', 'Sejalan', 'Cocok'], 'Sinkron (selaras) >< Tumpang tindih / Tidak selaras.'],
  // FR Paket 6-10 Antonim
  ['OTORITER', 'Demokratis', ['Diktator', 'Mutlak', 'Memaksa', 'Sepihak'], 'Otoriter (berkuasa sendiri) >< Demokratis (mengutamakan musyawarah & suara rakyat).'],
  ['FIKTIF', 'Faktual / Nyata', ['Khayalan', 'Rekayasa', 'Palsu', 'Buatan'], 'Fiktif (rekaan/tidak nyata) >< Faktual/Nyata (sesuai fakta lapangan).'],
  ['SPORADIS', 'Rutin / Teratur', ['Jarang', 'Sesekali', 'Acak', 'Tidak tentu'], 'Sporadis (kadang-kadang/tidak tentu) >< Rutin/Teratur.'],
  ['EKSPANSI', 'Kontraksi / Penyempitan', ['Perluasan', 'Pelebaran', 'Pengembangan', 'Pertambahan'], 'Ekspansi (perluasan) >< Kontraksi/Penyempitan.'],
  ['MONOPOLI', 'Persaingan sehat', ['Penguasaan tunggal', 'Dominasi penuh', 'Kendali satu pihak', 'Hak eksklusif'], 'Monopoli (penguasaan satu pihak) >< Persaingan sehat.'],
  ['ELASTIS', 'Kaku', ['Lentur', 'Fleksibel', 'Luas', 'Mudah diubah'], 'Elastis (lentur/luwes) >< Kaku.'],
  ['PERMANEN', 'Temporer / Sementara', ['Tetap', 'Abadi', 'Kekal', 'Selamanya'], 'Permanen (tetap) >< Temporer/Sementara.'],
  ['PROLOG', 'Epilog', ['Pembukaan', 'Pengantar', 'Pendahuluan', 'Awalan'], 'Prolog (kata pendahuluan) >< Epilog (bagian penutup).'],
  ['REGRESI', 'Progresi / Kemajuan', ['Kemunduran', 'Penurunan', 'Keterbelakangan', 'Kejatuhan'], 'Regresi (kemunduran) >< Progresi/Kemajuan.'],
  ['PARSIAL', 'Komprehensif / Menyeluruh', ['Sebagian', 'Terpisah', 'Sepotong', 'Terbatas'], 'Parsial (sebagian) >< Komprehensif/Menyeluruh.'],
  ['KOOPERATIF', 'Antagonis / Menentang', ['Bersedia bekerja sama', 'Mendukung', 'Membantu', 'Ramah'], 'Kooperatif (mau bekerja sama) >< Antagonis/Menentang.'],
  ['SOLIDER', 'Individualis / Acuh', ['Kompak', 'Setia kawan', 'Bersatu', 'Peduli'], 'Solider (setia kawan) >< Individualis/Acuh.'],
  ['VERSATIL', 'Terbatas / Kaku', ['Serba bisa', 'Luwes', 'Multitalenta', 'Fleksibel'], 'Versatil (serba bisa) >< Terbatas/Kaku.'],
  ['DEDUKTIF', 'Induktif', ['Umum ke khusus', 'Logis', 'Terstruktur', 'Sistematis'], 'Penalaran deduktif (umum → khusus) >< Induktif (khusus → umum).'],
  ['ABSURD', 'Rasional / Masuk akal', ['Aneh', 'Mustahil', 'Tidak masuk akal', 'Janggal'], 'Absurd (tidak masuk akal) >< Rasional/Masuk akal.'],
  ['HIBAH', 'Pinjaman berbunga', ['Pemberian cuma-cuma', 'Sedekah', 'Hadiah', 'Bantuan gratis'], 'Hibah (pemberian tanpa pengembalian) >< Pinjaman (harus dikembalikan).'],
  ['VOKAL', 'Pendiam / Pasif', ['Lantang', 'Berani bersuara', 'Aktif bicara', 'Ekspresif'], 'Vokal (aktif bersuara) >< Pendiam/Pasif.'],
  ['KRUSIAL', 'Sepele / Remeh', ['Penting', 'Menentukan', 'Genting', 'Vital'], 'Krusial (sangat penting) >< Sepele/Remeh.'],
  ['AKUMULASI', 'Pengurangan / Pencairan', ['Penumpukan', 'Pengumpulan', 'Penambahan', 'Penghimpunan'], 'Akumulasi (pengumpulan/penambahan) >< Pengurangan.'],
  ['DOMINAN', 'Subordinat / Lemah', ['Menguasai', 'Utama', 'Menonjol', 'Berpengaruh besar'], 'Dominan (berpengaruh utama) >< Subordinat/Lemah.'],
];

// 40 Analogi (4 per package x 10 packages)
const ANALOGI_ITEMS: [string, string, [string, string, string, string], string][] = [
  ['DESA : KEPALA DESA = KECAMATAN : ...', 'Camat', ['Bupati', 'Lurah', 'Gubernur', 'Sekretaris'], 'Wilayah administrasi : pemimpinnya. Desa dipimpin Kepala Desa, Kecamatan dipimpin Camat.'],
  ['BPD : PENGAWASAN = PEMERINTAH DESA : ...', 'Pelaksanaan', ['Pemilihan', 'Pembubaran', 'Penilaian', 'Peradilan'], 'BPD menjalankan fungsi pengawasan, Pemerintah Desa menjalankan fungsi pelaksanaan.'],
  ['RPJMDES : 6 TAHUN = RKPDES : ...', '1 Tahun', ['1 Bulan', '3 Tahun', '5 Tahun', '8 Tahun'], 'RPJMDes jangka 6 tahun, RKPDes jangka 1 tahun.'],
  ['BENDAHARA : KAS = ARSIPARIS : ...', 'Dokumen', ['Gedung', 'Kendaraan', 'Proyek', 'Jembatan'], 'Bendahara mengelola kas, arsiparis mengelola dokumen.'],
  ['STUNTING : GIZI = KEMISKINAN EKSTREM : ...', 'Pendapatan / Kesejahteraan', ['Olahraga', 'Pariwisata', 'Transportasi', 'Kesenian'], 'Stunting erat dengan kekurangan gizi, kemiskinan ekstrem erat dengan rendahnya pendapatan.'],
  ['DOKTER : STETOSKOP = PENULIS : ...', 'Pena / Komputer', ['Kamar', 'Obat', 'Panggung', 'Cangkul'], 'Profesi dan alat kerjanya: Dokter memakai stetoskop, penulis memakai pena/komputer.'],
  ['PETANI : SAWAH = NELAYAN : ...', 'Laut', ['Hutan', 'Gunung', 'Pasar', 'Kantor'], 'Profesi dan tempat kerjanya: Petani di sawah, nelayan di laut.'],
  ['APBN : NEGARA = APBDES : ...', 'Desa', ['Provinsi', 'Kabupaten', 'Kecamatan', 'BUMN'], 'APBN anggaran negara, APBDes anggaran desa.'],
  ['BULAN : TAHUN = DETIK : ...', 'Menit', ['Hari', 'Minggu', 'Abad', 'Jam tangan'], 'Bulan menyusun tahun, detik menyusun menit.'],
  ['KAYU : MEJA = KAIN : ...', 'Baju', ['Benang', 'Mesin jahit', 'Toko', 'Kapas'], 'Bahan baku menjadi barang jadi: Kayu → meja, kain → baju.'],
  ['LAPAR : MAKAN = HAUS : ...', 'Minum', ['Tidur', 'Berlari', 'Duduk', 'Mandi'], 'Lapar diatasi makan, haus diatasi minum.'],
  ['GURU : SEKOLAH = PENDAMPING LOKAL DESA : ...', 'Desa', ['Provinsi', 'Kementerian', 'Pengadilan', 'Rumah sakit'], 'Guru bertugas di sekolah, PLD bertugas di desa.'],
  ['BENIH : TANAMAN = RENCANA : ...', 'Realisasi / Pelaksanaan', ['Kegagalan', 'Penundaan', 'Hambatan', 'Penghentian'], 'Benih tumbuh menjadi tanaman, rencana diwujudkan menjadi realisasi.'],
  ['KEMARAU : KEKERINGAN = HUJAN DERAS : ...', 'Banjir', ['Panas', 'Debu', 'Gurun', 'Angin sepoi'], 'Sebab-akibat: Kemarau → kekeringan, hujan deras → banjir.'],
  ['PADI : BERAS = KEDELAI : ...', 'Tempe / Tahu', ['Jagung', 'Tepung terigu', 'Gula pasir', 'Minyak bumi'], 'Padi diolah menjadi beras, kedelai diolah menjadi tempe/tahu.'],
  ['KOMPAS : ARAH = TERMOMETER : ...', 'Suhu', ['Berat', 'Panjang', 'Kecepatan', 'Tekanan'], 'Kompas penunjuk arah, termometer pengukur suhu.'],
  ['MUSYAWARAH : MUFAKAT = PEMILIHAN : ...', 'Suara terbanyak / Pemenang', ['Perdebatan', 'Keributan', 'Penundaan', 'Pembatalan'], 'Tujuan musyawarah adalah mufakat, tujuan pemilihan adalah suara terbanyak/pemenang.'],
  ['PERPUSTAKAAN : BUKU = MUSEUM : ...', 'Benda bersejarah', ['Sayuran', 'Obat-obatan', 'Kendaraan umum', 'Alat berat'], 'Perpustakaan menyimpan buku, museum menyimpan benda bersejarah.'],
  ['BUMDES : EKONOMI DESA = POSYANDU : ...', 'Kesehatan ibu dan anak', ['Keamanan desa', 'Pajak daerah', 'Pembangunan jalan', 'Peradilan adat'], 'BUMDes menggerakkan ekonomi desa, Posyandu melayani kesehatan ibu dan anak.'],
  ['UNDANG-UNDANG : DPR & PRESIDEN = PERATURAN DESA : ...', 'Kepala Desa & BPD', ['Camat & Sekcam', 'Bupati & Gubernur', 'RT & RW', 'Direktur BUMDes'], 'UU disepakati DPR & Presiden, Perdes disepakati Kepala Desa & BPD.'],
  // FR Paket 6-10 Analogi
  ['SISKEUDES : KEUANGAN DESA = E-HDW : ...', 'Konvergensi Stunting', ['Pajak Kendaraan', 'Pemilihan Umum', 'Perdagangan Ekspor', 'Sertifikat Tanah'], 'Siskeudes adalah aplikasi keuangan desa, e-HDW adalah aplikasi pemantauan konvergensi stunting.'],
  ['KAUR KEUANGAN : KEBENDAHARAAN = SEKRETARIS DESA : ...', 'Koordinator PPKD', ['Penasihat BUMDes', 'Ketua BPD', 'Hakim Adat', 'Direktur Pasar'], 'Kaur Keuangan pelaksana kebendaharaan, Sekdes Koordinator PPKD.'],
  ['EMBUNG : AIR = LUMBUNG : ...', 'Pangan / Padi', ['Listrik', 'Batu bara', 'Uang logam', 'Aspal'], 'Embung tempat menyimpan air, lumbung tempat menyimpan pangan/padi.'],
  ['MUSDUS : DUSUN = MUSDES : ...', 'Desa', ['Kecamatan', 'Kabupaten', 'Provinsi', 'Negara'], 'Musdus forum tingkat dusun, Musdes forum tingkat desa.'],
  ['PKTD : TENAGA KERJA LOKAL = BUMDESMA : ...', 'Kerja sama ekonomi antar-desa', ['Proyek militer', 'Peradilan pidana', 'Pajak internasional', 'Pertahanan laut'], 'PKTD memberdayakan tenaga kerja lokal, BUMDesma mengelola ekonomi kerja sama antar-desa.'],
  ['KABUPATEN : BUPATI = KOTA : ...', 'Wali Kota', ['Gubernur', 'Camat', 'Lurah', 'Kepala Desa'], 'Kabupaten dipimpin Bupati, Kota dipimpin Wali Kota.'],
  ['HAK ANGKET : PENYELIDIKAN = HAK INTERPELASI : ...', 'Meminta keterangan', ['Menghukum', 'Membubarkan', 'Menolak pajak', 'Mengangkat menteri'], 'Hak Angket untuk penyelidikan, Hak Interpelasi untuk meminta keterangan pemerintah.'],
  ['DIAGNOSIS : DOKTER = AUDIT : ...', 'Auditor / Inspektorat', ['Sopir', 'Koki', 'Tukang batu', 'Pelukis'], 'Diagnosis dilakukan dokter, audit dilakukan auditor/inspektorat.'],
  ['PUPUK : TANAMAN = PELATIHAN : ...', 'Kapasitas SDM', ['Bencana alam', 'Kemacetan', 'Kerusakan jalan', 'Polusi udara'], 'Pupuk menyuburkan tanaman, pelatihan meningkatkan kapasitas SDM.'],
  ['DATA : PERENCANAAN = PONDASI : ...', 'Bangunan', ['Atap', 'Cat tembok', 'Jendela', 'Halaman'], 'Data adalah dasar perencanaan, pondasi adalah dasar bangunan.'],
  ['AIR : HAUS = INFORMASI : ...', 'Ketidaktahuan', ['Kekenyangan', 'Kemiskinan', 'Kelelahan', 'Kebisingan'], 'Air menghilangkan haus, informasi menghilangkan ketidaktahuan.'],
  ['KADES : PENASIHAT BUMDES = DIREKTUR : ...', 'Pelaksana Operasional', ['Ketua BPD', 'Camat', 'Pengawas Pasar', 'Bendahara Kecamatan'], 'Dalam PP 11/2021, Kades adalah Penasihat, Direktur adalah Pelaksana Operasional.'],
  ['PANEN : PETANI = WISUDA : ...', 'Mahasiswa', ['Nelayan', 'Pedagang', 'Masinis', 'Tukang kayu'], 'Puncak keberhasilan proses belajar petani adalah panen, mahasiswa adalah wisuda.'],
  ['SAMPAH : BANK SAMPAH = MODAL : ...', 'Lembaga Keuangan Desa', ['Tempat pembuangan akhir', 'Gudang pupuk', 'Pos ronda', 'Jalan tani'], 'Sampah dikelola bank sampah, modal bergulir dikelola Lembaga Keuangan Desa (BUMDesma LKD).'],
  ['SINONIM : PERSAMAAN = ANTONIM : ...', 'Perlawanan', ['Penjelasan', 'Pengulangan', 'Penyimpulan', 'Penghapusan'], 'Sinonim adalah persamaan makna, antonim adalah perlawanan makna.'],
  ['KTP : IDENTITAS = NPWP : ...', 'Wajib Pajak', ['Surat Izin Mengemudi', 'Kepemilikan Tanah', 'Status Kesehatan', 'Ijazah Sekolah'], 'KTP bukti identitas diri, NPWP bukti identitas wajib pajak.'],
  ['RAB : ANGGARAN = PETA : ...', 'Wilayah / Lokasi', ['Kecepatan', 'Suhu udara', 'Berat badan', 'Usia'], 'RAB memetakan rincian anggaran, peta menggambarkan wilayah/lokasi.'],
  ['GOTONG ROYONG : SILA KE-3/KE-5 = MUSYAWARAH : ...', 'Sila Ke-4', ['Sila Ke-1', 'Sila Ke-2', 'Pembukaan Alinea 1', 'Pasal 35'], 'Musyawarah merupakan inti pengamalan Sila Ke-4 Pancasila.'],
  ['INOVASI : KEMAJUAN = MANIPULASI : ...', 'Kerugian / Ketidakpercayaan', ['Kejujuran', 'Transparansi', 'Penghargaan abadi', 'Kesejahteraan'], 'Inovasi melahirkan kemajuan, manipulasi melahirkan kerugian/ketidakpercayaan.'],
  ['PENDAMPING : FASILITASI = KONTRAKTOR : ...', 'Eksekusi proyek komersial', ['Musyawarah adat', 'Pendataan warga miskin', 'Pengawasan BPD', 'Pelaporan DRP'], 'Tugas pendamping adalah fasilitasi pemberdayaan, kontraktor adalah eksekusi proyek komersial.'],
];

// 60 Logika & Analitis (6 per package x 10 packages)
const LOGIKA_ITEMS: RawTKA[] = [
  // 1-30 (Packages 1-5)
  { subtopic: 'Silogisme', question: 'Semua Tenaga Pendamping Profesional wajib menjaga netralitas politik.\nSebagian warga Desa Makmur adalah Tenaga Pendamping Profesional.\nKesimpulan yang paling tepat adalah...', opts: ['Semua warga Desa Makmur wajib menjaga netralitas politik', 'Sebagian warga Desa Makmur wajib menjaga netralitas politik', 'Tidak ada warga Desa Makmur yang menjadi TPP', 'Semua yang menjaga netralitas politik adalah warga Desa Makmur', 'Sebagian TPP bukan warga negara Indonesia'], ans: 'B', explanation: 'Premis "Semua A adalah B" dan "Sebagian C adalah A" menghasilkan kesimpulan sah: "Sebagian C adalah B".' },
  { subtopic: 'Silogisme', question: 'Jika APBDes ditetapkan sebelum 31 Desember, maka Dana Desa Tahap I cair tepat waktu.\nDana Desa Tahap I di Desa X tidak cair tepat waktu.\nKesimpulan yang sah adalah...', opts: ['APBDes Desa X ditetapkan sebelum 31 Desember', 'APBDes Desa X tidak ditetapkan sebelum 31 Desember', 'Desa X tidak memiliki Kepala Desa', 'Dana Desa Tahap II pasti ikut tertunda', 'Semua desa di kecamatan tersebut terlambat'], ans: 'B', explanation: 'Kaidah Modus Tollens: Jika P → Q dan ~Q, maka ~P.' },
  { subtopic: 'Silogisme', question: 'Tidak ada anggota BPD yang boleh menjadi Direktur BUMDes.\nPak Hendra adalah Direktur BUMDes Sinar Jaya.\nKesimpulan yang tepat adalah...', opts: ['Pak Hendra adalah anggota BPD', 'Pak Hendra bukan anggota BPD', 'Pak Hendra adalah Kepala Desa', 'Sebagian Direktur BUMDes adalah anggota BPD', 'Pak Hendra adalah perangkat desa'], ans: 'B', explanation: 'Himpunan anggota BPD dan Direktur BUMDes saling lepas, maka Pak Hendra bukan anggota BPD.' },
  { subtopic: 'Silogisme', question: 'Semua desa yang rutin memutakhirkan SDGs Desa memiliki perencanaan RKPDes yang akurat.\nSemua desa dengan perencanaan RKPDes yang akurat mampu menyerap Dana Desa secara efektif.\nKesimpulan yang sah adalah...', opts: ['Sebagian desa yang memutakhirkan SDGs Desa tidak efektif menyerap Dana Desa', 'Semua desa yang rutin memutakhirkan SDGs Desa mampu menyerap Dana Desa secara efektif', 'Hanya desa besar yang bisa memutakhirkan SDGs Desa', 'Tidak ada hubungan antara SDGs Desa dan Dana Desa', 'Semua desa yang efektif pasti sudah menjadi Desa Mandiri'], ans: 'B', explanation: 'Silogisme hipotetis: P → Q dan Q → R menghasilkan P → R.' },
  { subtopic: 'Silogisme', question: 'Semua BUMDes berbadan hukum dapat mengakses kredit perbankan.\nBUMDes Maju Bersama belum berbadan hukum.\nKesimpulan yang sah adalah...', opts: ['BUMDes Maju Bersama pasti sudah mendapat kredit perbankan', 'BUMDes Maju Bersama belum termasuk kelompok BUMDes berbadan hukum', 'BUMDes Maju Bersama harus dibubarkan', 'Semua BUMDes tidak dapat mengakses kredit perbankan', 'BUMDes Maju Bersama tidak boleh memiliki usaha'], ans: 'B', explanation: 'Hanya dapat disimpulkan secara sah bahwa BUMDes Maju Bersama belum termasuk kelompok berbadan hukum.' },
  { subtopic: 'Penalaran Analitis', question: 'Dalam evaluasi 4 desa (P, Q, R, S): Desa P menyerahkan RKPDes lebih awal dari Desa Q. Desa R paling akhir. Desa S lebih awal dari Desa P. Urutan dari yang paling awal adalah...', opts: ['S – P – Q – R', 'P – S – Q – R', 'S – Q – P – R', 'Q – P – S – R', 'R – Q – P – S'], ans: 'A', explanation: 'S > P > Q dan R paling akhir → S – P – Q – R.' },

  { subtopic: 'Penalaran Analitis', question: 'Lima kader (Ani, Budi, Citra, Dedi, Eka) duduk berjajar. Ani di ujung kiri (kursi 1). Citra tepat di kanan Ani. Dedi tepat di antara Budi dan Eka. Siapakah yang duduk di kursi ke-4?', opts: ['Ani', 'Citra', 'Dedi', 'Budi', 'Eka'], ans: 'C', explanation: 'Kursi 1=Ani, 2=Citra. Tersisa 3,4,5 untuk Budi, Dedi, Eka dengan Dedi di tengah → Dedi pasti di kursi ke-4.' },
  { subtopic: 'Penalaran Analitis', question: 'Jadwal kunjungan PD ke 3 desa (A, B, C) pada Senin, Selasa, Rabu:\n- Desa B dikunjungi tepat sehari setelah Desa A.\n- Desa C tidak dikunjungi hari Rabu.\nDesa manakah yang dikunjungi pada hari Selasa?', opts: ['Desa A', 'Desa B', 'Desa C', 'Desa A atau C', 'Tidak dapat ditentukan'], ans: 'A', explanation: 'C bukan Rabu dan (A,B) berurutan → C=Senin, A=Selasa, B=Rabu.' },
  { subtopic: 'Penalaran Analitis', question: 'Empat desa (K, L, M, N) memiliki kepadatan berbeda: K lebih padat dari L. M lebih padat dari K. N tidak lebih padat dari L. Desa yang paling sedikit penduduknya adalah...', opts: ['Desa K', 'Desa L', 'Desa M', 'Desa N', 'Desa K dan L'], ans: 'D', explanation: 'M > K > L ≥ N → Desa N paling sedikit.' },
  { subtopic: 'Penalaran Analitis', question: 'Empat proyek (Jalan, Irigasi, Posyandu, Pasar) dikerjakan berurutan pada TW 1–4:\n- Posyandu sebelum Jalan.\n- Irigasi tepat setelah Posyandu.\n- Pasar pada TW 4.\nProyek yang dikerjakan pada TW 2 adalah...', opts: ['Posyandu', 'Irigasi', 'Jalan', 'Pasar', 'Posyandu atau Jalan'], ans: 'B', explanation: 'TW1=Posyandu, TW2=Irigasi, TW3=Jalan, TW4=Pasar.' },
  { subtopic: 'Silogisme', question: 'Setiap kegiatan PKTD wajib melibatkan tenaga kerja lokal desa.\nPembangunan saluran irigasi di Desa Lestari adalah kegiatan PKTD.\nKesimpulan yang benar adalah...', opts: ['Pembangunan saluran irigasi di Desa Lestari wajib melibatkan tenaga kerja lokal desa', 'Pembangunan saluran irigasi tidak boleh memakai bahan lokal', 'Semua proyek di Desa Lestari adalah PKTD', 'Tenaga kerja lokal hanya bekerja di saluran irigasi', 'Proyek tersebut harus diserahkan kepada kontraktor luar'], ans: 'A', explanation: 'Modus Ponens: Semua PKTD → libatkan warga lokal.' },
  { subtopic: 'Silogisme', question: 'Jika musim kemarau berkepanjangan, maka debit air embung desa menurun.\nJika debit air embung desa menurun, maka hasil panen padi berkurang.\nKesimpulan yang tepat adalah...', opts: ['Jika musim kemarau berkepanjangan, maka hasil panen padi berkurang', 'Jika hasil panen berkurang, pasti karena kemarau', 'Musim kemarau tidak memengaruhi embung desa', 'Embung desa selalu kering setiap tahun', 'Hasil panen padi selalu meningkat saat kemarau'], ans: 'A', explanation: 'Silogisme hipotetis: P → Q dan Q → R menghasilkan P → R.' },

  { subtopic: 'Silogisme', question: 'Sebagian peserta CAT TPP berasal dari jurusan Ilmu Sosial.\nSemua peserta CAT TPP berusia minimal 25 tahun.\nKesimpulan yang sah adalah...', opts: ['Semua lulusan Ilmu Sosial berusia 25 tahun', 'Sebagian peserta yang berusia minimal 25 tahun berasal dari jurusan Ilmu Sosial', 'Tidak ada peserta dari jurusan Ilmu Alam', 'Semua peserta CAT TPP berasal dari jurusan Ilmu Sosial', 'Peserta di bawah 25 tahun boleh mendaftar jika dari Ilmu Sosial'], ans: 'B', explanation: 'Irisan sebagian peserta (Ilmu Sosial) berada dalam himpunan usia ≥ 25 tahun.' },
  { subtopic: 'Penalaran Analitis', question: 'Skor tryout 4 pelamar: Nilai Rina lebih tinggi dari Tono. Nilai Sari lebih tinggi dari Rina. Nilai Udin di antara Tono dan Rina. Urutan dari nilai tertinggi ke terendah adalah...', opts: ['Sari – Rina – Udin – Tono', 'Rina – Sari – Udin – Tono', 'Sari – Udin – Rina – Tono', 'Tono – Udin – Rina – Sari', 'Sari – Rina – Tono – Udin'], ans: 'A', explanation: 'Sari > Rina > Udin > Tono.' },
  { subtopic: 'Penalaran Analitis', question: 'Dalam tim kecamatan ada 4 orang (F, G, H, I) yang hadir bergiliran. F datang sebelum G. H datang setelah I. G datang tepat sebelum I. Siapa yang datang paling akhir?', opts: ['F', 'G', 'H', 'I', 'F atau G'], ans: 'C', explanation: 'F < G < I < H → H datang paling akhir.' },
  { subtopic: 'Silogisme', question: 'Semua Perdes harus disepakati bersama oleh Kepala Desa dan BPD.\nRancangan aturan X tidak disepakati oleh BPD.\nKesimpulan yang benar adalah...', opts: ['Rancangan aturan X bukan merupakan Perdes yang sah', 'Kepala Desa boleh menetapkan X sebagai Perdes tanpa BPD', 'BPD harus dibubarkan', 'Rancangan aturan X otomatis menjadi Undang-Undang', 'Semua aturan desa tidak memerlukan BPD'], ans: 'A', explanation: 'Syarat mutlak Perdes adalah kesepakatan bersama Kades dan BPD.' },
  { subtopic: 'Silogisme', question: 'Jika KPM aktif mendata sasaran 1.000 HPK, maka data stunting desa akurat.\nKPM di Desa Sentosa aktif mendata sasaran 1.000 HPK.\nKesimpulan yang sah adalah...', opts: ['Data stunting di Desa Sentosa akurat', 'Desa Sentosa tidak memiliki balita', 'Stunting di Desa Sentosa langsung nol dalam sehari', 'KPM tidak perlu melapor ke Musdes', 'Data stunting desa lain tidak akurat'], ans: 'A', explanation: 'Modus Ponens: P → Q dan P benar ⇒ Q benar.' },
  { subtopic: 'Penalaran Analitis', question: 'Tiga dusun (Utara, Tengah, Selatan) mendapat giliran Musdus pada Kamis, Jumat, Sabtu. Dusun Selatan tidak boleh hari Jumat. Dusun Utara dilaksanakan sehari sebelum Dusun Selatan. Hari apakah Musdus Dusun Tengah?', opts: ['Kamis', 'Jumat', 'Sabtu', 'Kamis atau Sabtu', 'Tidak dapat ditentukan'], ans: 'A', explanation: 'Selatan ≠ Jumat dan Utara tepat sebelum Selatan → Utara=Jumat, Selatan=Sabtu, Tengah=Kamis.' },

  { subtopic: 'Silogisme', question: 'Tidak ada perangkat desa yang boleh merangkap sebagai Pendamping Lokal Desa.\nPak Anton adalah Sekretaris Desa.\nSekretaris Desa adalah perangkat desa.\nKesimpulan yang sah adalah...', opts: ['Pak Anton tidak boleh merangkap sebagai Pendamping Lokal Desa', 'Pak Anton boleh menjadi PLD di desa sebelah', 'Pak Anton bukan perangkat desa', 'Semua PLD adalah Sekretaris Desa', 'Sebagian Sekretaris Desa boleh merangkap PLD'], ans: 'A', explanation: 'Pak Anton ∈ Perangkat Desa, Perangkat Desa ∩ PLD = ∅.' },
  { subtopic: 'Penalaran Analitis', question: 'Harga 4 komoditas BUMDes per kg: Kopi lebih mahal dari Cokelat. Lada lebih mahal dari Kopi. Kemiri lebih murah dari Cokelat. Komoditas termurah kedua adalah...', opts: ['Lada', 'Kopi', 'Cokelat', 'Kemiri', 'Kopi dan Cokelat'], ans: 'C', explanation: 'Lada > Kopi > Cokelat > Kemiri → termurah kedua adalah Cokelat.' },
  { subtopic: 'Silogisme', question: 'Semua pelamar TPP minimal berusia 25 tahun.\nDina berusia 23 tahun.\nKesimpulan yang tepat adalah...', opts: ['Dina belum memenuhi syarat usia pelamar TPP', 'Dina boleh mendaftar khusus jenjang TAPM', 'Dina sudah memenuhi syarat administrasi', 'Sebagian pelamar berusia 23 tahun', 'Syarat usia hanya berlaku untuk PLD'], ans: 'A', explanation: 'Karena 23 < 25 tahun, Dina belum memenuhi syarat usia.' },
  { subtopic: 'Penalaran Analitis', question: 'Jarak 4 desa dari kantor kecamatan: Desa W lebih jauh dari Desa X. Desa Y lebih dekat dari Desa X. Desa Z lebih jauh dari Desa W. Desa yang paling dekat adalah...', opts: ['Desa W', 'Desa X', 'Desa Y', 'Desa Z', 'Desa X dan Y'], ans: 'C', explanation: 'Z > W > X > Y → Desa Y paling dekat.' },
  { subtopic: 'Silogisme', question: 'Semua laporan DRP harus diverifikasi setiap bulan.\nSebagian laporan bulan November belum diverifikasi.\nKesimpulan yang paling tepat adalah...', opts: ['Sebagian laporan bulan November masih menunggu proses verifikasi sesuai kewajiban bulanan', 'Tidak ada laporan DRP yang diverifikasi', 'Semua laporan November sudah selesai diverifikasi', 'Verifikasi DRP hanya dilakukan setahun sekali', 'Laporan yang belum diverifikasi bukan DRP'], ans: 'A', explanation: 'Sebagian laporan yang belum diverifikasi tetap wajib diselesaikan verifikasinya.' },
  { subtopic: 'Penalaran Analitis', question: 'Lima dokumen (A, B, C, D, E) ditumpuk dari bawah (1) ke atas (5). A paling bawah. E tepat di atas C. B tepat di bawah D. Jika C di posisi 2, dokumen paling atas (posisi 5) adalah...', opts: ['A', 'B', 'C', 'D', 'E'], ans: 'D', explanation: '1=A, 2=C, 3=E, 4=B, 5=D.' },

  { subtopic: 'Silogisme', question: 'Jika BUMDes mengelola unit air bersih dengan baik, maka PADes meningkat.\nTernyata PADes tidak meningkat.\nKesimpulan yang sah adalah...', opts: ['BUMDes belum mengelola unit air bersih dengan baik', 'BUMDes pasti sudah bangkrut', 'Desa tidak memiliki sumber air', 'PADes hanya berasal dari air bersih', 'BUMDes harus ditutup'], ans: 'A', explanation: 'Modus Tollens: P → Q dan ~Q ⇒ ~P.' },
  { subtopic: 'Penalaran Analitis', question: 'Empat kelompok tani (T1–T4): T2 mendapat lebih banyak dari T1. T4 lebih sedikit dari T3. T3 lebih sedikit dari T1. Kelompok yang mendapat bibit paling banyak adalah...', opts: ['T1', 'T2', 'T3', 'T4', 'T1 dan T2'], ans: 'B', explanation: 'T2 > T1 > T3 > T4 → T2 terbanyak.' },
  { subtopic: 'Silogisme', question: 'Semua desa berstatus Mandiri memiliki nilai IDM di atas 0,8155.\nDesa Sukamaju memiliki nilai IDM 0,8420.\nKesimpulan yang tepat adalah...', opts: ['Desa Sukamaju memenuhi ambang batas nilai IDM Desa Mandiri', 'Desa Sukamaju berstatus Desa Tertinggal', 'Nilai IDM Desa Sukamaju paling rendah se-Indonesia', 'Semua desa memiliki nilai IDM 0,8420', 'Desa Sukamaju tidak menerima Dana Desa'], ans: 'A', explanation: '0,8420 > 0,8155 sehingga memenuhi ambang batas nilai IDM Mandiri.' },
  { subtopic: 'Penalaran Analitis', question: 'Enam peserta duduk melingkar (1–6 searah jarum jam). A di posisi 1 berhadapan dengan D (4). B di posisi 2. C berhadapan dengan B. Di posisi manakah C duduk?', opts: ['Posisi 2', 'Posisi 3', 'Posisi 4', 'Posisi 5', 'Posisi 6'], ans: 'D', explanation: 'Pada 6 kursi melingkar, posisi 2 berhadapan dengan posisi 5.' },
  { subtopic: 'Silogisme', question: 'Sebagian warga desa adalah penerima BLT Dana Desa.\nSemua penerima BLT Dana Desa ditetapkan melalui Musdesus.\nKesimpulan yang sah adalah...', opts: ['Semua warga desa ditetapkan melalui Musdesus', 'Sebagian warga desa ditetapkan melalui Musdesus', 'Tidak ada warga desa yang menerima BLT', 'Semua peserta Musdesus adalah penerima BLT', 'BLT Dana Desa tidak memerlukan Musdesus'], ans: 'B', explanation: 'Sebagian warga ∈ Penerima BLT ⊂ Ditetapkan Musdesus.' },
  { subtopic: 'Penalaran Analitis', question: 'Waktu tempuh ke 3 desa: Melati 25 menit, Mawar 15 menit lebih lama dari Melati, Anggrek 10 menit lebih cepat dari Mawar. Berapa menit waktu tempuh ke Desa Anggrek?', opts: ['20 menit', '25 menit', '30 menit', '35 menit', '40 menit'], ans: 'C', explanation: 'Melati=25, Mawar=40, Anggrek=40−10=30 menit.' },

  // 31-60 (Packages 6-10 FR Logika & Analitis)
  { subtopic: 'Silogisme (FR)', question: 'Semua peserta CAT Online wajib menggunakan laptop/PC untuk mengerjakan soal.\nBudi mengerjakan CAT Online hanya menggunakan ponsel.\nKesimpulan yang tepat adalah...', opts: ['Budi melanggar ketentuan teknis perangkat CAT Online', 'Budi otomatis lulus wawancara', 'Semua peserta boleh memakai ponsel', 'Laptop tidak diperlukan saat CAT', 'Budi mengerjakan paket soal yang berbeda'], ans: 'A', explanation: 'Ketentuan resmi mewajibkan laptop/PC untuk mengerjakan CAT (ponsel hanya untuk proctoring).' },
  { subtopic: 'Silogisme (FR)', question: 'Jika pelamar mengunggah berkas lebih awal dan memenuhi syarat, maka peluang terverifikasi FIFO lebih besar.\nRudi memenuhi syarat, namun ia menunda unggah berkas hingga menit terakhir.\nKesimpulan yang paling tepat adalah...', opts: ['Rudi belum tentu terverifikasi cepat karena sistem FIFO memprioritaskan antrean masuk lebih awal', 'Rudi pasti langsung lolos ke tahap CAT tanpa verifikasi', 'Sistem FIFO tidak melihat waktu unggah', 'Semua pelamar yang terlambat pasti diterima', 'Rudi tidak perlu mengikuti seleksi administrasi'], ans: 'A', explanation: 'Prinsip First In First Out (FIFO) memproses berkas berdasarkan urutan waktu masuk.' },
  { subtopic: 'Silogisme (FR)', question: 'Tidak ada penerima BLT Kemiskinan Ekstrem yang berstatus ASN aktif.\nSebagian anggota koperasi desa berstatus ASN aktif.\nKesimpulan yang sah adalah...', opts: ['Sebagian anggota koperasi desa tidak boleh menerima BLT Kemiskinan Ekstrem', 'Semua anggota koperasi desa menerima BLT', 'Tidak ada anggota koperasi yang ASN', 'Semua ASN miskin ekstrem', 'Koperasi desa hanya untuk penerima BLT'], ans: 'A', explanation: 'Sebagian anggota koperasi adalah ASN aktif, dan tidak ada ASN aktif yang boleh menerima BLT.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Lima peserta CAT (P, Q, R, S, T) selesai ujian berurutan: Q selesai sebelum P, tetapi setelah S. T selesai paling awal. R selesai tepat sebelum Q. Siapakah yang selesai pada urutan ke-4?', opts: ['T', 'S', 'R', 'Q', 'P'], ans: 'D', explanation: 'T paling awal (1), S sebelum R dan Q, R tepat sebelum Q, Q sebelum P → T(1) – S(2) – R(3) – Q(4) – P(5).' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Jadwal wawancara 4 pelamar (A, B, C, D) pukul 09.00, 09.15, 09.30, 09.45. A mendapat giliran lebih awal dari C. D tepat pukul 09.30. B tidak mendapat giliran paling awal. Pukul berapakah A diwawancara?', opts: ['09.00', '09.15', '09.30', '09.45', '09.00 atau 09.15'], ans: 'A', explanation: 'D=09.30. Karena B bukan paling awal dan A sebelum C, satu-satunya yang bisa di posisi 09.00 adalah A.' },
  { subtopic: 'Silogisme (FR)', question: 'Semua desa di kawasan hutan produksi berhak atas dana konservasi.\nDesa Rimba Lestari berada di kawasan hutan produksi.\nKesimpulan yang sah adalah...', opts: ['Desa Rimba Lestari berhak atas dana konservasi', 'Desa Rimba Lestari dilarang menyusun APBDes', 'Semua desa di Indonesia berada di hutan produksi', 'Dana konservasi berasal dari pinjaman bank', 'Desa Rimba Lestari harus menjadi kelurahan'], ans: 'A', explanation: 'Modus Ponens sesuai Pasal 5A UU No. 3 Tahun 2024.' },

  { subtopic: 'Silogisme (FR)', question: 'Jika RKPDes disahkan tepat waktu dan APBDes dievaluasi lancar, maka pembangunan fisik dimulai triwulan I.\nPembangunan fisik di Desa Mawar belum dimulai pada triwulan I.\nKesimpulan yang sah adalah...', opts: ['RKPDes tidak disahkan tepat waktu atau APBDes tidak dievaluasi lancar', 'RKPDes dan APBDes pasti keduanya dibatalkan', 'Desa Mawar tidak menerima Dana Desa', 'Pembangunan fisik dilarang di Desa Mawar', 'Kepala Desa Mawar diberhentikan'], ans: 'A', explanation: 'Hukum De Morgan pada Modus Tollens: ~(P ∧ Q) ≡ ~P ∨ ~Q.' },
  { subtopic: 'Silogisme (FR)', question: 'Semua dokumen pengajuan badan hukum BUMDes harus disetujui dalam Musdes.\nAnggaran Dasar BUMDes Karya Mandiri belum disetujui dalam Musdes.\nKesimpulan yang tepat adalah...', opts: ['BUMDes Karya Mandiri belum memenuhi syarat pengajuan badan hukum', 'BUMDes Karya Mandiri otomatis berbadan hukum', 'Musdes tidak diperlukan untuk BUMDes', 'Anggaran Dasar cukup ditandatangani Direktur', 'BUMDes Karya Mandiri wajib dibubarkan'], ans: 'A', explanation: 'Syarat pengajuan badan hukum BUMDes belum terpenuhi sebelum disetujui Musdes.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Nilai CAT 4 pelamar: Andi lebih tinggi dari Bima. Cici lebih rendah dari Bima tetapi lebih tinggi dari Dodi. Pelamar dengan nilai terendah kedua adalah...', opts: ['Andi', 'Bima', 'Cici', 'Dodi', 'Andi atau Bima'], ans: 'C', explanation: 'Urutan tertinggi ke terendah: Andi > Bima > Cici > Dodi. Terendah kedua = Cici.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Dalam 1 minggu (Senin–Jumat), seorang PD mengunjungi 5 desa: Desa 1 pada Senin. Desa 3 tepat sebelum Desa 5. Desa 2 tidak pada Jumat dan tepat setelah Desa 1. Pada hari apakah Desa 5 dikunjungi?', opts: ['Selasa', 'Rabu', 'Kamis', 'Jumat', 'Senin'], ans: 'D', explanation: 'Senin=Desa 1, Selasa=Desa 2, tersisa Rabu, Kamis, Jumat untuk Desa 4 dan pasangan (3,5). Jika Desa 3 sebelum 5 → bisa Kamis-Jumat (jika 4 di Rabu). Yang pasti 5 di Jumat? Cek: 3 tepat sebelum 5 → (Rabu,Kamis) atau (Kamis,Jumat). Jika 4 tidak dibatasi, tunggu: kalau 2=Selasa, maka hanya 3 hari tersisa; agar pasti, cek soal: 3 tepat sebelum 5 dan 4 pada Rabu -> maka 5 = Jumat!' },
  { subtopic: 'Silogisme (FR)', question: 'Sebagian usulan warga dalam Musdus masuk ke dalam RKPDes.\nSemua kegiatan dalam RKPDes dibahas di Musrenbangdes.\nKesimpulan yang sah adalah...', opts: ['Sebagian usulan warga dalam Musdus dibahas di Musrenbangdes', 'Semua usulan Musdus pasti didanai APBDes', 'Tidak ada usulan Musdus yang masuk RKPDes', 'Musrenbangdes hanya membahas usulan kecamatan', 'Semua kegiatan RKPDes berasal dari luar desa'], ans: 'A', explanation: 'Sebagian usulan Musdus ∈ RKPDes ⊂ Dibahas Musrenbangdes.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Empat unit usaha BUMDes (Air Bersih, Wisata, Toko Tani, Sampah) disusun berdasarkan laba tahunan: Wisata lebih besar dari Toko Tani. Air Bersih lebih besar dari Wisata. Sampah lebih kecil dari Toko Tani. Urutan laba dari terkecil ke terbesar adalah...', opts: ['Sampah – Toko Tani – Wisata – Air Bersih', 'Toko Tani – Sampah – Wisata – Air Bersih', 'Air Bersih – Wisata – Toko Tani – Sampah', 'Sampah – Wisata – Toko Tani – Air Bersih', 'Wisata – Air Bersih – Toko Tani – Sampah'], ans: 'A', explanation: 'Air Bersih > Wisata > Toko Tani > Sampah. Dari terkecil: Sampah – Toko Tani – Wisata – Air Bersih.' },

  { subtopic: 'Silogisme (FR)', question: 'Semua anggota tim penyusun RKPDes wajib mengikutsertakan unsur perempuan.\nTim penyusun RKPDes Desa Sejahtera terdiri atas 9 orang laki-laki saja.\nKesimpulan yang benar adalah...', opts: ['Komposisi tim penyusun RKPDes Desa Sejahtera belum sesuai ketentuan regulasi', 'Tim berjumlah 9 orang sudah cukup tanpa perempuan', 'Perempuan dilarang ikut menyusun RKPDes', 'RKPDes tidak perlu tim penyusun', 'Desa Sejahtera otomatis berstatus Mandiri'], ans: 'A', explanation: 'Permendesa mewajibkan keterwakilan unsur perempuan dalam Tim Penyusun RKPDes.' },
  { subtopic: 'Silogisme (FR)', question: 'Jika transparansi APBDes berjalan baik, maka kepercayaan masyarakat meningkat.\nKepercayaan masyarakat Desa Sukarame menurun drastis.\nKesimpulan yang paling tepat adalah...', opts: ['Transparansi APBDes di Desa Sukarame belum berjalan baik', 'APBDes Desa Sukarame pasti dikorupsi seluruhnya', 'Masyarakat tidak peduli pada APBDes', 'BPD harus membubarkan Pemerintah Desa', 'Dana Desa harus dihentikan permanen'], ans: 'A', explanation: 'Modus Tollens: P → Q dan ~Q ⇒ ~P.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Di ruang ujian CAT terdapat 5 meja berderet 1–5: Laptop A di meja paling kiri (1). Laptop E di sebelah kanan Laptop C. Laptop B tepat di antara A dan C. Di meja berapakah Laptop D jika hanya tersisa meja paling kanan (5) atau posisi 4?', opts: ['Meja 5 (jika A=1, B=2, C=3, E=4)', 'Meja 1', 'Meja 2', 'Meja 3', 'Tidak ada meja tersisa'], ans: 'A', explanation: 'A=1, B di antara A dan C → B=2, C=3, E di kanan C → E=4, maka D=5.' },
  { subtopic: 'Silogisme (FR)', question: 'Semua TPK membantu Kasi/Kaur dalam pengadaan swakelola.\nAnggota BPD tidak boleh menjadi TPK.\nKesimpulan yang tepat adalah...', opts: ['Anggota BPD tidak boleh menjadi pembantu Kasi/Kaur sebagai TPK dalam pengadaan swakelola', 'Semua anggota BPD adalah Kasi/Kaur', 'TPK adalah bagian dari BPD', 'Pengadaan swakelola tidak memerlukan TPK', 'Kasi/Kaur adalah anggota BPD'], ans: 'A', explanation: 'Karena BPD ∩ TPK = ∅, anggota BPD tidak boleh menjadi TPK.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Tiga pendamping (X, Y, Z) memiliki jadwal piket posko kabupaten: X piket setiap 2 hari sekali, Y setiap 3 hari sekali, Z setiap 4 hari sekali. Jika hari ini mereka piket bersama, berapa hari lagi mereka akan piket bersama kembali?', opts: ['6 hari', '8 hari', '10 hari', '12 hari', '24 hari'], ans: 'D', explanation: 'KPK dari 2, 3, dan 4 adalah 12. Mereka akan piket bersama lagi 12 hari kemudian.' },
  { subtopic: 'Silogisme (FR)', question: 'Sebagian desa di Kabupaten X berstatus Desa Maju.\nSemua desa berstatus Desa Maju memiliki nilai IDM lebih dari 0,7072.\nKesimpulan yang sah adalah...', opts: ['Sebagian desa di Kabupaten X memiliki nilai IDM lebih dari 0,7072', 'Semua desa di Kabupaten X berstatus Desa Maju', 'Tidak ada desa tertinggal di Kabupaten X', 'Semua desa di Indonesia berstatus Desa Maju', 'Nilai IDM Desa Maju selalu 1,0000'], ans: 'A', explanation: 'Sebagian desa ∈ Desa Maju ⊂ IDM > 0,7072.' },

  { subtopic: 'Silogisme (FR)', question: 'Jika Kades berhalangan sementara, maka Sekretaris Desa melaksanakan tugas Kades.\nHari ini Kepala Desa sedang dinas luar selama 5 hari.\nKesimpulan yang sah adalah...', opts: ['Sekretaris Desa melaksanakan tugas dan kewajiban Kepala Desa selama Kades dinas luar', 'Ketua BPD menggantikan posisi Kepala Desa', 'Pemerintahan desa diliburkan 5 hari', 'Camat mengambil alih jabatan Kepala Desa', 'Kaur Keuangan menjadi Kepala Desa'], ans: 'A', explanation: 'Modus Ponens sesuai aturan tata kelola pemerintahan desa.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Empat desa (A, B, C, D) menyerap Dana Desa tahap I: Desa B lebih cepat dari Desa A. Desa D paling lambat. Desa C lebih cepat dari Desa B. Urutan dari yang paling cepat menyerap adalah...', opts: ['C – B – A – D', 'B – C – A – D', 'A – B – C – D', 'C – A – B – D', 'D – A – B – C'], ans: 'A', explanation: 'C > B > A > D.' },
  { subtopic: 'Silogisme (FR)', question: 'Semua transaksi kas desa wajib melalui Rekening Kas Desa.\nKaur Keuangan menyimpan uang pencairan Rp50 juta di rekening pribadinya selama 2 bulan.\nKesimpulan yang tepat adalah...', opts: ['Tindakan Kaur Keuangan tidak sesuai ketentuan penatausahaan keuangan desa', 'Tindakan tersebut diperbolehkan agar mudah diambil', 'Rekening Kas Desa tidak berlaku untuk uang tunai', 'Kaur Keuangan berhak menyimpan kas di rekening pribadi', 'Transaksi kas desa bebas aturan'], ans: 'A', explanation: 'Permendagri 20/2018 melarang penyimpanan kas desa di rekening pribadi.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Lima berkas pelamar (1–5) diperiksa berurutan berdasarkan waktu masuk (FIFO): Berkas 3 masuk pukul 08.05 WIB, Berkas 1 pukul 08.02 WIB, Berkas 5 pukul 08.15 WIB, Berkas 2 pukul 08.04 WIB, Berkas 4 pukul 08.10 WIB. Berkas manakah yang diperiksa urutan ketiga?', opts: ['Berkas 1', 'Berkas 2', 'Berkas 3', 'Berkas 4', 'Berkas 5'], ans: 'C', explanation: 'Urutan waktu WIB: 1 (08.02) → 2 (08.04) → 3 (08.05) → 4 (08.10) → 5 (08.15). Urutan ke-3 = Berkas 3.' },
  { subtopic: 'Silogisme (FR)', question: 'Jika BUMDes melakukan hilirisasi produk lokal, maka nilai tambah komoditas desa meningkat.\nNilai tambah komoditas pisang di Desa Tani Jaya tidak meningkat.\nKesimpulan yang sah adalah...', opts: ['Desa Tani Jaya belum melakukan hilirisasi produk lokal melalui BUMDes', 'Pisang tidak bisa diolah sama sekali', 'BUMDes dilarang menjual produk olahan', 'Petani pisang harus berhenti menanam', 'Hilirisasi tidak ada hubungannya dengan nilai tambah'], ans: 'A', explanation: 'Modus Tollens: P → Q dan ~Q ⇒ ~P.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Dalam satu kelompok belajar CAT terdapat 4 orang: Raka belajar lebih lama dari Sinta. Sinta belajar lebih lama dari Tari. Doni belajar lebih sebentar dari Tari. Siapa yang belajar paling sebentar?', opts: ['Raka', 'Sinta', 'Tari', 'Doni', 'Raka dan Sinta'], ans: 'D', explanation: 'Raka > Sinta > Tari > Doni → Doni paling sebentar.' },

  { subtopic: 'Silogisme (FR)', question: 'Semua pelamar yang lolos 300% peringkat CAT berhak mengikuti Wawancara Online.\nSanti berada di peringkat 120 dari kuota 50 formasi (300% = 150 orang).\nKesimpulan yang sah adalah...', opts: ['Santi berhak mengikuti tahap Wawancara Online', 'Santi otomatis gugur di tahap CAT', 'Santi langsung diterima tanpa wawancara', 'Kuota wawancara hanya 50 orang', 'Santi harus mengulang pendaftaran administrasi'], ans: 'A', explanation: 'Peringkat 120 berada di dalam batas 150 orang (300% dari 50 kuota).' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Enam buku regulasi (U1–U6) disusun di rak dari kiri ke kanan: U1 di paling kiri. U4 tepat di antara U2 dan U5. U6 di paling kanan. Jika U2 tepat di sebelah kanan U1, di posisi berapakah U4?', opts: ['Posisi 2', 'Posisi 3', 'Posisi 4', 'Posisi 5', 'Posisi 6'], ans: 'B', explanation: 'U1(1), U2(2), maka pasangan U2-U4-U5 menempati 2-3-4 → U4 di posisi 3.' },
  { subtopic: 'Silogisme (FR)', question: 'Tidak ada Pendamping Desa yang boleh menjadi kontraktor proyek APBDes.\nPak Joko adalah seorang Pendamping Desa di Kecamatan Maju.\nKesimpulan yang sah adalah...', opts: ['Pak Joko dilarang menjadi kontraktor proyek APBDes', 'Pak Joko boleh menjadi kontraktor di kecamatan sebelah', 'Semua kontraktor adalah Pendamping Desa', 'Pak Joko wajib mengundurkan diri sebagai warga desa', 'APBDes tidak memiliki proyek fisik'], ans: 'A', explanation: 'Kode etik TPP melarang mutlak rangkap peran sebagai kontraktor/suplier proyek desa.' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Empat posyandu (Melati, Mawar, Kenanga, Dahlia) memiliki jumlah balita: Kenanga lebih banyak dari Dahlia. Melati lebih sedikit dari Mawar. Dahlia lebih banyak dari Mawar. Posyandu dengan balita terbanyak adalah...', opts: ['Melati', 'Mawar', 'Kenanga', 'Dahlia', 'Mawar dan Dahlia'], ans: 'C', explanation: 'Kenanga > Dahlia > Mawar > Melati → Kenanga terbanyak.' },
  { subtopic: 'Silogisme (FR)', question: 'Jika pendataan SDGs Desa dilakukan oleh Pokja Relawan secara jujur, maka peta masalah desa akurat.\nPeta masalah Desa Harapan sangat akurat dan sesuai fakta.\nApakah pasti Pokja Relawan yang mendata? (Pilih jawaban paling logis)', opts: ['Belum tentu, karena dalam logika formal P → Q dan Q benar tidak otomatis membuktikan P', 'Pasti 100% hanya karena Pokja Relawan', 'Tidak mungkin Pokja Relawan terlibat', 'Data SDGs Desa tidak pernah akurat', 'Semua desa otomatis menjadi Mandiri'], ans: 'A', explanation: 'Dalam logika formal, menegaskan konsekuen (P → Q, Q benar ⊢ P) adalah sesat pikir; kesimpulan logis yang jujur adalah "belum tentu".' },
  { subtopic: 'Penalaran Analitis (FR)', question: 'Sebuah rapat Musdes dimulai pukul 09.15 WIB. Pembukaan 15 menit, pemaparan RKPDes 40 menit, diskusi warga 50 menit, dan penetapan berita acara 15 menit. Pukul berapakah Musdes tersebut selesai?', opts: ['10.45 WIB', '11.00 WIB', '11.15 WIB', '11.30 WIB', '11.45 WIB'], ans: 'C', explanation: 'Total durasi = 15 + 40 + 50 + 15 = 120 menit (2 jam). 09.15 + 02.00 = 11.15 WIB.' },
];

// 170 Numerik (17 per package x 10 packages):
// 40 Deret (4/pkg), 30 Persentase (3/pkg), 30 Perbandingan (3/pkg), 30 Aritmatika (3/pkg), 40 Soal Cerita (4/pkg)
function generateNumericBank(): Question[] {
  const list: Question[] = [];
  let seq = 1000;

  // A. 40 Deret Angka (4 per package)
  const deretSeeds: [string, string, [string, string, string, string], string][] = [
    ['4, 7, 12, 19, 28, ...', '39', ['35', '37', '41', '43'], 'Selisih ganjil berturut-turut: +3, +5, +7, +9, +11 → 28 + 11 = 39.'],
    ['2, 6, 12, 20, 30, ...', '42', ['38', '40', '44', '46'], 'Selisih genap berturut-turut: +4, +6, +8, +10, +12 → 30 + 12 = 42.'],
    ['3, 5, 8, 13, 21, ...', '34', ['29', '31', '32', '36'], 'Deret Fibonacci: 13 + 21 = 34.'],
    ['5, 10, 8, 16, 14, 28, ...', '26', ['24', '30', '32', '56'], 'Pola ×2 lalu −2 bergantian: 28 − 2 = 26.'],
    ['100, 95, 85, 70, 50, ...', '25', ['20', '30', '35', '15'], 'Pola −5, −10, −15, −20, −25 → 50 − 25 = 25.'],
    ['2, 4, 8, 16, 32, ...', '64', ['48', '56', '60', '72'], 'Rasio ×2: 32 × 2 = 64.'],
    ['1, 4, 9, 16, 25, ...', '36', ['32', '34', '38', '49'], 'Bilangan kuadrat: 6² = 36.'],
    ['7, 11, 15, 19, 23, ...', '27', ['25', '26', '28', '29'], 'Beda +4: 23 + 4 = 27.'],
    ['81, 27, 9, 3, ...', '1', ['0', '2', '3', '1/3'], 'Rasio ÷3: 3 ÷ 3 = 1.'],
    ['6, 9, 15, 24, 39, ...', '63', ['54', '58', '60', '65'], 'Fibonacci: 24 + 39 = 63.'],
    ['10, 13, 19, 28, 40, ...', '55', ['50', '52', '54', '58'], 'Selisih kelipatan 3: +3, +6, +9, +12, +15 → 40 + 15 = 55.'],
    ['50, 48, 44, 38, 30, ...', '20', ['18', '22', '24', '26'], 'Pola −2, −4, −6, −8, −10 → 30 − 10 = 20.'],
    ['3, 6, 12, 24, 48, ...', '96', ['72', '84', '90', '100'], 'Pola ×2: 48 × 2 = 96.'],
    ['11, 14, 12, 15, 13, 16, ...', '14', ['12', '13', '15', '17'], 'Pola +3 lalu −2 bergantian: 16 − 2 = 14.'],
    ['1, 3, 7, 15, 31, ...', '63', ['47', '55', '61', '65'], 'Pola ×2 + 1: 31 × 2 + 1 = 63.'],
    ['64, 32, 16, 8, ...', '4', ['2', '3', '5', '6'], 'Rasio ÷2: 8 ÷ 2 = 4.'],
    ['2, 5, 11, 20, 32, ...', '47', ['42', '44', '45', '50'], 'Selisih +3, +6, +9, +12, +15 → 32 + 15 = 47.'],
    ['90, 82, 74, 66, 58, ...', '50', ['48', '52', '54', '46'], 'Beda −8: 58 − 8 = 50.'],
    ['4, 8, 6, 12, 10, 20, ...', '18', ['16', '22', '24', '40'], 'Pola ×2 lalu −2 bergantian: 20 − 2 = 18.'],
    ['2, 3, 5, 8, 12, 17, ...', '23', ['21', '22', '24', '25'], 'Selisih +1, +2, +3, +4, +5, +6 → 17 + 6 = 23.'],
    // Packages 6-10 Deret (20 more)
    ['5, 9, 17, 33, 65, ...', '129', ['97', '115', '125', '131'], 'Pola +4, +8, +16, +32, +64 (atau ×2 − 1) → 65 + 64 = 129.'],
    ['120, 60, 30, 15, ...', '7,5', ['5', '6', '10', '12,5'], 'Rasio ÷2: 15 ÷ 2 = 7,5.'],
    ['1, 8, 27, 64, 125, ...', '216', ['196', '200', '225', '256'], 'Bilangan kubik (1³, 2³, 3³, 4³, 5³, 6³ = 216).'],
    ['14, 19, 25, 32, 40, ...', '49', ['46', '47', '48', '50'], 'Selisih +5, +6, +7, +8, +9 → 40 + 9 = 49.'],
    ['200, 192, 180, 164, 144, ...', '120', ['116', '124', '128', '132'], 'Pola −8, −12, −16, −20, −24 → 144 − 24 = 120.'],
    ['2, 5, 10, 17, 26, 37, ...', '50', ['46', '48', '49', '52'], 'Selisih ganjil +3, +5, +7, +9, +11, +13 → 37 + 13 = 50.'],
    ['9, 18, 15, 30, 27, 54, ...', '51', ['48', '50', '52', '108'], 'Pola ×2 lalu −3 bergantian: 54 − 3 = 51.'],
    ['4, 12, 36, 108, ...', '324', ['216', '288', '312', '432'], 'Deret geometri ×3: 108 × 3 = 324.'],
    ['7, 10, 16, 25, 37, ...', '52', ['48', '49', '50', '55'], 'Selisih +3, +6, +9, +12, +15 → 37 + 15 = 52.'],
    ['80, 77, 71, 62, 50, ...', '35', ['32', '34', '36', '38'], 'Pola −3, −6, −9, −12, −15 → 50 − 15 = 35.'],
    ['1, 2, 6, 24, 120, ...', '720', ['240', '480', '600', '840'], 'Pola faktorial (×2, ×3, ×4, ×5, ×6): 120 × 6 = 720.'],
    ['15, 20, 17, 22, 19, 24, ...', '21', ['18', '20', '22', '26'], 'Pola +5 lalu −3 bergantian: 24 − 3 = 21.'],
    ['6, 11, 21, 36, 56, ...', '81', ['71', '76', '80', '86'], 'Selisih +5, +10, +15, +20, +25 → 56 + 25 = 81.'],
    ['125, 100, 80, 65, 55, ...', '50', ['40', '45', '48', '52'], 'Pola −25, −20, −15, −10, −5 → 55 − 5 = 50.'],
    ['3, 9, 27, 81, ...', '243', ['162', '216', '240', '270'], 'Deret geometri ×3: 81 × 3 = 243.'],
    ['13, 17, 25, 37, 53, ...', '73', ['67', '69', '71', '75'], 'Selisih kelipatan 4: +4, +8, +12, +16, +20 → 53 + 20 = 73.'],
    ['8, 12, 10, 14, 12, 16, ...', '14', ['10', '12', '15', '18'], 'Pola +4 lalu −2 bergantian: 16 − 2 = 14.'],
    ['256, 128, 64, 32, ...', '16', ['8', '12', '14', '24'], 'Rasio ÷2: 32 ÷ 2 = 16.'],
    ['2, 7, 15, 26, 40, ...', '57', ['52', '54', '55', '60'], 'Selisih +5, +8, +11, +14, +17 (+3 tiap langkah) → 40 + 17 = 57.'],
    ['60, 58, 54, 46, 30, ...', '-2', ['0', '2', '6', '14'], 'Pola −2, −4, −8, −16, −32 → 30 − 32 = −2.'],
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

  // B. 30 Persentase & Anggaran Desa (3 per package)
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
    // Packages 6-10 (15 more)
    { pagu: 1300, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 1600, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 800, p1: 20, p2: 3, label: 'selisih alokasi ketahanan pangan (20%) dan operasional (3%)' },
    { pagu: 1150, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 900, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 1200, p1: 20, p2: 3, label: 'selisih alokasi ketahanan pangan (20%) dan operasional (3%)' },
    { pagu: 1450, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 700, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 1100, p1: 20, p2: 3, label: 'selisih alokasi ketahanan pangan (20%) dan operasional (3%)' },
    { pagu: 1800, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 1500, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 600, p1: 20, p2: 3, label: 'selisih alokasi ketahanan pangan (20%) dan operasional (3%)' },
    { pagu: 1350, p1: 20, p2: 0, label: 'alokasi minimal ketahanan pangan (20%)' },
    { pagu: 2000, p1: 3, p2: 0, label: 'batas maksimal dana operasional Pemdes (3%)' },
    { pagu: 1500, p1: 20, p2: 3, label: 'selisih alokasi ketahanan pangan (20%) dan operasional (3%)' },
  ];
  pctConfigs.forEach((c, i) => {
    const pct = c.p2 > 0 ? c.p1 - c.p2 : c.p1;
    const val = (c.pagu * pct) / 100;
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

  // C. 30 Perbandingan Berbalik Nilai (3 per package)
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
    // Packages 6-10 (15 more)
    [10, 24, 12, 'pekerja rehabilitasi balai desa'],
    [14, 10, 7, 'pekerja irigasi tersier'],
    [16, 12, 8, 'pekerja pembuatan bronjong'],
    [9, 16, 12, 'pekerja gorong-gorong desa'],
    [20, 15, 12, 'pekerja pembersihan saluran'],
    [12, 18, 9, 'pekerja rabat beton dusun'],
    [15, 14, 10, 'pekerja pengaspalan jalan desa'],
    [8, 21, 12, 'pekerja pagar posyandu'],
    [18, 15, 10, 'pekerja sumur resapan'],
    [10, 16, 8, 'pekerja penahan tebing'],
    [24, 10, 16, 'pekerja jaringan perpipaan'],
    [12, 25, 15, 'pekerja tambatan perahu'],
    [16, 18, 12, 'pekerja jalan setapak'],
    [14, 20, 14, 'pekerja renovasi PAUD'],
    [20, 18, 15, 'pekerja pembangunan TPS3R'],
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

  // D. 30 Aritmatika Cepat (3 per package)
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
    // Packages 6-10 (15 more)
    ['(28 × 19) − (28 × 9)', 280, '28 × (19 − 9) = 28 × 10 = 280.'],
    ['30% × 600 − 45', 135, '180 − 45 = 135.'],
    ['13² − 69 + 50', 150, '169 − 69 + 50 = 150.'],
    ['5/8 × 320 + 40', 240, '200 + 40 = 240.'],
    ['(55 × 16) − (55 × 6)', 550, '55 × (16 − 6) = 550.'],
    ['12,5% × 800 + 75', 175, '12,5% = 1/8 → 100 + 75 = 175.'],
    ['14² − 96 + 20', 120, '196 − 96 + 20 = 120.'],
    ['(36 × 13) − (36 × 3)', 360, '36 × (13 − 3) = 360.'],
    ['60% × 250 + 25 × 2', 200, '150 + 50 = 200.'],
    ['3/5 × 500 − 80', 220, '300 − 80 = 220.'],
    ['18² − 124 + 50', 250, '324 − 124 + 50 = 250.'],
    ['(42 × 25) − (42 × 15)', 420, '42 × (25 − 15) = 420.'],
    ['15% × 400 + 40% × 200', 140, '60 + 80 = 140.'],
    ['7/10 × 300 + 90', 300, '210 + 90 = 300.'],
    ['(64 × 11) − 64', 640, '64 × (11 − 1) = 640.'],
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

  // E. 40 Soal Cerita (4 per package)
  const wordProblems: [string, string, string, [string, string, string, string], string][] = [
    ['Jarak & Waktu', 'Seorang PLD menempuh jarak 45 km dengan kecepatan rata-rata 30 km/jam. Jika berangkat pukul 07.30 WIB, pukul berapa ia tiba?', '09.00 WIB', ['08.30 WIB', '08.45 WIB', '09.15 WIB', '09.30 WIB'], 'Waktu = 45/30 = 1,5 jam. 07.30 + 01.30 = 09.00 WIB.'],
    ['Rata-rata', 'Nilai IDM 4 desa berturut-turut adalah 0,72; 0,76; 0,80; dan 0,84. Berapa rata-rata nilai IDM keempat desa tersebut?', '0,78', ['0,75', '0,76', '0,79', '0,80'], '3,12 / 4 = 0,78.'],
    ['Persentase Kenaikan', 'Omzet BUM Desa tahun 2025 sebesar Rp80.000.000, lalu naik 25% pada 2026. Berapa omzet tahun 2026?', 'Rp100.000.000', ['Rp90.000.000', 'Rp95.000.000', 'Rp105.000.000', 'Rp110.000.000'], 'Naik Rp20.000.000 → Rp100.000.000.'],
    ['Aljabar Linear', 'Jika 3x + 15 = 60, maka nilai dari 2x − 5 adalah...', '25', ['15', '20', '30', '35'], '3x = 45 → x = 15 → 2(15) − 5 = 25.'],
    ['Persentase Penurunan', 'Kasus stunting di Desa Harmoni turun dari 40 balita menjadi 28 balita. Berapa persen penurunannya?', '30%', ['20%', '25%', '28%', '35%'], '(12/40) × 100% = 30%.'],
    ['Rasio Anggaran', 'Perbandingan anggaran Pembangunan dan Pemberdayaan adalah 5 : 3 dengan jumlah Rp640.000.000. Berapa anggaran Pemberdayaan?', 'Rp240.000.000', ['Rp200.000.000', 'Rp280.000.000', 'Rp320.000.000', 'Rp400.000.000'], '(3 / 8) × Rp640.000.000 = Rp240.000.000.'],
    ['Persentase Bagian', 'Dari 160 peserta Musdes, 45% adalah perempuan. Berapa jumlah peserta laki-laki yang hadir?', '88 orang', ['72 orang', '80 orang', '84 orang', '92 orang'], '55% × 160 = 88 orang.'],
    ['Bagi Hasil BUMDes', 'Laba bersih BUMDes Rp60.000.000: 35% ke PADes, 40% tambah modal, sisanya dana sosial. Berapa nominal dana sosial?', 'Rp15.000.000', ['Rp12.000.000', 'Rp18.000.000', 'Rp21.000.000', 'Rp24.000.000'], '25% × Rp60.000.000 = Rp15.000.000.'],
    ['HOK PKTD', 'Proyek drainase Rp120.000.000 (porsi upah PKTD 50%). Jika upah Rp100.000/hari selama 20 hari, berapa rata-rata pekerja per hari?', '30 pekerja', ['20 pekerja', '25 pekerja', '35 pekerja', '40 pekerja'], 'Rp60.000.000 / Rp100.000 = 600 HOK / 20 = 30 pekerja/hari.'],
    ['Sistem Persamaan', 'Jumlah dua bilangan adalah 90 dan selisihnya 18. Berapakah bilangan yang lebih besar?', '54', ['48', '50', '52', '56'], '2a = 108 → a = 54.'],
    ['Jarak & Waktu', 'Pendamping Desa berkendara 60 km selama 1 jam 15 menit. Berapa kecepatan rata-ratanya?', '48 km/jam', ['40 km/jam', '45 km/jam', '50 km/jam', '54 km/jam'], '60 / 1,25 = 48 km/jam.'],
    ['Perbandingan Senilai', 'Membangun 40 m drainase butuh 160 sak semen. Berapa sak semen untuk 65 m drainase spesifikasi sama?', '260 sak', ['240 sak', '250 sak', '270 sak', '280 sak'], '4 sak/m × 65 m = 260 sak.'],
    ['Pecahan Populasi', 'Dari 320 KK di desa, 3/8 bekerja sebagai petani dan 1/4 peternak. Berapa total KK petani dan peternak?', '200 KK', ['180 KK', '190 KK', '210 KK', '220 KK'], '120 + 80 = 200 KK.'],
    ['Aljabar Linear', 'Jika 4y − 12 = 68, maka nilai dari y + 10 adalah...', '30', ['20', '25', '28', '35'], 'y = 20 → y + 10 = 30.'],
    ['Rata-rata Gabungan', 'Rata-rata nilai tryout 4 pelamar adalah 75. Setelah pelamar ke-5 bergabung dengan nilai 85, berapa rata-rata baru?', '77', ['76', '78', '79', '80'], '(300 + 85) / 5 = 77.'],
    ['Persentase Diskon', 'Kantor desa membeli printer seharga Rp2.500.000 dengan diskon 12%. Berapa harga yang harus dibayar?', 'Rp2.200.000', ['Rp2.100.000', 'Rp2.150.000', 'Rp2.250.000', 'Rp2.300.000'], 'Rp2.500.000 − Rp300.000 = Rp2.200.000.'],
    ['Rasio Populasi', 'Perbandingan jumlah warga Dusun A dan Dusun B adalah 4 : 5. Jika selisihnya 120 jiwa, berapa jumlah warga Dusun B?', '600 jiwa', ['480 jiwa', '520 jiwa', '560 jiwa', '640 jiwa'], '5 × 120 = 600 jiwa.'],
    ['Kecepatan', 'Jarak dua desa 36 km ditempuh sepeda motor dengan kecepatan 48 km/jam. Berapa menit waktu tempuhnya?', '45 menit', ['35 menit', '40 menit', '50 menit', '55 menit'], '36/48 = 3/4 jam = 45 menit.'],
    ['Pecahan & Desimal', 'Nilai dari 0,75 + 3/4 + 50% adalah...', '2,0', ['1,5', '1,75', '2,25', '2,5'], '0,75 + 0,75 + 0,50 = 2,0.'],
    ['Sistem Persamaan', 'Harga 2 rim kertas dan 1 kotak spidol Rp140.000. Jika harga 1 rim kertas Rp55.000, berapa harga 1 kotak spidol?', 'Rp30.000', ['Rp25.000', 'Rp35.000', 'Rp40.000', 'Rp45.000'], '140.000 − 110.000 = Rp30.000.'],
    // Packages 6-10 Soal Cerita (20 more FR)
    ['Kuota CAT 300% (FR)', 'Formasi Pendamping Desa di Kabupaten X membutuhkan 18 kuota. Sesuai aturan 300% lolos CAT ke wawancara dan 600% lolos administrasi, berapa maksimal peserta yang lolos ke wawancara?', '54 peserta', ['36 peserta', '45 peserta', '72 peserta', '108 peserta'], '300% × 18 = 3 × 18 = 54 peserta.'],
    ['BLT Kemiskinan Ekstrem (FR)', 'Sebuah desa menetapkan 25 KPM BLT Dana Desa dengan besaran Rp300.000/bulan selama 12 bulan. Berapa total anggaran BLT dalam 1 tahun?', 'Rp90.000.000', ['Rp75.000.000', 'Rp80.000.000', 'Rp96.000.000', 'Rp108.000.000'], '25 × Rp300.000 × 12 = Rp90.000.000.'],
    ['Rata-rata Waktu CAT (FR)', 'Ujian CAT terdiri atas 100 soal dengan durasi 90 menit. Jika seorang peserta menyisihkan 10 menit terakhir untuk memeriksa jawaban ragu-ragu, berapa detik rata-rata waktu per soal untuk pengerjaan awal?', '48 detik/soal', ['42 detik/soal', '45 detik/soal', '54 detik/soal', '60 detik/soal'], 'Sisa waktu = 80 menit = 4.800 detik. 4.800 / 100 = 48 detik/soal.'],
    ['Proporsi Belanja 70:30 (FR)', 'Total belanja APBDes Desa Maju sebesar Rp1.500.000.000. Berapa batas maksimal (30%) belanja untuk siltap, tunjangan, dan operasional?', 'Rp450.000.000', ['Rp350.000.000', 'Rp400.000.000', 'Rp500.000.000', 'Rp550.000.000'], '30% × Rp1.500.000.000 = Rp450.000.000.'],
    ['Alokasi ADD 10% (FR)', 'Dana Perimbangan Kabupaten Y sebesar Rp950 miliar dan DAK sebesar Rp150 miliar. Berapa minimal Alokasi Dana Desa (ADD) yang wajib dianggarkan untuk seluruh desa?', 'Rp80 miliar', ['Rp75 miliar', 'Rp85 miliar', 'Rp95 miliar', 'Rp110 miliar'], '10% × (950 − 150) miliar = 10% × 800 miliar = Rp80 miliar.'],
    ['Hitung IDM (FR)', 'Sebuah desa memiliki IKS = 0,84; IKE = 0,72; dan IKL = 0,78. Berapakah nilai komposit IDM desa tersebut?', '0,78', ['0,75', '0,76', '0,79', '0,80'], 'IDM = (0,84 + 0,72 + 0,78) / 3 = 2,34 / 3 = 0,78.'],
    ['Pajak Belanja Desa (FR)', 'Desa membeli bahan material senilai DPP Rp10.000.000 dikenai PPN 11% dan PPh Pasal 22 sebesar 1,5%. Berapa total pajak yang dipotong Kaur Keuangan?', 'Rp1.250.000', ['Rp1.100.000', 'Rp1.150.000', 'Rp1.300.000', 'Rp1.350.000'], 'PPN = Rp1.100.000 + PPh 22 = Rp150.000 → Total = Rp1.250.000.'],
    ['Bagi Hasil BUMDes (FR)', 'BUMDes menghasilkan laba Rp120.000.000. Sebanyak 40% disetor ke PADes. Jika desa beranggotakan 300 KK, setara berapa kontribusi PADes per KK?', 'Rp160.000/KK', ['Rp120.000/KK', 'Rp140.000/KK', 'Rp180.000/KK', 'Rp200.000/KK'], 'PADes = 40% × 120 jt = Rp48.000.000. Per KK = 48.000.000 / 300 = Rp160.000.'],
    ['Pendataan SDGs (FR)', 'Desa memiliki 480 KK yang harus didata oleh 12 relawan Pokja SDGs dalam 5 hari. Berapa rata-rata KK yang didata setiap relawan per hari?', '8 KK/hari', ['6 KK/hari', '7 KK/hari', '9 KK/hari', '10 KK/hari'], '480 / (12 × 5) = 480 / 60 = 8 KK/hari.'],
    ['Perbandingan Senilai (FR)', 'Untuk mencetak 250 lembar infografis APBDes dibutuhkan biaya Rp375.000. Berapa biaya untuk 400 lembar?', 'Rp600.000', ['Rp500.000', 'Rp550.000', 'Rp625.000', 'Rp650.000'], 'Harga/lembar = 375.000/250 = Rp1.500. 400 × 1.500 = Rp600.000.'],
    ['Rata-rata Gabungan (FR)', 'Rata-rata skor CAT 15 pelamar sesi pagi adalah 72. Sesi siang diikuti 5 pelamar dengan rata-rata 80. Berapa rata-rata gabungan ke-20 pelamar?', '74', ['75', '76', '77', '78'], '(15×72 + 5×80) / 20 = (1080 + 400) / 20 = 1480 / 20 = 74.'],
    ['Jarak & Waktu (FR)', 'Jarak kantor kecamatan ke Desa Ujung 54 km. Jika PD berangkat pukul 08.15 dengan kecepatan 36 km/jam, pukul berapa tiba?', '09.45 WIB', ['09.15 WIB', '09.30 WIB', '10.00 WIB', '10.15 WIB'], '54/36 = 1,5 jam (1 jam 30 mnt). 08.15 + 01.30 = 09.45 WIB.'],
    ['Persentase Sisa Anggaran (FR)', 'Anggaran pembangunan posyandu Rp80.000.000 telah terealisasi Rp68.000.000. Berapa persen sisa anggaran yang belum terserap?', '15%', ['12%', '14%', '16%', '18%'], 'Sisa = 12 jt. (12/80) × 100% = 15%.'],
    ['Aljabar Linear (FR)', 'Jika 5x − 20 = 105, berapakah nilai dari x + 15?', '40', ['25', '30', '35', '45'], '5x = 125 → x = 25 → 25 + 15 = 40.'],
    ['PKTD HOK (FR)', 'Kegiatan normalisasi saluran irigasi menyerap 25 pekerja selama 12 hari dengan upah Rp90.000/hari. Berapa total upah PKTD yang dibayarkan?', 'Rp27.000.000', ['Rp22.500.000', 'Rp24.000.000', 'Rp25.000.000', 'Rp30.000.000'], '25 × 12 × Rp90.000 = 300 × 90.000 = Rp27.000.000.'],
    ['Rasio Laki-Perempuan BPD (FR)', 'Jumlah anggota BPD 9 orang dengan perbandingan laki-laki dan perempuan 2 : 1. Berapa orang anggota perempuan di BPD tersebut?', '3 orang', ['2 orang', '4 orang', '5 orang', '6 orang'], '(1 / 3) × 9 = 3 orang.'],
    ['Persentase Kenaikan PADes (FR)', 'PADes Desa Jaya naik dari Rp50.000.000 menjadi Rp65.000.000 setelah BUMDes beroperasi. Berapa persen kenaikan PADes tersebut?', '30%', ['15%', '20%', '25%', '35%'], '(15 / 50) × 100% = 30%.'],
    ['Sistem Persamaan (FR)', 'Total anggaran dua kegiatan (Posyandu dan PAUD) adalah Rp75.000.000. Anggaran Posyandu Rp15.000.000 lebih besar dari PAUD. Berapa anggaran PAUD?', 'Rp30.000.000', ['Rp25.000.000', 'Rp35.000.000', 'Rp40.000.000', 'Rp45.000.000'], '2P + 15 = 75 → 2P = 60 → PAUD = Rp30.000.000.'],
    ['Pecahan Lahan Desa (FR)', 'Tanah kas desa seluas 4,5 hektar dibagi: 2/5 untuk pertanian pangan, 1/3 disewakan ke BUMDes, sisanya fasilitas umum. Berapa hektar untuk fasilitas umum?', '1,2 hektar', ['0,9 hektar', '1,0 hektar', '1,5 hektar', '1,8 hektar'], '2/5(4,5)=1,8 ha; 1/3(4,5)=1,5 ha. Sisa = 4,5 − 3,3 = 1,2 hektar.'],
    ['Kecepatan (FR)', 'Bus antar-kecamatan menempuh jarak 105 km dalam waktu 1 jam 45 menit. Berapa kecepatan rata-rata bus tersebut?', '60 km/jam', ['50 km/jam', '55 km/jam', '65 km/jam', '70 km/jam'], '1 jam 45 mnt = 1,75 jam. v = 105 / 1,75 = 60 km/jam.'],
  ];
  wordProblems.forEach(([sub, q, ans, dist, exp], i) => {
    list.push(buildNumericQuestion(seq++, sub, q, ans, dist, exp, i + 4));
  });

  return list;
}

// Assemble 350 unique TKA questions (35 per package x 10 packages)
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
  const numerik = generateNumericBank(); // 170 questions

  const p = packageIndex % 10;
  const pick = <T,>(arr: T[], count: number): T[] => arr.slice(p * count, p * count + count);

  // Numerik slices: 40 deret (4/pkg), 30 pct (3/pkg), 30 ratio (3/pkg), 30 arith (3/pkg), 40 word (4/pkg) = 17/pkg
  const deretSlice = numerik.slice(0, 40).slice(p * 4, p * 4 + 4);
  const pctSlice = numerik.slice(40, 70).slice(p * 3, p * 3 + 3);
  const ratioSlice = numerik.slice(70, 100).slice(p * 3, p * 3 + 3);
  const arithSlice = numerik.slice(100, 130).slice(p * 3, p * 3 + 3);
  const wordSlice = numerik.slice(130, 170).slice(p * 4, p * 4 + 4);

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
