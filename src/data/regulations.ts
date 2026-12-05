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
      'Sinonim & Antonim: Kuasai kosakata baku KBBI dan istilah tata kelola (akuntabel, kolaborasi, konvergensi, swakelola, revitalisasi, rekognisi, advokasi, verifikasi, konsolidasi, disparitas, afirmasi, inklusif, transparan, stagnan, partisipatif).',
      'Analogi Kata: Buat kalimat penghubung yang tepat dan searah pada pasangan kata pertama (misal wilayah:pemimpin, organ:fungsi, bahan:produk, masalah:indikator), lalu terapkan pola yang sama.',
      'Silogisme: Kuasai kaidah Modus Ponens (P→Q, P ⊢ Q), Modus Tollens (P→Q, ~Q ⊢ ~P), Silogisme Hipotetis (P→Q, Q→R ⊢ P→R), dan aturan kuantor ("Semua A adalah B" + "Sebagian C adalah A" ⊢ "Sebagian C adalah B").',
      'Penalaran Analitis: Gunakan notasi urutan (<, >, =) atau tabel mini untuk soal jadwal kunjungan desa, urutan proyek triwulan, posisi duduk melingkar/berjajar, dan perbandingan jarak/harga.',
    ],
    examTips:
      'Pada TKA (5 opsi A–E), eliminasi 2 opsi yang paling jelas salah terlebih dahulu dan jangan pernah menyimpulkan di luar premis pada soal silogisme.',
  },
  {
    id: 'mat-tka-numerik',
    category: 'tka',
    title: 'TKA Numerik, Deret Angka, Persentase & Perbandingan (5 Opsi A–E)',
    regulationNumber: 'Klaster 1 Resmi CAT TPP • Tes Kemampuan Akademik',
    summary:
      'Menguji ketangkasan berhitung cepat, mengenali pola deret bilangan, perbandingan senilai/berbalik nilai, rata-rata, persentase anggaran, aljabar linear, dan soal cerita terapan.',
    keyPoints: [
      'Deret Angka: Kenali 5 pola utama—aritmatika selisih tetap, selisih bertingkat (+3,+5,+7 atau +3,+6,+9), geometri (×/÷), Fibonacci (jumlah 2 suku sebelumnya), dan pola bergantian/lompat (×2, −2).',
      'Perbandingan Senilai (a1/b1 = a2/b2) untuk bahan vs panjang proyek; Perbandingan Berbalik Nilai (a1 × b1 = a2 × b2) untuk jumlah pekerja PKTD vs lama hari kerja.',
      'Hitung Cepat & Persentase: Gunakan pecahan istimewa (20%=1/5, 25%=1/4, 50%=1/2, 75%=3/4, 3%=3/100) serta sifat distributif a×b − a×c = a×(b−c).',
      'Soal Cerita Terapan: Rumus kecepatan (S = v×t), rata-rata & rata-rata gabungan, persentase kenaikan/penurunan terhadap nilai awal, HOK PKTD, bagi hasil BUMDes, dan sistem persamaan 2 variabel (a+b=S, a−b=D).',
    ],
    examTips:
      'Target waktu rata-rata 54 detik per soal. Jika hitungan terasa panjang, tandai Ragu-ragu (R) dan kerjakan setelah soal regulasi selesai.',
  },
  {
    id: 'mat-twk-pancasila',
    category: 'twk',
    title: 'TWK Bagian 1: Pancasila, Bhinneka Tunggal Ika, Sejarah & Bahasa Baku (4 Opsi A–D)',
    regulationNumber: 'Klaster 2 Resmi CAT TPP • Tes Wawasan Kebangsaan',
    summary:
      'Menguji pengamalan nilai-nilai 5 sila Pancasila, lambang Garuda Pancasila, sejarah pergerakan nasional & kemerdekaan, wawasan kebangsaan, serta kaidah EYD V / KBBI.',
    keyPoints: [
      '5 Sila & Lambang: Bintang (Sila 1), Rantai Emas (Sila 2), Pohon Beringin (Sila 3), Kepala Banteng / Musyawarah (Sila 4), Padi & Kapas / Keadilan Sosial (Sila 5). Ekasila menurut Bung Karno: Gotong Royong.',
      'Garuda Pancasila & Bhinneka: Bulu 17 sayap, 8 ekor, 19 pangkal ekor, 45 leher (17-8-1945). Bhinneka Tunggal Ika dari Kitab Sutasoma karya Mpu Tantular.',
      'Sejarah Kebangsaan: Budi Utomo (20 Mei 1908), Sumpah Pemuda Kongres Pemuda II (28 Okt 1928, ketua Sugondo Djojopuspito, W.R. Supratman), BPUPKI (dr. Radjiman), Piagam Jakarta (22 Juni 1945), Proklamasi (Jl. Pegangsaan Timur 56, diketik Sayuti Melik, bendera Ibu Fatmawati), Pengesahan UUD 45 (18 Agt 1945), KMB (27 Des 1949), KAA Bandung (1955), Deklarasi Djuanda (13 Des 1957 → UNCLOS 1982).',
      'Bahasa Indonesia Baku (EYD V): aktivitas, analisis, kualitas, praktik, risiko, sistem, metode, jadwal, ijazah, nasihat, kuitansi, pertanggungjawaban, kata depan "di desa" (dipisah) vs imbuhan "dilaksanakan" (serangkai).',
    ],
    examTips:
      'Bedakan dengan cermat tanggal-tanggal bersejarah nasional dan pahami kaitan langsung pengamalan tiap sila Pancasila dengan praktik Musdes dan pelayanan warga desa.',
  },
  {
    id: 'mat-twk-uud',
    category: 'twk',
    title: 'TWK Bagian 2: UUD 1945, NKRI, Ketatanegaraan & Integritas (4 Opsi A–D)',
    regulationNumber: 'Klaster 2 Resmi CAT TPP • Tes Wawasan Kebangsaan',
    summary:
      'Menguji penguasaan Pembukaan & pasal-pasal UUD 1945 (Amandemen 1999–2002 sebanyak 4 kali), lembaga negara, hierarki peraturan, Wawasan Nusantara, bela negara, dan anti-KKN.',
    keyPoints: [
      'Pembukaan UUD 1945 Alinea 4 memuat tujuan negara & dasar negara. Pasal 1: (1) NKRI Republik, (2) Kedaulatan rakyat menurut UUD, (3) Negara hukum. Pasal 37(5): Bentuk NKRI tidak dapat diubah.',
      'Pasal Otonomi & Desa: Pasal 18(1) Prov-Kab-Kota, Pasal 18(4) Kepala Daerah dipilih demokratis, Pasal 18A hubungan pusat-daerah, Pasal 18B(1) daerah khusus/istimewa, Pasal 18B(2) pengakuan masyarakat hukum adat & hak tradisionalnya.',
      'Lembaga Negara: MPR (DPR+DPD), DPR (RUU bersama Presiden, fungsi legislasi/anggaran/pengawasan, Hak Interpelasi/Angket/Menyatakan Pendapat), DPD (Pasal 22D), BPK (Pasal 23E), MA (Pasal 24A uji aturan di bawah UU), KY (Pasal 24B), MK (Pasal 24C uji UU terhadap UUD), KPK (pemberantasan korupsi).',
      'Hak & Kesejahteraan: Pasal 27(1-3) persamaan hukum, pekerjaan layak, bela negara; Pasal 28B(2) perlindungan anak; 28E(3) berserikat/pendapat; 28H(1) lingkungan sehat; 29(2) kebebasan beragama; 30(2) Sishankamrata; 31(4) min. 20% pendidikan; 32(1) kebudayaan; 33(1,3,4) ekonomi kekeluargaan & SDA; 34(1-3) fakir miskin, jaminan sosial, faskes; 35–36B atribut negara.',
      'Hierarki UU No. 12/2011: Pancasila sumber segala sumber hukum (Pasal 2); Urutan: UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota.',
    ],
    examTips:
      'Fokus pada perbedaan kewenangan MK vs MA, Hak Interpelasi vs Hak Angket, serta pasal-pasal UUD 1945 yang bersentuhan langsung dengan desa (18B, 27, 33, 34).',
  },
  {
    id: 'reg-uu-pemerintahan',
    category: 'teknis',
    title: 'Teknis Bagian 1: UU Desa (UU 3/2024), Kewenangan, BPD, LKD & Aset Desa',
    regulationNumber: 'Klaster 3 Resmi CAT TPP • UU No. 6/2014 jo. UU No. 3/2024 & Permendagri',
    summary:
      'Mengatur kedudukan dan jenis desa (Desa & Desa Adat), asas pengaturan, pembaruan masa jabatan & kesejahteraan dalam UU No. 3/2024, struktur perangkat desa, BPD, LKD/LAD, kerja sama antar-desa, dan pengelolaan aset desa.',
    keyPoints: [
      'Pembaruan UU No. 3/2024: Masa jabatan Kades 8 tahun × maksimal 2 periode (Pasal 39); Kades yang sudah 2 periode sebelum UU berlaku boleh maju 1 periode lagi (Pasal 118e); tunjangan purnatugas 1 kali bagi Kades, BPD, dan Perangkat Desa; dana konservasi/rehabilitasi desa kawasan hutan/suaka (Pasal 5A); mekanisme calon tunggal Pilkades (Pasal 34A).',
      'Asas & Kewenangan: Rekognisi (pengakuan hak asal-usul) & Subsidiaritas (kewenangan lokal berskala desa & pengambilan keputusan lokal). Contoh kewenangan lokal: pasar desa, tambatan perahu, embung, jalan desa.',
      'Pemerintah Desa & BPD: Unsur Perangkat Desa (Permendagri 84/2015): Sekretariat (Sekdes & maks. 3 Kaur: TU/Umum, Keuangan, Perencanaan), Pelaksana Kewilayahan (Kadus), Pelaksana Teknis (maks. 3 Kasi: Pemerintahan, Kesejahteraan, Pelayanan). Pensiun Perangkat = 60 tahun. BPD (5–9 orang gasal, wajib ada perempuan, kuorum 2/3) berfungsi membahas Perdes, menyalurkan aspirasi, mengawasi Kades (LKPPD).',
      'Regulasi, LKD & Aset Desa: Perdes diundangkan Sekdes di Lembaran Desa; Perkades & Permakades di Berita Desa. LKD (RT, RW, PKK, Karang Taruna, Posyandu, LPM) vs LAD (Lembaga Adat Desa). Aset Desa (Permendagri 1/2016): tanah kas desa wajib disertifikatkan atas nama Pemdes, dilarang dijual bebas, pemanfaatan (sewa, pinjam pakai, KSP, BGS/BSG) dicatat di Buku Inventaris Aset Desa.',
    ],
    examTips:
      'Hafalkan pembagian tugas Sekdes, Kaur, Kasi, Kadus serta perbedaan LPPD (ke Bupati via Camat), LKPPD (ke BPD), dan informasi tertulis ke masyarakat.',
  },
  {
    id: 'reg-keuangan-perencanaan',
    category: 'teknis',
    title: 'Teknis Bagian 2: Perencanaan (RPJMDes/RKPDes) & Keuangan Desa (APBDes/Siskeudes)',
    regulationNumber: 'Klaster 3 Resmi CAT TPP • Permendagri No. 20/2018 & Permendesa 21/2020',
    summary:
      'Mengatur alur perencanaan partisipatif desa dari Musdus hingga Musdes/Musrenbangdes, serta siklus pengelolaan keuangan desa (perencanaan, pelaksanaan, penatausahaan, pelaporan, pertanggungjawaban) melalui Siskeudes dan transaksi non-tunai.',
    keyPoints: [
      'Siklus Perencanaan: Musdus (penggalian gagasan) → Musdes RKPDes (diselenggarakan BPD) → Tim Penyusun RKPDes (7–11 orang, wajib ada perempuan) → Musrenbangdes (paling lambat Juni T-1) → Penetapan RKPDes (mulai Juli, maks. akhir September) & DU-RKPDes (usulan kewenangan supra-desa). RPJMDes jangka 8 tahun (menyesuaikan masa jabatan Kades 8 tahun); perubahan RPJMDes hanya jika peristiwa khusus/perubahan kebijakan mendasar.',
      'Struktur & Asas APBDes (Permendagri 20/2018): 4 Asas (Transparan, Akuntabel, Partisipatif, Tertib & Disiplin Anggaran). Pendapatan: PADes (hasil BUMDes, aset, swadaya), Transfer (DD, ADD min. 10% Dana Perimbangan−DAK, BHPRD min. 10%, Bankeu), Lain-lain. Pembiayaan: Penerimaan (SiLPA, pencairan dana cadangan) & Pengeluaran (pembentukan dana cadangan via Perdes, penyertaan modal BUMDes).',
      '5 Bidang Belanja & Proporsi: (1) Pemerintahan, (2) Pembangunan, (3) Pembinaan Kemasyarakatan, (4) Pemberdayaan Masyarakat, (5) Penanggulangan Bencana/Darurat/Mendesak (Belanja Tak Terduga). Proporsi PP 11/2019: Min. 70% belanja program vs Maks. 30% siltap/tunjangan/operasional.',
      'Pelaksanaan, Penatausahaan & Pelaporan: Semua transaksi lewat Rekening Kas Desa (RKD) & Siskeudes (non-tunai/CMS). Pengadaan swakelola dibantu TPK + PKTD (upah min. 50%). Alur cair: Kasi/Kaur ajukan SPP + RAB → Sekdes verifikasi → Kades setujui → Kaur Keuangan bayar & potong pajak (PPN/PPh 22) + catat di BKU. Tenggat: Evaluasi Raperdes APBDes maks. 3 hari kerja; Penetapan APBDes maks. 31 Desember; Perubahan APBDes maks. 1×/tahun; Laporan Smt I maks. Minggu ke-2 Juli; LPJ akhir tahun (Perdes) maks. 31 Maret; diaudit APIP (Inspektorat Daerah).',
    ],
    examTips:
      'Kuasai urutan dokumen (RPJMDes → RKPDes → APBDes), alur SPP, dan klasifikasi pos (SiLPA = Penerimaan Pembiayaan; Penyertaan Modal BUMDes = Pengeluaran Pembiayaan; Proyek fisik >12 bln = Belanja Modal).',
  },
  {
    id: 'reg-prioritas-sdgs-bumdes',
    category: 'teknis',
    title: 'Teknis Bagian 3: Prioritas Dana Desa, 18 Goals SDGs, Stunting, IDM & BUMDes/BUMDesma',
    regulationNumber: 'Klaster 3 Resmi CAT TPP • Permendesa Dana Desa & PP No. 11/2021',
    summary:
      'Mengatur pemanfaatan Dana Desa berbasis data SDGs Desa dan IDM, konvergensi pencegahan stunting, pengentasan kemiskinan ekstrem (BLT via Musdesus), SID/Desa Cerdas, serta tata kelola badan hukum BUMDes dan BUMDesma LKD.',
    keyPoints: [
      'Earmarking & Larangan Dana Desa: Ketahanan pangan & hewani min. 20% (diversifikasi pangan lokal, jalan usaha tani, embung, bibit/ternak); Operasional Pemdes maks. 3%; BLT Kemiskinan Ekstrem ditetapkan via Musdesus. DILARANG memakai Dana Desa untuk Siltap Kades/Perangkat Desa.',
      'SDGs Desa & IDM: 18 Goals SDGs Desa (Goal 18 khas Indonesia: Kelembagaan Desa Dinamis & Budaya Desa Adaptif) didata oleh Pokja Relawan Pendataan Desa. IDM (IKS, IKE, IKL) membagi 5 strata: Sangat Tertinggal, Tertinggal, Berkembang, Maju, Mandiri (>0,8155). SID (Pasal 86 UU Desa) & Desa Cerdas mendorong transparansi digital.',
      'Konvergensi Stunting: Dilakukan oleh KPM (Kader Pembangunan Manusia) memakai aplikasi e-HDW untuk menyusun Scorecard sebelum Rembuk Stunting (Juni–Juli). 5 Paket Layanan 1.000 HPK: KIA, Konseling Gizi, Air Bersih & Sanitasi, Perlindungan Sosial, PAUD.',
      'BUMDes & BUMDesma (PP 11/2021): Berbadan hukum sejak sertifikat elektronik Kemenkumham terbit (dokumen: Perdes, BA Musdes, AD/ART, Proker). 4 Organ: Musdes/MAD (tertinggi), Penasihat (Kades ex-officio), Direktur, Pengawas. Masa bakti 5 thn × maks. 2 periode. Pegawai BUMDes bukan perangkat desa/ASN. Kekayaan desa yang dipisahkan; bagi hasil masuk PADes. DBM eks-PNPM wajib jadi BUMDesma LKD. 4 Strata BUMDes: Perintis, Pemula, Berkembang, Maju. Strategi: agregator UMKM, hilirisasi, Prukades, Desa Wisata, sinergi Koperasi.',
    ],
    examTips:
      'Pahami perbedaan tujuan SDGs Desa (1 kemiskinan, 2 kelaparan/gizi, 3 sehat, 5 perempuan, 6 air bersih/sanitasi, 7 energi bersih, 8 ekonomi, 12 sadar lingkungan, 13 iklim/bencana, 17 kemitraan, 18 budaya/kelembagaan).',
  },
  {
    id: 'reg-tupoksi-seleksi',
    category: 'teknis',
    title: 'Teknis Bagian 4: Tupoksi Lengkap, Tata Kerja, Etika & Sanksi TPP (Kepmen 294/2025)',
    regulationNumber: 'Klaster 3 Resmi CAT TPP • Permendesa 3/2025 & Kepmen Desa PDT No. 294/2025',
    summary:
      'Petunjuk Teknis resmi pengganti Kepmen 143/2022 yang mengatur mekanisme seleksi TPP, kedudukan & rincian tugas tiap jenjang (PLD, PD, PT, TAPM Kab/Prov/Pusat), 4 fungsi utama, jam kerja/DRP/kunjungan lapangan, cuti, Evkin, promosi/demosi, 10 kewajiban, 17 larangan, dan sanksi.',
    keyPoints: [
      'Jenjang & Rasio Penempatan: PLD (di desa; 1–4 desa=1 org, 5–8=2 org, dst kelipatan 4), PD (di kecamatan, bantu Camat; 1–4 desa=1, 5–10=2, 11–20=3, dst), PT (Pendamping Teknis sektoral), TAPM Kab/Kota (1–7 kec=1 Koord+3 TAPM, 8–14=1+4, >14=1+5), TAPM Provinsi (1–15 kab=1+5, >15=1+6), TAPM Pusat (44 org di 7 bidang + Koord & 2 Wakil Koord Nasional).',
      '4 Fungsi Resmi TPP (Pasal 19 ayat 2 Permendesa 3/2025): (1) Fasilitasi (dialog konstruktif, partisipasi rentan, pemetaan masalah), (2) Edukasi (bimtek, pelatihan, OJT/IST, kaderisasi), (3) Mediasi (netral, independen, solusi alternatif konflik), dan (4) Advokasi (melindungi & memperjuangkan hak desa/marginal serta regulasi).',
      'Jam Kerja, DRP & Kunjungan Lapangan: Kerja 8–12 jam/hari, wajib min. 140 jam/bulan tercatat di DRP (SID) disertai foto geotagging. Kunjungan lapangan wajib: PLD/PD min. 15 hari/bln (7 hari jika ada penugasan lain); TAPM Kab/Kota min. 10 hari/bln (5 hari jika ada penugasan lain) + Laporan Kunjungan Lapangan diunggah akhir bulan. Kondisi tanpa internet: DRP offline, sinkronisasi maks. minggu pertama bulan berikutnya.',
      'Hak Cuti, Izin, Promosi & Pengunduran Diri: Cuti tahunan maks. 12 hari kerja (setelah kerja min. 3 bln, ajukan min. 5 hari kerja sebelumnya, honor+BOP penuh); Cuti melahirkan 3 bln (honor saja); Cuti ibadah (ajukan min. 10 hari kerja, honor saja); Izin sakit maks. 2 hari & alasan penting maks. 6 hari (potong cuti tahunan). Pengunduran diri min. kerja 6 bulan. Promosi: min. 2 thn, Evkin A 2× berturut, tanpa SP, seleksi Wawancara (40%) + FGD (60%) nilai min. 70.',
      'Evaluasi Kinerja (Evkin) Triwulanan: Dilakukan 3 pihak: Kepala P3MDDT (30%) + PPK Satker BPSDM (60%) + Pengguna Layanan (10%: Kades untuk PLD, Camat untuk PD, Dinas PMD untuk TAPM). Predikat: A (81–100), B (61–80), C (≤60).',
      'Kewajiban, Larangan & Sanksi: 10 Kewajiban (setia Pancasila/UUD, mundur dari ASN/TNI/Polri/Kades/Perangkat/BPD/BUMN/BUMD saat lulus seleksi tertulis, mundur jika DCT caleg/parpol, aktif pecahkan masalah) & 17 Larangan (no pidana/narkoba, no palsukan data/DRP, no fitnah/hoaks, no gratifikasi/pungli, no pemborong/suplier/perantara, no juru bayar/titipan uang, no parpol/timses, no kerja rutin APBN/APBD lain). Sanksi: SP (maks. 2×) → Demosi (maks. 1×, tidak berlaku bagi PLD) → PHK (atau langsung PHK jika pelanggaran berat/inkracht/PLD nilai C 2×).',
      'Mekanisme Seleksi Pengadaan Baru: Admin FIFO maks. 600% kuota → CAT Online (100 soal/90 mnt: TKA A–E, TWK A–D, Teknis A–D; 2 perangkat Laptop+HP) lulus maks. 300% kuota → Wawancara Zoom (10 mnt) lulus 100% → Pembekalan Pratugas P3MDDT → SPK & Surat Tugas.',
    ],
    examTips:
      'Hafalkan angka kunci Kepmen 294/2025: 140 jam/bln, kunjungan 15 hari (PLD/PD) vs 10 hari (TAPM Kab), bobot Evkin 30/60/10, cuti 12 hari, resign 6 bulan, dan urutan sanksi SP (2×) → Demosi (1×, non-PLD) → PHK!',
  },
];
