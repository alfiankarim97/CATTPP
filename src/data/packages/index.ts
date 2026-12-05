import { Question, TryoutPackage } from '../../types/cat';
import { getTkaQuestionsForPackage } from '../bank/tkaBank';
import { getTwkQuestionsForPackage } from '../bank/twkBank';
import { getTeknisQuestionsForPackage } from '../bank/teknisBank';
import { getHardExtremeTkaQuestions } from '../bank/tkaBankHardExtreme';
import { getHardExtremeTwkQuestions } from '../bank/twkBankHardExtreme';
import { getHardTeknisQuestions } from '../bank/teknisBankHard';
import { getExtremeTeknisQuestions } from '../bank/teknisBankExtreme';

function buildPackageQuestions(packageIndex: number): Question[] {
  const tka =
    packageIndex < 10
      ? getTkaQuestionsForPackage(packageIndex)
      : getHardExtremeTkaQuestions(packageIndex); // 35 soal (5 opsi A-E)
  const twk =
    packageIndex < 10
      ? getTwkQuestionsForPackage(packageIndex)
      : getHardExtremeTwkQuestions(packageIndex); // 25 soal (4 opsi A-D)
  const teknis =
    packageIndex < 10
      ? getTeknisQuestionsForPackage(packageIndex)
      : packageIndex < 15
      ? getHardTeknisQuestions(packageIndex)
      : getExtremeTeknisQuestions(packageIndex); // 40 soal (4 opsi A-D)

  return [...tka, ...twk, ...teknis].map((q, idx) => ({
    ...q,
    id: idx + 1,
  }));
}

