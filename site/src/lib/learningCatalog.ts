import type { Lang } from './notes';

/** Keep the course's first lesson when its translation is missing. */
export function courseStartNote<T extends { data: { slug: string; lang: Lang; status: string } }>(ordered: readonly T[], available: readonly T[]): T | undefined {
  const first = ordered[0];
  if (!first || first.data.status !== 'missing') return first;
  return available.find(note => note.data.slug === first.data.slug && note.data.lang !== first.data.lang && note.data.status !== 'missing');
}

type Text = Record<Lang, string>;
interface CourseGuide {
  title: Text;
  goal: Text;
  background: Text;
  foundations: string[];
}

/** Catalog guidance describes a suggested entry point, not a mandatory prerequisite. */
export const courseGuides: Record<string, CourseGuide> = {
  'diffusion-models-applications': {
    title: { zh: '擴散模型與 Flow Matching', en: 'Diffusion Models and Their Applications' },
    goal: { zh: '想理解生成模型如何從雜訊產生資料，並串起訓練、取樣與生成時的引導。', en: 'Understand how noise becomes data, connecting training, sampling and test-time steering.' },
    background: { zh: '建議熟悉微分、機率與基本神經網路；需要時可搭配基礎教材補讀。', en: 'Some calculus, probability and neural network basics help. Use the foundation notes alongside the course.' },
    foundations: ['mathematical-foundations', 'machine-learning-foundations'],
  },
  'geometric-deep-learning': {
    title: { zh: '幾何深度學習', en: 'Geometric Deep Learning' },
    goal: { zh: '想理解對稱性如何決定模型設計，從 CNN、Attention 走到 GNN 與幾何資料。', en: 'See how symmetry shapes model design, from CNNs and attention to GNNs and geometric data.' },
    background: { zh: '建議熟悉向量、矩陣與基本神經網路；對稱性的觀念會從問題開始建立。', en: 'Familiarity with vectors, matrices and neural networks helps. Symmetry is introduced through concrete problems.' },
    foundations: ['mathematical-foundations', 'machine-learning-foundations'],
  },
  'mathematical-foundations': {
    title: { zh: '數學基礎', en: 'Mathematical Foundations' },
    goal: { zh: '讀機器學習教材時卡在數學？從梯度、機率到 ODE、SDE，依需要補上工具。', en: 'Get unstuck on the math in machine learning: gradients, probability, ODEs and SDEs, as you need them.' },
    background: { zh: '從梯度開始複習微分；也可以展開單元，直接找目前需要的工具。', en: 'Start with gradients to revisit differentiation, or expand the units to find a specific tool.' },
    foundations: [],
  },
  'machine-learning-foundations': {
    title: { zh: '機器學習基礎', en: 'Machine Learning Foundations' },
    goal: { zh: '想先弄懂資料、loss、訓練與評估，再進入神經網路與生成模型。', en: 'Build an understanding of data, loss, training and evaluation before neural networks and generative models.' },
    background: { zh: '從具體的學習問題開始；推導時會用到基本微分與機率，可搭配數學基礎。', en: 'Begin with a concrete learning problem. Basic calculus and probability support the derivations.' },
    foundations: ['mathematical-foundations'],
  },
};
