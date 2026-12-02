import { Question, TryoutPackage } from '../../types/cat';
import { getTkaQuestionsForPackage } from '../bank/tkaBank';
import { getTwkQuestionsForPackage } from '../bank/twkBank';
import { getTeknisQuestionsForPackage } from '../bank/teknisBank';

function buildPackageQuestions(packageIndex: number): Question[] {
  const tka = getTkaQuestionsForPackage(packageIndex); // 35 soal (5 opsi A-E)
  const twk = getTwkQuestionsForPackage(packageIndex); // 25 soal (4 opsi A-D)
  const teknis = getTeknisQuestionsForPackage(packageIndex); // 40 soal (4 opsi A-D)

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
    questions: buildPackageQuestions(9),
  },
];

export function getPackageById(id: string): TryoutPackage | undefined {
  return TRYOUT_PACKAGES.find((p) => p.id === id);
}
