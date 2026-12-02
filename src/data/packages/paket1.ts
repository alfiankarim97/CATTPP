import { TryoutPackage } from '../../types/cat';

export const PAKET_1: TryoutPackage = {
  id: 'paket-1',
  shortCode: 'PKT1',
  title: 'Paket 1: TKA Dasar & Fundamental Regulasi Desa',
  badge: 'Standar Resmi TPP',
  description:
    'Kombinasi 15 soal Tes Kemampuan Akademik (TWK, Verbal, Numerik) dan 15 soal Teknis Desa (UU 3/2024, Keuangan, SDGs, BUMDes, Etika TPP).',
  durationMinutes: 35,
  theme: 'standard',
  questions: [
    // --- 1. TWK (1-5) ---
    {
      id: 1,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'UUD 1945 & Masyarakat Adat',
      question:
        'Pengakuan dan penghormatan negara terhadap kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya diatur dalam UUD 1945 pada...',
      options: [
        { key: 'A', text: 'Pasal 18B ayat (2)' },
        { key: 'B', text: 'Pasal 27 ayat (1)' },
        { key: 'C', text: 'Pasal 31 ayat (3)' },
        { key: 'D', text: 'Pasal 34 ayat (1)' },
      ],
      correctAnswer: 'A',
      explanation:
        'Pasal 18B ayat (2) UUD 1945 berbunyi: Negara mengakui dan menghormati kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya sepanjang masih hidup dan sesuai dengan perkembangan masyarakat dan prinsip NKRI.',
    },
    {
      id: 2,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Pengamalan Pancasila',
      question:
        'Pengambilan keputusan pembangunan desa melalui Musyawarah Desa dengan mengutamakan mufakat dan menghargai perbedaan pendapat warga merupakan pengamalan Pancasila khususnya...',
      options: [
        { key: 'A', text: 'Sila Pertama' },
        { key: 'B', text: 'Sila Kedua' },
        { key: 'C', text: 'Sila Keempat' },
        { key: 'D', text: 'Sila Kelima' },
      ],
      correctAnswer: 'C',
      explanation:
        'Sila ke-4 "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan" menekankan musyawarah untuk mufakat dalam pengambilan keputusan bersama.',
    },
    {
      id: 3,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Bhinneka Tunggal Ika',
      question:
        'Semboyan Bhinneka Tunggal Ika yang tercantum pada lambang negara Garuda Pancasila berasal dari Kitab Sutasoma karangan...',
      options: [
        { key: 'A', text: 'Mpu Prapanca' },
        { key: 'B', text: 'Mpu Tantular' },
        { key: 'C', text: 'Mpu Gandring' },
        { key: 'D', text: 'Mpu Sedah' },
      ],
      correctAnswer: 'B',
      explanation:
        'Frasa "Bhinneka Tunggal Ika" dikutip dari Kakawin Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit.',
    },
    {
      id: 4,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Pasal Ekonomi Kerakyatan',
      question:
        'Landasan konstitusional bahwa perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan (yang menjadi semangat pendirian koperasi dan BUM Desa) tertuang dalam UUD 1945...',
      options: [
        { key: 'A', text: 'Pasal 28A ayat (1)' },
        { key: 'B', text: 'Pasal 30 ayat (1)' },
        { key: 'C', text: 'Pasal 33 ayat (1)' },
        { key: 'D', text: 'Pasal 36A' },
      ],
      correctAnswer: 'C',
      explanation:
        'Pasal 33 ayat (1) UUD 1945 menyatakan bahwa perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan.',
    },
    {
      id: 5,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Sistem Ketatanegaraan',
      question:
        'Lembaga negara yang berwenang memeriksa pengelolaan dan tanggung jawab tentang keuangan negara berdasarkan UUD 1945 adalah...',
      options: [
        { key: 'A', text: 'Mahkamah Konstitusi (MK)' },
        { key: 'B', text: 'Badan Pemeriksa Keuangan (BPK)' },
        { key: 'C', text: 'Komisi Yudisial (KY)' },
        { key: 'D', text: 'Dewan Perwakilan Daerah (DPD)' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai Pasal 23E UUD 1945, Badan Pemeriksa Keuangan (BPK) adalah lembaga negara bebas dan mandiri yang bertugas memeriksa pengelolaan dan tanggung jawab keuangan negara.',
    },

    // --- 2. TKA VERBAL & PENALARAN LOGIS (6-10) ---
    {
      id: 6,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Sinonim',
      question: 'Sinonim (persamaan kata) dari kata "AKUNTABEL" adalah...',
      options: [
        { key: 'A', text: 'Tersembunyi' },
        { key: 'B', text: 'Dapat dipertanggungjawabkan' },
        { key: 'C', text: 'Bersifat sementara' },
        { key: 'D', text: 'Tidak terukur' },
      ],
      correctAnswer: 'B',
      explanation:
        'Akuntabel berarti dapat dipertanggungjawabkan secara transparan dan sesuai ketentuan yang berlaku.',
    },
    {
      id: 7,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Antonim',
      question: 'Antonim (lawan kata) dari kata "INKLUSIF" adalah...',
      options: [
        { key: 'A', text: 'Terbuka' },
        { key: 'B', text: 'Partisipatif' },
        { key: 'C', text: 'Eksklusif' },
        { key: 'D', text: 'Menyeluruh' },
      ],
      correctAnswer: 'C',
      explanation:
        'Inklusif berarti terbuka dan merangkul semua kalangan, sedangkan lawan katanya adalah Eksklusif (tertutup/terpisah dari yang lain).',
    },
    {
      id: 8,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Analogi Kata',
      question: 'DESA : KEPALA DESA = KECAMATAN : ...',
      options: [
        { key: 'A', text: 'Bupati' },
        { key: 'B', text: 'Camat' },
        { key: 'C', text: 'Lurah' },
        { key: 'D', text: 'Gubernur' },
      ],
      correctAnswer: 'B',
      explanation:
        'Hubungan analoginya adalah "wilayah administrasi : pemimpinnya". Desa dipimpin oleh Kepala Desa, sedangkan Kecamatan dipimpin oleh Camat.',
    },
    {
      id: 9,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Silogisme',
      question:
        'Semua Tenaga Pendamping Profesional wajib menjaga netralitas politik.\nSebagian warga Desa Makmur adalah Tenaga Pendamping Profesional.\nKesimpulan yang paling tepat adalah...',
      options: [
        { key: 'A', text: 'Semua warga Desa Makmur wajib menjaga netralitas politik' },
        { key: 'B', text: 'Sebagian warga Desa Makmur wajib menjaga netralitas politik' },
        { key: 'C', text: 'Tidak ada warga Desa Makmur yang menjadi Tenaga Pendamping Profesional' },
        { key: 'D', text: 'Semua yang menjaga netralitas politik adalah warga Desa Makmur' },
      ],
      correctAnswer: 'B',
      explanation:
        'Dengan premis "Semua A adalah B" dan "Sebagian C adalah A", kesimpulan logis yang sah adalah "Sebagian C adalah B" (Sebagian warga Desa Makmur wajib menjaga netralitas politik).',
    },
    {
      id: 10,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Penalaran Analitis',
      question:
        'Dalam rapat evaluasi 4 desa (P, Q, R, S): Desa P menyerahkan RKPDes lebih awal dari Desa Q. Desa R menyerahkan paling akhir. Desa S menyerahkan lebih awal dari Desa P. Urutan desa dari yang paling awal menyerahkan RKPDes adalah...',
      options: [
        { key: 'A', text: 'S – P – Q – R' },
        { key: 'B', text: 'P – S – Q – R' },
        { key: 'C', text: 'S – Q – P – R' },
        { key: 'D', text: 'Q – P – S – R' },
      ],
      correctAnswer: 'A',
      explanation:
        'Dari premis: S lebih awal dari P (S > P), P lebih awal dari Q (P > Q), dan R paling akhir. Maka urutannya adalah S – P – Q – R.',
    },

    // --- 3. TKA NUMERIK & KUANTITATIF (11-15) ---
    {
      id: 11,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Deret Angka',
      question: 'Tentukan angka selanjutnya dari deret berikut: 4, 7, 12, 19, 28, ...',
      options: [
        { key: 'A', text: '35' },
        { key: 'B', text: '37' },
        { key: 'C', text: '39' },
        { key: 'D', text: '41' },
      ],
      correctAnswer: 'C',
      explanation:
        'Pola selisih antar suku adalah bilangan ganjil berturut-turut: +3, +5, +7, +9, maka berikutnya +11. Jadi 28 + 11 = 39.',
    },
    {
      id: 12,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Hitung Persentase',
      question:
        'Pagu Dana Desa sebesar Rp900.000.000 dialokasikan 20% untuk ketahanan pangan dan 3% untuk operasional pemerintah desa. Berapa selisih nominal kedua pos anggaran tersebut?',
      options: [
        { key: 'A', text: 'Rp135.000.000' },
        { key: 'B', text: 'Rp153.000.000' },
        { key: 'C', text: 'Rp180.000.000' },
        { key: 'D', text: 'Rp207.000.000' },
      ],
      correctAnswer: 'B',
      explanation:
        'Selisih persentase = 20% − 3% = 17%. Nominal selisih = 17% × Rp900.000.000 = Rp153.000.000.',
    },
    {
      id: 13,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Perbandingan Berbalik Nilai',
      question:
        'Pekerjaan rabat beton jalan desa dengan skema PKTD dapat diselesaikan oleh 12 pekerja dalam waktu 15 hari. Jika Kepala Desa ingin pekerjaan selesai dalam 10 hari, berapa total pekerja yang dibutuhkan?',
      options: [
        { key: 'A', text: '15 pekerja' },
        { key: 'B', text: '16 pekerja' },
        { key: 'C', text: '18 pekerja' },
        { key: 'D', text: '20 pekerja' },
      ],
      correctAnswer: 'C',
      explanation:
        'Perbandingan berbalik nilai: 12 × 15 = x × 10 → 180 = 10x → x = 18 pekerja.',
    },
    {
      id: 14,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Aritmatika Cepat',
      question: 'Hasil dari 25% × 480 + 15 × 6 adalah...',
      options: [
        { key: 'A', text: '190' },
        { key: 'B', text: '200' },
        { key: 'C', text: '210' },
        { key: 'D', text: '220' },
      ],
      correctAnswer: 'C',
      explanation:
        '25% × 480 = 1/4 × 480 = 120. Kemudian 15 × 6 = 90. Total = 120 + 90 = 210.',
    },
    {
      id: 15,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Soal Cerita Jarak & Waktu',
      question:
        'Seorang PLD menempuh jarak 45 km menuju desa dampingan dengan kecepatan rata-rata 30 km/jam. Jika ia berangkat pukul 07.30 WIB, pukul berapa ia tiba di kantor desa?',
      options: [
        { key: 'A', text: '08.45 WIB' },
        { key: 'B', text: '09.00 WIB' },
        { key: 'C', text: '09.15 WIB' },
        { key: 'D', text: '09.30 WIB' },
      ],
      correctAnswer: 'B',
      explanation:
        'Waktu tempuh = Jarak / Kecepatan = 45 / 30 = 1,5 jam (1 jam 30 menit). Tiba = 07.30 + 01.30 = 09.00 WIB.',
    },

    // --- 4. REGULASI, PEMERINTAHAN & KEUANGAN DESA (16-20) ---
    {
      id: 16,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'UU No. 3 Tahun 2024',
      question:
        'Berdasarkan UU Nomor 3 Tahun 2024 tentang Perubahan Kedua atas UU Nomor 6 Tahun 2014 tentang Desa, berapa lama masa jabatan Kepala Desa dalam satu periode dan maksimal berapa kali dapat menjabat?',
      options: [
        { key: 'A', text: '6 tahun dalam 1 periode, maksimal 3 kali masa jabatan' },
        { key: 'B', text: '8 tahun dalam 1 periode, maksimal 2 kali masa jabatan' },
        { key: 'C', text: '5 tahun dalam 1 periode, maksimal 2 kali masa jabatan' },
        { key: 'D', text: '8 tahun dalam 1 periode, maksimal 3 kali masa jabatan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 39 UU No. 3 Tahun 2024 mengubah masa jabatan Kepala Desa menjadi 8 tahun dalam 1 periode dan dapat menjabat paling banyak 2 kali masa jabatan secara berturut-turut atau tidak berturut-turut.',
    },
    {
      id: 17,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Asas Pengaturan Desa',
      question:
        'Pengakuan terhadap hak asal-usul yang dimiliki Desa dalam UU Desa dikenal dengan asas...',
      options: [
        { key: 'A', text: 'Subsidiaritas' },
        { key: 'B', text: 'Desentralisasi' },
        { key: 'C', text: 'Rekognisi' },
        { key: 'D', text: 'Dekonsentrasi' },
      ],
      correctAnswer: 'C',
      explanation:
        'Asas Rekognisi adalah pengakuan terhadap hak asal-usul Desa, sedangkan asas Subsidiaritas adalah penetapan kewenangan berskala lokal dan pengambilan keputusan secara lokal untuk kepentingan masyarakat Desa.',
    },
    {
      id: 18,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Pengelolaan Keuangan Desa',
      question:
        'Dalam Permendagri Nomor 20 Tahun 2018 tentang Pengelolaan Keuangan Desa, siapa yang bertindak sebagai Koordinator Pelaksana Pengelolaan Keuangan Desa (PPKD)?',
      options: [
        { key: 'A', text: 'Kepala Desa' },
        { key: 'B', text: 'Sekretaris Desa' },
        { key: 'C', text: 'Kepala Urusan (Kaur) Keuangan' },
        { key: 'D', text: 'Ketua Badan Permusyawaratan Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Kepala Desa adalah Pemegang Kekuasaan Pengelolaan Keuangan Desa (PKPKD), Sekretaris Desa adalah Koordinator PPKD, dan Kaur Keuangan melaksanakan fungsi kebendaharaan.',
    },
    {
      id: 19,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Siklus RKPDes & APBDes',
      question:
        'Pemerintah Desa mulai menyusun RKPDes pada bulan Juli tahun berjalan dan wajib menetapkannya dengan Perdes paling lambat pada...',
      options: [
        { key: 'A', text: 'Akhir bulan Agustus tahun berjalan' },
        { key: 'B', text: 'Akhir bulan September tahun berjalan' },
        { key: 'C', text: 'Akhir bulan November tahun berjalan' },
        { key: 'D', text: 'Akhir bulan Desember tahun berjalan' },
      ],
      correctAnswer: 'B',
      explanation:
        'RKPDes mulai disusun bulan Juli dan ditetapkan paling lambat akhir bulan September tahun berjalan, sebagai dasar penyusunan APBDes yang ditetapkan paling lambat 31 Desember.',
    },
    {
      id: 20,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Padat Karya Tunai Desa (PKTD)',
      question:
        'Prinsip utama pelaksanaan kegiatan infrastruktur desa dengan pola Padat Karya Tunai Desa (PKTD) adalah...',
      options: [
        { key: 'A', text: 'Menggunakan pihak ketiga/kontraktor besar agar pekerjaan cepat selesai' },
        { key: 'B', text: 'Memberdayakan warga desa setempat (terutama miskin/pengangguran) dengan porsi upah pekerja minimal 50% dari total biaya kegiatan' },
        { key: 'C', text: 'Membayar upah pekerja di akhir tahun anggaran setelah audit selesai' },
        { key: 'D', text: 'Menggunakan alat berat secara penuh untuk menekan jumlah tenaga kerja' },
      ],
      correctAnswer: 'B',
      explanation:
        'PKTD menyerap tenaga kerja lokal secara swakelola dengan porsi upah pekerja minimal 50% dari total biaya kegiatan dan dibayarkan secara harian atau mingguan.',
    },

    // --- 5. DANA DESA, SDGS, BUMDES & PEMBERDAYAAN (21-25) ---
    {
      id: 21,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: '18 Goals SDGs Desa',
      question:
        'SDGs Desa menambahkan satu tujuan khusus yang tidak terdapat dalam 17 tujuan SDGs Global, yaitu Tujuan ke-18 yang berbunyi...',
      options: [
        { key: 'A', text: 'Desa Digital dan Terkoneksi Internet' },
        { key: 'B', text: 'Kelembagaan Desa Dinamis dan Budaya Desa Adaptif' },
        { key: 'C', text: 'Kemandirian Pangan dan Energi Terbarukan Desa' },
        { key: 'D', text: 'Desa Bebas Stunting dan Kemiskinan Ekstrem' },
      ],
      correctAnswer: 'B',
      explanation:
        'SDGs Desa ke-18 adalah "Kelembagaan Desa Dinamis dan Budaya Desa Adaptif", yang mengakomodasi kearifan lokal dan kelembagaan desa di Indonesia.',
    },
    {
      id: 22,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Indeks Desa Membangun (IDM)',
      question:
        'Indeks Desa Membangun (IDM) merupakan indeks komposit yang dibentuk dari tiga dimensi indeks ketahanan, yaitu...',
      options: [
        { key: 'A', text: 'Indeks Pendidikan, Indeks Kesehatan, dan Indeks Infrastruktur' },
        { key: 'B', text: 'Indeks Ketahanan Sosial (IKS), Indeks Ketahanan Ekonomi (IKE), dan Indeks Ketahanan Ekologi/Lingkungan (IKL)' },
        { key: 'C', text: 'Indeks Keuangan Desa, Indeks Kelembagaan, dan Indeks Demokrasi' },
        { key: 'D', text: 'Indeks Kemiskinan, Indeks Pengangguran, dan Indeks Kriminalitas' },
      ],
      correctAnswer: 'B',
      explanation:
        'IDM dibentuk berdasarkan tiga komponen utama: Indeks Ketahanan Sosial (IKS), Indeks Ketahanan Ekonomi (IKE), dan Indeks Ketahanan Ekologi/Lingkungan (IKL).',
    },
    {
      id: 23,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Badan Hukum BUMDes',
      question:
        'Berdasarkan PP Nomor 11 Tahun 2021 tentang BUM Desa, kapan BUM Desa resmi memperoleh status sebagai Badan Hukum?',
      options: [
        { key: 'A', text: 'Saat Kepala Desa menandatangani SK Pengurus BUM Desa' },
        { key: 'B', text: 'Saat diterbitkannya sertifikat pendaftaran secara elektronik oleh Menteri Hukum dan HAM' },
        { key: 'C', text: 'Saat Musyawarah Desa menyepakati nama BUM Desa' },
        { key: 'D', text: 'Saat BUM Desa membuka rekening bank di bank daerah' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai Pasal 8 PP No. 11 Tahun 2021, BUM Desa/BUMDesma memperoleh status badan hukum sejak diterbitkannya sertifikat pendaftaran secara elektronik oleh Kemenkumham.',
    },
    {
      id: 24,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Organisasi BUMDes',
      question:
        'Dalam struktur organisasi BUM Desa menurut PP Nomor 11 Tahun 2021, pemegang kekuasaan tertinggi adalah...',
      options: [
        { key: 'A', text: 'Kepala Desa selaku Penasihat' },
        { key: 'B', text: 'Direktur selaku Pelaksana Operasional' },
        { key: 'C', text: 'Musyawarah Desa (Musdes)' },
        { key: 'D', text: 'Dewan Pengawas BUM Desa' },
      ],
      correctAnswer: 'C',
      explanation:
        'Musyawarah Desa (atau Musyawarah Antar Desa untuk BUMDesma) adalah organ tertinggi dalam organisasi BUM Desa.',
    },
    {
      id: 25,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Transformasi Eks-PNPM',
      question:
        'Pengelola kegiatan Dana Bergulir Masyarakat (DBM) eks-PNPM Mandiri Perdesaan wajib bertransformasi menjadi...',
      options: [
        { key: 'A', text: 'Koperasi Simpan Pinjam Swasta' },
        { key: 'B', text: 'BUM Desa Bersama (BUMDesma) LKD' },
        { key: 'C', text: 'Yayasan Sosial Kecamatan' },
        { key: 'D', text: 'Bank Perkreditan Rakyat Daerah' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 73 PP No. 11 Tahun 2021 mewajibkan pengelola DBM eks-PNPM Mandiri Perdesaan dibentuk menjadi BUM Desa Bersama (BUMDesma) Lembaga Keuangan Desa (LKD).',
    },

    // --- 6. TUPOKSI, KODE ETIK & STUDI KASUS TPP (26-30) ---
    {
      id: 26,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Jenjang Penugasan TPP',
      question:
        'Tenaga Pendamping Profesional (TPP) yang berkedudukan di tingkat kecamatan dan mendampingi pelaksanaan pembangunan serta pemberdayaan di wilayah kecamatan adalah...',
      options: [
        { key: 'A', text: 'Pendamping Lokal Desa (PLD)' },
        { key: 'B', text: 'Pendamping Desa (PD)' },
        { key: 'C', text: 'Tenaga Ahli Pemberdayaan Masyarakat (TAPM) Kabupaten' },
        { key: 'D', text: 'Kader Pemberdayaan Masyarakat Desa (KPMD)' },
      ],
      correctAnswer: 'B',
      explanation:
        'PLD bertugas langsung di tingkat desa (1–4 desa), Pendamping Desa (PD) di tingkat kecamatan, dan TAPM di tingkat kabupaten/kota, provinsi, serta pusat.',
    },
    {
      id: 27,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Kode Etik & Larangan TPP',
      question:
        'Manakah tindakan di bawah ini yang merupakan pelanggaran berat kode etik Tenaga Pendamping Profesional (TPP)?',
      options: [
        { key: 'A', text: 'Memfasilitasi warga miskin untuk hadir dan bersuara dalam Musyawarah Desa' },
        { key: 'B', text: 'Menjadi suplier material bangunan atau pemborong proyek infrastruktur Dana Desa di desa dampingan' },
        { key: 'C', text: 'Melakukan pendampingan pengisian data SDGs Desa bersama pokja relawan desa' },
        { key: 'D', text: 'Mengisi laporan harian aktivitas pendampingan melalui aplikasi DRP' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP dilarang keras terlibat sebagai pelaksana, pemborong, atau pemasok/suplier pengadaan barang dan jasa di desa karena menimbulkan konflik kepentingan.',
    },
    {
      id: 28,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Peran Fasilitator',
      question:
        'Sekretaris Desa meminta Anda sebagai PLD mengambil alih sepenuhnya pembuatan SPJ dan pencairan Dana Desa karena perangkat desa sibuk. Sikap yang paling tepat adalah...',
      options: [
        { key: 'A', text: 'Menyetujui demi menjaga hubungan baik dengan Pemerintah Desa' },
        { key: 'B', text: 'Menolak secara santun sambil menjelaskan peran TPP sebagai fasilitator, lalu menawarkan bimbingan teknis penyusunan SPJ bersama perangkat desa' },
        { key: 'C', text: 'Mengerjakannya dengan syarat diberikan honor tambahan dari APBDes' },
        { key: 'D', text: 'Langsung melaporkan Kepala Desa ke aparat penegak hukum tanpa komunikasi terlebih dahulu' },
      ],
      correctAnswer: 'B',
      explanation:
        'Peran TPP adalah fasilitator dan edukator untuk meningkatkan kapasitas (transfer of knowledge) perangkat desa, bukan menggantikan tugas pokok administratif perangkat desa.',
    },
    {
      id: 29,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Larangan Rangkap Jabatan TPP',
      question:
        'Seorang Pendamping Desa (PD) terpilih menjadi pengurus aktif salah satu partai politik di tingkat kabupaten. Menurut kode etik dan kontrak kerja TPP, hal tersebut...',
      options: [
        { key: 'A', text: 'Diperbolehkan selama tidak berkampanye di jam kerja' },
        { key: 'B', text: 'Dilarang karena TPP wajib menjaga netralitas politik dan tidak boleh menjadi pengurus partai politik' },
        { key: 'C', text: 'Diperbolehkan jika mendapat persetujuan dari Camat' },
        { key: 'D', text: 'Hanya dilarang bagi TAPM Pusat, tetapi boleh bagi PD dan PLD' },
      ],
      correctAnswer: 'B',
      explanation:
        'Seluruh jenjang TPP dilarang menjadi pengurus partai politik atau terlibat politik praktis demi menjaga netralitas dan objektivitas pendampingan.',
    },
    {
      id: 30,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Mediasi Musyawarah Desa',
      question:
        'Saat Musdes penetapan RKPDes terjadi perdebatan sengit antara dua dusun mengenai prioritas pembangunan jalan tani. Langkah fasilitasi terbaik yang dilakukan Pendamping Desa adalah...',
      options: [
        { key: 'A', text: 'Memutuskan sendiri dusun mana yang lebih berhak mendapatkan proyek' },
        { key: 'B', text: 'Membubarkan Musdes dan meminta Kepala Desa menentukan secara sepihak' },
        { key: 'C', text: 'Menengahi secara netral dengan mengajak peserta mengacu pada data SDGs Desa, RPJMDes, tingkat kemendesakan, serta asas manfaat bersama untuk mencapai mufakat' },
        { key: 'D', text: 'Berpihak pada dusun yang memiliki jumlah penduduk paling sedikit tanpa melihat data' },
      ],
      correctAnswer: 'C',
      explanation:
        'Sebagai mediator dan fasilitator, TPP harus netral dan mengarahkan pengambilan keputusan berbasis data objektif agar Musdes menghasilkan mufakat yang adil.',
    },
  ],
};
