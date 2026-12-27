import { publications } from './content';

export const publicationAnchor = (title: string) => `pub-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`;
const papers = publications.flatMap(group => group.items);
const entries = [
  { kind: 'rigidity', title: 'A Theoretically-Principled Sparse, Connected, and Rigid Graph Representation of Molecules',
    question: { zh: '稀疏的分子圖，也能保留連通性與剛性嗎？', en: 'Can a sparse molecular graph remain connected and rigid?' },
    description: { zh: '從稀疏、連通與剛性三個要求，重新思考分子圖表示。', en: 'Revisit molecular graph representations through sparsity, connectivity and rigidity.' } },
  { kind: 'protein', title: 'Towards Multiscale Graph-based Protein Learning with Geometric Secondary Structural Motifs',
    question: { zh: '蛋白質的局部幾何，如何連成多尺度表示？', en: 'How can local protein geometry inform multiscale representations?' },
    description: { zh: '以幾何次級結構 motifs，探索多尺度的蛋白質圖學習。', en: 'Explore multiscale protein graph learning with geometric secondary structural motifs.' } },
  { kind: 'flow', title: 'Improving Flow Matching by Aligning Flow Divergence',
    question: { zh: '對齊 flow divergence，能改善 Flow Matching 嗎？', en: 'What if flow matching also aligns flow divergence?' },
    description: { zh: '同時對齊 velocity field 與 flow divergence，改善 Flow Matching 的生成品質。', en: 'Bring flow-divergence alignment into the flow-matching learning problem.' } },
  { kind: 'tempering', title: 'Enhancing Parallel Tempering for Test-Time Steering in Masked Diffusion Models',
    question: { zh: '如何讓 Masked Diffusion 的生成更符合需求？', en: 'How can we better steer masked diffusion at test time?' },
    description: { zh: '以 Parallel Tempering 探索生成時的引導；這是先前 workshop 論文的正式會議版本。', en: 'Explore test-time steering with parallel tempering, in the full conference version of our earlier workshop paper.' } },
];

export const researchHighlights = entries.map(entry => {
  const paper = papers.find(paper => paper.title === entry.title);
  if (!paper) throw new Error(`Missing research highlight: ${entry.title}`);
  return { ...entry, paper };
});
