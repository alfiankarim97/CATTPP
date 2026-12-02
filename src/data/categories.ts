import { CategoryId } from '../types/cat';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  optionFormat: string;
  questionCountPerPackage: number;
  description: string;
  passingGradePercent: number;
  color: string;
}

// Kemendesa PDT menggunakan sistem pemeringkatan (ranking 300% / 3x kuota menuju wawancara).
// Nilai 65.0 digunakan sebagai target skor latihan pribadi pada simulasi ini.
export const PASSING_GRADE_TOTAL = 65.0;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'tka',
    name: 'Tes Kemampuan Akademik (TKA)',
    shortName: 'TKA (5 Opsi A–E)',
    optionFormat: '5 Opsi (A–E)',
    questionCountPerPackage: 35,
    description:
      'Penalaran Verbal (sinonim, antonim, analogi, silogisme, analitis) dan Numerik/Kuantitatif (deret angka, aritmatika cepat, persentase, perbandingan, soal cerita).',
    passingGradePercent: 60,
    color: '#2563eb',
  },
  {
    id: 'twk',
    name: 'Tes Wawasan Kebangsaan (TWK)',
    shortName: 'TWK (4 Opsi A–D)',
    optionFormat: '4 Opsi (A–D)',
    questionCountPerPackage: 25,
    description:
      'Pancasila, UUD 1945, Bhinneka Tunggal Ika, NKRI, sistem ketatanegaraan, sejarah kebangsaan, integritas, dan bela negara.',
    passingGradePercent: 60,
    color: '#7c3aed',
  },
  {
    id: 'teknis',
    name: 'Tes Kemampuan Teknis Pendampingan',
    shortName: 'Teknis Pendampingan (4 Opsi A–D)',
    optionFormat: '4 Opsi (A–D)',
    questionCountPerPackage: 40,
    description:
      'UU No. 3/2024 jo. UU No. 6/2014 tentang Desa, Permendagri 20/2018 (APBDes/RKPDes/PKTD), Prioritas Dana Desa & 18 Goals SDGs Desa, PP 11/2021 BUMDes/BUMDesma, serta Tupoksi & Kode Etik TPP.',
    passingGradePercent: 60,
    color: '#059669',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, CategoryMeta>
);
