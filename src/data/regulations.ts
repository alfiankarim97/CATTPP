import { RegulationItem } from '../types/cat';

export const REGULATION_MATERIALS: RegulationItem[] = [
  {
    id: 'mat-twk',
    category: 'twk',
    title: 'Tes Wawasan Kebangsaan (Pancasila, UUD 1945, NKRI & Bhinneka Tunggal Ika)',
    regulationNumber: 'Klaster TKA • 4 Pilar Kebangsaan',
    summary:
      'Menguji pengamalan nilai Pancasila, pemahaman batang tubuh UUD 1945 (termasuk pasal otonomi daerah & desa), sistem ketatanegaraan Indonesia, serta sikap nasionalisme dan integritas sebagai pelayan masyarakat desa.',
    keyPoints: [
      'Pasal 18B ayat (2) UUD 1945: Negara mengakui dan menghormati kesatuan-kesatuan masyarakat hukum adat beserta hak-hak tradisionalnya sepanjang masih hidup dan sesuai dengan perkembangan masyarakat dan prinsip NKRI.',
      'Pasal 33 UUD 1945: Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan — menjadi ruh ekonomi kerakyatan dan BUM Desa.',
      'Pengamalan Sila ke-4 Pancasila (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) tercermin langsung dalam forum Musyawarah Desa (Musdes).',
      'Bhinneka Tunggal Ika menuntut pendamping desa menjaga inklusivitas, toleransi, dan keadilan bagi seluruh warga tanpa memandang suku, agama, ras, maupun golongan.',
    ],
    examTips:
      'Pahami hubungan pasal UUD 1945 (Pasal 18, 18B, 27, 28, 31, 33, 34) dengan praktik kehidupan berbangsa serta bedakan pengamalan tiap sila Pancasila.',
  },
  {
    id: 'mat-tka-verbal',
    category: 'tka_verbal',
    title: 'TKA Verbal, Analogi, Silogisme & Penalaran Analitis',
    regulationNumber: 'Klaster TKA • Penalaran Verbal & Logika',
    summary:
      'Menguji ketajaman kosakata (sinonim & antonim), pola hubungan kata (analogi), penarikan kesimpulan sah dari premis (silogisme), dan pemecahan masalah urutan/jadwal (penalaran analitis).',
    keyPoints: [
      'Sinonim & Antonim: Hati-hati terhadap jebakan makna! Baca instruksi apakah yang diminta persamaan kata (=) atau lawan kata (><).',
      'Analogi Kata: Buat kalimat penghubung yang tepat dan searah antara pasangan kata pertama, lalu terapkan hubungan yang sama pada pasangan kata kedua.',
      'Silogisme: Jika "Semua A adalah B" dan "Sebagian C adalah A", maka kesimpulan sahnya adalah "Sebagian C adalah B". Jangan pernah menyimpulkan sesuatu di luar premis.',
      'Penalaran Analitis: Gunakan coretan singkatan urutan (misal A > B > C) untuk soal perbandingan tinggi, jadwal rapat desa, atau posisi duduk.',
    ],
    examTips:
      'Pada soal silogisme, cari kata kunci kuantifikasi ("Semua", "Sebagian", "Tidak ada"). Jika ada premis "Sebagian", kesimpulan PASTI bersifat "Sebagian".',
  },
  {
    id: 'mat-tka-numerik',
    category: 'tka_numerik',
    title: 'TKA Numerik, Deret Angka, Persentase & Perbandingan Kuantitatif',
    regulationNumber: 'Klaster TKA • Kemampuan Kuantitatif',
    summary:
      'Menguji ketangkasan berhitung cepat, mengenali pola deret bilangan, perbandingan senilai dan berbalik nilai, persentase anggaran/diskon, serta soal cerita matematika terapan.',
    keyPoints: [
      'Deret Angka: Cek pola selisih bertingkat (+a, +b), pola perkalian/pembagian, pola Fibonacci (penjumlahan 2 suku sebelumnya), atau pola lompat 1–2 angka.',
      'Perbandingan Senilai (a1/b1 = a2/b2): Semakin banyak bahan, semakin besar biaya. Perbandingan Berbalik Nilai (a1 × b1 = a2 × b2): Semakin banyak pekerja, semakin cepat waktu selesai.',
      'Trik Persentase: 20% = 1/5, 25% = 1/4, 12,5% = 1/8, 33,3% = 1/3 — sangat berguna untuk hitung cepat anggaran Dana Desa (misal 20% ketahanan pangan, 3% operasional, 50% PKTD).',
      'Kecepatan-Jarak-Waktu: Jarak = Kecepatan × Waktu (S = v × t).',
    ],
    examTips:
      'Jangan menghitung angka besar secara manual jika bisa disederhanakan dengan pecahan atau pendekatan angka terakhir (satuan).',
  },
  {
    id: 'reg-uu-keuangan',
    category: 'regulasi_keuangan',
    title: 'UU Desa (UU 3/2024), Pemerintahan & Pengelolaan Keuangan Desa',
    regulationNumber: 'UU No. 6/2014 jo. UU No. 3/2024 & Permendagri No. 20/2018',
    summary:
      'Landasan hukum utama pemerintahan, kewenangan, kelembagaan, dan siklus pengelolaan keuangan desa mulai dari RPJMDes, RKPDes, APBDes, penatausahaan Siskeudes, hingga pertanggungjawaban.',
    keyPoints: [
      'Masa jabatan Kepala Desa menurut UU No. 3 Tahun 2024 adalah 8 tahun per periode, maksimal 2 kali masa jabatan, serta berhak atas tunjangan purnatugas 1 kali di akhir masa jabatan.',
      'Asas Rekognisi (pengakuan hak asal-usul) & Subsidiaritas (kewenangan berskala lokal dan pengambilan keputusan secara lokal).',
      'Kepala Desa = PKPKD, Sekretaris Desa = Koordinator PPKD, Kaur Keuangan = Pelaksana Fungsi Kebendaharaan.',
      'RKPDes disusun mulai Juli dan ditetapkan paling lambat akhir September; APBDes ditetapkan paling lambat 31 Desember tahun anggaran sebelumnya.',
      'Alokasi Dana Desa (ADD) minimal 10% dari Dana Perimbangan dikurangi DAK; PKTD memprioritaskan tenaga kerja lokal dengan upah minimal 50% dari nilai kegiatan.',
    ],
    examTips:
      'Hafalkan tanggal-tanggal krusial (Juli–September RKPDes, 31 Desember APBDes, Minggu ke-2 Juli laporan semester I) dan angka persentase wajib.',
  },
  {
    id: 'reg-sdgs-bumdes',
    category: 'pemberdayaan_bumdes',
    title: 'Prioritas Dana Desa, 18 Goals SDGs Desa & BUMDes/BUMDesma',
    regulationNumber: 'Permendesa Prioritas Dana Desa & PP No. 11 Tahun 2021',
    summary:
      'Kebijakan penggunaan Dana Desa untuk pengentasan kemiskinan ekstrem, stunting, ketahanan pangan, SDGs Desa, IDM, serta penguatan badan hukum dan tata kelola BUM Desa / BUMDesma.',
    keyPoints: [
      'SDGs Desa memiliki 18 tujuan, dengan Tujuan ke-18 khas Indonesia: "Kelembagaan Desa Dinamis dan Budaya Desa Adaptif".',
      'Earmarking Dana Desa: Ketahanan pangan & hewani minimal 20%, Operasional Pemdes maksimal 3%, serta BLT Kemiskinan Ekstrem ditetapkan via Musdesus.',
      'IDM membagi status desa menjadi 5 strata (Sangat Tertinggal, Tertinggal, Berkembang, Maju, Mandiri) dari 3 indeks: IKS, IKE, dan IKL.',
      'PP 11/2021: BUMDes berbadan hukum sejak sertifikat pendaftaran elektronik terbit dari Kemenkumham; organ tertinggi = Musdes/MAD; Penasihat ex-officio = Kepala Desa; UPK eks-PNPM wajib bertransformasi menjadi BUMDesma LKD.',
    ],
    examTips:
      'Kuasai pemetaan studi kasus ke nomor SDGs Desa dan larangan rangkap jabatan di BUMDes (Kades, Perangkat Desa, BPD dilarang menjadi Direktur/Pengawas).',
  },
  {
    id: 'reg-tupoksi-tpp',
    category: 'tupoksi_etika',
    title: 'Tupoksi, Jenjang & Kode Etik Tenaga Pendamping Profesional',
    regulationNumber: 'Permendesa PDTT No. 18 & 19 Tahun 2019 jo. Permendesa No. 4/2023',
    summary:
      'Kedudukan berjenjang TPP (PLD di desa, PD di kecamatan, TAPM di kabupaten/provinsi/pusat), peran fasilitator pemberdayaan, pelaporan DRP, serta kode etik dan larangan profesi.',
    keyPoints: [
      'Peran TPP adalah fasilitator, edukator, mediator, dan advokat pemberdayaan — BUKAN eksekutor proyek, bendahara, atau pembuat keputusan menggantikan Musdes.',
      'TPP dilarang keras merangkap jabatan sebagai Perangkat Desa, BPD, pengurus partai politik, ASN/TNI/Polri, atau pemborong/suplier proyek desa.',
      'Pelaporan aktivitas harian dilakukan via Daily Report Pendamping (DRP) yang menjadi dasar Evaluasi Kinerja (Evkin).',
      'Dalam konflik/dugaan penyimpangan, TPP bersikap netral, mengedepankan klarifikasi berbasis dokumen (RAB/APBDes), dialog Musdes, dan pelaporan berjenjang.',
    ],
    examTips:
      'Pada soal studi kasus sikap, selalu pilih jawaban yang partisipatif, netral, transparan, taat regulasi, dan mendorong kemandirian desa.',
  },
];
