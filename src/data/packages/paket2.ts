import { TryoutPackage } from '../../types/cat';

export const PAKET_2: TryoutPackage = {
  id: 'paket-2',
  shortCode: 'PKT2',
  title: 'Paket 2: Pendalaman Perencanaan, APBDes & Musdes',
  badge: 'Standar Resmi TPP',
  description:
    'Menguji ketelitian dalam mekanisme Musdes, klasifikasi belanja APBDes, penatausahaan Siskeudes, penyertaan modal BUMDes, dan advokasi masyarakat.',
  durationMinutes: 30,
  theme: 'standard',
  questions: [
    // --- REGULASI & PEMERINTAHAN DESA (1-5) ---
    {
      id: 1,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Musyawarah Desa',
      question:
        'Siapakah lembaga yang berwenang menyelenggarakan Musyawarah Desa (Musdes) yang difasilitasi oleh Pemerintah Desa?',
      options: [
        { key: 'A', text: 'Lembaga Pemberdayaan Masyarakat Desa (LPMD)' },
        { key: 'B', text: 'Badan Permusyawaratan Desa (BPD)' },
        { key: 'C', text: 'Pendamping Lokal Desa (PLD)' },
        { key: 'D', text: 'Tim Penggerak PKK Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai UU Desa dan Permendesa PDTT tentang Musyawarah Desa, penyelenggara Musdes adalah BPD yang difasilitasi oleh Pemerintah Desa.',
    },
    {
      id: 2,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Peraturan di Desa',
      question:
        'Jenis peraturan di desa yang ditetapkan oleh Kepala Desa setelah dibahas dan disepakati bersama BPD adalah...',
      options: [
        { key: 'A', text: 'Peraturan Kepala Desa (Perkades)' },
        { key: 'B', text: 'Keputusan Kepala Desa (SK Kades)' },
        { key: 'C', text: 'Peraturan Desa (Perdes)' },
        { key: 'D', text: 'Surat Edaran Kepala Desa' },
      ],
      correctAnswer: 'C',
      explanation:
        'Peraturan Desa (Perdes) wajib dibahas dan disepakati bersama antara Kepala Desa dan BPD, sedangkan Perkades adalah peraturan pelaksana yang ditetapkan Kepala Desa.',
    },
    {
      id: 3,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Lembaga Kemasyarakatan Desa',
      question:
        'RT, RW, PKK, Karang Taruna, Posyandu, dan LPM merupakan contoh dari...',
      options: [
        { key: 'A', text: 'Perangkat Desa Struktural' },
        { key: 'B', text: 'Lembaga Kemasyarakatan Desa (LKD)' },
        { key: 'C', text: 'Unit Pelaksana Teknis Daerah (UPTD)' },
        { key: 'D', text: 'Organisasi Kemasyarakatan Tingkat Nasional' },
      ],
      correctAnswer: 'B',
      explanation:
        'Berdasarkan Permendagri No. 18 Tahun 2018, RT, RW, PKK, Karang Taruna, Posyandu, dan LPM adalah jenis-jenis Lembaga Kemasyarakatan Desa (LKD) yang menjadi mitra Pemerintah Desa.',
    },
    {
      id: 4,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'UU No. 3 Tahun 2024',
      question:
        'Dalam UU No. 3 Tahun 2024, apabila dalam pemilihan Kepala Desa hanya terdapat 1 (satu) calon yang mendaftar setelah perpanjangan waktu pendaftaran, mekanisme yang ditempuh adalah...',
      options: [
        { key: 'A', text: 'Pemilihan dibatalkan dan ditunda selama 8 tahun' },
        { key: 'B', text: 'Panitia menetapkan calon tunggal terpilih secara musyawarah mufakat; jika tidak tercapai, dilaksanakan pemungutan suara dengan kotak kosong' },
        { key: 'C', text: 'Camat langsung menunjuk Sekretaris Desa menjadi Kepala Desa definitif' },
        { key: 'D', text: 'BPD memilih salah satu anggotanya secara aklamasi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 34A UU No. 3 Tahun 2024 mengatur mekanisme calon tunggal: panitia memperpanjang masa pendaftaran, dan jika tetap 1 calon, ditetapkan secara musyawarah mufakat atau jika tidak tercapai dilakukan pemungutan suara.',
    },
    {
      id: 5,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Keanggotaan BPD',
      question:
        'Jumlah anggota Badan Permusyawaratan Desa (BPD) ditetapkan dengan jumlah gasal, yaitu paling sedikit dan paling banyak sebanyak...',
      options: [
        { key: 'A', text: 'Paling sedikit 3 orang dan paling banyak 7 orang' },
        { key: 'B', text: 'Paling sedikit 5 orang dan paling banyak 9 orang' },
        { key: 'C', text: 'Paling sedikit 7 orang dan paling banyak 11 orang' },
        { key: 'D', text: 'Paling sedikit 9 orang dan paling banyak 15 orang' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 58 UU Desa menetapkan jumlah anggota BPD berjumlah gasal, paling sedikit 5 (lima) orang dan paling banyak 9 (sembilan) orang, dengan memperhatikan wilayah, perempuan, penduduk, dan kemampuan keuangan desa.',
    },

    // --- PERENCANAAN & KEUANGAN DESA (6-10) ---
    {
      id: 6,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Struktur APBDes',
      question:
        'Dalam klasifikasi belanja desa menurut Permendagri No. 20 Tahun 2018, terdapat 5 (lima) bidang belanja desa. Manakah yang BUKAN termasuk 5 bidang tersebut?',
      options: [
        { key: 'A', text: 'Bidang Penyelenggaraan Pemerintahan Desa' },
        { key: 'B', text: 'Bidang Pelaksanaan Pembangunan Desa' },
        { key: 'C', text: 'Bidang Penanggulangan Bencana, Keadaan Darurat, dan Mendesak Desa' },
        { key: 'D', text: 'Bidang Pertahanan dan Keamanan Nasional' },
      ],
      correctAnswer: 'D',
      explanation:
        '5 Bidang Belanja Desa: (1) Penyelenggaraan Pemerintahan Desa, (2) Pelaksanaan Pembangunan Desa, (3) Pembinaan Kemasyarakatan Desa, (4) Pemberdayaan Masyarakat Desa, dan (5) Penanggulangan Bencana, Keadaan Darurat, dan Mendesak Desa.',
    },
    {
      id: 7,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Proporsi Belanja APBDes',
      question:
        'Sesuai PP No. 43 Tahun 2014 jo. PP No. 11 Tahun 2019, paling sedikit 70% dari jumlah anggaran belanja Desa digunakan untuk mendanai...',
      options: [
        { key: 'A', text: 'Penghasilan tetap dan tunjangan Kepala Desa serta Perangkat Desa' },
        { key: 'B', text: 'Penyelenggaraan pemerintahan desa (termasuk belanja operasional), pelaksanaan pembangunan, pembinaan kemasyarakatan, dan pemberdayaan masyarakat desa' },
        { key: 'C', text: 'Tunjangan operasional BPD dan insentif RT/RW saja' },
        { key: 'D', text: 'Perjalanan dinas luar kota dan pembangunan kantor desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Belanja Desa dibagi maksimal 30% untuk penghasilan tetap/tunjangan Kades & Perangkat serta operasional Pemdes dan tunjangan/operasional BPD, serta minimal 70% untuk penyelenggaraan pemerintahan, pembangunan, pembinaan, dan pemberdayaan masyarakat desa.',
    },
    {
      id: 8,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Tim Penyusun RKPDes',
      question:
        'Dalam penyusunan RKPDes, Kepala Desa membentuk Tim Penyusun RKPDes yang berjumlah paling sedikit 7 orang dan paling banyak 11 orang, dengan komposisi yang wajib mengikutsertakan...',
      options: [
        { key: 'A', text: 'Unsur keterwakilan perempuan' },
        { key: 'B', text: 'Kontraktor pelaksana proyek desa' },
        { key: 'C', text: 'Pengurus partai politik tingkat kecamatan' },
        { key: 'D', text: 'Anggota DPRD Kabupaten' },
      ],
      correctAnswer: 'A',
      explanation:
        'Tim Penyusun RKPDes wajib mengikutsertakan unsur perempuan guna memastikan perencanaan pembangunan desa responsif gender dan inklusif.',
    },
    {
      id: 9,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Penatausahaan Keuangan',
      question:
        'Dokumen pengajuan pencairan anggaran oleh Pelaksana Kegiatan Anggaran (Kasi/Kaur) kepada Kepala Desa melalui Sekretaris Desa disebut...',
      options: [
        { key: 'A', text: 'Daftar Usulan RKP (DU-RKP)' },
        { key: 'B', text: 'Surat Permintaan Pembayaran (SPP)' },
        { key: 'C', text: 'Laporan Keterangan Penyelenggaraan Pemerintahan Desa (LKPPD)' },
        { key: 'D', text: 'Berita Acara Musyawarah Dusun' },
      ],
      correctAnswer: 'B',
      explanation:
        'Dalam Permendagri 20/2018, Kaur/Kasi pelaksana kegiatan mengajukan SPP (Surat Permintaan Pembayaran) yang diverifikasi Sekretaris Desa dan disetujui Kepala Desa sebelum dibayar Kaur Keuangan.',
    },
    {
      id: 10,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'DU-RKPDes',
      question:
        'Usulan kegiatan pembangunan di desa yang skalanya melampaui kewenangan desa dan membutuhkan pendanaan dari APBD Kabupaten/Kota atau APBN dituangkan dalam dokumen...',
      options: [
        { key: 'A', text: 'APBDes Perubahan' },
        { key: 'B', text: 'Daftar Usulan RKP Desa (DU-RKPDes)' },
        { key: 'C', text: 'Buku Kas Umum Desa' },
        { key: 'D', text: 'Laporan Realisasi Semester Pertama' },
      ],
      correctAnswer: 'B',
      explanation:
        'DU-RKPDes adalah daftar usulan kegiatan pembangunan yang menjadi kewenangan supra-desa (kabupaten/provinsi/pusat) untuk dibawa ke forum Musrenbang Kecamatan.',
    },

    // --- PRIORITAS DANA DESA, SDGS & PEMBERDAYAAN (11-15) ---
    {
      id: 11,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'BLT Desa & Kemiskinan Ekstrem',
      question:
        'Penetapan Keluarga Penerima Manfaat (KPM) Bantuan Langsung Tunai (BLT) Dana Desa untuk penanganan kemiskinan ekstrem wajib diputuskan melalui...',
      options: [
        { key: 'A', text: 'Penunjukan langsung oleh Kepala Dusun tanpa musyawarah' },
        { key: 'B', text: 'Musyawarah Desa Khusus (Musdesus) yang melibatkan BPD, Pemdes, dan unsur masyarakat' },
        { key: 'C', text: 'Keputusan sepihak Pendamping Lokal Desa' },
        { key: 'D', text: 'Undian terbuka di kantor kecamatan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Validasi, finalisasi, dan penetapan daftar KPM BLT Desa wajib dilakukan secara transparan melalui Musyawarah Desa Khusus (Musdesus) agar tepat sasaran.',
    },
    {
      id: 12,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Sistem Informasi Desa (SID)',
      question:
        'Pemanfaatan Sistem Informasi Desa (SID) yang diwajibkan dalam Pasal 86 UU Desa bertujuan untuk...',
      options: [
        { key: 'A', text: 'Menyembunyikan data APBDes agar tidak dikritik masyarakat' },
        { key: 'B', text: 'Menyediakan akses informasi pembangunan desa yang terbuka, transparan, dan terintegrasi bagi masyarakat dan pemerintah' },
        { key: 'C', text: 'Menggantikan seluruh proses Musyawarah Desa secara tatap muka' },
        { key: 'D', text: 'Mengumpulkan data pribadi warga untuk kepentingan komersial pihak swasta' },
      ],
      correctAnswer: 'B',
      explanation:
        'SID meliputi fasilitas perangkat keras/lunak, jaringan, serta sumber daya manusia yang dikelola Pemerintah Desa untuk transparansi data desa, pembangunan, dan pelayanan publik.',
    },
    {
      id: 13,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Strata Kemandirian Desa',
      question:
        'Urutan 5 strata status perkembangan desa berdasarkan Indeks Desa Membangun (IDM) dari yang terendah hingga tertinggi adalah...',
      options: [
        { key: 'A', text: 'Miskin – Berkembang – Swadaya – Swakarya – Swasembada' },
        { key: 'B', text: 'Sangat Tertinggal – Tertinggal – Berkembang – Maju – Mandiri' },
        { key: 'C', text: 'Pratama – Madya – Utama – Paripurna – Mandiri' },
        { key: 'D', text: 'Terisolir – Tertinggal – Transisi – Maju – Modern' },
      ],
      correctAnswer: 'B',
      explanation:
        'IDM mengklasifikasikan desa dalam 5 status: Desa Sangat Tertinggal, Desa Tertinggal, Desa Berkembang, Desa Maju, dan Desa Mandiri.',
    },
    {
      id: 14,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Konvergensi Stunting',
      question:
        'Dalam upaya konvergensi pencegahan stunting di desa, siapa kader yang bertugas membantu desa memantau layanan paket pencegahan stunting pada sasaran 1.000 Hari Pertama Kehidupan (HPK)?',
      options: [
        { key: 'A', text: 'Kader Pembangunan Manusia (KPM)' },
        { key: 'B', text: 'Kepala Seksi Pemerintahan' },
        { key: 'C', text: 'Direktur BUM Desa' },
        { key: 'D', text: 'Linmas Desa' },
      ],
      correctAnswer: 'A',
      explanation:
        'Kader Pembangunan Manusia (KPM) adalah warga desa yang dipilih melalui Musdes untuk memfasilitasi pemetaan sosial, pemantauan 5 paket layanan konvergensi stunting (1.000 HPK), dan pelaporan e-HDW.',
    },
    {
      id: 15,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'SDGs Desa Inklusif',
      question:
        'Prinsip utama SDGs Desa "No One Left Behind" dalam pendampingan pemberdayaan masyarakat berarti...',
      options: [
        { key: 'A', text: 'Hanya kelompok produktif yang berhak menerima program desa' },
        { key: 'B', text: 'Pembangunan desa harus menjangkau seluruh lapisan masyarakat termasuk perempuan, penyandang disabilitas, lansia, dan kelompok rentan' },
        { key: 'C', text: 'Dana Desa dibagi rata kepada seluruh kepala keluarga tanpa melihat tingkat ekonomi' },
        { key: 'D', text: 'Program pembangunan cukup dilaksanakan di dusun pusat pemerintahan desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Prinsip "No One Left Behind" (tidak ada satu pun yang tertinggal) menuntut pembangunan yang inklusif bagi perempuan, anak, disabilitas, masyarakat adat, dan keluarga miskin.',
    },

    // --- EKONOMI DESA & BUMDES (16-20) ---
    {
      id: 16,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Penyertaan Modal BUMDes',
      question:
        'Penyertaan modal Desa kepada BUM Desa yang bersumber dari APBDes diklasifikasikan dalam struktur APBDes pada kelompok...',
      options: [
        { key: 'A', text: 'Belanja Operasional Pemerintah Desa' },
        { key: 'B', text: 'Pengeluaran Pembiayaan' },
        { key: 'C', text: 'Pendapatan Transfer' },
        { key: 'D', text: 'Belanja Tak Terduga' },
      ],
      correctAnswer: 'B',
      explanation:
        'Berdasarkan Permendagri No. 20 Tahun 2018, penyertaan modal Desa kepada BUM Desa dicatat dalam kelompok Pengeluaran Pembiayaan pada APBDes.',
    },
    {
      id: 17,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Bagi Hasil BUMDes',
      question:
        'Hasil usaha (laba bersih) BUM Desa yang disetorkan ke kas Desa menjadi bagian dari...',
      options: [
        { key: 'A', text: 'Dana Transfer Pusat' },
        { key: 'B', text: 'Pendapatan Asli Desa (PADes)' },
        { key: 'C', text: 'Alokasi Dana Desa (ADD)' },
        { key: 'D', text: 'Bantuan Keuangan Provinsi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Bagi hasil usaha BUM Desa yang disetorkan ke rekening kas Desa merupakan komponen Pendapatan Asli Desa (PADes) yang memperkuat kemandirian fiskal desa.',
    },
    {
      id: 18,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Pendirian BUMDesma',
      question:
        'Pendirian BUM Desa Bersama (BUMDesma) oleh dua desa atau lebih ditetapkan melalui...',
      options: [
        { key: 'A', text: 'Peraturan Bersama Kepala Desa (Permakades) berdasarkan hasil Musyawarah Antar Desa (MAD)' },
        { key: 'B', text: 'Keputusan Camat tanpa perlu Musyawarah Antar Desa' },
        { key: 'C', text: 'Akta notaris pribadi para direktur usaha' },
        { key: 'D', text: 'Surat Edaran Dinas PMD Kabupaten' },
      ],
      correctAnswer: 'A',
      explanation:
        'Sesuai PP 11/2021, BUMDesma didirikan oleh 2 desa atau lebih melalui Musyawarah Antar Desa (MAD) dan ditetapkan dengan Peraturan Bersama Kepala Desa.',
    },
    {
      id: 19,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Pertanggungjawaban BUMDes',
      question:
        'Pelaksana Operasional (Direktur) BUM Desa wajib menyampaikan laporan pertanggungjawaban tahunan kepada Musyawarah Desa setelah terlebih dahulu diperiksa oleh...',
      options: [
        { key: 'A', text: 'Pendamping Lokal Desa' },
        { key: 'B', text: 'Pengawas BUM Desa' },
        { key: 'C', text: 'Ketua RT setempat' },
        { key: 'D', text: 'Dinas Perdagangan Provinsi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Laporan keuangan dan laporan pertanggungjawaban tahunan BUM Desa diaudit/diperiksa terlebih dahulu oleh Pengawas sebelum disampaikan dan disahkan dalam Musyawarah Desa.',
    },
    {
      id: 20,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Unit Usaha BUMDes',
      question:
        'Prinsip penting dalam memilih jenis unit usaha BUM Desa agar tidak mematikan ekonomi warga adalah...',
      options: [
        { key: 'A', text: 'Memonopoli seluruh warung sembako milik warga desa' },
        { key: 'B', text: 'Menjadi agregator/penghela usaha warga, mengelola potensi unggulan desa, dan tidak bersaing langsung mematikan UMKM warga' },
        { key: 'C', text: 'Menginvestasikan seluruh modal desa pada aset spekulatif berisiko tinggi' },
        { key: 'D', text: 'Hanya membuka usaha di luar wilayah kecamatan agar tidak diketahui warga' },
      ],
      correctAnswer: 'B',
      explanation:
        'BUM Desa dirancang sebagai konsolidator/agregator potensi ekonomi desa yang memperkuat UMKM warga (misal pengemasan, pemasaran, pengelolaan wisata/air bersih), bukan mematikan usaha kecil warga.',
    },

    // --- TUPOKSI, KODE ETIK & STUDI KASUS TPP (21-25) ---
    {
      id: 21,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Koordinasi Berjenjang',
      question:
        'Apabila seorang Pendamping Lokal Desa (PLD) menemukan kendala teknis penyusunan AD/ART BUMDes yang belum mampu ia selesaikan sendiri, langkah koordinasi berjenjang yang tepat adalah...',
      options: [
        { key: 'A', text: 'Langsung mengirim surat pengaduan ke Menteri Desa di Jakarta' },
        { key: 'B', text: 'Berkoordinasi dengan Pendamping Desa (PD) di tingkat kecamatan dan bila perlu diteruskan ke TAPM Kabupaten' },
        { key: 'C', text: 'Menghentikan seluruh aktivitas pendampingan di desa tersebut' },
        { key: 'D', text: 'Menyewa konsultan swasta menggunakan dana pribadi Kepala Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sistem kerja TPP bersifat berjenjang: PLD berkoordinasi dengan PD di kecamatan, dan PD berkoordinasi dengan TAPM Kabupaten untuk pendampingan teknis spesialis.',
    },
    {
      id: 22,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Pelaporan Kinerja TPP',
      question:
        'Laporan aktivitas harian yang wajib diisi oleh Tenaga Pendamping Profesional sebagai bentuk akuntabilitas kinerja kepada Kemendesa PDT dikenal dengan istilah...',
      options: [
        { key: 'A', text: 'LPPD (Laporan Penyelenggaraan Pemerintahan Desa)' },
        { key: 'B', text: 'DRP (Daily Report Pendamping)' },
        { key: 'C', text: 'Siskeudes (Sistem Keuangan Desa)' },
        { key: 'D', text: 'SIPD (Sistem Informasi Pemerintahan Daerah)' },
      ],
      correctAnswer: 'B',
      explanation:
        'Daily Report Pendamping (DRP) adalah instrumen pelaporan aktivitas harian TPP yang menjadi dasar verifikasi kinerja bulanan dan evaluasi tahunan.',
    },
    {
      id: 23,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Transparansi Dana Desa',
      question:
        'Di desa dampingan Anda, warga mengeluhkan tidak mengetahui besaran dan rincian penggunaan APBDes tahun berjalan. Sebagai PLD, fasilitasi paling konkret yang Anda dorong kepada Pemerintah Desa adalah...',
      options: [
        { key: 'A', text: 'Menjelaskan kepada warga bahwa rincian APBDes adalah rahasia negara' },
        { key: 'B', text: 'Mendorong Pemdes mempublikasikan infografis/baliho APBDes di tempat strategis serta melalui media informasi desa/SID' },
        { key: 'C', text: 'Membagikan berkas asli SPJ desa kepada seluruh warga di media sosial' },
        { key: 'D', text: 'Meminta warga untuk tidak ikut campur urusan anggaran desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Transparansi APBDes wajib dipublikasikan secara terbuka melalui papan informasi/baliho infografis APBDes di titik strategis desa, website desa/SID, dan forum musyawarah.',
    },
    {
      id: 24,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Etika Gratifikasi',
      question:
        'Setelah sukses mendampingi pencairan Dana Desa dan penyusunan RKPDes, Kepala Desa memberikan amplop berisi uang terima kasih kepada Anda sebagai Pendamping Desa. Sikap yang wajib Anda ambil adalah...',
      options: [
        { key: 'A', text: 'Menerimanya agar Kepala Desa tidak tersinggung' },
        { key: 'B', text: 'Menolak secara halus dan tegas sambil menjelaskan bahwa tugas pendampingan sudah dibiayai negara dan TPP dilarang menerima gratifikasi' },
        { key: 'C', text: 'Menerimanya lalu membaginya dengan PLD di kecamatan' },
        { key: 'D', text: 'Meminta agar diganti dalam bentuk barang saja' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP dibiayai oleh APBN (Kemendesa PDT) dan dilarang menerima imbalan, pungutan, atau gratifikasi dalam bentuk apa pun dari desa atau pihak terkait.',
    },
    {
      id: 25,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Partisipasi Perempuan',
      question:
        'Dalam rapat persiapan Musdes, daftar undangan yang disusun perangkat desa ternyata 95% adalah laki-laki. Sebagai pendamping, apa yang seharusnya Anda lakukan?',
      options: [
        { key: 'A', text: 'Membiarkannya karena tradisi setempat memang didominasi laki-laki' },
        { key: 'B', text: 'Memberikan masukan kepada BPD dan Pemdes agar melibatkan unsur perempuan (PKK, kader posyandu, kelompok perempuan miskin) serta mendorong Musyawarah Perempuan Desa' },
        { key: 'C', text: 'Membatalkan Musdes secara sepihak tanpa berdiskusi' },
        { key: 'D', text: 'Mengisi sendiri usulan atas nama kaum perempuan tanpa mengundang mereka' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP bertugas memastikan prinsip kesetaraan gender dan inklusi sosial (SDGs Desa Goal 5) terpenuhi dalam setiap tahapan perencanaan pembangunan desa.',
    },
  ],
};
