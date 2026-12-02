import { TryoutPackage } from '../../types/cat';

export const PAKET_4: TryoutPackage = {
  id: 'paket-4',
  shortCode: 'PKT4',
  title: 'Paket 4: TKA Kuantitatif, Aset Desa & BUMDesma',
  badge: 'Standar Resmi TPP',
  description:
    'Kombinasi 15 soal TKA (TWK, Verbal, Numerik) dan 15 soal Teknis Desa (Aset Desa, Perubahan APBDes, BUMDesma LKD, dan Integritas TPP).',
  durationMinutes: 35,
  theme: 'standard',
  questions: [
    // --- 1. TWK (1-5) ---
    {
      id: 1,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Amandemen UUD 1945',
      question:
        'Sejak era reformasi (1999–2002), UUD Negara Republik Indonesia Tahun 1945 telah mengalami perubahan (amandemen) sebanyak...',
      options: [
        { key: 'A', text: '2 kali' },
        { key: 'B', text: '3 kali' },
        { key: 'C', text: '4 kali' },
        { key: 'D', text: '5 kali' },
      ],
      correctAnswer: 'C',
      explanation:
        'UUD 1945 mengalami 4 kali amandemen oleh MPR, yaitu pada tahun 1999, 2000, 2001, dan 2002.',
    },
    {
      id: 2,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Pembukaan UUD 1945',
      question:
        'Tujuan nasional negara Indonesia ("melindungi segenap bangsa..., memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia") tercantum dalam Pembukaan UUD 1945 alinea ke-...',
      options: [
        { key: 'A', text: 'Alinea Pertama' },
        { key: 'B', text: 'Alinea Kedua' },
        { key: 'C', text: 'Alinea Ketiga' },
        { key: 'D', text: 'Alinea Keempat' },
      ],
      correctAnswer: 'D',
      explanation:
        'Tujuan negara Indonesia dan rumusan dasar negara Pancasila tercantum pada Alinea Keempat Pembukaan UUD 1945.',
    },
    {
      id: 3,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Prinsip Negara Hukum',
      question:
        'Pasal 1 ayat (3) UUD 1945 menegaskan bahwa "Negara Indonesia adalah negara hukum". Implikasi langsung prinsip ini dalam tata kelola desa adalah...',
      options: [
        { key: 'A', text: 'Kepala Desa bebas membuat keputusan tanpa mengacu peraturan' },
        { key: 'B', text: 'Seluruh kebijakan, peraturan desa, dan penggunaan anggaran wajib berlandaskan hukum serta dapat dipertanggungjawabkan' },
        { key: 'C', text: 'Hanya pemerintah pusat yang tunduk pada Undang-Undang' },
        { key: 'D', text: 'Musyawarah Desa dapat membatalkan Undang-Undang nasional' },
      ],
      correctAnswer: 'B',
      explanation:
        'Prinsip negara hukum (rechtsstaat) menuntut seluruh penyelenggara pemerintahan termasuk di tingkat desa tunduk pada asas legalitas dan regulasi yang berlaku.',
    },
    {
      id: 4,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Pilar Persatuan',
      question:
        'Menghindari politik identitas, ujaran kebencian, dan sikap primordialisme sempit antar-dusun saat Pilkades merupakan wujud nyata pengamalan Pancasila...',
      options: [
        { key: 'A', text: 'Sila Pertama' },
        { key: 'B', text: 'Sila Ketiga (Persatuan Indonesia)' },
        { key: 'C', text: 'Sila Keempat' },
        { key: 'D', text: 'Sila Kelima' },
      ],
      correctAnswer: 'B',
      explanation:
        'Menjaga keutuhan dan persatuan di atas kepentingan golongan/kelompok sempit merupakan pengamalan Sila ke-3, Persatuan Indonesia.',
    },
    {
      id: 5,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Hak Asasi Manusia',
      question:
        'Jaminan hak setiap warga negara atas pekerjaan dan penghidupan yang layak bagi kemanusiaan tercantum dalam UUD 1945...',
      options: [
        { key: 'A', text: 'Pasal 27 ayat (2)' },
        { key: 'B', text: 'Pasal 29 ayat (1)' },
        { key: 'C', text: 'Pasal 30 ayat (2)' },
        { key: 'D', text: 'Pasal 35' },
      ],
      correctAnswer: 'A',
      explanation:
        'Pasal 27 ayat (2) UUD 1945 menyatakan: "Tiap-tiap warga negara berhak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan."',
    },

    // --- 2. TKA VERBAL & PENALARAN LOGIS (6-10) ---
    {
      id: 6,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Sinonim',
      question: 'Sinonim (persamaan kata) dari kata "SWAKELOLA" adalah...',
      options: [
        { key: 'A', text: 'Dikelola pihak asing' },
        { key: 'B', text: 'Dikelola dan dilaksanakan sendiri secara mandiri' },
        { key: 'C', text: 'Diserahkan kepada kontraktor swasta' },
        { key: 'D', text: 'Ditunda pelaksanaannya' },
      ],
      correctAnswer: 'B',
      explanation:
        'Swakelola berarti perencanaan, pelaksanaan, dan pengawasan kegiatan yang dilakukan sendiri secara mandiri oleh instansi/desa/masyarakat.',
    },
    {
      id: 7,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Antonim',
      question: 'Antonim (lawan kata) dari kata "STAGNAN" adalah...',
      options: [
        { key: 'A', text: 'Macet' },
        { key: 'B', text: 'Statis' },
        { key: 'C', text: 'Progresif / Berkembang' },
        { key: 'D', text: 'Tetap' },
      ],
      correctAnswer: 'C',
      explanation:
        'Stagnan berarti terhenti/tidak bergerak maju, sedangkan lawan katanya adalah progresif atau berkembang.',
    },
    {
      id: 8,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Analogi Kata',
      question: 'BENDAHARA : KAS = ARSIPARIS : ...',
      options: [
        { key: 'A', text: 'Dokumen' },
        { key: 'B', text: 'Gedung' },
        { key: 'C', text: 'Kendaraan' },
        { key: 'D', text: 'Proyek' },
      ],
      correctAnswer: 'A',
      explanation:
        'Bendahara bertugas mengelola kas/keuangan, sedangkan arsiparis bertugas mengelola dokumen/arsip.',
    },
    {
      id: 9,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Silogisme',
      question:
        'Semua BUMDes berbadan hukum dapat mengakses kredit perbankan.\nBUMDes Maju Bersama belum berbadan hukum.\nKesimpulan yang tepat adalah...',
      options: [
        { key: 'A', text: 'BUMDes Maju Bersama pasti sudah mendapat kredit perbankan' },
        { key: 'B', text: 'BUMDes Maju Bersama tidak termasuk kelompok BUMDes berbadan hukum' },
        { key: 'C', text: 'BUMDes Maju Bersama harus segera dibubarkan' },
        { key: 'D', text: 'Semua BUMDes tidak bisa mengakses kredit perbankan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Dari premis yang tersedia, kita hanya dapat menyimpulkan secara sah bahwa BUMDes Maju Bersama belum termasuk kelompok BUMDes berbadan hukum (tidak boleh menyimpulkan hal ekstrem di luar premis).',
    },
    {
      id: 10,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Penalaran Analitis',
      question:
        'Di suatu kecamatan terdapat 4 desa dengan jumlah penduduk berbeda: Desa K lebih padat dari Desa L. Desa M lebih padat dari Desa K. Desa N tidak lebih padat dari Desa L. Desa manakah yang penduduknya paling sedikit?',
      options: [
        { key: 'A', text: 'Desa K' },
        { key: 'B', text: 'Desa L' },
        { key: 'C', text: 'Desa M' },
        { key: 'D', text: 'Desa N' },
      ],
      correctAnswer: 'D',
      explanation:
        'Urutan kepadatan: M > K > L ≥ N. Maka Desa N adalah desa dengan jumlah penduduk paling sedikit.',
    },

    // --- 3. TKA NUMERIK & KUANTITATIF (11-15) ---
    {
      id: 11,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Deret Lompat',
      question: 'Tentukan angka selanjutnya dari deret berikut: 5, 10, 8, 16, 14, 28, ...',
      options: [
        { key: 'A', text: '24' },
        { key: 'B', text: '26' },
        { key: 'C', text: '30' },
        { key: 'D', text: '56' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pola bergantian ×2 lalu −2: 5×2=10, 10−2=8, 8×2=16, 16−2=14, 14×2=28, maka berikutnya 28−2 = 26.',
    },
    {
      id: 12,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Persentase Bagian',
      question:
        'Dari 160 peserta Musdes, 45% di antaranya adalah perempuan. Berapa orang jumlah peserta laki-laki yang hadir?',
      options: [
        { key: 'A', text: '72 orang' },
        { key: 'B', text: '80 orang' },
        { key: 'C', text: '88 orang' },
        { key: 'D', text: '92 orang' },
      ],
      correctAnswer: 'C',
      explanation:
        'Persentase laki-laki = 100% − 45% = 55%. Jumlah laki-laki = 55% × 160 = 88 orang.',
    },
    {
      id: 13,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Hitung Cepat Pecahan',
      question: 'Nilai dari 0,75 + 3/4 + 50% adalah...',
      options: [
        { key: 'A', text: '1,5' },
        { key: 'B', text: '1,75' },
        { key: 'C', text: '2,0' },
        { key: 'D', text: '2,25' },
      ],
      correctAnswer: 'C',
      explanation:
        'Ubah ke desimal: 0,75 + 0,75 + 0,50 = 2,00.',
    },
    {
      id: 14,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Soal Cerita Bagi Hasil',
      question:
        'BUM Desa meraih laba bersih Rp60.000.000. Sesuai AD/ART, 35% disetorkan ke PADes, 40% untuk penambahan modal, dan sisanya untuk dana sosial/cadangan. Berapa nominal dana sosial/cadangan tersebut?',
      options: [
        { key: 'A', text: 'Rp12.000.000' },
        { key: 'B', text: 'Rp15.000.000' },
        { key: 'C', text: 'Rp18.000.000' },
        { key: 'D', text: 'Rp21.000.000' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sisa persentase = 100% − (35% + 40%) = 25%. Nominal = 25% × Rp60.000.000 = Rp15.000.000.',
    },
    {
      id: 15,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Perbandingan Kuantitatif',
      question: 'Jika P = 12² − 44 dan Q = 25 × 4, maka hubungan antara P dan Q adalah...',
      options: [
        { key: 'A', text: 'P > Q' },
        { key: 'B', text: 'P < Q' },
        { key: 'C', text: 'P = Q' },
        { key: 'D', text: 'Hubungan P dan Q tidak dapat ditentukan' },
      ],
      correctAnswer: 'C',
      explanation:
        'P = 144 − 44 = 100. Q = 25 × 4 = 100. Jadi P = Q.',
    },

    // --- 4. REGULASI, PEMERINTAHAN & KEUANGAN DESA (16-20) ---
    {
      id: 16,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Pengelolaan Aset Desa',
      question:
        'Berdasarkan Permendagri Nomor 1 Tahun 2016 tentang Pengelolaan Aset Desa, aset desa berupa tanah kas desa tidak diperbolehkan untuk...',
      options: [
        { key: 'A', text: 'Disewakan untuk meningkatkan PADes sesuai Perdes' },
        { key: 'B', text: 'Dijual atau dipindahtangankan secara bebas kepada pihak swasta untuk kepentingan komersial pribadi tanpa ketentuan perundang-undangan' },
        { key: 'C', text: 'Dikelola melalui kerja sama pemanfaatan dengan BUM Desa' },
        { key: 'D', text: 'Digunakan untuk pembangunan fasilitas umum desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Tanah desa pada prinsipnya dilarang dilepaskan hak kepemilikannya kecuali untuk kepentingan umum sesuai peraturan perundang-undangan dengan izin tertulis Gubernur/Bupati.',
    },
    {
      id: 17,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Perubahan APBDes',
      question:
        'Dalam satu tahun anggaran, berapa kali Pemerintah Desa dapat melakukan Perubahan APBDes pada kondisi normal (di luar kejadian luar biasa/bencana)?',
      options: [
        { key: 'A', text: 'Tidak boleh dilakukan perubahan sama sekali' },
        { key: 'B', text: '1 (satu) kali dalam 1 tahun anggaran, kecuali dalam keadaan luar biasa' },
        { key: 'C', text: 'Setiap bulan sekali sesuai keinginan Kepala Desa' },
        { key: 'D', text: 'Paling banyak 5 kali dalam 1 tahun anggaran' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai Permendagri No. 20 Tahun 2018 Pasal 40, Perubahan APBDes hanya dapat dilakukan 1 kali dalam 1 tahun anggaran kecuali dalam keadaan luar biasa.',
    },
    {
      id: 18,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Kewajiban Perpajakan Desa',
      question:
        'Dalam penatausahaan keuangan desa, siapakah yang bertugas melakukan pemotongan dan penyetoran pajak (PPN/PPh) atas transaksi belanja desa ke kas negara?',
      options: [
        { key: 'A', text: 'Pendamping Lokal Desa' },
        { key: 'B', text: 'Kaur Keuangan selaku pelaksana fungsi kebendaharaan' },
        { key: 'C', text: 'Ketua BPD' },
        { key: 'D', text: 'Ketua RT setempat' },
      ],
      correctAnswer: 'B',
      explanation:
        'Kaur Keuangan berkewajiban memungut/memotong pajak (PPN/PPh) atas pengeluaran belanja desa dan menyetorkannya ke kas negara.',
    },
    {
      id: 19,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Laporan Realisasi APBDes',
      question:
        'Laporan pelaksanaan APBDes semester pertama wajib disampaikan Kepala Desa kepada Bupati/Wali Kota melalui Camat paling lambat pada...',
      options: [
        { key: 'A', text: 'Minggu kedua bulan Juli tahun berjalan' },
        { key: 'B', text: 'Akhir bulan Maret tahun berjalan' },
        { key: 'C', text: 'Akhir bulan Desember tahun berjalan' },
        { key: 'D', text: 'Bulan Juni tahun berikutnya' },
      ],
      correctAnswer: 'A',
      explanation:
        'Berdasarkan Permendagri No. 20 Tahun 2018 Pasal 68, laporan semester pertama disampaikan paling lambat minggu kedua bulan Juli tahun berjalan.',
    },
    {
      id: 20,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Desa Persiapan',
      question:
        'Pembentukan Desa baru hasil pemekaran dari desa induk wajib melalui status Desa Persiapan selama jangka waktu paling sedikit 1 tahun dan paling lama...',
      options: [
        { key: 'A', text: '2 tahun' },
        { key: 'B', text: '3 tahun' },
        { key: 'C', text: '5 tahun' },
        { key: 'D', text: '6 tahun' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 14 UU Desa menetapkan masa Desa Persiapan adalah 1 sampai 3 tahun sebelum dievaluasi menjadi Desa definitif.',
    },

    // --- 5. DANA DESA, SDGS, BUMDES & PEMBERDAYAAN (21-25) ---
    {
      id: 21,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'BUMDesma LKD',
      question:
        'Apa kepanjangan dari singkatan LKD pada entitas "BUMDesma LKD" hasil transformasi UPK eks-PNPM Mandiri Perdesaan?',
      options: [
        { key: 'A', text: 'Lembaga Kemasyarakatan Desa' },
        { key: 'B', text: 'Lembaga Keuangan Desa' },
        { key: 'C', text: 'Lembaga Koperasi Daerah' },
        { key: 'D', text: 'Layanan Kredit Daerah' },
      ],
      correctAnswer: 'B',
      explanation:
        'BUMDesma LKD adalah BUM Desa Bersama Lembaga Keuangan Desa yang mengelola dana bergulir masyarakat eks-PNPM MPd.',
    },
    {
      id: 22,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Aset & Kepemilikan BUMDes',
      question:
        'Apabila BUM Desa sudah berstatus Badan Hukum, bagaimana kedudukan kekayaan/aset BUM Desa terhadap kekayaan Pemerintah Desa?',
      options: [
        { key: 'A', text: 'Tercampur menjadi satu rekening dengan kas pribadi Kepala Desa' },
        { key: 'B', text: 'Merupakan kekayaan Desa yang dipisahkan pengelolaannya dalam pembukuan BUM Desa' },
        { key: 'C', text: 'Menjadi milik pribadi Direktur BUM Desa' },
        { key: 'D', text: 'Otomatis diambil alih oleh Pemerintah Provinsi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Penyertaan modal Desa pada BUM Desa merupakan kekayaan Desa yang dipisahkan pengelolaannya secara profesional.',
    },
    {
      id: 23,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Rembuk Stunting Desa',
      question:
        'Kapan sebaiknya Rembuk Stunting Desa dilaksanakan agar usulan kegiatannya dapat terakomodasi dalam RKPDes tahun berikutnya?',
      options: [
        { key: 'A', text: 'Setelah APBDes ditetapkan pada bulan Januari' },
        { key: 'B', text: 'Sebelum atau sejalan dengan tahapan Musdes penyusunan RKPDes (sekitar bulan Juni–Juli)' },
        { key: 'C', text: 'Pada minggu terakhir bulan Desember' },
        { key: 'D', text: 'Hanya dilaksanakan 5 tahun sekali' },
      ],
      correctAnswer: 'B',
      explanation:
        'Rembuk Stunting Desa digelar sebelum penyusunan RKPDes agar intervensi stunting masuk ke dokumen RKPDes dan APBDes.',
    },
    {
      id: 24,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'SDGs Desa Tujuan 5',
      question:
        'Pelatihan kewirausahaan bagi perempuan kepala keluarga (PEKKA) dan peningkatan keterwakilan perempuan di BPD serta tim penyusun RKPDes mendukung SDGs Desa nomor...',
      options: [
        { key: 'A', text: 'Tujuan 3 (Desa Sehat dan Sejahtera)' },
        { key: 'B', text: 'Tujuan 5 (Keterlibatan Perempuan Desa)' },
        { key: 'C', text: 'Tujuan 10 (Desa Tanpa Kesenjangan Wilayah)' },
        { key: 'D', text: 'Tujuan 15 (Desa Peduli Lingkungan Darat)' },
      ],
      correctAnswer: 'B',
      explanation:
        'SDGs Desa Tujuan ke-5 adalah "Keterlibatan Perempuan Desa".',
    },
    {
      id: 25,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Desa Wisata & BUMDes',
      question:
        'Dalam pengembangan Desa Wisata yang dikelola BUM Desa, strategi kolaborasi paling efektif agar ekonomi masyarakat ikut tumbuh adalah...',
      options: [
        { key: 'A', text: 'Menutup akses warga lokal berjualan di sekitar kawasan wisata' },
        { key: 'B', text: 'Melibatkan Pokdarwis, UMKM kuliner/kerajinan lokal, homestay warga, dan pelaku seni budaya desa dalam rantai nilai wisata' },
        { key: 'C', text: 'Menyerahkan 100% pengelolaan dan keuntungan kepada investor luar desa' },
        { key: 'D', text: 'Menetapkan tarif tiket sangat mahal tanpa meningkatkan fasilitas kebersihan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Community-based tourism melibatkan Pokdarwis, UMKM, dan homestay warga sehingga manfaat ekonomi dirasakan merata oleh warga desa.',
    },

    // --- 6. TUPOKSI, KODE ETIK & STUDI KASUS TPP (26-30) ---
    {
      id: 26,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Pendampingan KPMD',
      question:
        'Kader Pemberdayaan Masyarakat Desa (KPMD) merupakan mitra kerja penting bagi PLD. Siapakah KPMD itu?',
      options: [
        { key: 'A', text: 'Pegawai kontrak Kementerian Desa yang digaji APBN' },
        { key: 'B', text: 'Warga desa yang dipilih melalui Musdes untuk membantu menumbuhkan dan mengembangkan gerakan swadaya serta partisipasi masyarakat desa' },
        { key: 'C', text: 'Aparat keamanan desa yang ditunjuk kecamatan' },
        { key: 'D', text: 'Perwakilan kontraktor yang bekerja di desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'KPMD adalah kader lokal dari masyarakat desa sendiri yang menjadi penggerak partisipasi warga dan mitra strategis PLD.',
    },
    {
      id: 27,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Integritas Data',
      question:
        'Seorang oknum perangkat desa meminta Anda "menaikkan" skor beberapa indikator IDM secara fiktif agar desa segera berstatus Desa Mandiri. Sikap profesional Anda sebagai TPP adalah...',
      options: [
        { key: 'A', text: 'Menyetujui agar desa cepat mendapat penghargaan' },
        { key: 'B', text: 'Menolak dengan tegas dan menjelaskan bahwa manipulasi data melanggar integritas serta merugikan perencanaan pembangunan desa berbasis data faktual' },
        { key: 'C', text: 'Menyerahkan akun pendamping Anda kepada perangkat desa agar mereka mengisi sendiri' },
        { key: 'D', text: 'Menyetujui sebagian indikator saja agar tidak terlalu mencolok' },
      ],
      correctAnswer: 'B',
      explanation:
        'Integritas dan validitas data adalah prinsip mutlak TPP; manipulasi data IDM/SDGs menyesatkan kebijakan dan melanggar kode etik.',
    },
    {
      id: 28,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Manajemen Waktu & Wilayah',
      question:
        'Sebagai PLD yang mendampingi 3 desa, salah satu desa selalu lambat menyerahkan data IDM dan RKPDes. Strategi pendampingan paling efektif adalah...',
      options: [
        { key: 'A', text: 'Mengabaikan desa yang lambat dan fokus hanya pada 2 desa yang aktif' },
        { key: 'B', text: 'Menyusun jadwal kunjungan prioritas, mengidentifikasi akar kendala (misal kapasitas operator), dan melakukan pendampingan intensif bersama PD/Sekdes setempat' },
        { key: 'C', text: 'Mengisi data IDM desa tersebut dengan angka perkiraan sendiri tanpa ke lapangan' },
        { key: 'D', text: 'Meminta mutasi ke kabupaten lain segera' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP wajib mendampingi seluruh desa binaan secara adil dengan pendekatan problem solving dan pendampingan intensif yang terukur.',
    },
    {
      id: 29,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Sikap Inklusif di Lapangan',
      question:
        'Saat memfasilitasi penggalian gagasan di dusun terpencil, kelompok lansia dan penyandang disabilitas terlihat pasif dan enggan berbicara. Apa yang sebaiknya dilakukan pendamping?',
      options: [
        { key: 'A', text: 'Menganggap mereka setuju dengan usulan tokoh yang paling vokal' },
        { key: 'B', text: 'Menciptakan suasana ramah, membuka sesi khusus atau diskusi kelompok kecil agar aspirasi mereka terdengar dan tercatat' },
        { key: 'C', text: 'Meminta mereka pulang lebih awal agar rapat cepat selesai' },
        { key: 'D', text: 'Mencatat usulan sendiri atas nama mereka tanpa konfirmasi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Fasilitator pemberdayaan menggunakan metode partisipatif yang ramah agar kelompok rentan dapat menyuarakan kebutuhannya.',
    },
    {
      id: 30,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Evaluasi Kinerja TPP',
      question:
        'Perpanjangan kontrak kerja Tenaga Pendamping Profesional (TPP) dari tahun anggaran berjalan ke tahun berikutnya didasarkan pada...',
      options: [
        { key: 'A', text: 'Kedekatan personal dengan pejabat daerah' },
        { key: 'B', text: 'Hasil Evaluasi Kinerja (Evkin) TPP secara objektif meliputi kedisiplinan pelaporan DRP, capaian output pendampingan, dan kepatuhan kode etik' },
        { key: 'C', text: 'Usia pelamar yang paling senior' },
        { key: 'D', text: 'Rekomendasi dari partai politik pemenang pemilu' },
      ],
      correctAnswer: 'B',
      explanation:
        'Perpanjangan kontrak TPP ditentukan melalui Evaluasi Kinerja (Evkin) objektif oleh BPSDM PMPD Kemendesa PDT.',
    },
  ],
};
