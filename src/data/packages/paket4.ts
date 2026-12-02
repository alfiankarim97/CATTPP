import { TryoutPackage } from '../../types/cat';

export const PAKET_4: TryoutPackage = {
  id: 'paket-4',
  shortCode: 'PKT4',
  title: 'Paket 4: Aset Desa, BUMDesma & Analisis Lapangan',
  badge: 'Standar Resmi TPP',
  description:
    'Latihan komprehensif seputar pengelolaan aset desa, transformasi BUMDesma LKD, evaluasi IDM/Indeks Desa, dan pemecahan masalah kompleks di lapangan.',
  durationMinutes: 30,
  theme: 'standard',
  questions: [
    // --- REGULASI & PEMERINTAHAN DESA (1-5) ---
    {
      id: 1,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Pengelolaan Aset Desa',
      question:
        'Berdasarkan Permendagri Nomor 1 Tahun 2016 tentang Pengelolaan Aset Desa, aset desa berupa tanah kas desa tidak diperbolehkan untuk...',
      options: [
        { key: 'A', text: 'Disewakan untuk meningkatkan Pendapatan Asli Desa sesuai Perdes' },
        { key: 'B', text: 'Dijual atau dipindahtangankan secara bebas kepada pihak swasta untuk kepentingan komersial pribadi tanpa ketentuan peraturan perundang-undangan' },
        { key: 'C', text: 'Dikelola melalui kerja sama pemanfaatan dengan BUM Desa' },
        { key: 'D', text: 'Digunakan untuk pembangunan fasilitas umum desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Aset desa berupa tanah desa pada prinsipnya dilarang dilepaskan hak kepemilikannya kecuali untuk kepentingan umum sesuai ketentuan perundang-undangan dan melalui izin tertulis Gubernur/Bupati.',
    },
    {
      id: 2,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Desa Adat',
      question:
        'Dalam UU Desa, negara mengakui dua jenis desa di Indonesia, yaitu...',
      options: [
        { key: 'A', text: 'Desa Kota dan Desa Pesisir' },
        { key: 'B', text: 'Desa dan Desa Adat' },
        { key: 'C', text: 'Desa Swadaya dan Kelurahan' },
        { key: 'D', text: 'Desa Otonom dan Desa Administratif' },
      ],
      correctAnswer: 'B',
      explanation:
        'UU No. 6 Tahun 2014 jo. UU No. 3 Tahun 2024 mengakui keberadaan Desa dan Desa Adat sebagai kesatuan masyarakat hukum yang memiliki batas wilayah dan berwenang mengatur urusan pemerintahan serta kepentingan masyarakat setempat.',
    },
    {
      id: 3,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Hak Masyarakat Desa',
      question:
        'Menurut Pasal 68 UU Desa, berikut ini merupakan hak masyarakat Desa, KECUALI...',
      options: [
        { key: 'A', text: 'Meminta dan mendapatkan informasi dari Pemerintah Desa serta mengawasi kegiatan penyelenggaraan Pemerintahan Desa' },
        { key: 'B', text: 'Memperoleh pelayanan yang sama dan adil' },
        { key: 'C', text: 'Menyampaikan aspirasi, saran, dan pendapat lisan atau tertulis secara bertanggung jawab' },
        { key: 'D', text: 'Mencairkan langsung Dana Desa dari rekening kas desa tanpa melalui mekanisme APBDes' },
      ],
      correctAnswer: 'D',
      explanation:
        'Masyarakat berhak atas informasi, pelayanan adil, partisipasi, dan pengawasan, namun pencairan anggaran desa hanya dapat dilakukan secara sah melalui mekanisme APBDes oleh Pemerintah Desa.',
    },
    {
      id: 4,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Pembentukan Desa Baru',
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
        'Sesuai UU Desa Pasal 14, Desa Persiapan merupakan bagian dari wilayah desa induk yang dapat ditingkatkan statusnya menjadi Desa dalam jangka waktu 1 sampai 3 tahun berdasarkan hasil evaluasi.',
    },
    {
      id: 5,
      category: 'regulasi',
      categoryName: 'Regulasi & Pemerintahan Desa',
      subtopic: 'Kewajiban Kepala Desa',
      question:
        'Kepala Desa wajib menjalin koordinasi dengan seluruh pemangku kepentingan di desa dan dilarang keras melakukan hal berikut, yaitu...',
      options: [
        { key: 'A', text: 'Membina ketenteraman dan ketertiban masyarakat desa' },
        { key: 'B', text: 'Menjadi pengurus partai politik atau merugikan kepentingan umum' },
        { key: 'C', text: 'Melaksanakan prinsip tata pemerintahan desa yang akuntabel' },
        { key: 'D', text: 'Mengembangkan kehidupan demokrasi dan berkeadilan gender' },
      ],
      correctAnswer: 'B',
      explanation:
        'Pasal 29 UU Desa secara tegas melarang Kepala Desa menjadi pengurus partai politik, merugikan kepentingan umum, menyalahgunakan wewenang, serta melakukan KKN.',
    },

    // --- PERENCANAAN & KEUANGAN DESA (6-10) ---
    {
      id: 6,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Musyawarah Perencanaan Pembangunan Desa',
      question:
        'Forum musyawarah antara BPD, Pemerintah Desa, dan unsur masyarakat yang diselenggarakan oleh Pemerintah Desa untuk menetapkan prioritas, program, kegiatan, dan kebutuhan pembangunan desa yang didanai APBDes disebut...',
      options: [
        { key: 'A', text: 'Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes)' },
        { key: 'B', text: 'Rapat Koordinasi Kecamatan' },
        { key: 'C', text: 'Rapat Umum Pemegang Saham' },
        { key: 'D', text: 'Sidang Paripurna Kabupaten' },
      ],
      correctAnswer: 'A',
      explanation:
        'Musrenbangdes diselenggarakan oleh Pemerintah Desa untuk membahas dan menyepakati rancangan RPJMDes atau RKPDes yang sebelumnya telah digali melalui Musdes perencanaan.',
    },
    {
      id: 7,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
        'Sesuai Permendagri No. 20 Tahun 2018 Pasal 40, Perubahan APBDes hanya dapat dilakukan 1 kali dalam 1 tahun anggaran, kecuali dalam keadaan luar biasa (force majeure/bencana/kebijakan mendesak pemerintah).',
    },
    {
      id: 8,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
        'Kaur Keuangan memiliki kewajiban memungut/memotong pajak (PPN/PPh) sesuai ketentuan perpajakan atas pengeluaran belanja desa dan menyetorkannya ke kas negara.',
    },
    {
      id: 9,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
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
        'Berdasarkan Permendagri No. 20 Tahun 2018 Pasal 68, Kepala Desa menyampaikan laporan pelaksanaan APBDes semester pertama kepada Bupati/Wali Kota melalui Camat paling lambat minggu kedua bulan Juli tahun berjalan.',
    },
    {
      id: 10,
      category: 'keuangan',
      categoryName: 'Perencanaan & Keuangan Desa',
      subtopic: 'Pendapatan Asli Desa',
      question:
        'Manakah di bawah ini yang termasuk dalam kelompok Pendapatan Asli Desa (PADes)?',
      options: [
        { key: 'A', text: 'Dana Desa dari APBN' },
        { key: 'B', text: 'Alokasi Dana Desa (ADD) dari APBD Kabupaten' },
        { key: 'C', text: 'Hasil usaha BUMDes, hasil pengelolaan tanah kas desa, swadaya, partisipasi, dan gotong royong' },
        { key: 'D', text: 'Bagi hasil pajak daerah dan retribusi daerah kabupaten' },
      ],
      correctAnswer: 'C',
      explanation:
        'PADes terdiri dari hasil usaha (seperti bagi hasil BUMDes), hasil aset (tanah kas desa/pasar desa), swadaya/partisipasi/gotong royong, dan lain-lain PADes yang sah.',
    },

    // --- PRIORITAS DANA DESA, SDGS & PEMBERDAYAAN (11-15) ---
    {
      id: 11,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Pemutakhiran Data IDM',
      question:
        'Mengapa pemutakhiran data Indeks Desa Membangun (IDM) / Indeks Desa sangat penting dilakukan secara akurat setiap tahun?',
      options: [
        { key: 'A', text: 'Hanya sebagai syarat formalitas agar desa mendapat piala lomba desa' },
        { key: 'B', text: 'Menjadi dasar penetapan status kemandirian desa, rekomendasi kebijakan/program pembangunan berbasis data, serta pertimbangan alokasi afirmasi/kinerja Dana Desa' },
        { key: 'C', text: 'Untuk menentukan besaran gaji Pendamping Desa secara langsung' },
        { key: 'D', text: 'Untuk menghapus kewajiban desa menyusun RKPDes' },
      ],
      correctAnswer: 'B',
      explanation:
        'Data IDM/Indeks Desa yang akurat memetakan celah pembangunan (sosial, ekonomi, ekologi), menjadi bahan intervensi RKPDes, dan berpengaruh pada kebijakan alokasi kinerja/afirmasi Dana Desa.',
    },
    {
      id: 12,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Ketahanan Pangan Hewani & Nabati',
      question:
        'Contoh kegiatan ketahanan pangan dan hewani yang tepat dan berkelanjutan menggunakan Dana Desa adalah...',
      options: [
        { key: 'A', text: 'Membagikan beras instan sekali habis kepada seluruh perangkat desa' },
        { key: 'B', text: 'Pembangunan jalan usaha tani, lumbung pangan desa, pengadaan bibit unggul/ternak dikelola kelompok tani atau BUMDes, serta irigasi pertanian' },
        { key: 'C', text: 'Mengadakan pesta makan bersama di balai desa setiap bulan' },
        { key: 'D', text: 'Membeli kulkas pribadi untuk rumah Kepala Dusun' },
      ],
      correctAnswer: 'B',
      explanation:
        'Program ketahanan pangan dan hewani diarahkan pada penguatan produksi, infrastruktur pendukung (jalan usaha tani, irigasi, lumbung pangan), serta budidaya berkelanjutan berbasis potensi lokal.',
    },
    {
      id: 13,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'SDGs Desa Tujuan 5',
      question:
        'Pelatihan kewirausahaan bagi perempuan kepala keluarga (PEKKA) dan peningkatan keterwakilan perempuan di BPD serta tim penyusun RKPDes secara langsung mendukung SDGs Desa nomor...',
      options: [
        { key: 'A', text: 'Tujuan 3 (Desa Sehat dan Sejahtera)' },
        { key: 'B', text: 'Tujuan 5 (Keterlibatan Perempuan Desa)' },
        { key: 'C', text: 'Tujuan 10 (Desa Tanpa Kesenjangan Wilayah)' },
        { key: 'D', text: 'Tujuan 15 (Desa Peduli Lingkungan Darat)' },
      ],
      correctAnswer: 'B',
      explanation:
        'SDGs Desa Tujuan ke-5 adalah "Keterlibatan Perempuan Desa", yang mendorong kesetaraan akses ekonomi, partisipasi pengambilan keputusan, serta perlindungan perempuan di desa.',
    },
    {
      id: 14,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
      subtopic: 'Desa Cerdas (Smart Village)',
      question:
        'Pemanfaatan ruang komunitas digital desa, literasi internet sehat, dan layanan administrasi desa berbasis daring termasuk dalam penguatan...',
      options: [
        { key: 'A', text: 'Desa Cerdas (Smart Village) dan Transformasi Digital Desa' },
        { key: 'B', text: 'Penghapusan lembaga adat desa' },
        { key: 'C', text: 'Privatisasi aset desa' },
        { key: 'D', text: 'Sentralisasi layanan ke ibu kota provinsi' },
      ],
      correctAnswer: 'A',
      explanation:
        'Program Desa Cerdas (Smart Village) Kemendesa PDT mendorong transformasi digital untuk pelayanan publik, literasi digital warga, pemasaran produk lokal, dan tata kelola berbasis data.',
    },
    {
      id: 15,
      category: 'prioritas',
      categoryName: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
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
        'Rembuk Stunting Desa dilaksanakan sebelum penyusunan RKPDes agar rekomendasi intervensi spesifik dan sensitif dari KPM, bidan desa, dan kader posyandu masuk ke dalam dokumen RKPDes dan APBDes.',
    },

    // --- EKONOMI DESA & BUMDES (16-20) ---
    {
      id: 16,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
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
        'Dalam konteks transformasi Dana Bergulir Masyarakat eks-PNPM MPd, BUMDesma LKD berarti BUM Desa Bersama Lembaga Keuangan Desa.',
    },
    {
      id: 17,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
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
        'Penyertaan modal Desa pada BUM Desa merupakan kekayaan Desa yang dipisahkan, sehingga pembukuan, neraca, dan laporan rugi-laba BUM Desa dikelola secara profesional terpisah dari kas operasional Pemdes.',
    },
    {
      id: 18,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Peran Penasihat BUMDes',
      question:
        'Manakah yang termasuk wewenang Penasihat (Kepala Desa) dalam tata kelola BUM Desa?',
      options: [
        { key: 'A', text: 'Mengambil uang kas BUM Desa sewaktu-waktu tanpa prosedur' },
        { key: 'B', text: 'Memberikan nasihat kepada Pelaksana Operasional, meminta penjelasan atas pengelolaan usaha, dan melindungi usaha BUM Desa dari hal yang merugikan' },
        { key: 'C', text: 'Menandatangani seluruh kuitansi belanja harian menggantikan Direktur' },
        { key: 'D', text: 'Membubarkan BUM Desa secara sepihak tanpa Musyawarah Desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'Penasihat bertugas memberi nasihat, meminta penjelasan/laporan, serta menjaga agar BUM Desa berjalan sesuai AD/ART dan keputusan Musdes, tanpa mencampuri teknis transaksi harian secara sepihak.',
    },
    {
      id: 19,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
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
        'Desa wisata berbasis masyarakat (community-based tourism) melibatkan Pokdarwis, homestay warga, dan UMKM lokal sehingga multiplier effect ekonomi dirasakan langsung oleh masyarakat desa.',
    },
    {
      id: 20,
      category: 'bumdes',
      categoryName: 'Ekonomi Desa & BUMDes/BUMDesma',
      subtopic: 'Pembubaran / Penghentian BUMDes',
      question:
        'Penghentian kegiatan usaha BUM Desa karena kerugian terus-menerus atau pailit hanya dapat diputuskan melalui...',
      options: [
        { key: 'A', text: 'Keputusan sepihak Direktur BUM Desa' },
        { key: 'B', text: 'Musyawarah Desa (atau Musyawarah Antar Desa untuk BUMDesma) berdasarkan hasil audit' },
        { key: 'C', text: 'Surat pernyataan Pendamping Desa' },
        { key: 'D', text: 'Pengumuman di grup pesan singkat warga' },
      ],
      correctAnswer: 'B',
      explanation:
        'Sesuai PP 11/2021, penghentian kegiatan usaha atau restrukturisasi BUM Desa akibat kerugian/pailit wajib melalui pemeriksaan/audit dan diputuskan oleh organ tertinggi, yakni Musdes/MAD.',
    },

    // --- TUPOKSI, KODE ETIK & STUDI KASUS TPP (21-25) ---
    {
      id: 21,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Pendampingan KPMD',
      question:
        'Kader Pemberdayaan Masyarakat Desa (KPMD) merupakan mitra kerja penting bagi Pendamping Lokal Desa (PLD). Siapakah KPMD itu?',
      options: [
        { key: 'A', text: 'Pegawai kontrak Kementerian Desa yang digaji APBN' },
        { key: 'B', text: 'Warga desa yang dipilih melalui Musdes untuk membantu menumbuhkan dan mengembangkan gerakan swadaya serta partisipasi masyarakat desa' },
        { key: 'C', text: 'Aparat keamanan desa yang ditunjuk kecamatan' },
        { key: 'D', text: 'Perwakilan kontraktor yang bekerja di desa' },
      ],
      correctAnswer: 'B',
      explanation:
        'KPMD adalah kader lokal dari masyarakat desa sendiri yang menjadi penggerak partisipasi warga dan mitra strategis PLD dalam memfasilitasi pembangunan desa.',
    },
    {
      id: 22,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Manajemen Waktu & Wilayah',
      question:
        'Sebagai PLD yang mendampingi 3 desa dengan jarak tempuh berjauhan, salah satu desa selalu lambat menyerahkan data IDM dan RKPDes. Strategi pendampingan paling efektif adalah...',
      options: [
        { key: 'A', text: 'Mengabaikan desa yang lambat dan fokus hanya pada 2 desa yang aktif' },
        { key: 'B', text: 'Menyusun jadwal kunjungan prioritas, mengidentifikasi akar kendala (misal kapasitas operator), dan melakukan pendampingan intensif bersama PD/Sekdes setempat' },
        { key: 'C', text: 'Mengisi data IDM desa tersebut dengan angka perkiraan sendiri tanpa ke lapangan' },
        { key: 'D', text: 'Meminta mutasi ke kabupaten lain segera' },
      ],
      correctAnswer: 'B',
      explanation:
        'TPP wajib mendampingi seluruh desa binaan secara adil dengan pendekatan pemecahan masalah (problem solving), pemetaan kendala kapasitas, dan pendampingan intensif yang terukur.',
    },
    {
      id: 23,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Integritas Data',
      question:
        'Seorang oknum perangkat desa meminta Anda "menaikkan" skor beberapa indikator IDM secara fiktif agar desa segera berstatus Desa Mandiri. Sikap profesional Anda sebagai TPP adalah...',
      options: [
        { key: 'A', text: 'Menyetujui agar desa cepat mendapat penghargaan' },
        { key: 'B', text: 'Menolak dengan tegas dan menjelaskan bahwa manipulasi data melanggar integritas serta merugikan desa sendiri dalam perencanaan pembangunan berbasis data faktual' },
        { key: 'C', text: 'Menyerahkan akun pendamping Anda kepada perangkat desa agar mereka mengisi sendiri' },
        { key: 'D', text: 'Menyetujui sebagian indikator saja agar tidak terlalu mencolok' },
      ],
      correctAnswer: 'B',
      explanation:
        'Integritas dan validitas data adalah prinsip mutlak TPP. Manipulasi data IDM/SDGs akan menyesatkan intervensi kebijakan dan melanggar kode etik profesi.',
    },
    {
      id: 24,
      category: 'tupoksi',
      categoryName: 'Tupoksi, Kode Etik & Studi Kasus TPP',
      subtopic: 'Sikap Inklusif di Lapangan',
      question:
        'Saat memfasilitasi penggalian gagasan di dusun terpencil, sekelompok warga lanjut usia dan penyandang disabilitas terlihat pasif dan enggan berbicara. Apa yang sebaiknya dilakukan pendamping?',
      options: [
        { key: 'A', text: 'Menganggap mereka setuju dengan usulan tokoh yang paling vokal' },
        { key: 'B', text: 'Menciptakan suasana ramah, membuka sesi khusus atau menggunakan metode fasilitasi sederhana (seperti diskusi kelompok kecil/kartu gagasan) agar aspirasi mereka terdengar' },
        { key: 'C', text: 'Meminta mereka pulang lebih awal agar rapat cepat selesai' },
        { key: 'D', text: 'Mencatat usulan sendiri atas nama mereka tanpa konfirmasi' },
      ],
      correctAnswer: 'B',
      explanation:
        'Fasilitator pemberdayaan harus peka terhadap relasi kuasa di forum dan menggunakan teknik fasilitasi partisipatif (PRA/diskusi kelompok kecil) agar kelompok rentan dapat menyuarakan kebutuhannya.',
    },
    {
      id: 25,
      category: 'tupoksi',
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
        'Kontrak TPP bersifat tahunan dan perpanjangannya dievaluasi melalui Evaluasi Kinerja (Evkin) objektif oleh BPSDM PMPD Kemendesa PDT berdasarkan kinerja lapangan, DRP, dan kepatuhan kode etik.',
    },
  ],
};
