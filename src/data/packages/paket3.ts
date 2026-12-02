import { TryoutPackage } from '../../types/cat';

export const PAKET_3: TryoutPackage = {
  id: 'paket-3',
  shortCode: 'PKT3',
  title: 'Paket 3: Dana Desa, SDGs & Konvergensi Stunting',
  badge: 'Standar Resmi TPP',
  description:
    'Memfokuskan latihan pada kebijakan prioritas Dana Desa, pemetaan 18 Goals SDGs Desa, pemberdayaan masyarakat, serta analisis studi kasus lapangan.',
  durationMinutes: 30,
  theme: 'standard',
  questions: [
    // --- REGULASI & PEMERINTAHAN DESA (1-5) ---
    {
      id: 1,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Laporan Kepala Desa',
      question:
        'Laporan tertulis yang wajib disampaikan Kepala Desa kepada BPD pada setiap akhir tahun anggaran disebut...',
      options: [
        { key: 'A', text: 'Laporan Keterangan Penyelenggaraan Pemerintahan Desa (LKPPD)' },
        { key: 'B', text: 'Laporan Pertanggungjawaban Realisasi APBD' },
        { key: 'C', text: 'Laporan Akuntabilitas Kinerja Kementerian' },
        { key: 'D', text: 'Berita Acara Pemeriksaan Kas' },
      ],
      correctAnswer: 'A',
      explanation:
        'Setiap akhir tahun anggaran, Kepala Desa menyampaikan LPPD kepada Bupati/Wali Kota melalui Camat, LKPPD kepada BPD, serta menginformasikan penyelenggaraan pemerintahan desa kepada masyarakat.',
    },
    {
      id: 2,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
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
        'Perangkat Desa bertugas membantu Kepala Desa dan terdiri dari: (1) Sekretariat Desa (Sekdes & Kaur), (2) Pelaksana Kewilayahan (Kepala Dusun/sebutan lain), dan (3) Pelaksana Teknis (Kasi).',
    },
    {
      id: 3,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Pengangkatan Perangkat Desa',
      question:
        'Siapakah yang berwenang mengangkat dan memberhentikan Perangkat Desa setelah berkonsultasi dengan Camat atas nama Bupati/Wali Kota?',
      options: [
        { key: 'A', text: 'Ketua BPD' },
        { key: 'B', text: 'Kepala Desa' },
        { key: 'C', text: 'Sekretaris Daerah Kabupaten' },
        { key: 'D', text: 'Kepala Dinas PMD' },
      ],
      correctAnswer: 'B',
      explanation:
        'Kepala Desa berwenang mengangkat dan memberhentikan Perangkat Desa setelah melalui proses penjaringan/penyaringan dan mendapatkan rekomendasi tertulis hasil konsultasi dari Camat.',
    },
    {
      id: 4,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Dana Konservasi UU 3/2024',
      question:
        'Dalam UU Nomor 3 Tahun 2024, desa yang berada di kawasan suaka alam, kawasan pelestarian alam, hutan produksi, dan kebun produksi berhak mendapatkan...',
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
      id: 5,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Kerja Sama Desa',
      question:
        'Kerja sama antar-Desa untuk mengelola potensi bersama di bidang infrastruktur atau ekonomi dituangkan dalam...',
      options: [
        { key: 'A', text: 'Peraturan Bersama Kepala Desa (Permakades) yang didahului Musyawarah Antar Desa' },
        { key: 'B', text: 'Keputusan lisan antar-Sekretaris Desa' },
        { key: 'C', text: 'Peraturan Daerah Provinsi' },
        { key: 'D', text: 'Nota kesepahaman pribadi antar-Ketua RT' },
      ],
      correctAnswer: 'A',
      explanation:
        'Kerja sama antar-Desa disepakati melalui Musyawarah Antar Desa (MAD) dan dituangkan dalam Peraturan Bersama Kepala Desa (Permakades), serta pelaksanaannya dapat membentuk Badan Kerja Sama Antar-Desa (BKAD).',
    },

    // --- PERENCANAAN & KEUANGAN DESA (6-10) ---
    {
      id: 6,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
        'Sesuai Permendagri No. 20 Tahun 2018, semua penerimaan dan pengeluaran desa wajib melalui Rekening Kas Desa (RKD) dengan spesimen tanda tangan Kepala Desa dan Kaur Keuangan.',
    },
    {
      id: 7,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Pengadaan Barang/Jasa Desa',
      question:
        'Pelaksanaan pengadaan barang/jasa di desa pada prinsipnya diutamakan dilaksanakan secara...',
      options: [
        { key: 'A', text: 'Tender internasional' },
        { key: 'B', text: 'Swakelola dengan memaksimalkan penggunaan material/bahan dari wilayah setempat dan gotong royong masyarakat' },
        { key: 'C', text: 'Penunjukan langsung kepada perusahaan luar provinsi' },
        { key: 'D', text: 'Lelang tertutup oleh BPD' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai Peraturan LKPP tentang Pedoman Pengadaan Barang/Jasa di Desa, pengadaan diutamakan secara swakelola untuk menggerakkan ekonomi lokal dan memberdayakan masyarakat desa.',
    },
    {
      id: 8,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'SILPA Desa',
      question:
        'Sisa Lebih Perhitungan Anggaran (SiLPA) tahun sebelumnya dalam struktur APBDes dicatat pada pos...',
      options: [
        { key: 'A', text: 'Pendapatan Asli Desa' },
        { key: 'B', text: 'Penerimaan Pembiayaan' },
        { key: 'C', text: 'Belanja Tak Terduga' },
        { key: 'D', text: 'Pendapatan Transfer' },
      ],
      correctAnswer: 'B',
      explanation:
        'SiLPA tahun sebelumnya merupakan salah satu komponen Penerimaan Pembiayaan yang dapat digunakan untuk mendanai kegiatan pada tahun anggaran berikutnya.',
    },
    {
      id: 9,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Evaluasi Raperdes APBDes',
      question:
        'Rancangan Peraturan Desa tentang APBDes yang telah disepakati bersama oleh Kepala Desa dan BPD disampaikan kepada Bupati/Wali Kota (atau Camat yang didelegasikan) untuk dievaluasi paling lama...',
      options: [
        { key: 'A', text: '3 hari kerja sejak disepakati' },
        { key: 'B', text: '30 hari kerja sejak disepakati' },
        { key: 'C', text: '60 hari kalender sejak disepakati' },
        { key: 'D', text: '90 hari kalender sejak disepakati' },
      ],
      correctAnswer: 'A',
      explanation:
        'Berdasarkan Permendagri No. 20 Tahun 2018 Pasal 34, Raperdes tentang APBDes yang telah disepakati bersama disampaikan kepada Bupati/Wali Kota melalui Camat paling lambat 3 hari kerja sejak disepakati untuk dievaluasi (waktu evaluasi maksimal 20 hari kerja).',
    },
    {
      id: 10,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
        'Siskeudes (Sistem Keuangan Desa) adalah aplikasi resmi pengelolaan keuangan desa dari tahap perencanaan, penganggaran, penatausahaan, hingga pelaporan.',
    },

    // --- PRIORITAS DANA DESA, SDGS & PEMBERDAYAAN (11-15) ---
    {
      id: 11,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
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
        'SDGs Desa Tujuan ke-6 adalah "Desa Layak Air Bersih dan Sanitasi" yang mencakup akses air minum layak dan sanitasi/jamban sehat bagi seluruh keluarga.',
    },
    {
      id: 12,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Pendataan SDGs Desa',
      question:
        'Pelaksana utama pendataan SDGs Desa di tingkat desa yang ditetapkan dengan Keputusan Kepala Desa adalah...',
      options: [
        { key: 'A', text: 'Kelompok Kerja (Pokja) Relawan Pendataan Desa' },
        { key: 'B', text: 'Petugas sensus eksternal tanpa melibatkan warga desa' },
        { key: 'C', text: 'Pengurus BUM Desa saja' },
        { key: 'D', text: 'Kapolsek dan Danramil setempat' },
      ],
      correctAnswer: 'A',
      explanation:
        'Pendataan SDGs Desa dilaksanakan secara partisipatif oleh Pokja Relawan Pendataan Desa yang terdiri dari unsur perangkat desa, Ketua RT/RW, Karang Taruna, PKK, dan tokoh warga.',
    },
    {
      id: 13,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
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
        '5 paket layanan konvergensi stunting meliputi: (1) KIA, (2) Konseling Gizi Terpadu, (3) Air Bersih dan Sanitasi, (4) Perlindungan Sosial (JKN/BPJS/akta lahir), dan (5) Layanan PAUD.',
    },
    {
      id: 14,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Larangan Penggunaan Dana Desa',
      question:
        'Manakah kegiatan di bawah ini yang TIDAK diperbolehkan didanai dari Dana Desa berdasarkan prinsip prioritas penggunaan Dana Desa?',
      options: [
        { key: 'A', text: 'Pembangunan posyandu dan pengadaan alat antropometri balita' },
        { key: 'B', text: 'Pembangunan gedung kantor desa mewah atau pembayaran penghasilan tetap (Siltap) Kepala Desa' },
        { key: 'C', text: 'Pengembangan jaringan irigasi tersier untuk ketahanan pangan' },
        { key: 'D', text: 'Penyertaan modal BUM Desa untuk unit pengelolaan sampah' },
      ],
      correctAnswer: 'B',
      explanation:
        'Penghasilan tetap (Siltap) Kepala Desa dan Perangkat Desa bersumber dari ADD (bukan Dana Desa), dan pembangunan kantor desa umumnya tidak menjadi prioritas Dana Desa kecuali ada pengecualian regulasi sangat khusus.',
    },
    {
      id: 15,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Mitigasi Bencana Desa',
      question:
        'Penggunaan Dana Desa untuk pengadaan sistem peringatan dini banjir, jalur evakuasi, dan pelatihan relawan tanggap bencana termasuk dalam klaster...',
      options: [
        { key: 'A', text: 'Penanggulangan bencana dan desa tanggap perubahan iklim (SDGs Desa Tujuan 13)' },
        { key: 'B', text: 'Operasional rutin kantor desa' },
        { key: 'C', text: 'Belanja modal penyertaan saham swasta' },
        { key: 'D', text: 'Pembiayaan pemilihan Kepala Desa' },
      ],
      correctAnswer: 'A',
      explanation:
        'Mitigasi bencana alam dan nonalam serta adaptasi perubahan iklim merupakan prioritas penggunaan Dana Desa yang selaras dengan SDGs Desa Tujuan 13 (Desa Tanggap Perubahan Iklim).',
    },

    // --- EKONOMI DESA & BUMDES (16-20) ---
    {
      id: 16,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Modal Awal BUMDes',
      question:
        'Berdasarkan PP Nomor 11 Tahun 2021, dari manakah sumber modal BUM Desa dapat berasal?',
      options: [
        { key: 'A', text: 'Hanya dari pinjaman bank luar negeri' },
        { key: 'B', text: 'Penyertaan modal Desa, penyertaan modal masyarakat Desa, dan bagian laba usaha yang ditetapkan Musdes untuk menambah modal' },
        { key: 'C', text: 'Iuran wajib yang dipaksakan kepada setiap tamu yang masuk desa' },
        { key: 'D', text: 'Sumbangan partai politik saat masa kampanye' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 40 PP No. 11/2021 menyebutkan modal BUM Desa terdiri atas penyertaan modal Desa, penyertaan modal masyarakat Desa, dan bagian laba usaha yang ditetapkan dalam Musdes/MAD untuk menambah modal.',
    },
    {
      id: 17,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Masa Bakti Pengurus BUMDes',
      question:
        'Masa jabatan Pelaksana Operasional dan Pengawas BUM Desa menurut PP Nomor 11 Tahun 2021 adalah...',
      options: [
        { key: 'A', text: '2 tahun dan tidak dapat diangkat kembali' },
        { key: 'B', text: '5 tahun dan dapat diangkat kembali paling banyak 2 kali masa jabatan (dengan pertimbangan kinerja dalam Musdes)' },
        { key: 'C', text: 'Seumur hidup selama tidak mengundurkan diri' },
        { key: 'D', text: '1 tahun dan otomatis berakhir saat ganti Kepala Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai PP 11/2021, masa jabatan Pelaksana Operasional dan Pengawas BUM Desa adalah 5 tahun dan dapat diangkat kembali paling banyak 2 kali masa jabatan.',
    },
    {
      id: 18,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Status Karyawan BUMDes',
      question:
        'Apakah Direktur dan pegawai BUM Desa berstatus sebagai Perangkat Desa atau ASN?',
      options: [
        { key: 'A', text: 'Ya, otomatis menjadi Perangkat Desa' },
        { key: 'B', text: 'Bukan; mereka adalah pengelola/pegawai badan hukum BUM Desa yang diangkat berdasarkan mekanisme AD/ART dan keputusan Musdes/Direktur' },
        { key: 'C', text: 'Ya, berstatus PPPK Kementerian Desa' },
        { key: 'D', text: 'Ya, berstatus pegawai Dinas PMD Kabupaten' },
      ],
      correctAnswer: 'B',
      explanation:
        'BUM Desa adalah badan hukum tersendiri yang terpisah dari struktur Pemerintah Desa; pengelola dan pegawainya bukan perangkat desa dan bukan ASN.',
    },
    {
      id: 19,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Analisis Kelayakan Usaha',
      question:
        'Sebelum Pemerintah Desa menyertakan modal besar dari Dana Desa ke BUM Desa, dokumen krusial apa yang harus disusun dan dibahas dalam Musdes?',
      options: [
        { key: 'A', text: 'Proposal pinjaman pribadi Kepala Desa' },
        { key: 'B', text: 'Analisis kelayakan usaha dan rencana program kerja/bisnis BUM Desa' },
        { key: 'C', text: 'Daftar hadir rapat Karang Taruna' },
        { key: 'D', text: 'Surat keterangan domisili warga' },
      ],
      correctAnswer: 'B',
      explanation:
        'Penyertaan modal desa ke BUM Desa harus didasarkan pada analisis kelayakan usaha (business plan) yang disetujui dalam Musyawarah Desa agar modal desa dikelola secara sehat dan berkelanjutan.',
    },
    {
      id: 20,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Klasifikasi Pemeringkatan BUMDes',
      question:
        'Dalam pemeringkatan/klasifikasi perkembangan BUM Desa oleh Kemendesa PDT, 4 tingkatan kategori BUM Desa dari yang awal hingga paling berkembang adalah...',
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

    // --- TUPOKSI, KODE ETIK & STUDI KASUS TPP (21-25) ---
    {
      id: 21,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Konflik Kepentingan',
      question:
        'Anda adalah seorang Pendamping Lokal Desa (PLD) yang juga mencalonkan diri sebagai anggota DPRD pada Pemilu mendatang. Apa kewajiban Anda sesuai regulasi TPP?',
      options: [
        { key: 'A', text: 'Cukup mengambil cuti 3 hari sebelum pencoblosan' },
        { key: 'B', text: 'Wajib mengundurkan diri sebagai TPP sebelum ditetapkan sebagai calon tetap' },
        { key: 'C', text: 'Tetap aktif mendampingi desa sambil berkampanye di sela-sela Musdes' },
        { key: 'D', text: 'Meminta izin ke BPD agar boleh merangkap' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP yang mencalonkan diri dalam kontestasi politik (Pilpres, Pileg, Pilkada, maupun Pilkades) wajib mengundurkan diri agar tidak menyalahgunakan posisi pendampingan.',
    },
    {
      id: 22,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Dugaan Penyimpangan Dana Desa',
      question:
        'Saat melakukan pemantauan lapangan, Anda menemukan indikasi bahwa pekerjaan rabat beton Dana Desa volumenya jauh di bawah RAB yang disepakati. Langkah awal yang paling tepat sesuai peran TPP adalah...',
      options: [
        { key: 'A', text: 'Memviralkan foto proyek di media sosial sebelum klarifikasi' },
        { key: 'B', text: 'Melakukan klarifikasi dan memberi saran perbaikan secara objektif kepada Tim Pelaksana Kegiatan (TPK) dan Pemdes sesuai RAB, serta mencatat/melaporkannya secara berjenjang jika tidak ditindaklanjuti' },
        { key: 'C', text: 'Meminta uang tutup mulut kepada TPK' },
        { key: 'D', text: 'Pura-pura tidak melihat demi keamanan diri sendiri' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP mengedepankan fungsi pencegahan, klarifikasi objektif berbasis dokumen (RAB/APBDes), mendorong perbaikan oleh TPK/Pemdes, dan melaporkan secara berjenjang apabila terjadi penyimpangan yang tidak diperbaiki.',
    },
    {
      id: 23,
      category: 'tupoksi',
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
        'Pemberdayaan bertujuan memampukan dan memandirikan masyarakat desa (enabling & empowering), bukan menciptakan ketergantungan pada pendamping atau bantuan.',
    },
    {
      id: 24,
      category: 'tupoksi',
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
        'TAPM Kabupaten berperan dalam asistensi kebijakan tingkat kabupaten, koordinasi lintas OPD, supervisi, dan peningkatan kapasitas Pendamping Desa (PD) serta PLD.',
    },
    {
      id: 25,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Komunikasi Persuasif',
      question:
        'Di sebuah desa, Kepala Desa dan Ketua BPD sedang tidak harmonis sehingga pembahasan APBDes macet mendekati akhir Desember. Apa peran yang paling tepat dimainkan oleh Pendamping Desa (PD)?',
      options: [
        { key: 'A', text: 'Memihak Kepala Desa karena memiliki kekuasaan anggaran' },
        { key: 'B', text: 'Memihak BPD agar terlihat pro-pengawasan' },
        { key: 'C', text: 'Menjadi mediator independen dengan berkomunikasi secara terpisah maupun bersama, mengingatkan dampak keterlambatan APBDes bagi masyarakat, dan berkoordinasi dengan Camat bila perlu' },
        { key: 'D', text: 'Menunggu hingga tahun depan sampai mereka berdamai sendiri' },
      ],
      correctAnswer: 'C',
      explanation:
        'Sebagai mediator independen, PD harus mendorong dialog konstruktif demi kepentingan masyarakat luas serta bersinergi dengan pembina wilayah (Camat) agar APBDes ditetapkan tepat waktu.',
    },
  ],
};
