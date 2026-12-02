import { CategoryId } from '../types/cat';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  passingGradePercent: number;
  color: string;
}

export const PASSING_GRADE_TOTAL = 65.0;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'regulasi',
    name: 'Regulasi & Pemerintahan Desa',
    shortName: 'Regulasi Desa',
    description:
      'UU No. 3/2024 & UU No. 6/2014 tentang Desa, kewenangan desa, BPD, LKD, dan tata kelola pemerintahan desa.',
    passingGradePercent: 60,
    color: '#0284c7',
  },
  {
    id: 'keuangan',
    name: 'Perencanaan & Keuangan Desa',
    shortName: 'Keuangan & Perencanaan',
    description:
      'Permendagri No. 20/2018, RPJMDes, RKPDes, APBDes, Musyawarah Desa, ADD, PKTD, dan Siskeudes.',
    passingGradePercent: 60,
    color: '#7c3aed',
  },
  {
    id: 'prioritas',
    name: 'Prioritas Dana Desa, SDGs & Pemberdayaan',
    shortName: 'Dana Desa & SDGs',
    description:
      'Prioritas Penggunaan Dana Desa, 18 Goals SDGs Desa, penanganan kemiskinan ekstrem, stunting, ketahanan pangan, SID, dan IDM.',
    passingGradePercent: 60,
    color: '#059669',
  },
  {
    id: 'bumdes',
    name: 'Ekonomi Desa & BUMDes/BUMDesma',
    shortName: 'BUMDes & Ekonomi',
    description:
      'PP No. 11/2021 tentang BUM Desa, badan hukum, transformasi UPK eks-PNPM menjadi BUMDesma, penyertaan modal, dan kerja sama antar-desa.',
    passingGradePercent: 60,
    color: '#d97706',
  },
  {
    id: 'tupoksi',
    name: 'Tupoksi, Kode Etik & Studi Kasus TPP',
    shortName: 'Tupoksi & Etika TPP',
    description:
      'Peran PLD, PD, dan TAPM, fasilitasi partisipatif, kode etik, larangan rangkap jabatan, dan penanganan studi kasus lapangan.',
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
