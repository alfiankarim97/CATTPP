import { TryoutPackage } from '../../types/cat';

export const PAKET_1: TryoutPackage = {
  id: 'paket-1',
  shortCode: 'PKT1',
  title: 'Paket 1: Fundamental Regulasi & Tata Kelola Desa',
  badge: 'Standar Resmi TPP',
  description:
    'Fokus pada pemahaman mendasar UU Desa (UU No. 3/2024), siklus keuangan desa, SDGs Desa, BUMDes, dan kode etik dasar TPP.',
  durationMinutes: 30,
  theme: 'standard',
  questions: [
    // --- REGULASI & PEMERINTAHAN DESA (1-5) ---
    {
      id: 1,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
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
        'Pasal 39 UU No. 3 Tahun 2024 mengubah masa jabatan Kepala Desa dari sebelumnya 6 tahun (maksimal 3 periode) menjadi 8 tahun terhitung sejak pelantikan dan dapat menjabat paling banyak 2 kali masa jabatan secara berturut-turut atau tidak berturut-turut.',
    },
    {
      id: 2,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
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
      id: 3,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Kelembagaan BPD',
      question:
        'Manakah di bawah ini yang merupakan salah satu fungsi utama Badan Permusyawaratan Desa (BPD) menurut UU Desa?',
      options: [
        { key: 'A', text: 'Melaksanakan kegiatan pengadaan barang dan jasa di tingkat desa' },
        { key: 'B', text: 'Membahas dan menyepakati Rancangan Peraturan Desa bersama Kepala Desa' },
        { key: 'C', text: 'Mengangkat dan memberhentikan Sekretaris Desa secara sepihak' },
        { key: 'D', text: 'Menjadi pelaksana operasional unit usaha BUM Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Fungsi utama BPD meliputi: (1) membahas dan menyepakati Rancangan Peraturan Desa bersama Kepala Desa, (2) menampung dan menyalurkan aspirasi masyarakat Desa, serta (3) melakukan pengawasan kinerja Kepala Desa.',
    },
    {
      id: 4,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Tunjangan Purnatugas',
      question:
        'Salah satu pembaruan hak kesejahteraan dalam UU Nomor 3 Tahun 2024 bagi Kepala Desa, BPD, dan Perangkat Desa adalah...',
      options: [
        { key: 'A', text: 'Pemberian pensiun bulanan seumur hidup dari APBN' },
        { key: 'B', text: 'Pemberian tunjangan purnatugas 1 kali di akhir masa jabatan sesuai kemampuan keuangan Desa' },
        { key: 'C', text: 'Pengangkatan otomatis menjadi Pegawai Negeri Sipil setelah 1 periode' },
        { key: 'D', text: 'Bebas dari kewajiban laporan pertanggungjawaban akhir masa jabatan' },
      ],
      correctAnswer: 'B',
      explanation:
        'UU No. 3 Tahun 2024 mengatur bahwa Kepala Desa, anggota BPD, dan Perangkat Desa berhak mendapatkan tunjangan purnatugas 1 kali di akhir masa jabatan sesuai kemampuan keuangan Desa.',
    },
    {
      id: 5,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Kewenangan Desa',
      question:
        'Pengelolaan tambatan perahu, pasar desa, dan embung desa merupakan contoh dari jenis kewenangan desa berupa...',
      options: [
        { key: 'A', text: 'Kewenangan tugas pembantuan dari pemerintah pusat' },
        { key: 'B', text: 'Kewenangan lokal berskala desa' },
        { key: 'C', text: 'Kewenangan sektoral kementerian teknis' },
        { key: 'D', text: 'Kewenangan absolut pemerintah daerah provinsi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pengelolaan pasar desa, tambatan perahu, embung desa, jalan desa, dan air minum berskala desa termasuk dalam Kewenangan Lokal Berskala Desa yang menjadi fokus perencanaan pembangunan desa.',
    },

    // --- PERENCANAAN & KEUANGAN DESA (6-10) ---
    {
      id: 6,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
      id: 7,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Siklus RKPDes',
      question:
        'Pemerintah Desa mulai menyusun dokumen Rencana Kerja Pemerintah Desa (RKPDes) pada bulan Juli tahun berjalan dan harus menetapkannya paling lambat pada...',
      options: [
        { key: 'A', text: 'Akhir bulan Agustus tahun berjalan' },
        { key: 'B', text: 'Akhir bulan September tahun berjalan' },
        { key: 'C', text: 'Akhir bulan November tahun berjalan' },
        { key: 'D', text: 'Akhir bulan Desember tahun berjalan' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai regulasi perencanaan pembangunan desa, RKPDes mulai disusun pada bulan Juli dan ditetapkan dengan Peraturan Desa paling lambat akhir bulan September tahun berjalan, sebagai dasar penyusunan APBDes (ditetapkan paling lambat 31 Desember).',
    },
    {
      id: 8,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
        'Sesuai UU Desa, Alokasi Dana Desa (ADD) paling sedikit 10% dari dana perimbangan yang diterima Kabupaten/Kota dalam APBD setelah dikurangi Dana Alokasi Khusus (DAK).',
    },
    {
      id: 9,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Penetapan APBDes',
      question:
        'Batas waktu penetapan Peraturan Desa tentang Anggaran Pendapatan dan Belanja Desa (APBDes) adalah paling lambat pada tanggal...',
      options: [
        { key: 'A', text: '30 September tahun anggaran sebelumnya' },
        { key: 'B', text: '31 Oktober tahun anggaran sebelumnya' },
        { key: 'C', text: '31 Desember tahun anggaran sebelumnya' },
        { key: 'D', text: '31 Januari tahun anggaran berjalan' },
      ],
      correctAnswer: 'C',
      explanation:
        'Berdasarkan Permendagri No. 20 Tahun 2018, Rancangan Perdes tentang APBDes harus ditetapkan menjadi Peraturan Desa paling lambat tanggal 31 Desember tahun anggaran sebelumnya setelah dievaluasi Bupati/Wali Kota (atau Camat yang didelegasikan).',
    },
    {
      id: 10,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
        'PKTD bertujuan menyerap tenaga kerja lokal (pengangguran, setengah pengangguran, keluarga miskin) secara swakelola dengan porsi upah tenaga kerja minimal 50% dari total biaya kegiatan dan dibayarkan secara harian atau mingguan.',
    },

    // --- PRIORITAS DANA DESA, SDGS & PEMBERDAYAAN (11-15) ---
    {
      id: 11,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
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
        'SDGs Desa ke-18 adalah "Kelembagaan Desa Dinamis dan Budaya Desa Adaptif", yang mengakomodasi kearifan lokal, gotong royong, dan kelembagaan desa di Indonesia.',
    },
    {
      id: 12,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Prioritas Dana Desa',
      question:
        'Alokasi Dana Desa yang dapat digunakan untuk Dana Operasional Pemerintah Desa sesuai ketentuan Permendesa tentang Prioritas Penggunaan Dana Desa paling banyak sebesar...',
      options: [
        { key: 'A', text: '3% dari pagu Dana Desa' },
        { key: 'B', text: '10% dari pagu Dana Desa' },
        { key: 'C', text: '15% dari pagu Dana Desa' },
        { key: 'D', text: '20% dari pagu Dana Desa' },
      ],
      correctAnswer: 'A',
      explanation:
        'Dana Operasional Pemerintah Desa yang bersumber dari Dana Desa dibatasi paling banyak 3% dari pagu Dana Desa untuk mendukung koordinasi, penanggulangan kerawanan sosial, dan kegiatan khusus lainnya.',
    },
    {
      id: 13,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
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
      id: 14,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'SDGs Desa & Studi Kasus',
      question:
        'Program desa berupa pemberian makanan tambahan (PMT) bagi balita gizi kurang dan ibu hamil KEK serta penguatan posyandu paling erat mendukung pencapaian SDGs Desa nomor...',
      options: [
        { key: 'A', text: 'Tujuan 2 (Desa Tanpa Kelaparan) dan Tujuan 3 (Desa Sehat dan Sejahtera)' },
        { key: 'B', text: 'Tujuan 7 (Desa Berenergi Bersih) dan Tujuan 9 (Infrastruktur Inovasi)' },
        { key: 'C', text: 'Tujuan 11 (Kawasan Pemukiman Aman) dan Tujuan 12 (Konsumsi Sadar Lingkungan)' },
        { key: 'D', text: 'Tujuan 16 (Desa Damai Berkeadilan) dan Tujuan 17 (Kemitraan)' },
      ],
      correctAnswer: 'A',
      explanation:
        'Penanganan stunting, gizi balita, dan kesehatan ibu hamil (posyandu/PMT) berkontribusi langsung pada SDGs Desa Tujuan 2 (Desa Tanpa Kelaparan/Gizi) dan Tujuan 3 (Desa Sehat dan Sejahtera).',
    },
    {
      id: 15,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Ketahanan Pangan',
      question:
        'Sesuai kebijakan prioritas penggunaan Dana Desa, alokasi untuk program ketahanan pangan dan hewani di desa minimal sebesar...',
      options: [
        { key: 'A', text: '5% dari pagu Dana Desa' },
        { key: 'B', text: '10% dari pagu Dana Desa' },
        { key: 'C', text: '20% dari pagu Dana Desa' },
        { key: 'D', text: '35% dari pagu Dana Desa' },
      ],
      correctAnswer: 'C',
      explanation:
        'Pemerintah menetapkan kebijakan earmarking/alokasi program ketahanan pangan dan hewani paling sedikit 20% dari pagu Dana Desa untuk menjaga ketersediaan dan kemandirian pangan desa.',
    },

    // --- EKONOMI DESA & BUMDES (16-20) ---
    {
      id: 16,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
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
        'Sesuai Pasal 8 PP No. 11 Tahun 2021, BUM Desa/BUMDesma memperoleh status badan hukum pada saat diterbitkannya sertifikat pendaftaran secara elektronik dari Menteri yang menyelenggarakan urusan pemerintahan di bidang hukum dan HAM (Kemenkumham).',
    },
    {
      id: 17,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Organisasi BUMDes',
      question:
        'Dalam struktur organisasi BUM Desa menurut PP Nomor 11 Tahun 2021, siapa yang menjadi pemegang kekuasaan tertinggi?',
      options: [
        { key: 'A', text: 'Kepala Desa selaku Penasihat' },
        { key: 'B', text: 'Direktur selaku Pelaksana Operasional' },
        { key: 'C', text: 'Musyawarah Desa (Musdes)' },
        { key: 'D', text: 'Dewan Pengawas BUM Desa' },
      ],
      correctAnswer: 'C',
      explanation:
        'Musyawarah Desa (atau Musyawarah Antar Desa untuk BUMDesma) adalah pemegang kekuasaan tertinggi dalam organisasi BUM Desa yang menetapkan AD/ART, penyertaan modal, hingga pengangkatan/pemberhentian pengelola.',
    },
    {
      id: 18,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Jabatan Ex-Officio BUMDes',
      question:
        'Jabatan Penasihat dalam struktur organisasi BUM Desa dijabat secara ex-officio oleh...',
      options: [
        { key: 'A', text: 'Ketua BPD' },
        { key: 'B', text: 'Sekretaris Desa' },
        { key: 'C', text: 'Kepala Desa' },
        { key: 'D', text: 'Camat setempat' },
      ],
      correctAnswer: 'C',
      explanation:
        'Pasal 21 PP No. 11 Tahun 2021 menetapkan bahwa Penasihat BUM Desa dijabat secara ex-officio (karena jabatannya) oleh Kepala Desa.',
    },
    {
      id: 19,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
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
        'Pasal 73 PP No. 11 Tahun 2021 mewajibkan pengelola kegiatan Dana Bergulir Masyarakat eks-PNPM Mandiri Perdesaan dibentuk menjadi BUM Desa Bersama (BUMDesma) Lembaga Keuangan Desa (LKD).',
    },
    {
      id: 20,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Larangan Rangkap Jabatan BUMDes',
      question:
        'Seorang anggota BPD ingin mencalonkan diri menjadi Direktur (Pelaksana Operasional) BUM Desa di desanya. Bagaimana ketentuannya menurut PP 11 Tahun 2021?',
      options: [
        { key: 'A', text: 'Diperbolehkan asalkan mendapat izin lisan dari Kepala Desa' },
        { key: 'B', text: 'Tidak diperbolehkan karena anggota BPD dilarang merangkap sebagai Pelaksana Operasional maupun Pengawas BUM Desa' },
        { key: 'C', text: 'Diperbolehkan jika tidak menerima gaji dari BUM Desa' },
        { key: 'D', text: 'Diperbolehkan khusus untuk desa berstatus Tertinggal' },
      ],
      correctAnswer: 'B',
      explanation:
        'Untuk menghindari konflik kepentingan, perangkat desa, anggota BPD, dan Kepala Desa dilarang merangkap jabatan sebagai Pelaksana Operasional maupun Pengawas BUM Desa.',
    },

    // --- TUPOKSI, KODE ETIK & STUDI KASUS TPP (21-25) ---
    {
      id: 21,
      category: 'tupoksi',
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
        'PLD bertugas langsung di tingkat desa (1–4 desa), Pendamping Desa (PD) bertugas di tingkat kecamatan, sedangkan TAPM bertugas di tingkat kabupaten/kota, provinsi, dan pusat.',
    },
    {
      id: 22,
      category: 'tupoksi',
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
        'TPP dilarang keras terlibat sebagai pelaksana, pemborong, atau pemasok/suplier pengadaan barang dan jasa di desa karena menimbulkan konflik kepentingan dan melanggar kode etik profesi.',
    },
    {
      id: 23,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Peran Fasilitator',
      question:
        'Sekretaris Desa meminta Anda sebagai Pendamping Lokal Desa untuk mengambil alih sepenuhnya pembuatan laporan SPJ dan pencairan Dana Desa karena perangkat desa sedang sibuk. Sikap yang paling tepat adalah...',
      options: [
        { key: 'A', text: 'Menyetujui demi menjaga hubungan baik dengan Pemerintah Desa' },
        { key: 'B', text: 'Menolak secara santun sambil menjelaskan peran TPP sebagai fasilitator, lalu menawarkan pendampingan dan bimbingan teknis penyusunan SPJ bersama perangkat desa' },
        { key: 'C', text: 'Mengerjakannya dengan syarat diberikan honor tambahan dari APBDes' },
        { key: 'D', text: 'Langsung melaporkan Kepala Desa ke aparat penegak hukum tanpa komunikasi terlebih dahulu' },
      ],
      correctAnswer: 'B',
      explanation:
        'Peran TPP adalah fasilitator dan edukator untuk meningkatkan kapasitas (transfer of knowledge) perangkat desa, bukan menggantikan tugas pokok dan tanggung jawab administratif perangkat desa.',
    },
    {
      id: 24,
      category: 'tupoksi',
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
        'Seluruh jenjang TPP (PLD, PD, TAPM) dilarang menjadi pengurus partai politik, mencalonkan diri tanpa mengundurkan diri, atau terlibat politik praktis demi menjaga netralitas dan objektivitas pendampingan.',
    },
    {
      id: 25,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Mediasi Musyawarah Desa',
      question:
        'Saat Musyawarah Desa (Musdes) penetapan RKPDes terjadi perdebatan sengit antara dua dusun mengenai prioritas pembangunan jalan tani. Apa langkah fasilitasi terbaik yang dilakukan Pendamping Desa?',
      options: [
        { key: 'A', text: 'Memutuskan sendiri dusun mana yang lebih berhak mendapatkan proyek' },
        { key: 'B', text: 'Membubarkan Musdes dan meminta Kepala Desa menentukan secara sepihak' },
        { key: 'C', text: 'Menengahi secara netral dengan mengajak peserta mengacu pada data SDGs Desa, RPJMDes, tingkat kemendesakan, serta asas manfaat bersama untuk mencapai mufakat' },
        { key: 'D', text: 'Berpihak pada dusun yang memiliki jumlah penduduk paling sedikit tanpa melihat data' },
      ],
      correctAnswer: 'C',
      explanation:
        'Sebagai mediator dan fasilitator, TPP harus netral dan mengarahkan pengambilan keputusan berbasis data objektif (SDGs Desa, RPJMDes, skala prioritas) agar Musdes menghasilkan mufakat yang adil dan partisipatif.',
    },
  ],
};
