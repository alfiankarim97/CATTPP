import { TryoutPackage } from '../../types/cat';

export const PAKET_2: TryoutPackage = {
  id: 'paket-2',
  shortCode: 'PKT2',
  title: 'Paket 2: TKA Penalaran, Perencanaan & APBDes',
  badge: 'Standar Resmi TPP',
  description:
    'Kombinasi 15 soal TKA (TWK, Verbal/Silogisme, Numerik) dan 15 soal Teknis Desa (Musdes, klasifikasi APBDes, Siskeudes, BLT, dan Etika TPP).',
  durationMinutes: 35,
  theme: 'standard',
  questions: [
    // --- 1. TWK (1-5) ---
    {
      id: 1,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Pancasila sebagai Dasar Negara',
      question:
        'Memberikan pelayanan administrasi desa secara adil tanpa membeda-bedakan status ekonomi, suku, maupun agama warga merupakan pengamalan Pancasila terutama...',
      options: [
        { key: 'A', text: 'Sila Pertama' },
        { key: 'B', text: 'Sila Kedua dan Sila Kelima' },
        { key: 'C', text: 'Sila Ketiga saja' },
        { key: 'D', text: 'Sila Keempat saja' },
      ],
      correctAnswer: 'B',
      explanation:
        'Memperlakukan setiap warga secara setara dan adil mencerminkan Sila ke-2 (Kemanusiaan yang Adil dan Beradab) dan Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia).',
    },
    {
      id: 2,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Otonomi Daerah UUD 1945',
      question:
        'Pembagian wilayah NKRI atas daerah-daerah provinsi dan daerah provinsi dibagi atas kabupaten dan kota diatur dalam UUD 1945...',
      options: [
        { key: 'A', text: 'Pasal 18 ayat (1)' },
        { key: 'B', text: 'Pasal 22E ayat (1)' },
        { key: 'C', text: 'Pasal 29 ayat (2)' },
        { key: 'D', text: 'Pasal 32 ayat (1)' },
      ],
      correctAnswer: 'A',
      explanation:
        'Pasal 18 ayat (1) UUD 1945 menyatakan NKRI dibagi atas daerah-daerah provinsi dan daerah provinsi itu dibagi atas kabupaten dan kota, yang tiap-tiapnya mempunyai pemerintahan daerah.',
    },
    {
      id: 3,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Bela Negara',
      question:
        'Bentuk nyata bela negara yang paling relevan dilakukan oleh seorang Tenaga Pendamping Profesional di desa tertinggal adalah...',
      options: [
        { key: 'A', text: 'Menunggu perintah wajib militer di ibu kota' },
        { key: 'B', text: 'Mengabdi dengan integritas tinggi, memerangi kemiskinan ekstrem, menjaga kerukunan warga, dan mengawal transparansi Dana Desa' },
        { key: 'C', text: 'Menolak bekerja sama dengan masyarakat pendatang' },
        { key: 'D', text: 'Mengutamakan kepentingan kelompok sendiri di atas kepentingan desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Bela negara bagi warga sipil/profesi diwujudkan melalui pengabdian sesuai profesi (Pasal 27 ayat 3 UUD 1945), termasuk membangun kemandirian desa dan menjaga keutuhan sosial.',
    },
    {
      id: 4,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Sejarah Kebangsaan',
      question:
        'Ikrar Sumpah Pemuda pada tanggal 28 Oktober 1928 menegaskan tiga pilar persatuan bangsa Indonesia, yaitu...',
      options: [
        { key: 'A', text: 'Satu partai, satu ideologi, satu budaya' },
        { key: 'B', text: 'Bertumpah darah satu (Indonesia), berbangsa satu (Indonesia), dan menjunjung bahasa persatuan (Bahasa Indonesia)' },
        { key: 'C', text: 'Satu pemerintahan daerah, satu adat, satu hukum lokal' },
        { key: 'D', text: 'Satu perekonomian, satu mata uang, satu militer' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sumpah Pemuda 28 Oktober 1928 mengikrarkan satu tanah air Indonesia, satu bangsa Indonesia, dan menjunjung bahasa persatuan Bahasa Indonesia.',
    },
    {
      id: 5,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Kesejahteraan Sosial UUD 1945',
      question:
        'Pasal 34 ayat (1) UUD 1945 yang menjadi landasan moral program jaminan sosial dan BLT Kemiskinan Ekstrem berbunyi...',
      options: [
        { key: 'A', text: 'Setiap warga negara berhak mendapat pendidikan' },
        { key: 'B', text: 'Fakir miskin dan anak-anak yang terlantar dipelihara oleh negara' },
        { key: 'C', text: 'Bumi dan air dan kekayaan alam dikuasai oleh negara' },
        { key: 'D', text: 'Segala warga negara bersamaan kedudukannya di dalam hukum' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 34 ayat (1) UUD 1945 menyatakan: "Fakir miskin dan anak-anak yang terlantar dipelihara oleh negara."',
    },

    // --- 2. TKA VERBAL & PENALARAN LOGIS (6-10) ---
    {
      id: 6,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Sinonim',
      question: 'Sinonim (persamaan kata) dari kata "KOLABORASI" adalah...',
      options: [
        { key: 'A', text: 'Persaingan' },
        { key: 'B', text: 'Kerja sama' },
        { key: 'C', text: 'Pemisahan' },
        { key: 'D', text: 'Penolakan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Kolaborasi berarti perbuatan bekerja sama untuk menghasilkan gagasan atau menyelesaikan masalah bersama.',
    },
    {
      id: 7,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Antonim',
      question: 'Antonim (lawan kata) dari kata "TRANSPARAN" adalah...',
      options: [
        { key: 'A', text: 'Jelas' },
        { key: 'B', text: 'Terbuka' },
        { key: 'C', text: 'Tertutup / Buram' },
        { key: 'D', text: 'Nyata' },
      ],
      correctAnswer: 'C',
      explanation:
        'Transparan bermakna terbuka/jelas/tembus pandang, sehingga lawan katanya adalah tertutup atau buram.',
    },
    {
      id: 8,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Analogi Kata',
      question: 'BPD : PENGAWASAN = PEMERINTAH DESA : ...',
      options: [
        { key: 'A', text: 'Pelaksanaan' },
        { key: 'B', text: 'Pemilihan' },
        { key: 'C', text: 'Pembubaran' },
        { key: 'D', text: 'Penilaian' },
      ],
      correctAnswer: 'A',
      explanation:
        'BPD menjalankan fungsi pengawasan (legislasi/kontrol), sedangkan Pemerintah Desa menjalankan fungsi pelaksanaan (eksekutif) pemerintahan dan pembangunan desa.',
    },
    {
      id: 9,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Silogisme',
      question:
        'Jika APBDes ditetapkan sebelum 31 Desember, maka Dana Desa Tahap I cair tepat waktu.\nDana Desa Tahap I di Desa X tidak cair tepat waktu.\nKesimpulan yang sah adalah...',
      options: [
        { key: 'A', text: 'APBDes Desa X ditetapkan sebelum 31 Desember' },
        { key: 'B', text: 'APBDes Desa X tidak ditetapkan sebelum 31 Desember' },
        { key: 'C', text: 'Desa X tidak memiliki Kepala Desa' },
        { key: 'D', text: 'Dana Desa Tahap II pasti ikut tertunda' },
      ],
      correctAnswer: 'B',
      explanation:
        'Menggunakan kaidah Modus Tollens: Jika P → Q, dan ~Q (tidak Q), maka kesimpulannya ~P (APBDes Desa X tidak ditetapkan sebelum 31 Desember).',
    },
    {
      id: 10,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Penalaran Analitis',
      question:
        'Lima orang kader (Ani, Budi, Citra, Dedi, Eka) duduk berjajar. Ani duduk di ujung kiri. Dedi duduk tepat di antara Budi dan Eka. Citra duduk tepat di sebelah kanan Ani. Siapakah yang duduk di posisi tengah (urutan ke-3)?',
      options: [
        { key: 'A', text: 'Budi atau Eka' },
        { key: 'B', text: 'Citra' },
        { key: 'C', text: 'Dedi' },
        { key: 'D', text: 'Ani' },
      ],
      correctAnswer: 'A',
      explanation:
        'Posisi 1 = Ani, Posisi 2 = Citra. Tersisa posisi 3, 4, 5 untuk Budi, Dedi, Eka dengan Dedi di tengah mereka → maka Dedi pasti di posisi 4, sehingga posisi 3 ditempati Budi atau Eka.',
    },

    // --- 3. TKA NUMERIK & KUANTITATIF (11-15) ---
    {
      id: 11,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Deret Angka',
      question: 'Tentukan dua angka selanjutnya dari deret: 2, 6, 12, 20, 30, ..., ...',
      options: [
        { key: 'A', text: '40, 52' },
        { key: 'B', text: '42, 56' },
        { key: 'C', text: '44, 60' },
        { key: 'D', text: '42, 54' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pola selisih genap berturut-turut: +4, +6, +8, +10, maka berikutnya +12 (30+12=42) dan +14 (42+14=56).',
    },
    {
      id: 12,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Perbandingan Senilai',
      question:
        'Untuk membangun 40 meter saluran drainase dibutuhkan 160 sak semen. Berapa sak semen yang dibutuhkan untuk membangun 65 meter saluran drainase dengan spesifikasi sama?',
      options: [
        { key: 'A', text: '240 sak' },
        { key: 'B', text: '250 sak' },
        { key: 'C', text: '260 sak' },
        { key: 'D', text: '280 sak' },
      ],
      correctAnswer: 'C',
      explanation:
        'Per meter membutuhkan 160 / 40 = 4 sak semen. Untuk 65 meter = 65 × 4 = 260 sak semen.',
    },
    {
      id: 13,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Rata-rata Hitung',
      question:
        'Nilai IDM 4 desa di sebuah kecamatan berturut-turut adalah 0,72; 0,76; 0,80; dan 0,84. Berapakah rata-rata nilai IDM keempat desa tersebut?',
      options: [
        { key: 'A', text: '0,76' },
        { key: 'B', text: '0,77' },
        { key: 'C', text: '0,78' },
        { key: 'D', text: '0,79' },
      ],
      correctAnswer: 'C',
      explanation:
        'Jumlah = 0,72 + 0,76 + 0,80 + 0,84 = 3,12. Rata-rata = 3,12 / 4 = 0,78.',
    },
    {
      id: 14,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Persentase Kenaikan',
      question:
        'Omzet BUM Desa pada tahun 2025 adalah Rp80.000.000. Pada tahun 2026 meningkat sebesar 25%. Berapakah omzet BUM Desa pada tahun 2026?',
      options: [
        { key: 'A', text: 'Rp95.000.000' },
        { key: 'B', text: 'Rp100.000.000' },
        { key: 'C', text: 'Rp105.000.000' },
        { key: 'D', text: 'Rp110.000.000' },
      ],
      correctAnswer: 'B',
      explanation:
        'Kenaikan 25% = 1/4 × Rp80.000.000 = Rp20.000.000. Omzet 2026 = Rp80.000.000 + Rp20.000.000 = Rp100.000.000.',
    },
    {
      id: 15,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Pecahan & Alokasi',
      question:
        'Sebanyak 3/8 dari 320 KK di sebuah desa bekerja sebagai petani, dan 1/4 bekerja sebagai peternak. Berapa jumlah KK yang bekerja sebagai petani dan peternak?',
      options: [
        { key: 'A', text: '180 KK' },
        { key: 'B', text: '190 KK' },
        { key: 'C', text: '200 KK' },
        { key: 'D', text: '210 KK' },
      ],
      correctAnswer: 'C',
      explanation:
        'Petani = 3/8 × 320 = 120 KK. Peternak = 1/4 × 320 = 80 KK. Total = 120 + 80 = 200 KK.',
    },

    // --- 4. REGULASI, PEMERINTAHAN & KEUANGAN DESA (16-20) ---
    {
      id: 16,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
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
        'Sesuai UU Desa dan Permendesa tentang Musyawarah Desa, penyelenggara Musdes adalah BPD yang difasilitasi oleh Pemerintah Desa.',
    },
    {
      id: 17,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Struktur APBDes',
      question:
        'Dalam klasifikasi belanja desa menurut Permendagri No. 20 Tahun 2018, terdapat 5 bidang belanja desa. Manakah yang BUKAN termasuk 5 bidang tersebut?',
      options: [
        { key: 'A', text: 'Bidang Penyelenggaraan Pemerintahan Desa' },
        { key: 'B', text: 'Bidang Pelaksanaan Pembangunan Desa' },
        { key: 'C', text: 'Bidang Penanggulangan Bencana, Keadaan Darurat, dan Mendesak Desa' },
        { key: 'D', text: 'Bidang Pertahanan dan Keamanan Nasional' },
      ],
      correctAnswer: 'D',
      explanation:
        '5 Bidang Belanja Desa: Penyelenggaraan Pemerintahan, Pelaksanaan Pembangunan, Pembinaan Kemasyarakatan, Pemberdayaan Masyarakat, dan Penanggulangan Bencana/Darurat/Mendesak.',
    },
    {
      id: 18,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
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
        'Kaur/Kasi pelaksana kegiatan mengajukan SPP (Surat Permintaan Pembayaran) yang diverifikasi Sekretaris Desa dan disetujui Kepala Desa sebelum dibayar Kaur Keuangan.',
    },
    {
      id: 19,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Sumber Pendapatan Desa',
      question:
        'Besaran Alokasi Dana Desa (ADD) yang wajib dianggarkan Pemerintah Kabupaten/Kota dalam APBD paling sedikit sebesar...',
      options: [
        { key: 'A', text: '5% dari total APBD Kabupaten/Kota' },
        { key: 'B', text: '10% dari Dana Perimbangan yang diterima Kabupaten/Kota setelah dikurangi DAK' },
        { key: 'C', text: '15% dari Pendapatan Asli Daerah (PAD) Kabupaten/Kota' },
        { key: 'D', text: '20% dari Dana Alokasi Khusus (DAK) fisik' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai UU Desa, ADD paling sedikit 10% dari dana perimbangan yang diterima Kabupaten/Kota dalam APBD setelah dikurangi Dana Alokasi Khusus (DAK).',
    },
    {
      id: 20,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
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
        'Pasal 58 UU Desa menetapkan jumlah anggota BPD berjumlah gasal, paling sedikit 5 orang dan paling banyak 9 orang.',
    },

    // --- 5. DANA DESA, SDGS, BUMDES & PEMBERDAYAAN (21-25) ---
    {
      id: 21,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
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
        'Validasi, finalisasi, dan penetapan daftar KPM BLT Desa wajib diputuskan secara transparan melalui Musyawarah Desa Khusus (Musdesus).',
    },
    {
      id: 22,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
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
        'Kader Pembangunan Manusia (KPM) dipilih melalui Musdes untuk memfasilitasi pemetaan sosial dan pemantauan 5 paket layanan konvergensi stunting.',
    },
    {
      id: 23,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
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
        'Berdasarkan Permendagri No. 20 Tahun 2018, penyertaan modal Desa kepada BUM Desa dicatat pada kelompok Pengeluaran Pembiayaan.',
    },
    {
      id: 24,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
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
        'Bagi hasil usaha BUM Desa yang disetorkan ke rekening kas Desa merupakan komponen Pendapatan Asli Desa (PADes).',
    },
    {
      id: 25,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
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
        'IDM mengklasifikasikan desa ke dalam 5 status: Sangat Tertinggal, Tertinggal, Berkembang, Maju, dan Mandiri.',
    },

    // --- 6. TUPOKSI, KODE ETIK & STUDI KASUS TPP (26-30) ---
    {
      id: 26,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Koordinasi Berjenjang',
      question:
        'Apabila seorang PLD menemukan kendala teknis penyusunan AD/ART BUMDes yang belum mampu ia selesaikan sendiri, langkah koordinasi berjenjang yang tepat adalah...',
      options: [
        { key: 'A', text: 'Langsung mengirim surat pengaduan ke Menteri Desa di Jakarta' },
        { key: 'B', text: 'Berkoordinasi dengan Pendamping Desa (PD) di tingkat kecamatan dan bila perlu diteruskan ke TAPM Kabupaten' },
        { key: 'C', text: 'Menghentikan seluruh aktivitas pendampingan di desa tersebut' },
        { key: 'D', text: 'Menyewa konsultan swasta menggunakan dana pribadi Kepala Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sistem kerja TPP bersifat berjenjang: PLD berkoordinasi dengan PD di kecamatan, lalu ke TAPM Kabupaten untuk asistensi teknis spesialis.',
    },
    {
      id: 27,
      category: 'tupoksi_etika',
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
        'Daily Report Pendamping (DRP) adalah instrumen pelaporan aktivitas harian TPP yang menjadi dasar evaluasi kinerja.',
    },
    {
      id: 28,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Transparansi Dana Desa',
      question:
        'Di desa dampingan Anda, warga mengeluhkan tidak mengetahui rincian penggunaan APBDes tahun berjalan. Fasilitasi paling konkret yang Anda dorong kepada Pemdes adalah...',
      options: [
        { key: 'A', text: 'Menjelaskan kepada warga bahwa rincian APBDes adalah rahasia negara' },
        { key: 'B', text: 'Mendorong Pemdes mempublikasikan infografis/baliho APBDes di tempat strategis serta melalui media informasi desa/SID' },
        { key: 'C', text: 'Membagikan berkas asli SPJ desa kepada seluruh warga di media sosial' },
        { key: 'D', text: 'Meminta warga untuk tidak ikut campur urusan anggaran desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Transparansi APBDes wajib dipublikasikan secara terbuka melalui papan/baliho infografis APBDes di titik strategis desa dan SID.',
    },
    {
      id: 29,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Etika Gratifikasi',
      question:
        'Setelah sukses mendampingi penyusunan RKPDes, Kepala Desa memberikan amplop berisi uang terima kasih kepada Anda sebagai Pendamping Desa. Sikap yang wajib Anda ambil adalah...',
      options: [
        { key: 'A', text: 'Menerimanya agar Kepala Desa tidak tersinggung' },
        { key: 'B', text: 'Menolak secara halus dan tegas sambil menjelaskan bahwa tugas pendampingan sudah dibiayai negara dan TPP dilarang menerima gratifikasi' },
        { key: 'C', text: 'Menerimanya lalu membaginya dengan PLD di kecamatan' },
        { key: 'D', text: 'Meminta agar diganti dalam bentuk barang saja' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP dibiayai APBN dan dilarang keras menerima imbalan, pungutan, atau gratifikasi dalam bentuk apa pun dari desa dampingan.',
    },
    {
      id: 30,
      category: 'tupoksi_etika',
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
        'TPP bertugas memastikan kesetaraan gender dan inklusi sosial (SDGs Desa Goal 5) terpenuhi dalam perencanaan pembangunan desa.',
    },
  ],
};
