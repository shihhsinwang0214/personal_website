import { publications } from './content';

export const publicationAnchor = (title: string) => `pub-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}`;
const papers = publications.flatMap(group => group.items);
const entries = [
  { kind: 'rigidity', title: 'A Theoretically-Principled Sparse, Connected, and Rigid Graph Representation of Molecules',
    question: { zh: '連線少一點，還能保留分子的完整結構嗎？', en: 'Can fewer connections still preserve molecular structure?' },
    problem: { zh: '把分子交給模型前，通常先把原子連成 graph。連太多，計算變慢；連太少，又可能讓 graph 斷開，或遺失空間資訊。', en: 'Molecules are often represented as graphs before a model learns from them. Too many edges make computation expensive; too few can disconnect the graph or lose spatial information.' },
    description: { zh: '以 spherical convex hull 建立 molecular graph，讓連線更精簡，同時提供 connectivity 與 rigidity 的理論保證。', en: 'SCHull uses spherical convex hulls to build sparse molecular graphs with theoretical guarantees for connectivity and rigidity.' } },
  { kind: 'protein', title: 'Towards Multiscale Graph-based Protein Learning with Geometric Secondary Structural Motifs',
    question: { zh: '只看局部，怎麼理解整個蛋白質？', en: 'How can a model connect local details to the whole protein?' },
    problem: { zh: '蛋白質中的不同部位會彼此影響，卻不一定相鄰。現有 GNN 要有效掌握這些跨區域的關係，往往難以兼顧計算效率。', en: 'Parts of a protein can interact even when they are far apart. Capturing these relationships efficiently remains a challenge for residue-level GNNs.' },
    description: { zh: '以 secondary structure motifs 建立 hierarchical graph，分別學習 motif 內部與彼此之間的關係，連起局部與整體結構。', en: 'We organize secondary structure motifs into a hierarchical graph, learning interactions within each motif and relationships between motifs.' } },
  { kind: 'flow', title: 'Improving Flow Matching by Aligning Flow Divergence',
    question: { zh: '訓練誤差低，生成結果就一定準嗎？', en: 'Does low training error guarantee accurate generation?' },
    problem: { zh: 'Flow Matching 學習如何把雜訊變成資料。但即使 velocity field 的訓練誤差很小，生成過程中的資料分布仍可能偏離目標。', en: 'Flow Matching learns to transform noise into data. Yet a small velocity-field training error alone does not ensure that the learned probability path follows the target.' },
    description: { zh: '同時對齊 velocity field 與他的 divergence，改善 Flow Matching 的生成品質。', en: 'Bring flow-divergence alignment into the flow-matching learning problem.' } },
  { kind: 'tempering', title: 'Enhancing Parallel Tempering for Test-Time Steering in Masked Diffusion Models',
    question: { zh: '模型會生成，為什麼還是找不到想要的結果？', en: 'A model can generate. Can it find what you actually need?' },
    problem: { zh: '產生合理的蛋白質或 DNA，只是第一步；我們還希望它符合指定目標。現有 test-time steering 可能卡在次佳結果，或需要大量 sampling 才能找到更好的候選。', en: 'Generating plausible proteins or DNA is only a start: candidates must also meet a specific objective. Existing test-time steering can get stuck in suboptimal outcomes or require a large sampling budget.' },
    description: { zh: '以 Parallel Tempering 在不同 temperature 之間交換 samples，幫助 Masked Diffusion Models 探索更多可能，更有效地尋找符合目標的結果。', en: 'Parallel Tempering exchanges samples across temperatures, helping Masked Diffusion Models explore more possibilities and search for candidates that better meet the objective.' } },
];

export const researchHighlights = entries.map(entry => {
  const paper = papers.find(paper => paper.title === entry.title);
  if (!paper) throw new Error(`Missing research highlight: ${entry.title}`);
  return { ...entry, paper };
});
