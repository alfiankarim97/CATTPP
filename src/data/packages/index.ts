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
      'Pemantapan akhir 100 soal / 90 menit: TKA HOTS (A–E), Wawasan Kebangsaan (A–D), dan Analisis Regulasi & Lapangan TPP 2027 (A–D).',
    durationMinutes: 90,
    theme: 'standard',
    questions: buildPackageQuestions(4),
  },
];

export function getPackageById(id: string): TryoutPackage | undefined {
  return TRYOUT_PACKAGES.find((p) => p.id === id);
}
