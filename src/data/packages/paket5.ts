import { TryoutPackage } from '../../types/cat';

export const PAKET_5: TryoutPackage = {
  id: 'paket-5',
  shortCode: 'PKT5',
  title: 'Paket 5: Simulasi Akhir & Studi Kasus HOTS TPP',
  badge: 'Standar Resmi TPP',
  description:
    'Paket simulasi pemantapan akhir berisi soal penalaran tinggi (HOTS), sinkronisasi regulasi terbaru 2024–2026, serta skenario pengambilan keputusan TPP.',
  durationMinutes: 30,
  theme: 'standard',
  questions: [
    // --- REGULASI & PEMERINTAHAN DESA (1-5) ---
    {
      id: 1,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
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
        'Pasal 118 huruf e UU No. 3 Tahun 2024 menegaskan bahwa Kepala Desa yang telah menjabat 2 periode sebelum UU ini berlaku masih dapat mencalonkan diri 1 periode lagi (dengan masa jabatan 8 tahun).',
    },
    {
      id: 2,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Asas Subsidiaritas',
      question:
        'Ketika sebuah desa memutuskan sendiri pembangunan embung desa dan pengelolaan air bersih lokal melalui Musdes tanpa harus menunggu instruksi proyek dari pusat, hal ini mencerminkan penerapan asas...',
      options: [
        { key: 'A', text: 'Sentralisasi' },
        { key: 'B', text: 'Subsidiaritas' },
        { key: 'C', text: 'Dekonsentrasi' },
        { key: 'D', text: 'Tugas Pembantuan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Asas Subsidiaritas adalah penetapan kewenangan berskala lokal dan pengambilan keputusan secara lokal untuk kepentingan masyarakat Desa.',
    },
    {
      id: 3,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Pengawasan BPD',
      question:
        'BPD menemukan bahwa beberapa kegiatan dalam APBDes belum dilaksanakan padahal tahun anggaran hampir berakhir. Bentuk pelaksanaan fungsi pengawasan BPD yang tepat adalah...',
      options: [
        { key: 'A', text: 'Mengambil alih proyek dan mengerjakannya sendiri' },
        { key: 'B', text: 'Melakukan rapat koordinasi/monitoring bersama Kepala Desa, meminta keterangan resmi, dan memberikan catatan evaluasi pada LKPPD' },
        { key: 'C', text: 'Membekukan rekening bank milik pribadi Kepala Desa' },
        { key: 'D', text: 'Memberhentikan Kepala Desa secara langsung tanpa melalui Bupati/Wali Kota' },
      ],
      correctAnswer: 'B',
      explanation:
        'Fungsi pengawasan BPD dilaksanakan melalui pemantauan, permintaan keterangan, serta evaluasi LKPPD secara formal, bukan mengambil alih eksekusi kegiatan atau memberhentikan Kades secara sepihak.',
    },
    {
      id: 4,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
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
        'Apabila Kepala Desa berhalangan sementara (misal sakit, cuti, atau dinas luar), Sekretaris Desa melaksanakan tugas dan kewajiban Kepala Desa.',
    },
    {
      id: 5,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Hierarki Peraturan Desa',
      question:
        'Peraturan Desa (Perdes) yang ditetapkan oleh Pemerintah Desa bersama BPD memiliki syarat hukum mutlak, yaitu...',
      options: [
        { key: 'A', text: 'Dilarang bertentangan dengan kepentingan umum dan/atau ketentuan peraturan perundang-undangan yang lebih tinggi' },
        { key: 'B', text: 'Boleh menyimpangi Undang-Undang selama disetujui seluruh warga desa' },
        { key: 'C', text: 'Tidak perlu diundangkan dalam Lembaran Desa' },
        { key: 'D', text: 'Hanya berlaku bagi warga pendatang' },
      ],
      correctAnswer: 'A',
      explanation:
        'Sesuai UU Desa dan asas hierarki peraturan perundang-undangan, Perdes dilarang bertentangan dengan kepentingan umum dan peraturan perundang-undangan yang lebih tinggi, serta wajib diundangkan dalam Lembaran Desa oleh Sekretaris Desa.',
    },

    // --- PERENCANAAN & KEUANGAN DESA (6-10) ---
    {
      id: 6,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Sinkronisasi RPJMDes & RKPDes',
      question:
        'Jika pada tahun berjalan muncul usulan pembangunan pasar desa baru yang sama sekali belum tercantum dalam dokumen RPJMDes, bagaimana prosedur yang benar?',
      options: [
        { key: 'A', text: 'Langsung dimasukkan ke APBDes tanpa melihat RPJMDes' },
        { key: 'B', text: 'Terlebih dahulu dilakukan peninjauan/perubahan RPJMDes melalui Musdes khusus perubahan RPJMDes apabila memenuhi syarat regulasi, baru diturunkan ke RKPDes dan APBDes' },
        { key: 'C', text: 'Dikerjakan dulu secara utang lalu dianggarkan tahun depan' },
        { key: 'D', text: 'Menggunakan dana BLT Kemiskinan Ekstrem tanpa berita acara' },
      ],
      correctAnswer: 'B',
      explanation:
        'RKPDes merupakan penjabaran dari RPJMDes, dan APBDes disusun berdasarkan RKPDes. Perubahan mendasar di luar RPJMDes harus melalui mekanisme perubahan RPJMDes yang sah dalam Musdes.',
    },
    {
      id: 7,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Keterlambatan Penetapan APBDes',
      question:
        'Apa konsekuensi utama apabila Pemerintah Desa terlambat menetapkan Peraturan Desa tentang APBDes melewati batas 31 Desember?',
      options: [
        { key: 'A', text: 'Desa mendapatkan bonus tambahan Dana Desa sebesar 10%' },
        { key: 'B', text: 'Pemerintah Desa hanya dapat melakukan pengeluaran untuk kebutuhan operasional rutin mengikat berdasarkan pagu tahun sebelumnya (melalui Perkades) dan penyaluran Dana Desa akan terhambat' },
        { key: 'C', text: 'Seluruh Perangkat Desa langsung diberhentikan' },
        { key: 'D', text: 'Dana Desa otomatis dialihkan ke rekening BPD' },
      ],
      correctAnswer: 'B',
      explanation:
        'Penetapan APBDes menjadi syarat mutlak penyaluran Dana Desa tahap I. Jika terlambat, penyaluran Dana Desa tertunda dan Pemdes hanya boleh membiayai belanja operasional mengikat sesuai regulasi.',
    },
    {
      id: 8,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
        'Bidang 5 (Penanggulangan Bencana, Keadaan Darurat, dan Mendesak Desa) melalui Belanja Tak Terduga disediakan khusus untuk merespons kejadian darurat seperti bencana alam secara cepat dan akuntabel.',
    },
    {
      id: 9,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Hitung Cepat PKTD',
      question:
        'Sebuah desa menganggarkan pembangunan saluran drainase sebesar Rp120.000.000 dengan skema Padat Karya Tunai Desa (PKTD). Berdasarkan ketentuan minimal porsi upah pekerja (50%), berapa minimal dana yang harus dialokasikan untuk upah tenaga kerja warga setempat?',
      options: [
        { key: 'A', text: 'Rp24.000.000' },
        { key: 'B', text: 'Rp36.000.000' },
        { key: 'C', text: 'Rp60.000.000' },
        { key: 'D', text: 'Rp90.000.000' },
      ],
      correctAnswer: 'C',
      explanation:
        'Porsi upah tenaga kerja lokal pada skema PKTD minimal 50% dari total nilai kegiatan: 50% × Rp120.000.000 = Rp60.000.000.',
    },
    {
      id: 10,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Hitung Cepat Operasional Pemdes',
      question:
        'Jika pagu Dana Desa suatu desa pada tahun anggaran berjalan adalah Rp1.000.000.000, maka batas maksimal Dana Operasional Pemerintah Desa (3%) yang boleh dianggarkan dari Dana Desa adalah...',
      options: [
        { key: 'A', text: 'Rp15.000.000' },
        { key: 'B', text: 'Rp30.000.000' },
        { key: 'C', text: 'Rp50.000.000' },
        { key: 'D', text: 'Rp100.000.000' },
      ],
      correctAnswer: 'B',
      explanation:
        'Batas maksimal Dana Operasional Pemerintah Desa dari Dana Desa adalah 3%: 3% × Rp1.000.000.000 = Rp30.000.000.',
    },

    // --- PRIORITAS DANA DESA, SDGS & PEMBERDAYAAN (11-15) ---
    {
      id: 11,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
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
        'Alokasi minimal program ketahanan pangan dan hewani adalah 20% dari pagu Dana Desa: 20% × Rp850.000.000 = Rp170.000.000.',
    },
    {
      id: 12,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Analisis Data SDGs Desa',
      question:
        'Hasil pemutakhiran data SDGs Desa menunjukkan skor terendah di Desa Maju Jaya berada pada Tujuan 6 (Air Bersih & Sanitasi) dan Tujuan 3 (Desa Sehat). Rekomendasi prioritas RKPDes yang paling tepat berbasis data tersebut adalah...',
      options: [
        { key: 'A', text: 'Membangun tugu selamat datang di perbatasan desa' },
        { key: 'B', text: 'Menganggarkan pembangunan sarana air bersih/MCK komunal, stimulan jamban keluarga miskin, serta penguatan layanan posyandu dan kesehatan lingkungan' },
        { key: 'C', text: 'Membeli seragam dinas baru bagi seluruh anggota LKD' },
        { key: 'D', text: 'Menyelenggarakan studi banding ke luar pulau' },
      ],
      correctAnswer: 'B',
      explanation:
        'Perencanaan berbasis data SDGs Desa (evidence-based planning) harus mengarahkan anggaran Dana Desa untuk menutup celah (gap) pada tujuan SDGs Desa yang skornya paling rendah.',
    },
    {
      id: 13,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Penanganan Kemiskinan Ekstrem',
      question:
        'Kriteria prioritas penerima BLT Dana Desa untuk penghapusan kemiskinan ekstrem antara lain adalah keluarga miskin yang...',
      options: [
        { key: 'A', text: 'Memiliki anggota keluarga berstatus ASN atau TNI/Polri' },
        { key: 'B', text: 'Kehilangan mata pencaharian, memiliki anggota keluarga rentan sakit menahun/kronis/disabilitas, atau rumah tangga tunggal lansia miskin yang belum menerima bantuan sosial lain' },
        { key: 'C', text: 'Memiliki hubungan kekerabatan dekat dengan panitia pendataan' },
        { key: 'D', text: 'Berdomisili di luar wilayah desa tetapi memiliki lahan pertanian di desa tersebut' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sasaran BLT Kemiskinan Ekstrem diprioritaskan pada keluarga miskin ekstrem berdasarkan data desil kemiskinan/Musdesus, terutama keluarga dengan lansia tunggal, disabilitas, sakit kronis, atau kehilangan mata pencaharian.',
    },
    {
      id: 14,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Konvergensi Lintas Sektor',
      question:
        'Mengapa penanganan stunting di desa disebut menggunakan pendekatan "konvergensi"?',
      options: [
        { key: 'A', text: 'Karena hanya menjadi tanggung jawab bidan desa seorang diri' },
        { key: 'B', text: 'Karena menyatukan berbagai intervensi spesifik (kesehatan/gizi) dan sensitif (air bersih, sanitasi, PAUD, ketahanan pangan, jaminan sosial) secara terkoordinasi pada sasaran keluarga 1.000 HPK' },
        { key: 'C', text: 'Karena seluruh anggarannya dipusatkan di rumah sakit kabupaten' },
        { key: 'D', text: 'Karena programnya hanya berjalan pada saat bulan imunisasi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Konvergensi berarti keterpaduan intervensi gizi spesifik (sektor kesehatan) dan gizi sensitif (air bersih, sanitasi, PAUD, ketahanan pangan, jaminan sosial) secara serentak menyasar keluarga berisiko stunting.',
    },
    {
      id: 15,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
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
        'SDGs Desa Tujuan ke-17 adalah "Kemitraan untuk Pembangunan Desa", yang menekankan kerja sama antar-desa maupun kemitraan desa dengan pihak ketiga (kampus, swasta/CSR, LSM).',
    },

    // --- EKONOMI DESA & BUMDES (16-20) ---
    {
      id: 16,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Revitalisasi BUMDes Macet',
      question:
        'Di desa dampingan Anda, BUM Desa sudah 2 tahun vakum karena unit usaha sebelumnya rugi dan pengurus tidak aktif. Langkah fasilitasi sistematis yang tepat dilakukan Pendamping Desa adalah...',
      options: [
        { key: 'A', text: 'Menyarankan Kepala Desa langsung menyuntikkan modal baru tanpa evaluasi' },
        { key: 'B', text: 'Memfasilitasi audit/evaluasi kinerja dan aset oleh Pengawas, menggelar Musdes revitalisasi (restrukturisasi pengurus & AD/ART), lalu menyusun analisis kelayakan unit usaha baru berbasis potensi desa' },
        { key: 'C', text: 'Membiarkan BUM Desa mati selamanya agar tidak repot' },
        { key: 'D', text: 'Menunjuk diri sendiri sebagai Direktur sementara' },
      ],
      correctAnswer: 'B',
      explanation:
        'Revitalisasi BUMDes harus dimulai dari audit/inventarisasi aset dan liabilitas, reorganisasi melalui Musdes, pembenahan legalitas, serta penyusunan business plan yang realistis.',
    },
    {
      id: 17,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Pendaftaran Badan Hukum BUMDes',
      question:
        'Dokumen utama yang wajib disiapkan dan diunggah desa melalui Sistem Informasi Desa (SID) Kemendesa untuk memperoleh sertifikat badan hukum BUM Desa dari Kemenkumham antara lain adalah...',
      options: [
        { key: 'A', text: 'Perdes Pendirian BUM Desa, Berita Acara Musdes, Anggaran Dasar/Anggaran Rumah Tangga (AD/ART), dan Program Kerja BUM Desa' },
        { key: 'B', text: 'Ijazah SD seluruh warga desa dan fotokopi STNK Kepala Desa' },
        { key: 'C', text: 'Surat rekomendasi dari partai politik setempat' },
        { key: 'D', text: 'Laporan pajak pribadi Ketua BPD' },
      ],
      correctAnswer: 'A',
      explanation:
        'Pendaftaran badan hukum BUM Desa memerlukan dokumen Berita Acara Musdes, Perdes Pendirian, AD/ART, dan Rencana Program Kerja yang diverifikasi Kemendesa PDT lalu diteruskan ke Ditjen AHU Kemenkumham.',
    },
    {
      id: 18,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Hilirisasi Produk Desa',
      question:
        'Desa Sukamakmur merupakan penghasil melimpah buah pisang, namun harga jual selalu anjlok saat panen raya karena dijual mentah ke tengkulak. Peran strategis BUM Desa untuk mengatasi masalah ini adalah...',
      options: [
        { key: 'A', text: 'Melarang petani menanam pisang lagi' },
        { key: 'B', text: 'Membangun unit usaha hilirisasi (pengolahan keripik/tepung pisang), pengemasan berstandar PIRT/Halal, dan menjadi agregator pemasaran digital maupun kemitraan ritel' },
        { key: 'C', text: 'Membeli pisang petani dengan harga lebih murah dari tengkulak' },
        { key: 'D', text: 'Membiarkan mekanisme pasar tanpa intervensi' },
      ],
      correctAnswer: 'B',
      explanation:
        'BUM Desa berperan meningkatkan nilai tambah (value added) komoditas unggulan desa melalui hilirisasi, standardisasi kemasan/izin edar, dan perluasan akses pasar.',
    },
    {
      id: 19,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Kerja Sama BUMDes dengan Pihak Ketiga',
      question:
        'BUM Desa yang telah berstatus Badan Hukum memiliki keuntungan besar dibandingkan sebelum berbadan hukum, yaitu...',
      options: [
        { key: 'A', text: 'Bebas dari kewajiban membayar pajak dan laporan keuangan' },
        { key: 'B', text: 'Memiliki kapasitas hukum penuh untuk menjalin kerja sama bisnis resmi, mengakses permodalan/kredit perbankan (KUR/perbankan), serta bermitra dengan BUMN/swasta' },
        { key: 'C', text: 'Dapat mencetak uang sendiri di tingkat desa' },
        { key: 'D', text: 'Tidak perlu lagi melaporkan hasil usaha ke Musyawarah Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Status Badan Hukum memberikan kepastian hukum (legal standing) bagi BUM Desa untuk melakukan perjanjian kerja sama komersial, mengakses pembiayaan perbankan, dan bermitra dengan BUMN/swasta.',
    },
    {
      id: 20,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Pengelolaan Risiko Keuangan',
      question:
        'Prinsip akuntabilitas keuangan dasar yang wajib diterapkan pengelola BUM Desa setiap bulan dan setiap tahun adalah...',
      options: [
        { key: 'A', text: 'Mencatat pemasukan di ingatan Direktur saja' },
        { key: 'B', text: 'Menyelenggarakan pembukuan keuangan standar (neraca, laporan laba-rugi, arus kas), menyimpan dana di rekening atas nama BUM Desa, dan melaporkan secara berkala kepada Penasihat, Pengawas, serta Musdes' },
        { key: 'C', text: 'Menyimpan uang usaha di rekening pribadi bendahara agar cepat diambil' },
        { key: 'D', text: 'Membagikan seluruh omzet kotor sebagai honor pengurus sebelum dikurangi biaya operasional' },
      ],
      correctAnswer: 'B',
      explanation:
        'Tata kelola BUM Desa yang sehat mewajibkan rekening atas nama lembaga (bukan pribadi), pencatatan akuntansi standar, dan pelaporan berkala yang transparan.',
    },

    // --- TUPOKSI, KODE ETIK & STUDI KASUS TPP (21-25) ---
    {
      id: 21,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Studi Kasus Tekanan Politik Lokal',
      question:
        'Menjelang Pilkades, salah satu calon Kepala Desa meminta Anda (sebagai PLD) mengarahkan kader posyandu dan kelompok tani agar memilihnya dengan imbalan rekomendasi perpanjangan kontrak. Apa tindakan Anda?',
      options: [
        { key: 'A', text: 'Mengikuti permintaannya secara diam-diam' },
        { key: 'B', text: 'Menolak dengan tegas, menjaga netralitas penuh sesuai kode etik TPP, dan mengingatkan bahwa perpanjangan kontrak TPP murni ditentukan evaluasi kinerja oleh Kemendesa PDT' },
        { key: 'C', text: 'Membantu calon lawannya sebagai bentuk perlawanan' },
        { key: 'D', text: 'Menghentikan semua kegiatan pendampingan desa sampai Pilkades selesai' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP wajib bersikap netral, independen, dan profesional dalam dinamika politik lokal (termasuk Pilkades). Kontrak TPP tidak ditentukan oleh calon Kepala Desa melainkan Evkin BPSDM Kemendesa PDT.',
    },
    {
      id: 22,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Penanganan Berita Hoaks Dana Desa',
      question:
        'Beredar isu bohong (hoaks) di grup media sosial warga bahwa Dana Desa tahun ini dipotong 50% oleh Pemerintah Desa untuk kepentingan pribadi, sehingga warga mulai resah. Langkah fasilitasi cepat yang dapat dilakukan PLD adalah...',
      options: [
        { key: 'A', text: 'Ikut menyebarkan isu tersebut agar ramai' },
        { key: 'B', text: 'Berkoordinasi dengan Pemdes dan BPD untuk segera menyampaikan klarifikasi terbuka berbasis dokumen resmi APBDes serta memasang infografis rincian realisasi anggaran di tempat umum' },
        { key: 'C', text: 'Memarahi warga di media sosial dengan kata-kata kasar' },
        { key: 'D', text: 'Menutup akses balai desa bagi warga yang bertanya' },
      ],
      correctAnswer: 'B',
      explanation:
        'Keterbukaan informasi berbasis data resmi (APBDes dan infografis realisasi) adalah cara paling efektif meredam disinformasi dan membangun kembali kepercayaan publik di desa.',
    },
    {
      id: 23,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Sinergi Lintas Program',
      question:
        'Sebagai Pendamping Desa (PD) di tingkat kecamatan, bagaimana cara membangun sinergi yang efektif antara program desa dengan instansi kecamatan (Camat, Puskesmas, Penyuluh Pertanian)?',
      options: [
        { key: 'A', text: 'Bekerja sendiri tanpa perlu melapor atau berkoordinasi dengan Camat' },
        { key: 'B', text: 'Aktif mengikuti rapat koordinasi kecamatan, berbagi data kebutuhan desa (stunting, pangan, infrastruktur), dan memfasilitasi forum lintas sektor agar intervensi program selaras' },
        { key: 'C', text: 'Menyerahkan seluruh tugas pendampingan kepada staf kecamatan' },
        { key: 'D', text: 'Menolak bekerja sama dengan Puskesmas karena berbeda kementerian' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pendamping Desa bertugas membangun jejaring dan koordinasi lintas sektor di tingkat kecamatan (Camat, Puskesmas, BPP/Penyuluh) agar pembangunan desa terintegrasi.',
    },
    {
      id: 24,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Dokumentasi & Akuntabilitas',
      question:
        'Mengapa setiap kegiatan fasilitasi Musdes, pelatihan kader, atau monitoring proyek yang didampingi TPP perlu didokumentasikan dengan baik (berita acara, daftar hadir, foto ber-geotag)?',
      options: [
        { key: 'A', text: 'Sekadar untuk koleksi pribadi di media sosial' },
        { key: 'B', text: 'Sebagai bukti akuntabilitas kerja di DRP, bahan evaluasi kemajuan desa, serta arsip verifikasi apabila terjadi pemeriksaan atau sengketa di kemudian hari' },
        { key: 'C', text: 'Agar bisa meminta uang transport tambahan kepada Kepala Desa' },
        { key: 'D', text: 'Tidak penting, cukup diingat saja oleh pendamping' },
      ],
      correctAnswer: 'B',
      explanation:
        'Dokumentasi yang tertib (daftar hadir, notulensi, foto lapangan) menjamin akuntabilitas pelaporan DRP dan menjadi rekam jejak sah atas proses pendampingan yang transparan.',
    },
    {
      id: 25,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Tujuan Akhir Pendampingan',
      question:
        'Indikator keberhasilan tertinggi dari seorang Tenaga Pendamping Profesional (TPP) di wilayah dampingannya adalah...',
      options: [
        { key: 'A', text: 'Desa tidak bisa mengambil keputusan apa pun tanpa kehadiran sang pendamping' },
        { key: 'B', text: 'Pemerintah Desa, BPD, BUMDes, dan masyarakat semakin mandiri, tata kelola desa transparan-akuntabel, status Indeks Desa meningkat, serta kesejahteraan warga membaik' },
        { key: 'C', text: 'Seluruh laporan desa dikerjakan langsung oleh pendamping sehingga perangkat desa bisa bersantai' },
        { key: 'D', text: 'Pendamping berhasil mendapatkan jabatan struktural di desa tersebut' },
      ],
      correctAnswer: 'B',
      explanation:
        'Keberhasilan pendampingan diukur dari meningkatnya kemandirian desa, kualitas tata kelola partisipatif, pertumbuhan ekonomi lokal (BUMDes), dan peningkatan status Indeks Desa/SDGs Desa.',
    },
  ],
};
