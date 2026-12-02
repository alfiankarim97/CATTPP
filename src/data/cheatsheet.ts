export interface CheatsheetRow {
  label: string;
  value: string;
  note?: string;
}

export interface CheatsheetSection {
  id: string;
  title: string;
  badge: string;
  color: 'sky' | 'purple' | 'emerald' | 'amber' | 'rose';
  mnemonic?: string;
  rows: CheatsheetRow[];
}

export const CHEATSHEET_SECTIONS: CheatsheetSection[] = [
  {
    id: 'cs-angka-desa',
    title: '1. Angka, Persentase & Tenggat Waktu Wajib Desa (Hafalan Emas)',
    badge: 'Teknis Pendampingan',
    color: 'emerald',
    mnemonic:
      'Jembatan Keledai Jadwal: "Juli-Sept RKPDes → 31 Des APBDes → 3 Hari Evaluasi → 31 Mar LPJ → Ming-2 Juli Smt I"',
    rows: [
      { label: 'Masa Jabatan Kades (UU 3/2024)', value: '8 Tahun × Maks. 2 Periode', note: 'Pasal 39; Kades 2 periode sebelum UU berlaku boleh 1 periode lagi (Pasal 118e)' },
      { label: 'Tunjangan Purnatugas (UU 3/2024)', value: '1 Kali di Akhir Masa Jabatan', note: 'Untuk Kades, BPD, dan Perangkat Desa sesuai kemampuan keuangan desa' },
      { label: 'RPJMDes (UU 3/2024 & Kepmen 294/2025)', value: 'Jangka 8 Tahun', note: 'Mengikuti masa jabatan Kades 8 tahun; dijabarkan tiap tahun ke RKPDes (1 tahun)' },
      { label: 'Penyusunan & Penetapan RKPDes', value: 'Mulai Juli → Maks. Akhir September', note: 'Tim Penyusun RKPDes 7–11 orang (wajib ada keterwakilan perempuan)' },
      { label: 'Penetapan Perdes APBDes', value: 'Maks. 31 Desember Tahun Sebelumnya', note: 'Jika terlambat: Dana Desa Tahap I tertunda & hanya boleh belanja mengikat via Perkades' },
      { label: 'Evaluasi Raperdes APBDes', value: 'Maks. 3 Hari Kerja ke Bupati/Camat', note: 'Waktu evaluasi oleh Bupati/Camat maksimal 20 hari kerja' },
      { label: 'Perubahan APBDes Normal', value: 'Maks. 1 Kali per Tahun Anggaran', note: 'Kecuali keadaan luar biasa (bencana/force majeure)' },
      { label: 'Laporan APBDes Semester I', value: 'Maks. Minggu ke-2 Bulan Juli', note: 'Disampaikan Kades ke Bupati/Wali Kota melalui Camat' },
      { label: 'LPJ Realisasi APBDes Akhir Tahun', value: 'Maks. 3 Bulan (31 Maret)', note: 'Ditetapkan dengan Peraturan Desa (Perdes)' },
      { label: 'Alokasi Dana Desa (ADD)', value: 'Minimal 10% Dana Perimbangan − DAK', note: 'Sumber utama Siltap Kades, Perangkat Desa & operasional BPD' },
      { label: 'Bagi Hasil Pajak & Retribusi (BHPRD)', value: 'Minimal 10% Realisasi Daerah', note: 'Dari pajak daerah dan retribusi daerah Kabupaten/Kota' },
      { label: 'Ketahanan Pangan & Hewani (DD)', value: 'Minimal 20% Pagu Dana Desa', note: 'Earmarking wajib (jalan tani, embung, bibit/ternak, lumbung)' },
      { label: 'Operasional Pemdes dari Dana Desa', value: 'Maksimal 3% Pagu Dana Desa', note: 'Untuk koordinasi, penanggulangan kerawanan sosial, dll.' },
      { label: 'Upah Pekerja PKTD', value: 'Minimal 50% Total Biaya Kegiatan', note: 'Swakelola warga lokal, dibayar harian/mingguan' },
      { label: 'Proporsi Belanja APBDes (PP 11/2019)', value: 'Min. 70% Pembangunan/Pemberdayaan • Maks. 30% Siltap/Operasional', note: '30% mencakup Siltap Kades/Perangkat, tunjangan BPD, operasional Pemdes/BPD' },
      { label: 'Jumlah Anggota BPD & Kuorum', value: '5–9 Orang (Gasal) • Kuorum 2/3', note: 'Wajib ada keterwakilan perempuan (min. 1 orang)' },
      { label: 'Desa Persiapan (Pemekaran)', value: '1 – 3 Tahun', note: 'Dievaluasi sebelum ditingkatkan menjadi Desa definitif' },
      { label: 'Usia Pensiun Perangkat Desa', value: 'Genap 60 Tahun', note: 'Pasal 53 UU Desa' },
      { label: 'Masa Jabatan Pengurus BUMDes', value: '5 Tahun × Maks. 2 Periode', note: 'Berlaku untuk Pelaksana Operasional (Direktur) & Pengawas' },
      { label: 'Seleksi CAT & Tahapan TPP 2027', value: 'Admin FIFO 600% → CAT 100 Soal/90 Mnt (300%) → Zoom 10 Mnt (100%)', note: 'Kepmen Desa PDT No. 294 Tahun 2025' },
    ],
  },
  {
    id: 'cs-sdgs-18',
    title: '2. Hafalan Lengkap 18 Goals SDGs Desa (Jangan Tertukar!)',
    badge: 'SDGs Desa',
    color: 'sky',
    mnemonic:
      'Kelompokkan per 3: (1-3 Dasar Hidup) → (4-6 SDM & Air) → (7-9 Energi-Ekonomi-Infra) → (10-12 Adil-Kota-Sampah) → (13-15 Alam) → (16-18 Damai-Mitra-Budaya)',
    rows: [
      { label: 'Goal 1', value: 'Desa Tanpa Kemiskinan', note: 'Pendataan desil, BLT Kemiskinan Ekstrem, perlindungan sosial' },
      { label: 'Goal 2', value: 'Desa Tanpa Kelaparan', note: 'Ketahanan pangan, gizi balita/PMT, pencegahan stunting' },
      { label: 'Goal 3', value: 'Desa Sehat dan Sejahtera', note: 'Posyandu, KIA, layanan kesehatan dasar, bebas ODF' },
      { label: 'Goal 4', value: 'Pendidikan Desa Berkualitas', note: 'PAUD, taman bacaan masyarakat, beasiswa/pelatihan warga' },
      { label: 'Goal 5', value: 'Keterlibatan Perempuan Desa', note: 'PEKKA, keterwakilan perempuan di BPD & Tim RKPDes' },
      { label: 'Goal 6', value: 'Desa Layak Air Bersih dan Sanitasi', note: 'Pamsimas, sumur bor komunal, jamban sehat keluarga miskin' },
      { label: 'Goal 7', value: 'Desa Berenergi Bersih dan Terbarukan', note: 'PLTS komunal, biogas ternak, mikrohidro desa' },
      { label: 'Goal 8', value: 'Pertumbuhan Ekonomi Desa Merata', note: 'PKTD, BUMDes, UMKM lokal, penciptaan lapangan kerja' },
      { label: 'Goal 9', value: 'Infrastruktur dan Inovasi Desa Sesuai Kebutuhan', note: 'Jalan desa, jembatan, embung, Desa Cerdas / SID' },
      { label: 'Goal 10', value: 'Desa Tanpa Kesenjangan', note: 'Inklusi disabilitas, lansia, kelompok rentan, pemerataan dusun' },
      { label: 'Goal 11', value: 'Kawasan Pemukiman Desa Aman dan Nyaman', note: 'RTLH (rumah tidak layak huni), drainase pemukiman, penerangan jalan' },
      { label: 'Goal 12', value: 'Konsumsi dan Produksi Desa Sadar Lingkungan', note: 'Bank sampah, TPS3R, daur ulang plastik, pertanian organik' },
      { label: 'Goal 13', value: 'Desa Tanggap Perubahan Iklim', note: 'Mitigasi bencana, sistem peringatan dini banjir/longsor, jalur evakuasi' },
      { label: 'Goal 14', value: 'Desa Peduli Lingkungan Laut', note: 'Konservasi pesisir/mangrove, perikanan berkelanjutan (desa pesisir)' },
      { label: 'Goal 15', value: 'Desa Peduli Lingkungan Darat', note: 'Reboisasi hutan desa, dana konservasi, pencegahan karhutla' },
      { label: 'Goal 16', value: 'Desa Damai Berkeadilan', note: 'Keamanan lingkungan, transparansi APBDes, hukum adat damai' },
      { label: 'Goal 17', value: 'Kemitraan untuk Pembangunan Desa', note: 'Kerja sama antar-desa (BKAD/BUMDesma), CSR swasta, kampus' },
      { label: 'Goal 18 (Khas Indonesia)', value: 'Kelembagaan Desa Dinamis dan Budaya Desa Adaptif', note: 'Gotong royong, LKD/LAD, pelestarian kearifan lokal (Subak, Sasi)' },
    ],
  },
  {
    id: 'cs-matriks-desa',
    title: '3. Matriks Jabatan, Dokumen, BUMDes & Strata Desa',
    badge: 'Tata Kelola & BUMDes',
    color: 'amber',
    mnemonic:
      'Ingat 3 Peran Keuangan: Kades = PKPKD (Pemegang Kuasa) • Sekdes = Koordinator PPKD & Verifikator SPP • Kaur Keuangan = Bendahara & Pemotong Pajak',
    rows: [
      { label: 'PKPKD vs PPKD', value: 'Kades = PKPKD • Sekdes = Koordinator PPKD • Kaur Keu = Bendahara', note: 'Kaur/Kasi pelaksana kegiatan ajukan SPP → Sekdes verifikasi → Kades setujui → Kaur Keu bayar' },
      { label: '3 Unsur Perangkat Desa', value: 'Sekretariat (Sekdes & 3 Kaur) • Kewilayahan (Kadus) • Teknis (3 Kasi)', note: '3 Kasi: Pemerintahan, Kesejahteraan, Pelayanan' },
      { label: 'Perdes vs Perkades vs Permakades', value: 'Perdes (Lembaran Desa) • Perkades & Permakades (Berita Desa)', note: 'Perdes disepakati Kades + BPD; Permakades untuk kerja sama antar-desa/BUMDesma' },
      { label: '4 Organ BUMDes (PP 11/2021)', value: '1. Musdes/MAD (Tertinggi) • 2. Penasihat (Kades ex-officio) • 3. Direktur • 4. Pengawas', note: 'Kades, Perangkat Desa, BPD DILARANG jadi Direktur/Pengawas' },
      { label: 'Badan Hukum BUMDes', value: 'Sertifikat Elektronik Kemenkumham via SID Kemendesa', note: 'Syarat dokumen: Perdes Pendirian, BA Musdes, AD/ART, Program Kerja' },
      { label: 'Eks-PNPM Mandiri Perdesaan', value: 'Wajib transformasi menjadi BUMDesma LKD', note: 'LKD = Lembaga Keuangan Desa (Pasal 73 PP 11/2021)' },
      { label: '5 Strata IDM (Terendah → Tinggi)', value: 'Sangat Tertinggal → Tertinggal → Berkembang → Maju → Mandiri', note: 'Mandiri: IDM > 0,8155; Komponen: IKS + IKE + IKL' },
      { label: '4 Strata BUMDes', value: 'Perintis → Pemula → Berkembang → Maju', note: 'Pemeringkatan resmi Kemendesa PDT' },
      { label: '5 Paket Konvergensi Stunting', value: '1. KIA • 2. Konseling Gizi • 3. Air Bersih & Sanitasi • 4. Perlindungan Sosial • 5. PAUD', note: 'Dipantau KPM via e-HDW & Scorecard sebelum Rembuk Stunting' },
      { label: 'Alat PRA (Partisipatif)', value: 'Pemetaan Desa • Kalender Musim • Diagram Venn', note: 'Kalender Musim memetakan hujan, tanam-panen, paceklik; Diagram Venn memetakan relasi lembaga' },
      { label: 'Jenjang & Peran TPP (Permendesa 3/2025)', value: 'PLD (Desa) • PD & PT (Kec) • TAPM (Kab/Prov/Pusat)', note: '4 Fungsi: Fasilitasi, Edukasi, Mediasi, Advokasi — DILARANG jadi pemborong/suplier/pengurus parpol' },
      { label: 'Jam Kerja & Kunjungan Lapangan (Kepmen 294/2025)', value: '8–12 Jam/Hari (Min. 140 Jam/Bln) • Kunjungan: PLD/PD ≥15 Hari, TAPM Kab ≥10 Hari', note: 'Wajib catat di DRP (SID) ber-geotagging + Laporan Kunjungan Lapangan akhir bulan' },
      { label: 'Evaluasi Kinerja (Evkin) & Sanksi TPP', value: 'Bobot: P3MDDT 30% + PPK 60% + Pengguna Layanan 10%', note: 'Triwulanan (A:81–100, B:61–80, C:≤60); Sanksi: SP (maks 2×) → Demosi (maks 1×, bukan PLD) → PHK' },
      { label: 'Hak Cuti & Promosi TPP (Kepmen 294/2025)', value: 'Cuti Tahunan 12 Hari (min kerja 3 bln) • Melahirkan 3 Bln • Resign min 6 Bln', note: 'Promosi: min 2 thn, Evkin A 2× berturut, tanpa SP, lulus Wawancara (40%) + FGD (60%) min 70' },
    ],
  },
  {
    id: 'cs-twk-uud',
    title: '4. Cheatsheet Pasal Kunci UUD 1945 & Pilar TWK',
    badge: 'Klaster TWK (4 Opsi)',
    color: 'purple',
    mnemonic:
      'Pasal Favorit CAT Desa: 18B(2) Masyarakat Adat • 27(1-3) Hukum-Kerja-Bela Negara • 33(1) Ekonomi Kekeluargaan • 34(1) Fakir Miskin • 37(5) NKRI Final',
    rows: [
      { label: 'Pasal 1 ayat (1), (2), (3)', value: '(1) NKRI Republik • (2) Kedaulatan Rakyat menurut UUD • (3) Negara Hukum', note: 'Bentuk NKRI tidak dapat diubah (Pasal 37 ayat 5)' },
      { label: 'Pasal 18, 18A, 18B', value: '18(1) Prov-Kab-Kota • 18(4) Kepala Daerah Demokratis • 18B(1) Daerah Khusus • 18B(2) Masyarakat Hukum Adat', note: 'Pasal 18B(2) adalah payung konstitusi Desa & Desa Adat' },
      { label: 'Pasal 20, 22, 22D, 22E', value: '20(2) RUU DPR+Presiden • 22 Perppu • 22D DPD • 22E Pemilu Luber Jurdil', note: 'MPR = DPR + DPD (Pasal 2 ayat 1); Hak DPR: Interpelasi, Angket, Menyatakan Pendapat' },
      { label: 'Pasal 23 & 23E', value: '23(1) APBN ditetapkan dengan UU • 23E BPK periksa keuangan negara', note: 'BPK bebas dan mandiri' },
      { label: 'Pasal 24A, 24B, 24C', value: '24A MA (uji aturan di bawah UU) • 24B Komisi Yudisial • 24C MK (uji UU terhadap UUD)', note: 'Kekuasaan kehakiman merdeka' },
      { label: 'Pasal 25A & Deklarasi Djuanda', value: 'NKRI Negara Kepulauan berciri Nusantara', note: 'Diakui internasional lewat UNCLOS 1982 (laut teritorial 12 mil)' },
      { label: 'Pasal 27 ayat (1), (2), (3)', value: '(1) Sama di hukum • (2) Pekerjaan & penghidupan layak • (3) Bela negara', note: 'Wujud bela negara sipil: pengabdian profesi & anti-hoaks' },
      { label: 'Pasal 28B(2), 28E(3), 28H(1)', value: '28B(2) Perlindungan anak • 28E(3) Berserikat/pendapat • 28H(1) Lingkungan sehat', note: 'Relevan dengan stunting, Musdes, dan sanitasi desa' },
      { label: 'Pasal 29(2) & 30(2)', value: '29(2) Kebebasan beragama • 30(2) Sishankamrata (TNI/Polri utama, rakyat pendukung)', note: 'Menghormati ibadah warga saat jadwal Musdes' },
      { label: 'Pasal 31 & 32', value: '31(4) Anggaran pendidikan min. 20% APBN/APBD • 32(1) Kebudayaan nasional', note: 'Ki Hajar Dewantara: Ing Ngarsa Sung Tulada...' },
      { label: 'Pasal 33 ayat (1), (3), (4)', value: '(1) Asas kekeluargaan • (3) Bumi air dikuasai negara • (4) Demokrasi ekonomi', note: 'Landasan koperasi dan BUMDes' },
      { label: 'Pasal 34 ayat (1), (2), (3)', value: '(1) Fakir miskin & anak terlantar • (2) Jaminan sosial • (3) Fasilitas kesehatan', note: 'Landasan konstitusional BLT & konvergensi kesehatan' },
      { label: 'Pasal 35, 36, 36A, 36B', value: '35 Bendera Merah Putih • 36 Bahasa Indonesia • 36A Garuda/Bhinneka • 36B Indonesia Raya', note: 'Sutasoma = Mpu Tantular; Garuda = 17-8-19-45' },
      { label: 'Hierarki UU No. 12/2011', value: 'UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota', note: 'Pancasila = sumber segala sumber hukum (Pasal 2)' },
      { label: 'Tanggal Bersejarah & Simbol', value: '20 Mei (Budi Utomo) • 1 Juni (Pancasila) • 18 Agt (UUD 45) • 1 Okt (Kesaktian) • 28 Okt (Sumpah Pemuda) • 10 Nov (Pahlawan)', note: 'Bintang(1), Rantai(2), Beringin(3), Banteng(4), Padi-Kapas(5)' },
    ],
  },
  {
    id: 'cs-tka-rumus',
    title: '5. Cheatsheet Rumus & Trik Cepat TKA (Verbal, Logika, Numerik)',
    badge: 'Klaster TKA (5 Opsi)',
    color: 'rose',
    mnemonic:
      'Target Kecepatan CAT: 100 Soal / 90 Menit = 54 Detik per Soal! Lewati dulu soal hitungan panjang dengan tombol "Tandai Ragu (R)".',
    rows: [
      { label: 'Kaidah Silogisme Kuantor', value: 'Semua + Semua = Semua • Semua + Sebagian = Sebagian • Tidak ada + Semua = Tidak ada', note: 'Jangan pernah menyimpulkan hal di luar premis!' },
      { label: 'Silogisme Kondisional (P → Q)', value: 'Modus Ponens: P benar ⇒ Q benar • Modus Tollens: ~Q ⇒ ~P • Berantai: P→Q, Q→R ⇒ P→R', note: 'Hati-hati jebakan: P→Q dan Q benar BUKAN berarti P pasti benar' },
      { label: 'Trik Analogi & Verbal', value: 'Buat 1 kalimat penghubung searah (A adalah ... dari B)', note: 'Cek instruksi: Sinonim (=) atau Antonim (><)' },
      { label: 'Pola Deret Angka', value: 'Cek: (1) Selisih tetap/bertingkat • (2) Rasio ×/÷ • (3) Fibonacci (u1+u2) • (4) Lompat 1 suku', note: 'Jika naik-turun, hampir pasti pola lompat atau operasi bergantian (+/− atau ×/−)' },
      { label: 'Perbandingan Senilai vs Berbalik', value: 'Senilai: a1/b1 = a2/b2 (bahan vs jarak) • Berbalik: a1 × b1 = a2 × b2 (pekerja vs hari)', note: 'Makin banyak pekerja → hari makin sedikit (kalikan sejajar!)' },
      { label: 'Konversi Pecahan-Persen Cepat', value: '20%=1/5 • 25%=1/4 • 50%=1/2 • 75%=3/4 • 12,5%=1/8 • 3%=3/100', note: 'Contoh: 20% × 850 jt = 850 jt / 5 = 170 jt' },
      { label: 'Persentase Naik / Turun', value: '% Perubahan = (Selisih / Nilai Awal) × 100%', note: 'Pembagi selalu Nilai Awal, bukan nilai akhir' },
      { label: 'Kecepatan, Jarak, Waktu', value: 'S = v × t • t = S / v • v = S / t', note: '15 menit = 0,25 jam • 30 menit = 0,5 jam • 45 menit = 0,75 jam' },
      { label: 'Rata-rata & Gabungan', value: 'Rata-rata = Jumlah Data / Banyak Data • Gabungan = (n1·x1 + n2·x2) / (n1 + n2)', note: 'Hitung jumlah total dulu sebelum dibagi total data' },
      { label: 'Sifat Distributif & Sistem Persamaan', value: '(a × b) − (a × c) = a × (b − c) • Jika a+b=S & a−b=D ⇒ a = (S+D)/2', note: 'Hemat waktu hingga 40 detik dibanding mengalikan satu per satu' },
    ],
  },
];
