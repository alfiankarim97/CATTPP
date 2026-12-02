import { RegulationItem } from '../types/cat';

export const REGULATION_MATERIALS: RegulationItem[] = [
  {
    id: 'mat-tka-verbal',
    category: 'tka',
    title: 'TKA Verbal, Analogi, Silogisme & Penalaran Analitis (5 Opsi A–E)',
    regulationNumber: 'Klaster 1 Resmi CAT TPP • Tes Kemampuan Akademik',
    summary:
      'Sesuai tata cara resmi CAT TPP Kemendesa PDT, klaster Tes Kemampuan Akademik (TKA) menggunakan format 5 pilihan jawaban (A–E) untuk mengukur ketajaman verbal, logika deduktif, dan penalaran analitis.',
    keyPoints: [
      'Sinonim & Antonim: Perhatikan instruksi apakah yang dicari persamaan kata (=) atau lawan kata (><), dan waspadai jebakan kata serapan baku KBBI.',
      'Analogi Kata: Buat kalimat penghubung yang tepat dan searah pada pasangan kata pertama, lalu terapkan pola yang sama pada pasangan kedua.',
      'Silogisme: Jika "Semua A adalah B" dan "Sebagian C adalah A", kesimpulan sahnya "Sebagian C adalah B". Jangan menyimpulkan di luar premis.',
      'Penalaran Analitis: Gunakan singkatan urutan (misal A > B > C) untuk soal jadwal kunjungan desa, urutan proyek, atau posisi duduk.',
    ],
    examTips:
      'Pada TKA (5 opsi A–E), eliminasi 2 opsi yang paling jelas salah terlebih dahulu untuk mempercepat pengambilan keputusan dalam batas 90 menit untuk 100 soal (~54 detik/soal).',
  },
  {
    id: 'mat-tka-numerik',
    category: 'tka',
    title: 'TKA Numerik, Deret Angka, Persentase & Perbandingan (5 Opsi A–E)',
    regulationNumber: 'Klaster 1 Resmi CAT TPP • Tes Kemampuan Akademik',
    summary:
      'Menguji ketangkasan berhitung cepat, mengenali pola deret bilangan, perbandingan senilai/berbalik nilai, rata-rata, persentase anggaran, dan soal cerita logika matematika.',
    keyPoints: [
      'Deret Angka: Cek pola selisih bertingkat (+a, +b), pola perkalian/pembagian, pola Fibonacci (jumlah 2 suku sebelumnya), atau pola lompat 1–2 angka.',
      'Perbandingan Senilai (a1/b1 = a2/b2) vs Berbalik Nilai (a1 × b1 = a2 × b2, misalnya jumlah pekerja vs hari kerja proyek PKTD).',
      'Konversi Persentase Cepat: 20% = 1/5, 25% = 1/4, 12,5% = 1/8, 3% = 3/100 — sangat membantu untuk soal hitung anggaran Dana Desa.',
      'Aljabar & Kecepatan: S = v × t, rata-rata = jumlah nilai / banyak data.',
    ],
    examTips:
      'Jangan menghabiskan lebih dari 1 menit di 1 soal hitungan sulit — tandai Ragu-ragu (R) lalu lanjut ke soal lain terlebih dahulu.',
  },
  {
    id: 'mat-twk',
    category: 'twk',
    title: 'Tes Wawasan Kebangsaan: Pancasila, UUD 1945, NKRI & Bhinneka (4 Opsi A–D)',
    regulationNumber: 'Klaster 2 Resmi CAT TPP • Tes Wawasan Kebangsaan',
    summary:
      'Klaster TWK pada CAT TPP menggunakan format 4 pilihan jawaban (A–D) yang menguji pemahaman pilar kebangsaan, pasal-pasal kunci UUD 1945, sejarah perjuangan, bela negara, dan integritas.',
    keyPoints: [
      'Pasal 18B ayat (2) UUD 1945: Negara mengakui dan menghormati kesatuan masyarakat hukum adat beserta hak tradisionalnya.',
      'Pasal 33 ayat (1) UUD 1945: Perekonomian disusun sebagai usaha bersama berdasar atas asas kekeluargaan (ruh koperasi & BUMDes).',
      'Pasal 34 ayat (1) UUD 1945: Fakir miskin dan anak-anak terlantar dipelihara oleh negara (landasan program jaminan sosial/BLT Kemiskinan Ekstrem).',
      'Sila ke-4 Pancasila tercermin dalam forum Musyawarah Desa (Musdes), sedangkan Bhinneka Tunggal Ika (Kitab Sutasoma, Mpu Tantular) menuntut sikap inklusif dan anti-diskriminasi.',
    ],
    examTips:
      'Hafalkan pasal-pasal penting UUD 1945 (Pasal 1, 18, 18B, 23E, 27, 28, 31, 33, 34, 35, 36) serta hierarki peraturan perundang-undangan UU No. 12/2011.',
  },
  {
    id: 'reg-uu-keuangan',
    category: 'teknis',
    title: 'UU Desa (UU 3/2024), Pemerintahan & Keuangan Desa (4 Opsi A–D)',
    regulationNumber: 'Klaster 3 Resmi CAT TPP • Teknis Pendampingan',
    summary:
      'Landasan hukum utama pemerintahan, kewenangan, kelembagaan, dan siklus pengelolaan keuangan desa sesuai UU No. 6/2014 jo. UU No. 3/2024 dan Permendagri No. 20/2018.',
    keyPoints: [
      'Masa jabatan Kepala Desa menurut UU No. 3/2024: 8 tahun per periode, maksimal 2 kali masa jabatan, plus tunjangan purnatugas 1 kali di akhir masa jabatan (Kades, BPD, Perangkat Desa).',
      'Asas Rekognisi (pengakuan hak asal-usul) & Subsidiaritas (kewenangan berskala lokal dan pengambilan keputusan secara lokal).',
      'PKPKD = Kepala Desa, Koordinator PPKD = Sekretaris Desa, Pelaksana Fungsi Kebendaharaan = Kaur Keuangan.',
      'RKPDes disusun mulai Juli dan ditetapkan paling lambat akhir September; APBDes ditetapkan paling lambat 31 Desember; ADD minimal 10% dari Dana Perimbangan dikurangi DAK.',
    ],
    examTips:
      'Bedakan dengan cermat kewenangan asal-usul vs kewenangan lokal berskala desa, serta jadwal siklus RPJMDes, RKPDes, APBDes, dan LKPPD.',
  },
  {
    id: 'reg-sdgs-bumdes',
    category: 'teknis',
    title: 'Prioritas Dana Desa, SDGs Desa, BUMDes & Tupoksi TPP (4 Opsi A–D)',
    regulationNumber: 'Klaster 3 Resmi CAT TPP • Teknis Pendampingan',
    summary:
      'Mencakup Permendesa Prioritas Dana Desa, 18 Goals SDGs Desa, Indeks Desa/IDM, PP No. 11/2021 tentang BUMDes/BUMDesma, serta Kepmen Desa PDT No. 294/2025 & Kode Etik TPP.',
    keyPoints: [
      'SDGs Desa memiliki 18 tujuan, dengan Tujuan ke-18 khas Indonesia: "Kelembagaan Desa Dinamis dan Budaya Desa Adaptif".',
      'Earmarking Dana Desa: Ketahanan pangan & hewani minimal 20%, Operasional Pemdes maksimal 3%, PKTD upah pekerja lokal minimal 50%, BLT Kemiskinan Ekstrem ditetapkan via Musdesus.',
      'PP 11/2021: BUMDes berbadan hukum sejak sertifikat elektronik terbit dari Kemenkumham; organ tertinggi = Musdes/MAD; Penasihat ex-officio = Kepala Desa; eks-PNPM bertransformasi menjadi BUMDesma LKD.',
      'Tupoksi & Etika TPP: PLD (desa), PD (kecamatan), TAPM (kab/prov/pusat). Peran utama = fasilitator, edukator, mediator (BUKAN eksekutor/kontraktor). Wajib netral politik dan melapor rutin via DRP.',
    ],
    examTips:
      'Pada soal studi kasus pendampingan, selalu pilih opsi yang partisipatif, transparan, berbasis data SDGs/IDM, mengedepankan Musdes, dan menjaga netralitas TPP.',
  },
];
