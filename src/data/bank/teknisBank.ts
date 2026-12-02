import { OptionKey, Question } from '../../types/cat';
import { TEKNIS_SEEDS_A, TeknisSeed } from './teknisBankA';
import { TEKNIS_SEEDS_B } from './teknisBankB';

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

// 200 unique Teknis Pendampingan questions -> 40 per package (20 from Part A + 20 from Part B)
export function getTeknisQuestionsForPackage(packageIndex: number): Question[] {
  const p = packageIndex % 5;
  const partA = TEKNIS_SEEDS_A.slice(p * 20, p * 20 + 20).map((s, i) =>
    buildTeknis(s, p * 20 + i)
  );
  const partB = TEKNIS_SEEDS_B.slice(p * 20, p * 20 + 20).map((s, i) =>
    buildTeknis(s, 100 + p * 20 + i)
  );
  return [...partA, ...partB];
}
