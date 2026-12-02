import { CategoryId } from '../types/cat';

export interface CategoryMeta {
  id: CategoryId;
  group: 'TKA' | 'Teknis Desa';
  name: string;
  shortName: string;
  description: string;
  passingGradePercent: number;
  color: string;
}

export const PASSING_GRADE_TOTAL = 65.0;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'twk',
    group: 'TKA',
    name: 'Tes Wawasan Kebangsaan (TWK)',
    shortName: 'TWK',
    description:
      'Pancasila, UUD 1945, Bhinneka Tunggal Ika, NKRI, tata negara, integritas, dan wawasan kebangsaan.',
    passingGradePercent: 60,
    color: '#2563eb',
  },
  {
    id: 'tka_verbal',
    group: 'TKA',
    name: 'TKA Verbal & Penalaran Logis',
    shortName: 'TKA Verbal & Logika',
    description:
      'Sinonim, antonim, analogi kata, penarikan kesimpulan silogisme, dan penalaran analitis.',
    passingGradePercent: 60,
    color: '#7c3aed',
  },
  {
    id: 'tka_numerik',
    group: 'TKA',
    name: 'TKA Numerik & Kuantitatif',
    shortName: 'TKA Numerik',
    description:
      'Deret angka, aritmatika cepat, persentase, perbandingan kuantitatif, dan soal cerita hitungan.',
    passingGradePercent: 60,
    color: '#0891b2',
  },
  {
    id: 'regulasi_keuangan',
    group: 'Teknis Desa',
    name: 'Regulasi, Pemerintahan & Keuangan Desa',
    shortName: 'Regulasi & Keuangan',
    description:
      'UU No. 3/2024 jo. UU No. 6/2014, BPD, LKD, Permendagri 20/2018, RPJMDes, RKPDes, APBDes, Musdes, PKTD, dan ADD.',
    passingGradePercent: 60,
    color: '#059669',
  },
  {
    id: 'pemberdayaan_bumdes',
    group: 'Teknis Desa',
    name: 'Dana Desa, SDGs, BUMDes & Pemberdayaan',
    shortName: 'SDGs & BUMDes',
    description:
      'Prioritas Dana Desa, 18 Goals SDGs Desa, stunting, kemiskinan ekstrem, IDM, PP 11/2021 BUMDes & BUMDesma.',
    passingGradePercent: 60,
    color: '#d97706',
  },
  {
    id: 'tupoksi_etika',
    group: 'Teknis Desa',
    name: 'Tupoksi, Kode Etik & Studi Kasus TPP',
    shortName: 'Tupoksi & Etika TPP',
    description:
      'Peran PLD, PD, dan TAPM, fasilitasi partisipatif, kode etik, larangan rangkap jabatan, dan studi kasus lapangan.',
    passingGradePercent: 60,
    color: '#e11d48',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);
