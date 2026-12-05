import { OptionKey, Question } from '../../types/cat';
import { TEKNIS_SEEDS_A, TeknisSeed } from './teknisBankA';
import { TEKNIS_SEEDS_B } from './teknisBankB';
import { TEKNIS_SEEDS_FR } from './teknisBankFR';

const KEYS4: OptionKey[] = ['A', 'B', 'C', 'D'];

function buildTeknis(seed: TeknisSeed, idx: number): Question {
  const [subtopic, question, correct, distractors, explanation] = seed;
  const pos = idx % 4;
  const arr = [...distractors];
  arr.splice(pos, 0, correct);
  return {
    id: idx + 1,
    category: 'teknis',
    categoryName: 'Tes Kemampuan Teknis Pendampingan',
    subtopic,
    question,
    options: KEYS4.map((key, i) => ({ key, text: arr[i] })),
    correctAnswer: KEYS4[pos],
    explanation,
  };
}

// 400 unique Teknis Pendampingan questions -> 40 per package x 10 packages:
// Packages 0..4: 20 from Part A + 20 from Part B
// Packages 5..9: 40 per package from TEKNIS_SEEDS_FR (FR & HOTS field scenarios)
export function getTeknisQuestionsForPackage(packageIndex: number): Question[] {
  const p = packageIndex % 10;
  if (p < 5) {
    const partA = TEKNIS_SEEDS_A.slice(p * 20, p * 20 + 20).map((s, i) =>
      buildTeknis(s, p * 20 + i)
    );
    const partB = TEKNIS_SEEDS_B.slice(p * 20, p * 20 + 20).map((s, i) =>
      buildTeknis(s, 100 + p * 20 + i)
    );
    return [...partA, ...partB];
  }
  const frIdx = p - 5;
  return TEKNIS_SEEDS_FR.slice(frIdx * 40, frIdx * 40 + 40).map((s, i) =>
    buildTeknis(s, 200 + frIdx * 40 + i)
  );
}
