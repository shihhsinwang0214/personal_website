import { publications } from './content';

export const publicationAnchor = (title: string) => `pub-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`;
const papers = publications.flatMap(group => group.items);
const entries = [
  { kind: 'rigidity', title: 'A Theoretically-Principled Sparse, Connected, and Rigid Graph Representation of Molecules',
    question: { zh: 'Molecular graph 如何兼顧 sparsity、connectivity 與 rigidity？', en: 'Can a sparse molecular graph remain connected and rigid?' },
    description: { zh: '透過 spherical convex hull 建立 molecular graph，兼顧結構完整性與計算效率。', en: 'Revisit molecular graph representations through sparsity, connectivity and rigidity.' } },
  { kind: 'protein', title: 'Towards Multiscale Graph-based Protein Learning with Geometric Secondary Structural Motifs',
    question: { zh: '如何用 structural motifs 學習 multiscale protein representations？', en: 'How can local protein geometry inform multiscale representations?' },
    description: { zh: '以 secondary structure motifs 建立 hierarchical graph，讓 GNN 同時學習 motif 內部與彼此之間的結構關係。', en: 'Explore multiscale protein graph learning with geometric secondary structural motifs.' } },
  { kind: 'flow', title: 'Improving Flow Matching by Aligning Flow Divergence',
    question: { zh: '對齊 flow divergence，能改善 Flow Matching 嗎？', en: 'What if flow matching also aligns flow divergence?' },
    description: { zh: '同時對齊 velocity field 與他的 divergence，改善 Flow Matching 的生成品質。', en: 'Bring flow-divergence alignment into the flow-matching learning problem.' } },
  { kind: 'tempering', title: 'Enhancing Parallel Tempering for Test-Time Steering in Masked Diffusion Models',
    question: { zh: '如何讓 Masked Diffusion Models 的 test-time steering 更有效？', en: 'How can we better steer masked diffusion at test time?' },
    description: { zh: '用 Parallel Tempering 在不同 temperature 之間交換 samples，讓模型更有效地探索高 reward 的結果。', en: 'Explore test-time steering with parallel tempering, in the full conference version of our earlier workshop paper.' } },
];

export const researchHighlights = entries.map(entry => {
  const paper = papers.find(paper => paper.title === entry.title);
  if (!paper) throw new Error(`Missing research highlight: ${entry.title}`);
  return { ...entry, paper };
});
