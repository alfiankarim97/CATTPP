import { TryoutPackage } from '../../types/cat';

export const PAKET_5: TryoutPackage = {
  id: 'paket-5',
  shortCode: 'PKT5',
  title: 'Paket 5: Simulasi Akhir TKA & Studi Kasus HOTS TPP',
  badge: 'Standar Resmi TPP',
  description:
    'Paket pemantapan akhir dengan komposisi penuh 15 soal TKA (TWK, Verbal, Numerik HOTS) + 15 soal Teknis Desa & Studi Kasus Lapangan TPP.',
  durationMinutes: 35,
  theme: 'standard',
  questions: [
    // --- 1. TWK (1-5) ---
    {
      id: 1,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Asas Kewarganegaraan & Persamaan Hukum',
      question:
        'Pasal 27 ayat (1) UUD 1945 menyatakan bahwa segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum dan pemerintahan itu dengan...',
      options: [
        { key: 'A', text: 'Melihat jabatan dan latar belakang sosial' },
        { key: 'B', text: 'Tidak ada kecualinya' },
        { key: 'C', text: 'Persetujuan kepala daerah terlebih dahulu' },
        { key: 'D', text: 'Batasan wilayah domisili saja' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 27 ayat (1) UUD 1945 berbunyi: "Segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan dan wajib menjunjung hukum dan pemerintahan itu dengan tidak ada kecualinya."',
    },
    {
      id: 2,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Gotong Royong & Pancasila',
      question:
        'Menurut Bung Karno, apabila kelima sila Pancasila diperas menjadi satu nilai inti (Ekasila) yang mencerminkan kepribadian bangsa Indonesia—dan menjadi jiwa pembangunan desa—nilai tersebut adalah...',
      options: [
        { key: 'A', text: 'Kompetisi bebas' },
        { key: 'B', text: 'Gotong Royong' },
        { key: 'C', text: 'Sentralisasi' },
        { key: 'D', text: 'Liberalisme' },
      ],
      correctAnswer: 'B',
      explanation:
        'Dalam pidato 1 Juni 1945, Soekarno menyampaikan bahwa inti terdalam dari Pancasila (Ekasila) adalah Gotong Royong.',
    },
    {
      id: 3,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Kedaulatan Rakyat',
      question:
        'Sesuai Pasal 1 ayat (2) UUD 1945 hasil amandemen, kedaulatan berada di tangan rakyat dan dilaksanakan menurut...',
      options: [
        { key: 'A', text: 'Majelis Permusyawaratan Rakyat sepenuhnya' },
        { key: 'B', text: 'Undang-Undang Dasar' },
        { key: 'C', text: 'Keputusan Presiden' },
        { key: 'D', text: 'Peraturan Pemerintah' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 1 ayat (2) UUD 1945 hasil amandemen menegaskan: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."',
    },
    {
      id: 4,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Pendidikan Nasional',
      question:
        'Amanat konstitusi bahwa negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD tertuang dalam UUD 1945...',
      options: [
        { key: 'A', text: 'Pasal 31 ayat (4)' },
        { key: 'B', text: 'Pasal 32 ayat (2)' },
        { key: 'C', text: 'Pasal 33 ayat (3)' },
        { key: 'D', text: 'Pasal 34 ayat (3)' },
      ],
      correctAnswer: 'A',
      explanation:
        'Pasal 31 ayat (4) UUD 1945 mewajibkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD.',
    },
    {
      id: 5,
      category: 'twk',
      categoryName: 'Tes Wawasan Kebangsaan (TWK)',
      subtopic: 'Nasionalisme & Pembangunan Desa',
      question:
        'Semangat "Membangun Indonesia dari Pinggiran dengan Memperkuat Daerah-daerah dan Desa dalam Kerangka Negara Kesatuan" bertujuan utama untuk...',
      options: [
        { key: 'A', text: 'Memisahkan desa dari sistem pemerintahan nasional' },
        { key: 'B', text: 'Mengurangi kesenjangan pembangunan antar-wilayah, menekan urbanisasi tak terkendali, dan mewujudkan keadilan sosial bagi seluruh rakyat Indonesia' },
        { key: 'C', text: 'Memusatkan seluruh industri hanya di ibu kota negara' },
        { key: 'D', text: 'Menghapus peran pemerintah kabupaten/kota' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pembangunan dari desa memperkuat pemerataan ekonomi, ketahanan wilayah perbatasan/tertinggal, dan keadilan sosial dalam bingkai NKRI.',
    },

    // --- 2. TKA VERBAL & PENALARAN LOGIS (6-10) ---
    {
      id: 6,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Sinonim',
      question: 'Sinonim (persamaan kata) dari kata "REVITALISASI" adalah...',
      options: [
        { key: 'A', text: 'Pembubaran total' },
        { key: 'B', text: 'Proses menghidupkan atau menggiatkan kembali' },
        { key: 'C', text: 'Pengurangan anggaran' },
        { key: 'D', text: 'Pemindahan lokasi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Revitalisasi berarti proses, cara, atau perbuatan menghidupkan/menggiatkan kembali (misalnya revitalisasi BUMDes yang vakum).',
    },
    {
      id: 7,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Antonim',
      question: 'Antonim (lawan kata) dari kata "PARTISIPATIF" adalah...',
      options: [
        { key: 'A', text: 'Aktif' },
        { key: 'B', text: 'Apatis / Pasif' },
        { key: 'C', text: 'Kooperatif' },
        { key: 'D', text: 'Terlibat' },
      ],
      correctAnswer: 'B',
      explanation:
        'Partisipatif berarti ikut serta secara aktif, sedangkan lawan katanya adalah apatis atau pasif (acuh tak acuh/tidak ikut serta).',
    },
    {
      id: 8,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Analogi Kata',
      question: 'STUNTING : GIZI = KEMISKINAN EKSTREM : ...',
      options: [
        { key: 'A', text: 'Pendapatan / Kesejahteraan' },
        { key: 'B', text: 'Olahraga' },
        { key: 'C', text: 'Pariwisata' },
        { key: 'D', text: 'Transportasi udara' },
      ],
      correctAnswer: 'A',
      explanation:
        'Stunting berkaitan erat dengan kekurangan gizi kronis, sebagaimana kemiskinan ekstrem berkaitan langsung dengan rendahnya pendapatan/kesejahteraan dasar.',
    },
    {
      id: 9,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Silogisme Berantai',
      question:
        'Semua desa yang rutin memutakhirkan SDGs Desa memiliki perencanaan RKPDes yang akurat.\nSemua desa dengan perencanaan RKPDes yang akurat mampu menyerap Dana Desa secara efektif.\nKesimpulan yang paling tepat adalah...',
      options: [
        { key: 'A', text: 'Sebagian desa yang memutakhirkan SDGs Desa tidak efektif menyerap Dana Desa' },
        { key: 'B', text: 'Semua desa yang rutin memutakhirkan SDGs Desa mampu menyerap Dana Desa secara efektif' },
        { key: 'C', text: 'Hanya desa yang besar yang bisa memutakhirkan SDGs Desa' },
        { key: 'D', text: 'Tidak ada hubungan antara SDGs Desa dan Dana Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Silogisme hipotetis/berantai: Jika A → B dan B → C, maka A → C (Semua desa yang rutin memutakhirkan SDGs Desa mampu menyerap Dana Desa secara efektif).',
    },
    {
      id: 10,
      category: 'tka_verbal',
      categoryName: 'TKA Verbal & Penalaran Logis',
      subtopic: 'Penalaran Analitis',
      question:
        'Empat proyek desa (Jalan, Irigasi, Posyandu, Pasar) akan dikerjakan berurutan dalam 4 triwulan:\n- Posyandu harus dikerjakan sebelum Jalan.\n- Irigasi dikerjakan tepat setelah Posyandu.\n- Pasar dikerjakan paling akhir (Triwulan 4).\nProyek apakah yang dikerjakan pada Triwulan 2?',
      options: [
        { key: 'A', text: 'Posyandu' },
        { key: 'B', text: 'Irigasi' },
        { key: 'C', text: 'Jalan' },
        { key: 'D', text: 'Pasar' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasar = TW 4. Tersisa TW 1, 2, 3 untuk Posyandu, Irigasi, Jalan. Karena Irigasi tepat setelah Posyandu dan Posyandu sebelum Jalan, maka urutannya: TW 1 = Posyandu, TW 2 = Irigasi, TW 3 = Jalan, TW 4 = Pasar.',
    },

    // --- 3. TKA NUMERIK & KUANTITATIF (11-15) ---
    {
      id: 11,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Deret Campuran',
      question: 'Tentukan angka selanjutnya dari deret berikut: 100, 95, 85, 70, 50, ...',
      options: [
        { key: 'A', text: '20' },
        { key: 'B', text: '25' },
        { key: 'C', text: '30' },
        { key: 'D', text: '35' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pola pengurangan kelipatan 5: −5, −10, −15, −20, maka berikutnya −25. Jadi 50 − 25 = 25.',
    },
    {
      id: 12,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Hitung Cepat Ketahanan Pangan',
      question:
        'Dengan pagu Dana Desa sebesar Rp850.000.000, berapa alokasi minimal (20%) yang harus dianggarkan desa untuk program ketahanan pangan dan hewani?',
      options: [
        { key: 'A', text: 'Rp85.000.000' },
        { key: 'B', text: 'Rp127.500.000' },
        { key: 'C', text: 'Rp170.000.000' },
        { key: 'D', text: 'Rp212.500.000' },
      ],
      correctAnswer: 'C',
      explanation:
        '20% × Rp850.000.000 = 1/5 × Rp850.000.000 = Rp170.000.000.',
    },
    {
      id: 13,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Hitung Cepat PKTD',
      question:
        'Sebuah proyek drainase senilai Rp120.000.000 menggunakan skema PKTD dengan porsi upah pekerja 50%. Jika upah per hari Rp100.000 dan dikerjakan selama 20 hari, berapa rata-rata jumlah pekerja per hari yang terserap?',
      options: [
        { key: 'A', text: '20 pekerja' },
        { key: 'B', text: '25 pekerja' },
        { key: 'C', text: '30 pekerja' },
        { key: 'D', text: '40 pekerja' },
      ],
      correctAnswer: 'C',
      explanation:
        'Total upah = 50% × Rp120.000.000 = Rp60.000.000. Total Hari Orang Kerja (HOK) = Rp60.000.000 / Rp100.000 = 600 HOK. Selama 20 hari = 600 / 20 = 30 pekerja/hari.',
    },
    {
      id: 14,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Hitung Cepat Operasional Pemdes',
      question:
        'Jika pagu Dana Desa adalah Rp1.200.000.000, berapa batas maksimal Dana Operasional Pemerintah Desa (3%) yang boleh dianggarkan dari Dana Desa?',
      options: [
        { key: 'A', text: 'Rp24.000.000' },
        { key: 'B', text: 'Rp30.000.000' },
        { key: 'C', text: 'Rp36.000.000' },
        { key: 'D', text: 'Rp48.000.000' },
      ],
      correctAnswer: 'C',
      explanation:
        '3% × Rp1.200.000.000 = Rp36.000.000.',
    },
    {
      id: 15,
      category: 'tka_numerik',
      categoryName: 'TKA Numerik & Kuantitatif',
      subtopic: 'Perbandingan Umur/Bilangan',
      question:
        'Jumlah dua bilangan adalah 90, sedangkan selisih kedua bilangan tersebut adalah 18. Berapakah nilai bilangan yang lebih besar?',
      options: [
        { key: 'A', text: '48' },
        { key: 'B', text: '52' },
        { key: 'C', text: '54' },
        { key: 'D', text: '56' },
      ],
      correctAnswer: 'C',
      explanation:
        'a + b = 90 dan a − b = 18. Jumlahkan kedua persamaan: 2a = 108 → a = 54.',
    },

    // --- 4. REGULASI, PEMERINTAHAN & KEUANGAN DESA (16-20) ---
    {
      id: 16,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Peralihan Masa Jabatan UU 3/2024',
      question:
        'Seorang Kepala Desa telah menjabat selama 2 periode (masing-masing 6 tahun) sebelum berlakunya UU Nomor 3 Tahun 2024. Berdasarkan ketentuan peralihan UU No. 3 Tahun 2024, apakah ia masih dapat mencalonkan diri lagi untuk 1 periode berikutnya?',
      options: [
        { key: 'A', text: 'Tidak boleh sama sekali karena sudah 2 periode' },
        { key: 'B', text: 'Ya, Kepala Desa yang telah menjabat 2 periode sebelum UU ini berlaku dapat mencalonkan diri 1 periode lagi berdasarkan UU No. 3 Tahun 2024' },
        { key: 'C', text: 'Boleh mencalonkan diri hingga 4 periode tanpa batas' },
        { key: 'D', text: 'Hanya boleh menjadi Pelaksana Tugas selama 1 tahun' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 118 huruf e UU No. 3 Tahun 2024 menegaskan bahwa Kepala Desa yang telah menjabat 2 periode sebelum UU ini berlaku masih dapat mencalonkan diri 1 periode lagi.',
    },
    {
      id: 17,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Sinkronisasi RPJMDes & RKPDes',
      question:
        'Jika pada tahun berjalan muncul usulan pembangunan pasar desa baru yang sama sekali belum tercantum dalam RPJMDes, bagaimana prosedur yang benar?',
      options: [
        { key: 'A', text: 'Langsung dimasukkan ke APBDes tanpa melihat RPJMDes' },
        { key: 'B', text: 'Terlebih dahulu dilakukan peninjauan/perubahan RPJMDes melalui Musdes khusus perubahan RPJMDes apabila memenuhi syarat regulasi, baru diturunkan ke RKPDes dan APBDes' },
        { key: 'C', text: 'Dikerjakan dulu secara utang lalu dianggarkan tahun depan' },
        { key: 'D', text: 'Menggunakan dana BLT Kemiskinan Ekstrem tanpa berita acara' },
      ],
      correctAnswer: 'B',
      explanation:
        'RKPDes adalah penjabaran RPJMDes, dan APBDes disusun berdasarkan RKPDes. Penambahan kegiatan strategis di luar RPJMDes harus melalui perubahan RPJMDes di Musdes.',
    },
    {
      id: 18,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Belanja Tak Terduga',
      question:
        'Terjadi bencana tanah longsor mendadak yang memutus jembatan utama desa pada bulan April. Pos anggaran APBDes manakah yang paling tepat segera digerakkan untuk penanganan darurat?',
      options: [
        { key: 'A', text: 'Bidang Penanggulangan Bencana, Keadaan Darurat, dan Mendesak Desa (Belanja Tak Terduga)' },
        { key: 'B', text: 'Pos Penyertaan Modal BUM Desa' },
        { key: 'C', text: 'Pos Tunjangan Purnatugas BPD' },
        { key: 'D', text: 'Pos Pembinaan Karang Taruna' },
      ],
      correctAnswer: 'A',
      explanation:
        'Bidang 5 (Penanggulangan Bencana, Keadaan Darurat, dan Mendesak Desa) melalui Belanja Tak Terduga disediakan khusus untuk merespons kejadian darurat.',
    },
    {
      id: 19,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Kedudukan Perangkat Desa',
      question:
        'Dalam tata kelola pemerintahan desa, apabila Kepala Desa berhalangan sementara, siapakah yang melaksanakan tugas dan kewajiban Kepala Desa sehari-hari?',
      options: [
        { key: 'A', text: 'Ketua BPD' },
        { key: 'B', text: 'Sekretaris Desa' },
        { key: 'C', text: 'Pendamping Lokal Desa' },
        { key: 'D', text: 'Kepala Dusun tertua' },
      ],
      correctAnswer: 'B',
      explanation:
        'Apabila Kepala Desa berhalangan sementara (sakit, cuti, atau dinas luar), Sekretaris Desa melaksanakan tugas dan kewajiban Kepala Desa.',
    },
    {
      id: 20,
      category: 'regulasi_keuangan',
      categoryName: 'Regulasi, Pemerintahan & Keuangan Desa',
      subtopic: 'Keterlambatan Penetapan APBDes',
      question:
        'Apa konsekuensi utama apabila Pemerintah Desa terlambat menetapkan Peraturan Desa tentang APBDes melewati batas 31 Desember?',
      options: [
        { key: 'A', text: 'Desa mendapatkan bonus tambahan Dana Desa sebesar 10%' },
        { key: 'B', text: 'Pemdes hanya dapat melakukan pengeluaran operasional rutin mengikat melalui Perkades dan penyaluran Dana Desa akan terhambat' },
        { key: 'C', text: 'Seluruh Perangkat Desa langsung diberhentikan' },
        { key: 'D', text: 'Dana Desa otomatis dialihkan ke rekening BPD' },
      ],
      correctAnswer: 'B',
      explanation:
        'Penetapan APBDes merupakan syarat penyaluran Dana Desa Tahap I; keterlambatan akan menghambat pencairan Dana Desa.',
    },

    // --- 5. DANA DESA, SDGS, BUMDES & PEMBERDAYAAN (21-25) ---
    {
      id: 21,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Analisis Data SDGs Desa',
      question:
        'Hasil pemutakhiran data SDGs Desa menunjukkan skor terendah di Desa Maju Jaya berada pada Tujuan 6 (Air Bersih & Sanitasi) dan Tujuan 3 (Desa Sehat). Rekomendasi prioritas RKPDes yang paling tepat adalah...',
      options: [
        { key: 'A', text: 'Membangun tugu selamat datang di perbatasan desa' },
        { key: 'B', text: 'Menganggarkan pembangunan sarana air bersih/MCK komunal, stimulan jamban keluarga miskin, serta penguatan layanan posyandu dan kesehatan lingkungan' },
        { key: 'C', text: 'Membeli seragam dinas baru bagi seluruh anggota LKD' },
        { key: 'D', text: 'Menyelenggarakan studi banding ke luar pulau' },
      ],
      correctAnswer: 'B',
      explanation:
        'Perencanaan berbasis data SDGs Desa (evidence-based planning) mengarahkan anggaran Dana Desa untuk menutup celah pada tujuan SDGs yang skornya paling rendah.',
    },
    {
      id: 22,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Revitalisasi BUMDes Macet',
      question:
        'Di desa dampingan Anda, BUM Desa sudah 2 tahun vakum karena unit usaha sebelumnya rugi. Langkah fasilitasi sistematis yang tepat dilakukan Pendamping Desa adalah...',
      options: [
        { key: 'A', text: 'Menyarankan Kepala Desa langsung menyuntikkan modal baru tanpa evaluasi' },
        { key: 'B', text: 'Memfasilitasi audit/evaluasi aset oleh Pengawas, menggelar Musdes revitalisasi (restrukturisasi pengurus & AD/ART), lalu menyusun analisis kelayakan usaha baru berbasis potensi desa' },
        { key: 'C', text: 'Membiarkan BUM Desa mati selamanya agar tidak repot' },
        { key: 'D', text: 'Menunjuk diri sendiri sebagai Direktur sementara' },
      ],
      correctAnswer: 'B',
      explanation:
        'Revitalisasi BUMDes harus dimulai dari audit aset/liabilitas, reorganisasi melalui Musdes, dan penyusunan business plan yang realistis.',
    },
    {
      id: 23,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Hilirisasi Produk Desa',
      question:
        'Desa Sukamakmur penghasil melimpah buah pisang, namun harga jual anjlok saat panen raya karena dijual mentah ke tengkulak. Peran strategis BUM Desa untuk mengatasi masalah ini adalah...',
      options: [
        { key: 'A', text: 'Melarang petani menanam pisang lagi' },
        { key: 'B', text: 'Membangun unit usaha hilirisasi (pengolahan keripik/tepung pisang), pengemasan berstandar PIRT/Halal, dan menjadi agregator pemasaran digital maupun kemitraan ritel' },
        { key: 'C', text: 'Membeli pisang petani dengan harga lebih murah dari tengkulak' },
        { key: 'D', text: 'Membiarkan mekanisme pasar tanpa intervensi' },
      ],
      correctAnswer: 'B',
      explanation:
        'BUM Desa berperan meningkatkan nilai tambah (value added) komoditas unggulan desa melalui hilirisasi dan perluasan akses pasar.',
    },
    {
      id: 24,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'Pendaftaran Badan Hukum BUMDes',
      question:
        'Dokumen utama yang wajib disiapkan desa melalui Sistem Informasi Desa (SID) Kemendesa untuk memperoleh sertifikat badan hukum BUM Desa dari Kemenkumham antara lain adalah...',
      options: [
        { key: 'A', text: 'Perdes Pendirian BUM Desa, Berita Acara Musdes, AD/ART, dan Program Kerja BUM Desa' },
        { key: 'B', text: 'Ijazah SD seluruh warga desa dan fotokopi STNK Kepala Desa' },
        { key: 'C', text: 'Surat rekomendasi dari partai politik setempat' },
        { key: 'D', text: 'Laporan pajak pribadi Ketua BPD' },
      ],
      correctAnswer: 'A',
      explanation:
        'Pendaftaran badan hukum BUM Desa memerlukan Berita Acara Musdes, Perdes Pendirian, AD/ART, dan Rencana Program Kerja yang diverifikasi Kemendesa PDT lalu diteruskan ke Kemenkumham.',
    },
    {
      id: 25,
      category: 'pemberdayaan_bumdes',
      categoryName: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
      subtopic: 'SDGs Desa Tujuan 17',
      question:
        'Kolaborasi antara Pemerintah Desa, perguruan tinggi, perusahaan swasta (CSR), dan komunitas lokal untuk mengembangkan pengolahan limbah organik desa mendukung SDGs Desa Tujuan ke-...',
      options: [
        { key: 'A', text: 'Tujuan 1 (Desa Tanpa Kemiskinan)' },
        { key: 'B', text: 'Tujuan 9 (Infrastruktur dan Inovasi Desa)' },
        { key: 'C', text: 'Tujuan 17 (Kemitraan untuk Pembangunan Desa)' },
        { key: 'D', text: 'Tujuan 18 (Kelembagaan Desa Dinamis)' },
      ],
      correctAnswer: 'C',
      explanation:
        'SDGs Desa Tujuan ke-17 adalah "Kemitraan untuk Pembangunan Desa".',
    },

    // --- 6. TUPOKSI, KODE ETIK & STUDI KASUS TPP (26-30) ---
    {
      id: 26,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Studi Kasus Tekanan Politik Lokal',
      question:
        'Menjelang Pilkades, salah satu calon Kepala Desa meminta Anda (sebagai PLD) mengarahkan kader posyandu agar memilihnya dengan imbalan rekomendasi perpanjangan kontrak. Apa tindakan Anda?',
      options: [
        { key: 'A', text: 'Mengikuti permintaannya secara diam-diam' },
        { key: 'B', text: 'Menolak dengan tegas, menjaga netralitas penuh sesuai kode etik TPP, dan mengingatkan bahwa perpanjangan kontrak murni ditentukan Evkin Kemendesa PDT' },
        { key: 'C', text: 'Membantu calon lawannya sebagai bentuk perlawanan' },
        { key: 'D', text: 'Menghentikan semua kegiatan pendampingan sampai Pilkades selesai' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP wajib bersikap netral dan profesional dalam Pilkades; perpanjangan kontrak ditentukan oleh Evkin BPSDM Kemendesa PDT.',
    },
    {
      id: 27,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Penanganan Berita Hoaks Dana Desa',
      question:
        'Beredar isu hoaks di grup media sosial warga bahwa Dana Desa tahun ini dipotong 50% oleh Pemdes untuk kepentingan pribadi sehingga warga resah. Langkah fasilitasi cepat yang dapat dilakukan PLD adalah...',
      options: [
        { key: 'A', text: 'Ikut menyebarkan isu tersebut agar ramai' },
        { key: 'B', text: 'Berkoordinasi dengan Pemdes dan BPD untuk menyampaikan klarifikasi terbuka berbasis dokumen resmi APBDes serta memasang infografis rincian realisasi anggaran' },
        { key: 'C', text: 'Memarahi warga di media sosial dengan kata-kata kasar' },
        { key: 'D', text: 'Menutup akses balai desa bagi warga yang bertanya' },
      ],
      correctAnswer: 'B',
      explanation:
        'Keterbukaan informasi berbasis data resmi (APBDes & infografis realisasi) adalah cara paling efektif meredam disinformasi.',
    },
    {
      id: 28,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Sinergi Lintas Program',
      question:
        'Sebagai Pendamping Desa (PD) di tingkat kecamatan, bagaimana cara membangun sinergi efektif antara program desa dengan instansi kecamatan (Camat, Puskesmas, Penyuluh Pertanian)?',
      options: [
        { key: 'A', text: 'Bekerja sendiri tanpa perlu melapor atau berkoordinasi dengan Camat' },
        { key: 'B', text: 'Aktif mengikuti rapat koordinasi kecamatan, berbagi data kebutuhan desa, dan memfasilitasi forum lintas sektor agar intervensi program selaras' },
        { key: 'C', text: 'Menyerahkan seluruh tugas pendampingan kepada staf kecamatan' },
        { key: 'D', text: 'Menolak bekerja sama dengan Puskesmas karena berbeda kementerian' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pendamping Desa membangun jejaring dan koordinasi lintas sektor di kecamatan agar program desa terintegrasi.',
    },
    {
      id: 29,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Dokumentasi & Akuntabilitas',
      question:
        'Mengapa setiap kegiatan fasilitasi Musdes, pelatihan kader, atau monitoring proyek yang didampingi TPP perlu didokumentasikan dengan baik (berita acara, daftar hadir, foto ber-geotag)?',
      options: [
        { key: 'A', text: 'Sekadar untuk koleksi pribadi di media sosial' },
        { key: 'B', text: 'Sebagai bukti akuntabilitas kerja di DRP, bahan evaluasi kemajuan desa, serta arsip verifikasi apabila terjadi pemeriksaan atau sengketa' },
        { key: 'C', text: 'Agar bisa meminta uang transport tambahan kepada Kepala Desa' },
        { key: 'D', text: 'Tidak penting, cukup diingat saja oleh pendamping' },
      ],
      correctAnswer: 'B',
      explanation:
        'Dokumentasi yang tertib menjamin akuntabilitas pelaporan DRP dan menjadi rekam jejak sah atas proses pendampingan.',
    },
    {
      id: 30,
      category: 'tupoksi_etika',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Tujuan Akhir Pendampingan',
      question:
        'Indikator keberhasilan tertinggi dari seorang Tenaga Pendamping Profesional (TPP) di wilayah dampingannya adalah...',
      options: [
        { key: 'A', text: 'Desa tidak bisa mengambil keputusan apa pun tanpa kehadiran sang pendamping' },
        { key: 'B', text: 'Pemdes, BPD, BUMDes, dan masyarakat semakin mandiri, tata kelola desa transparan-akuntabel, status Indeks Desa meningkat, serta kesejahteraan warga membaik' },
        { key: 'C', text: 'Seluruh laporan desa dikerjakan langsung oleh pendamping sehingga perangkat desa bisa bersantai' },
        { key: 'D', text: 'Pendamping berhasil mendapatkan jabatan struktural di desa tersebut' },
      ],
      correctAnswer: 'B',
      explanation:
        'Keberhasilan pendampingan diukur dari meningkatnya kemandirian desa, kualitas tata kelola partisipatif, pertumbuhan ekonomi lokal, dan status Indeks Desa/SDGs Desa.',
    },
  ],
};