export const TRYOUT_PACKAGES: TryoutPackage[] = [
  {
    id: 'paket-1',
    shortCode: 'PKT1',
    title: 'Paket 1: Simulasi Resmi CAT TPP (100 Soal)',
    badge: 'Standar Resmi 2027',
    description:
      'Format resmi Kemendesa PDT: 35 soal TKA (A–E), 25 soal TWK (A–D), dan 40 soal Teknis Pendampingan (A–D) — 90 menit.',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(0),
  },
  {
    id: 'paket-2',
    shortCode: 'PKT2',
    title: 'Paket 2: Simulasi Resmi CAT TPP (100 Soal)',
    badge: 'Standar Resmi 2027',
    description:
      'Komposisi penuh 100 soal: Penalaran Verbal/Numerik (A–E), Pilar Kebangsaan TWK (A–D), serta Perencanaan, APBDes & BUMDes (A–D).',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(1),
  },
  {
    id: 'paket-3',
    shortCode: 'PKT3',
    title: 'Paket 3: Simulasi Resmi CAT TPP (100 Soal)',
    badge: 'Standar Resmi 2027',
    description:
      'Komposisi penuh 100 soal: Logika/Deret TKA (A–E), Hierarki Hukum & Integritas TWK (A–D), serta SDGs Desa, Stunting & Etika TPP (A–D).',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(2),
  },
  {
    id: 'paket-4',
    shortCode: 'PKT4',
    title: 'Paket 4: Simulasi Resmi CAT TPP (100 Soal)',
    badge: 'Standar Resmi 2027',
    description:
      'Komposisi penuh 100 soal: Kuantitatif/Analitis TKA (A–E), UUD 1945 & NKRI TWK (A–D), serta Aset Desa, BUMDesma LKD & Studi Kasus (A–D).',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(3),
  },
  {
    id: 'paket-5',
    shortCode: 'PKT5',
    title: 'Paket 5: Simulasi Akhir HOTS CAT TPP (100 Soal)',
    badge: 'Standar Resmi 2027',
    description:
      'Pemantapan 100 soal / 90 menit: TKA HOTS (A–E), Wawasan Kebangsaan (A–D), dan Analisis Regulasi & Lapangan TPP 2027 (A–D).',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(4),
  },
  {
    id: 'paket-6',
    shortCode: 'PKT6',
    title: 'Paket 6: FR Peserta & Kualifikasi TPP 2027 (100 Soal)',
    badge: 'FR CAT TPP',
    description:
      'Berbasis FR peserta CAT TPP: aturan perangkat & FIFO 2027, kasus program di luar RKPDes, konflik warga/TPK, serta TKA & TWK terbaru.',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(5),
  },
  {
    id: 'paket-7',
    shortCode: 'PKT7',
    title: 'Paket 7: FR Studi Kasus Lapangan & Pemerintahan (100 Soal)',
    badge: 'FR CAT TPP',
    description:
      'Berbasis FR ujian CAT: PAW Kades, Musdes sepi, keterlambatan upah PKTD, PRA (Diagram Venn & Transek), serta TKA/TWK terpadu.',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(6),
  },
  {
    id: 'paket-8',
    shortCode: 'PKT8',
    title: 'Paket 8: FR Pengawasan, Siskeudes & Dominasi Elit (100 Soal)',
    badge: 'FR CAT TPP',
    description:
      'Berbasis FR CAT TPP: proyek mangkrak, dominasi elit desa di Musdes, sinergi PKH/KPM, pajak belanja desa, dan TKA kuantitatif.',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(7),
  },
  {
    id: 'paket-9',
    shortCode: 'PKT9',
    title: 'Paket 9: FR Strategi CAT, BUMDesma & Konflik Sosial (100 Soal)',
    badge: 'FR CAT TPP',
    description:
      'Berbasis FR peserta: periodisasi 16 thn UU 3/2024, rangkap jabatan BPD, audit BUMDes, strategi waktu 54 detik/soal, dan TKA/TWK.',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(8),
  },
  {
    id: 'paket-10',
    shortCode: 'PKT10',
    title: 'Paket 10: FR HOTS Pemantapan Nasional TPP 2027 (100 Soal)',
    badge: 'FR HOTS 2027',
    description:
      'Simulasi final tingkat HOTS berbasis FR nasional: kendala PLN saat CAT, verivali data sosial, konflik kepentingan, pajak PKP, & TKA HOTS.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'fr',
    questions: buildPackageQuestions(9),
  },
  {
    id: 'paket-11',
    shortCode: 'PKT11',
    title: 'Paket 11: Hard — Penalaran & Evkin Kepmen 294/2025 (100 Soal)',
    badge: 'Level HARD',
    description:
      'Tingkat sulit: silogisme majemuk, numerik HOK bertingkat, UUD 1945 & tata negara analitis, serta skenario Evkin/demosi Kepmen 294/2025.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'hard',
    questions: buildPackageQuestions(10),
  },
  {
    id: 'paket-12',
    shortCode: 'PKT12',
    title: 'Paket 12: Hard — Logika Kuantor, Pajak & BUMDes (100 Soal)',
    badge: 'Level HARD',
    description:
      'Tingkat sulit: logika disjungsi-kuantor, diskon/berbalik nilai, KY/BPK/Ejaan EYD V, analisis kelayakan BUMDes, dan pajak PPN/PPh 22-23.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'hard',
    questions: buildPackageQuestions(11),
  },
  {
    id: 'paket-13',
    shortCode: 'PKT13',
    title: 'Paket 13: Hard — Analitis Multi-Syarat & APBDes (100 Soal)',
    badge: 'Level HARD',
    description:
      'Tingkat sulit: deret bertingkat, seleksi promosi 60/40, hierarki UU 12/2011, asas bruto APBDes, dan konvergensi stunting e-HDW.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'hard',
    questions: buildPackageQuestions(12),
  },
  {
    id: 'paket-14',
    shortCode: 'PKT14',
    title: 'Paket 14: Hard — Deduksi Regulasi & PKTD Desa (100 Soal)',
    badge: 'Level HARD',
    description:
      'Tingkat sulit: target DRP 140 jam, selisih ADD 10%, MPR/MK pasca-amendemen, perlindungan LP2B, serta pengadaan swakelola TPK.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'hard',
    questions: buildPackageQuestions(13),
  },
  {
    id: 'paket-15',
    shortCode: 'PKT15',
    title: 'Paket 15: Hard — Strategi Kemandirian & SDGs Desa (100 Soal)',
    badge: 'Level HARD',
    description:
      'Tingkat sulit: negasi kuantor, untung-rugi/cuti kerja, Pasal 37 UUD 1945, Asta Cita ke-6 & 8 PHTC, serta pembiayaan BUMDes.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'hard',
    questions: buildPackageQuestions(14),
  },
  {
    id: 'paket-16',
    shortCode: 'PKT16',
    title: 'Paket 16: Ekstrem — Multi-Regulasi & Opsi Setara (100 Soal)',
    badge: 'Level EKSTREM',
    description:
      'Tingkat ekstrem: jebakan langkah numerik pajak/HOK & efisiensi APBDes, logika syarat perlu, uji materiil UU/Perdes, & skenario konflik wewenang.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'extreme',
    questions: buildPackageQuestions(15),
  },
  {
    id: 'paket-17',
    shortCode: 'PKT17',
    title: 'Paket 17: Ekstrem — Audit Kinerja, DBM & Konstitusi (100 Soal)',
    badge: 'Level EKSTREM',
    description:
      'Tingkat ekstrem: deret tingkat tiga, skenario TGR & BUMDesma LKD, sengketa lembaga negara, dan dilema etika 17 Larangan TPP.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'extreme',
    questions: buildPackageQuestions(16),
  },
  {
    id: 'paket-18',
    shortCode: 'PKT18',
    title: 'Paket 18: Ekstrem — Paradoks Logika & Tata Kelola Kritis (100 Soal)',
    badge: 'Level EKSTREM',
    description:
      'Tingkat ekstrem: logika implikasi ganda, optimasi HOK & bunga majemuk, asas hukum tata negara, dan pengendalian kas/pengadaan desa.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'extreme',
    questions: buildPackageQuestions(17),
  },
  {
    id: 'paket-19',
    shortCode: 'PKT19',
    title: 'Paket 19: Ekstrem — Evaluasi Kebijakan & Hukum Desa (100 Soal)',
    badge: 'Level EKSTREM',
    description:
      'Tingkat ekstrem: analisis *white elephant* & *moral hazard*, numerik APBDes multi-pos, kedaulatan rakyat UUD 1945, & mekanisme darurat APBDes.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'extreme',
    questions: buildPackageQuestions(18),
  },
  {
    id: 'paket-20',
    shortCode: 'PKT20',
    title: 'Paket 20: Ekstrem — Simulasi Puncak CAT TPP Nasional (100 Soal)',
    badge: 'Level EKSTREM',
    description:
      'Tingkat ekstrem puncak: *cobra effect* kebijakan, aljabar investasi & pajak terpecah, integritas publik tingkat lanjut, & skenario krisis desa.',
    durationMinutes: 90,
    theme: 'standard',
    difficulty: 'extreme',
    questions: buildPackageQuestions(19),
  },
];

export function getPackageById(id: string): TryoutPackage | undefined {
  return TRYOUT_PACKAGES.find((p) => p.id === id);
}
