import { TryoutPackage } from '../../types/cat';

export const PAKET_3: TryoutPackage = {
  id: 'paket-3',
  shortCode: 'PKT3',
  title: 'Paket 3: TKA Logika, SDGs Desa & Stunting',
  badge: 'Standar Resmi TPP',
  description:
    'Kombinasi 15 soal TKA (TWK, Verbal, Numerik) dan 15 soal Teknis Desa (Dana Konservasi UU 3/2024, Siskeudes, SDGs Desa, Stunting, dan Studi Kasus TPP).',
  durationMinutes: 35,
  theme: 'standard',
  questions: [
    // --- 1. TWK (1-5) ---
    {
      id: 1,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Hierarki Peraturan Perundang-undangan',
      question:
        'Berdasarkan UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, urutan hierarki yang benar dari yang tertinggi adalah...',
      options: [
        { key: 'A', text: 'UUD 1945 – Tap MPR – UU/Perppu – PP – Perpres – Perda' },
        { key: 'B', text: 'UUD 1945 – UU/Perppu – Tap MPR – Perpres – PP – Perda' },
        { key: 'C', text: 'Tap MPR – UUD 1945 – UU/Perppu – PP – Perpres – Perda' },
        { key: 'D', text: 'UUD 1945 – PP – UU/Perppu – Perpres – Tap MPR – Perda' },
      ],
      correctAnswer: 'A',
      explanation:
        'Pasal 7 ayat (1) UU No. 12/2011 menetapkan urutan: UUD 1945, Ketetapan MPR, UU/Perppu, Peraturan Pemerintah (PP), Peraturan Presiden (Perpres), Perda Provinsi, dan Perda Kabupaten/Kota.',
    },
    {
      id: 2,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Nilai Integritas',
      question:
        'Sikap konsisten antara perkataan dan perbuatan, jujur dalam pelaporan data, serta berani menolak suap merupakan perwujudan nilai utama...',
      options: [
        { key: 'A', text: 'Opportunisme' },
        { key: 'B', text: 'Integritas' },
        { key: 'C', text: 'Pragmatisme' },
        { key: 'D', text: 'Individualisme' },
      ],
      correctAnswer: 'B',
      explanation:
        'Integritas adalah mutu, sifat, atau keadaan yang menunjukkan kesatuan utuh antara kejujuran, prinsip moral, dan konsistensi tindakan.',
    },
    {
      id: 3,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Wawasan Nusantara',
      question:
        'Wawasan Nusantara memandang kepulauan Indonesia beserta seluruh wilayah darat, laut, dan udaranya sebagai...',
      options: [
        { key: 'A', text: 'Wilayah yang terpisah-pisah berdasarkan pulau besar' },
        { key: 'B', text: 'Satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan yang utuh' },
        { key: 'C', text: 'Gabungan negara-negara bagian yang berdiri sendiri' },
        { key: 'D', text: 'Kawasan perdagangan bebas tanpa batas kedaulatan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Wawasan Nusantara adalah cara pandang bangsa Indonesia terhadap diri dan lingkungannya sebagai satu kesatuan politik, ekonomi, sosial budaya, dan hankam (Ipoleksosbudhankam).',
    },
    {
      id: 4,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Bahasa Negara',
      question:
        'Dalam UUD 1945, ketentuan bahwa Bahasa Negara ialah Bahasa Indonesia tercantum dalam...',
      options: [
        { key: 'A', text: 'Pasal 35' },
        { key: 'B', text: 'Pasal 36' },
        { key: 'C', text: 'Pasal 36A' },
        { key: 'D', text: 'Pasal 36B' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 35 mengatur Bendera Negara (Sang Merah Putih), Pasal 36 mengatur Bahasa Negara (Bahasa Indonesia), Pasal 36A Lambang Negara, dan Pasal 36B Lagu Kebangsaan.',
    },
    {
      id: 5,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Demokrasi Pancasila',
      question:
        'Ciri khas utama Demokrasi Pancasila dibandingkan demokrasi liberal murni adalah...',
      options: [
        { key: 'A', text: 'Selalu mengutamakan voting mutlak tanpa diskusi' },
        { key: 'B', text: 'Mengutamakan musyawarah untuk mufakat yang dilandasi hikmat kebijaksanaan dan tanggung jawab moral' },
        { key: 'C', text: 'Menghapus peran perwakilan rakyat' },
        { key: 'D', text: 'Mengabaikan hak kelompok minoritas' },
      ],
      correctAnswer: 'B',
      explanation:
        'Demokrasi Pancasila mengedepankan musyawarah mufakat yang menghormati semua pihak, baru menggunakan pemungutan suara apabila mufakat tidak tercapai.',
    },

    // --- 2. TKA VERBAL & PENALARAN LOGIS (6-10) ---
    {
      id: 6,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Sinonim',
      question: 'Sinonim (persamaan kata) dari kata "KONVERGENSI" adalah...',
      options: [
        { key: 'A', text: 'Pemisahan menuju arah berbeda' },
        { key: 'B', text: 'Pemusatan atau penyatuan menuju satu titik/tujuan yang sama' },
        { key: 'C', text: 'Penundaan kegiatan' },
        { key: 'D', text: 'Penghapusan anggaran' },
      ],
      correctAnswer: 'B',
      explanation:
        'Konvergensi berarti keadaan menuju satu titik pertemuan atau penyatuan berbagai upaya/sektor menuju satu sasaran bersama (misalnya konvergensi stunting).',
    },
    {
      id: 7,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Antonim',
      question: 'Antonim (lawan kata) dari kata "MANDIRI" adalah...',
      options: [
        { key: 'A', text: 'Otonom' },
        { key: 'B', text: 'Swadaya' },
        { key: 'C', text: 'Dependen (bergantung)' },
        { key: 'D', text: 'Berdaulat' },
      ],
      correctAnswer: 'C',
      explanation:
        'Mandiri berarti berdiri sendiri/independen, sedangkan lawan katanya adalah dependen (bergantung pada pihak lain).',
    },
    {
      id: 8,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Analogi Kata',
      question: 'RPJMDES : 6 TAHUN = RKPDES : ...',
      options: [
        { key: 'A', text: '1 Bulan' },
        { key: 'B', text: '1 Tahun' },
        { key: 'C', text: '3 Tahun' },
        { key: 'D', text: '5 Tahun' },
      ],
      correctAnswer: 'B',
      explanation:
        'RPJMDes adalah dokumen perencanaan jangka menengah (6 tahun), sedangkan RKPDes adalah dokumen perencanaan tahunan (1 tahun).',
    },
    {
      id: 9,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Silogisme',
      question:
        'Tidak ada anggota BPD yang boleh menjadi Direktur BUMDes.\nPak Hendra adalah Direktur BUMDes Sinar Jaya.\nKesimpulan yang tepat adalah...',
      options: [
        { key: 'A', text: 'Pak Hendra adalah anggota BPD' },
        { key: 'B', text: 'Pak Hendra bukan anggota BPD' },
        { key: 'C', text: 'Pak Hendra adalah Kepala Desa' },
        { key: 'D', text: 'Sebagian Direktur BUMDes adalah anggota BPD' },
      ],
      correctAnswer: 'B',
      explanation:
        'Karena himpunan anggota BPD dan Direktur BUMDes saling lepas (tidak ada irisan), maka Pak Hendra yang merupakan Direktur BUMDes pasti bukan anggota BPD.',
    },
    {
      id: 10,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Penalaran Analitis',
      question:
        'Jadwal kunjungan PD ke 3 desa (Desa A, B, C) pada hari Senin, Selasa, Rabu:\n- Desa B dikunjungi tepat sehari setelah Desa A.\n- Desa C tidak dikunjungi pada hari Rabu.\nDesa manakah yang dikunjungi pada hari Selasa?',
      options: [
        { key: 'A', text: 'Desa A' },
        { key: 'B', text: 'Desa B' },
        { key: 'C', text: 'Desa C' },
        { key: 'D', text: 'Desa A atau C' },
      ],
      correctAnswer: 'A',
      explanation:
        'Karena B tepat setelah A, pasangan (A, B) harus menempati (Senin, Selasa) atau (Selasa, Rabu). Karena C bukan Rabu, maka C pasti Senin, sehingga A = Selasa dan B = Rabu.',
    },

    // --- 3. TKA NUMERIK & KUANTITATIF (11-15) ---
    {
      id: 11,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Deret Fibonacci',
      question: 'Tentukan angka selanjutnya dari deret berikut: 3, 5, 8, 13, 21, ...',
      options: [
        { key: 'A', text: '29' },
        { key: 'B', text: '32' },
        { key: 'C', text: '34' },
        { key: 'D', text: '36' },
      ],
      correctAnswer: 'C',
      explanation:
        'Pola Fibonacci (setiap suku adalah jumlah dua suku sebelumnya): 3+5=8, 5+8=13, 8+13=21, maka berikutnya 13+21 = 34.',
    },
    {
      id: 12,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Hitung Cepat Aljabar',
      question: 'Jika 3x + 15 = 60, maka nilai dari 2x − 5 adalah...',
      options: [
        { key: 'A', text: '20' },
        { key: 'B', text: '25' },
        { key: 'C', text: '30' },
        { key: 'D', text: '35' },
      ],
      correctAnswer: 'B',
      explanation:
        '3x = 60 − 15 = 45 → x = 15. Maka 2x − 5 = 2(15) − 5 = 30 − 5 = 25.',
    },
    {
      id: 13,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Persentase Penurunan',
      question:
        'Jumlah balita stunting di Desa Harmoni menurun dari 40 anak pada tahun 2025 menjadi 28 anak pada tahun 2026. Berapa persen penurunan kasus stunting tersebut?',
      options: [
        { key: 'A', text: '25%' },
        { key: 'B', text: '28%' },
        { key: 'C', text: '30%' },
        { key: 'D', text: '35%' },
      ],
      correctAnswer: 'C',
      explanation:
        'Penurunan = 40 − 28 = 12 anak. Persentase penurunan = (12 / 40) × 100% = 30%.',
    },
    {
      id: 14,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Perbandingan Rasio',
      question:
        'Perbandingan anggaran Bidang Pembangunan dan Bidang Pemberdayaan dalam APBDes adalah 5 : 3. Jika jumlah kedua bidang tersebut Rp640.000.000, berapa anggaran Bidang Pemberdayaan?',
      options: [
        { key: 'A', text: 'Rp200.000.000' },
        { key: 'B', text: 'Rp240.000.000' },
        { key: 'C', text: 'Rp320.000.000' },
        { key: 'D', text: 'Rp400.000.000' },
      ],
      correctAnswer: 'B',
      explanation:
        'Total rasio = 5 + 3 = 8. Anggaran Pemberdayaan = (3 / 8) × Rp640.000.000 = Rp240.000.000.',
    },
    {
      id: 15,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Operasi Bilangan',
      question: 'Hasil dari (18 × 12) − (18 × 2) adalah...',
      options: [
        { key: 'A', text: '160' },
        { key: 'B', text: '180' },
        { key: 'C', text: '200' },
        { key: 'D', text: '216' },
      ],
      correctAnswer: 'B',
      explanation:
        'Gunakan sifat distributif: 18 × (12 − 2) = 18 × 10 = 180.',
    },

    // --- 4. REGULASI, PEMERINTAHAN & KEUANGAN DESA (16-20) ---
    {
      id: 16,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Dana Konservasi UU 3/2024',
      question:
        'Dalam UU Nomor 3 Tahun 2024, desa yang berada di kawasan suaka alam, pelestarian alam, hutan produksi, dan kebun produksi berhak mendapatkan...',
      options: [
        { key: 'A', text: 'Izin menebang hutan secara bebas untuk PADes' },
        { key: 'B', text: 'Dana konservasi dan/atau dana rehabilitasi sesuai ketentuan peraturan perundang-undangan' },
        { key: 'C', text: 'Pembebasan dari kewajiban menyusun APBDes' },
        { key: 'D', text: 'Pengalihan status otomatis menjadi kelurahan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 5A UU No. 3 Tahun 2024 mengatur bahwa desa di kawasan suaka alam, pelestarian alam, hutan produksi, dan kebun produksi berhak memperoleh dana konservasi dan/atau dana rehabilitasi.',
    },
    {
      id: 17,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Struktur Pemerintah Desa',
      question:
        'Perangkat Desa terdiri atas tiga unsur utama sesuai UU Desa dan Permendagri No. 84 Tahun 2015, yaitu...',
      options: [
        { key: 'A', text: 'Kepala Desa, BPD, dan LPMD' },
        { key: 'B', text: 'Sekretariat Desa, Pelaksana Kewilayahan (Kadus), dan Pelaksana Teknis (Kasi)' },
        { key: 'C', text: 'Sekretaris Desa, Bendahara Desa, dan Direktur BUMDes' },
        { key: 'D', text: 'Kasi Pemerintahan, Ketua RT, dan Ketua RW' },
      ],
      correctAnswer: 'B',
      explanation:
        'Perangkat Desa terdiri dari Sekretariat Desa (Sekdes & Kaur), Pelaksana Kewilayahan (Kadus), dan Pelaksana Teknis (Kasi).',
    },
    {
      id: 18,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Rekening Kas Desa',
      question:
        'Seluruh penerimaan dan pengeluaran keuangan desa dalam rangka pelaksanaan kewenangan desa wajib dilaksanakan melalui...',
      options: [
        { key: 'A', text: 'Rekening pribadi Kepala Desa agar mudah dicairkan' },
        { key: 'B', text: 'Rekening Kas Desa (RKD) pada bank yang ditunjuk Bupati/Wali Kota' },
        { key: 'C', text: 'Brankas tunai di rumah Kaur Keuangan' },
        { key: 'D', text: 'Rekening milik BUM Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai Permendagri No. 20 Tahun 2018, seluruh penerimaan dan pengeluaran desa wajib melalui Rekening Kas Desa (RKD).',
    },
    {
      id: 19,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Siskeudes',
      question:
        'Aplikasi resmi yang dikembangkan oleh BPKP bersama Kemendagri untuk membantu Pemerintah Desa dalam pengelolaan keuangan desa secara akuntabel adalah...',
      options: [
        { key: 'A', text: 'OM-SPAN' },
        { key: 'B', text: 'Siskeudes (Sistem Keuangan Desa)' },
        { key: 'C', text: 'SAKTI' },
        { key: 'D', text: 'SIMDA Perencanaan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Siskeudes (Sistem Keuangan Desa) adalah aplikasi resmi pengelolaan keuangan desa dari perencanaan hingga pelaporan.',
    },
    {
      id: 20,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Evaluasi Raperdes APBDes',
      question:
        'Rancangan Peraturan Desa tentang APBDes yang telah disepakati bersama Kepala Desa dan BPD disampaikan kepada Bupati/Wali Kota (melalui Camat) untuk dievaluasi paling lama...',
      options: [
        { key: 'A', text: '3 hari kerja sejak disepakati' },
        { key: 'B', text: '30 hari kerja sejak disepakati' },
        { key: 'C', text: '60 hari kalender sejak disepakati' },
        { key: 'D', text: '90 hari kalender sejak disepakati' },
      ],
      correctAnswer: 'A',
      explanation:
        'Berdasarkan Permendagri No. 20 Tahun 2018 Pasal 34, Raperdes APBDes disampaikan paling lambat 3 hari kerja sejak disepakati bersama.',
    },

    // --- 5. DANA DESA, SDGS, BUMDES & PEMBERDAYAAN (21-25) ---
    {
      id: 21,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'SDGs Desa Tujuan 6',
      question:
        'Pembangunan jaringan perpipaan air bersih, sumur bor komunal, serta program stop buang air besar sembarangan (ODF/sanitasi layak) mendukung pencapaian SDGs Desa Tujuan ke-...',
      options: [
        { key: 'A', text: 'Tujuan 4 (Pendidikan Desa Berkualitas)' },
        { key: 'B', text: 'Tujuan 6 (Desa Layak Air Bersih dan Sanitasi)' },
        { key: 'C', text: 'Tujuan 8 (Pertumbuhan Ekonomi Desa Merata)' },
        { key: 'D', text: 'Tujuan 14 (Desa Peduli Lingkungan Laut)' },
      ],
      correctAnswer: 'B',
      explanation:
        'SDGs Desa Tujuan ke-6 adalah "Desa Layak Air Bersih dan Sanitasi".',
    },
    {
      id: 22,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Pencegahan Stunting',
      question:
        'Manakah yang merupakan bagian dari 5 paket layanan konvergensi pencegahan stunting di desa?',
      options: [
        { key: 'A', text: 'Pembangunan gapura desa dan pembelian mobil dinas' },
        { key: 'B', text: 'Kesehatan Ibu dan Anak (KIA), konseling gizi terpadu, air bersih & sanitasi, perlindungan sosial, serta layanan PAUD' },
        { key: 'C', text: 'Pemberian kredit kendaraan bermotor untuk perangkat desa' },
        { key: 'D', text: 'Penyelenggaraan turnamen olahraga tingkat kabupaten' },
      ],
      correctAnswer: 'B',
      explanation:
        '5 paket layanan konvergensi stunting mencakup KIA, konseling gizi terpadu, air bersih & sanitasi, perlindungan sosial, dan layanan PAUD.',
    },
    {
      id: 23,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Larangan Penggunaan Dana Desa',
      question:
        'Manakah kegiatan di bawah ini yang TIDAK diperbolehkan didanai dari Dana Desa berdasarkan prinsip prioritas penggunaan Dana Desa?',
      options: [
        { key: 'A', text: 'Pembangunan posyandu dan pengadaan alat antropometri balita' },
        { key: 'B', text: 'Pembayaran penghasilan tetap (Siltap) Kepala Desa dan Perangkat Desa' },
        { key: 'C', text: 'Pengembangan jaringan irigasi tersier untuk ketahanan pangan' },
        { key: 'D', text: 'Penyertaan modal BUM Desa untuk unit pengelolaan sampah' },
      ],
      correctAnswer: 'B',
      explanation:
        'Penghasilan tetap (Siltap) Kepala Desa dan Perangkat Desa bersumber dari Alokasi Dana Desa (ADD), bukan dari Dana Desa.',
    },
    {
      id: 24,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Masa Bakti Pengurus BUMDes',
      question:
        'Masa jabatan Pelaksana Operasional dan Pengawas BUM Desa menurut PP Nomor 11 Tahun 2021 adalah...',
      options: [
        { key: 'A', text: '2 tahun dan tidak dapat diangkat kembali' },
        { key: 'B', text: '5 tahun dan dapat diangkat kembali paling banyak 2 kali masa jabatan' },
        { key: 'C', text: 'Seumur hidup selama tidak mengundurkan diri' },
        { key: 'D', text: '1 tahun dan otomatis berakhir saat ganti Kepala Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai PP 11/2021, masa jabatan Pelaksana Operasional dan Pengawas BUM Desa adalah 5 tahun dan dapat diangkat kembali paling banyak 2 kali masa jabatan.',
    },
    {
      id: 25,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Klasifikasi Pemeringkatan BUMDes',
      question:
        'Dalam pemeringkatan perkembangan BUM Desa oleh Kemendesa PDT, 4 tingkatan kategori BUM Desa dari yang awal hingga paling berkembang adalah...',
      options: [
        { key: 'A', text: 'Perintis – Pemula – Berkembang – Maju' },
        { key: 'B', text: 'Kecil – Sedang – Besar – Konglomerat' },
        { key: 'C', text: 'Pratama – Madya – Utama – Istimewa' },
        { key: 'D', text: 'Pasif – Semi Aktif – Aktif – Mandiri' },
      ],
      correctAnswer: 'A',
      explanation:
        'Kemendesa PDT mengklasifikasikan tingkat perkembangan BUM Desa menjadi 4 strata: Perintis, Pemula, Berkembang, dan Maju.',
    },

    // --- 6. TUPOKSI, KODE ETIK & STUDI KASUS TPP (26-30) ---
    {
      id: 26,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Konflik Kepentingan',
      question:
        'Anda adalah seorang PLD yang mencalonkan diri sebagai anggota DPRD pada Pemilu mendatang. Apa kewajiban Anda sesuai regulasi TPP?',
      options: [
        { key: 'A', text: 'Cukup mengambil cuti 3 hari sebelum pencoblosan' },
        { key: 'B', text: 'Wajib mengundurkan diri sebagai TPP sebelum ditetapkan sebagai calon tetap' },
        { key: 'C', text: 'Tetap aktif mendampingi desa sambil berkampanye di sela-sela Musdes' },
        { key: 'D', text: 'Meminta izin ke BPD agar boleh merangkap' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP yang mencalonkan diri dalam kontestasi politik wajib mengundurkan diri agar menjaga netralitas dan integritas profesi.',
    },
    {
      id: 27,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Dugaan Penyimpangan Dana Desa',
      question:
        'Saat pemantauan lapangan, Anda menemukan volume pekerjaan rabat beton Dana Desa jauh di bawah RAB yang disepakati. Langkah awal yang paling tepat sesuai peran TPP adalah...',
      options: [
        { key: 'A', text: 'Memviralkan foto proyek di media sosial sebelum klarifikasi' },
        { key: 'B', text: 'Melakukan klarifikasi dan memberi saran perbaikan objektif kepada TPK dan Pemdes sesuai RAB, serta melaporkan berjenjang jika tidak ditindaklanjuti' },
        { key: 'C', text: 'Meminta uang tutup mulut kepada TPK' },
        { key: 'D', text: 'Pura-pura tidak melihat demi keamanan diri sendiri' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP mengedepankan pencegahan, klarifikasi objektif berbasis dokumen (RAB/APBDes), mendorong perbaikan, dan pelaporan berjenjang jika diabaikan.',
    },
    {
      id: 28,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Pemberdayaan Masyarakat',
      question:
        'Esensi dari paradigma "pemberdayaan masyarakat desa" yang harus dipegang oleh seorang Pendamping Desa adalah...',
      options: [
        { key: 'A', text: 'Menjadikan masyarakat desa selalu bergantung pada bantuan tunai pemerintah' },
        { key: 'B', text: 'Meningkatkan kemandirian, pengetahuan, keterampilan, dan posisi tawar masyarakat agar mampu mengelola potensi desanya sendiri' },
        { key: 'C', text: 'Mengambil alih seluruh pekerjaan administrasi desa agar cepat selesai' },
        { key: 'D', text: 'Memaksakan program dari pusat tanpa mendengarkan aspirasi lokal' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pemberdayaan bertujuan memampukan dan memandirikan masyarakat desa (enabling & empowering), bukan menciptakan ketergantungan.',
    },
    {
      id: 29,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Tugas TAPM vs PD vs PLD',
      question:
        'Manakah yang merupakan ruang lingkup tugas utama Tenaga Ahli Pemberdayaan Masyarakat (TAPM) Kabupaten/Kota?',
      options: [
        { key: 'A', text: 'Mengisi buku kas pembantu di setiap desa dampingan' },
        { key: 'B', text: 'Meningkatkan kapasitas PD dan PLD, mengoordinasikan pendampingan tingkat kabupaten, serta bersinergi dengan Pemda/OPD dalam kebijakan pembangunan desa' },
        { key: 'C', text: 'Menjadi bendahara BUM Desa di seluruh kecamatan' },
        { key: 'D', text: 'Memimpin rapat RT/RW di setiap dusun' },
      ],
      correctAnswer: 'B',
      explanation:
        'TAPM Kabupaten berperan dalam asistensi kebijakan tingkat kabupaten, koordinasi lintas OPD, supervisi, dan peningkatan kapasitas PD serta PLD.',
    },
    {
      id: 30,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Komunikasi Persuasif',
      question:
        'Kepala Desa dan Ketua BPD sedang tidak harmonis sehingga pembahasan APBDes macet mendekati akhir Desember. Peran paling tepat yang dimainkan Pendamping Desa (PD) adalah...',
      options: [
        { key: 'A', text: 'Memihak Kepala Desa karena memiliki kekuasaan anggaran' },
        { key: 'B', text: 'Memihak BPD agar terlihat pro-pengawasan' },
        { key: 'C', text: 'Menjadi mediator independen, mendorong dialog konstruktif demi kepentingan masyarakat, dan berkoordinasi dengan Camat bila perlu' },
        { key: 'D', text: 'Menunggu hingga tahun depan sampai mereka berdamai sendiri' },
      ],
      correctAnswer: 'C',
      explanation:
        'Sebagai mediator independen, PD mendorong dialog konstruktif dan bersinergi dengan pembina wilayah (Camat) agar APBDes ditetapkan tepat waktu.',
    },
  ],
};
