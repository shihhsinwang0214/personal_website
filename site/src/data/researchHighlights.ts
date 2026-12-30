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
  { kind: "pcn", title: "Test-Time Sequential Steering of Diffusion Models via Preconditioned Crank-Nicolson",
    question: {"zh": "引導生成時，為什麼好結果總是長得差不多？", "en": "Why can steering collapse many good answers into just one?"},
    problem: {"zh": "目標可能有多種好答案，但現有 steering 方法可能只找到其中一種，或需要 reward gradient 才能調整生成。", "en": "A reward can have several good solutions, yet existing steering methods may collapse to one mode or require reward gradients."},
    description: {"zh": "在 diffusion 的 reverse transitions 中加入 pCN sampling，再結合 Parallel Tempering 探索不同 modes，讓結果符合目標，也保留多樣性。", "en": "We steer diffusion reverse transitions using pCN sampling and extend it with parallel tempering to explore multiple high-reward modes, with or without reward gradients."} },
  { kind: "spt", title: "Test-Time Guidance for Flow-Based Generative Models via Parallel Tempering on Source Distributions",
    question: {"zh": "目標無法微分，還能引導模型生成嗎？", "en": "Can generation be guided when the objective has no gradient?"},
    problem: {"zh": "指定目標不一定能提供 gradient。現有 guidance 也可能卡在複雜的搜尋空間，難以找到不同的高 reward 結果。", "en": "A reward may not provide gradients, and complex search landscapes can trap existing guidance methods away from other high-reward outcomes."},
    description: {"zh": "Source Parallel Tempering（SPT）把搜尋移到 source space，結合局部探索與 Parallel Tempering，在不依賴 reward gradient 的情況下尋找符合目標的結果。", "en": "Source Parallel Tempering searches in source space, combining local exploration and parallel tempering without requiring reward gradients."} },
  { kind: "rmflow", title: "RMFlow: Refined Mean Flow by a Noise-Injection Step for Multimodal Generation",
    question: {"zh": "只生成一步很快，但品質能跟得上嗎？", "en": "Can one-step generation deliver the quality we need?"},
    problem: {"zh": "MeanFlow 能以一次模型計算完成生成，但只用 1-NFE 時，生成分布與資料仍可能有明顯落差。", "en": "MeanFlow can generate with a single model evaluation, yet 1-NFE samples can still differ substantially from the data distribution."},
    description: {"zh": "RMFlow 在一次 MeanFlow transport 後加入 noise-injection refinement，並調整訓練目標，在維持 1-NFE 的同時改善生成品質。", "en": "RMFlow follows one MeanFlow transport with noise-injection refinement and a revised training objective, improving generation while retaining 1-NFE."} },
  { kind: "frame", title: "An Explicit Frame Construction for Normalizing 3D Point Clouds",
    question: {"zh": "同一個形狀轉個方向，模型就不認得了？", "en": "Does rotating the same shape confuse the model?"},
    problem: {"zh": "3D point clouds 通常沒有固定朝向。現有 normalization 方法可能在特定或對稱形狀上失效，或需要大量資料學習如何對齊。", "en": "3D point clouds often lack a shared orientation. Existing normalization methods can fail on particular or symmetric inputs, or require substantial training data."},
    description: {"zh": "直接構造 reference frame，將不同朝向的 point clouds 正規化，讓後續模型能專注學習形狀本身，並提供理論保證。", "en": "We explicitly construct reference frames to normalize point clouds, with theoretical guarantees and compatibility with downstream learning frameworks."} },
  { kind: "steerable", title: "Rethinking the Benefits of Steerable Features in 3D Equivariant Graph Neural Networks",
    question: {"zh": "模型的幾何特徵越高階，就一定越有用嗎？", "en": "Do higher-order geometric features always help?"},
    problem: {"zh": "Equivariant GNNs 常使用不同 type 的 steerable features。但表現提升究竟來自更高的 type，還是只是 feature dimension 增加？", "en": "Equivariant GNNs use steerable features of different types. Do gains come from a higher feature type, or from increasing feature dimension?"},
    description: {"zh": "結合理論分析與實驗，拆開 feature type 與 dimension 的影響，釐清固定 dimension 時提高 type 的效益，以及局部 invariant features 的限制。", "en": "Theory and experiments separate feature type from dimension, examining the benefits of higher types at fixed dimension and the limitations of local invariant features."} },
];


export const researchTopics = [
  { id: 'geometry', label: 'Geometric Deep Learning', guide: { zh: '如何讓模型理解 3D 結構、旋轉與分子中的關係？', en: 'How can models understand 3D structure, rotations and molecular relationships?' } },
  { id: 'flow', label: 'Flow Matching', guide: { zh: '如何讓學到的 velocity field 帶出更準確的生成分布？', en: 'How can learned velocity fields produce more accurate distributions?' } },
  { id: 'fewstep', label: 'Single-step / Few-step Generation', guide: { zh: '如何減少 sampling steps，同時維持生成品質？', en: 'How can we reduce sampling steps while preserving sample quality?' } },
  { id: 'steering', label: 'Test-time Steering', guide: { zh: '模型訓練好後，如何讓生成結果符合指定目標？', en: 'After training, how can generation be guided toward a desired objective?' } },
];
const topicByKind: Record<string, string> = {"rigidity": "geometry", "protein": "geometry", "frame": "geometry", "steerable": "geometry", "flow": "flow", "rmflow": "fewstep", "tempering": "steering", "pcn": "steering", "spt": "steering"};
const previews: Record<string, { problem: { zh: string; en: string }; contribution: { zh: string; en: string } }> = {
  "rigidity": {
    "problem": {
      "zh": "連線太多會拖慢計算，太少又可能漏掉分子的空間資訊。",
      "en": "Too many edges are expensive; too few can lose molecular geometry."
    },
    "contribution": {
      "zh": "以 spherical convex hull 建立兼顧 sparsity、connectivity 與 rigidity 的 molecular graph。",
      "en": "Spherical convex hulls provide sparse molecular graphs with connectivity and rigidity guarantees."
    }
  },
  "protein": {
    "problem": {
      "zh": "模型需要連起蛋白質的局部結構與跨區域關係，同時控制計算成本。",
      "en": "Protein models need both local detail and long-range relationships at manageable cost."
    },
    "contribution": {
      "zh": "以 secondary structure motifs 建立 hierarchical graph，分別學習局部與整體關係。",
      "en": "A hierarchy of secondary structure motifs connects within-motif and between-motif learning."
    }
  },
  "flow": {
    "problem": {
      "zh": "Velocity field 的訓練誤差很小，生成分布仍可能偏離目標。",
      "en": "A small velocity-field training error alone does not ensure an accurate probability path."
    },
    "contribution": {
      "zh": "同時對齊 velocity field 與他的 divergence，改善 Flow Matching 的生成品質。",
      "en": "Match both the velocity field and its divergence to improve Flow Matching."
    }
  },
  "rmflow": {
    "problem": {
      "zh": "1-NFE 很快，但 MeanFlow 的生成品質仍可能不足。",
      "en": "One model evaluation is fast, but MeanFlow sample quality can fall short."
    },
    "contribution": {
      "zh": "在一次 MeanFlow transport 後加入 noise-injection refinement，維持 1-NFE 並改善品質。",
      "en": "Noise-injection refinement improves one-step MeanFlow generation while retaining 1-NFE."
    }
  },
  "frame": {
    "problem": {
      "zh": "同一個 3D point cloud 換個朝向，既有 normalization 可能失效。",
      "en": "Existing normalization can fail when a point cloud changes orientation."
    },
    "contribution": {
      "zh": "直接構造 reference frame，讓不同朝向的資料能以一致方式交給模型。",
      "en": "Explicit reference frames normalize orientations for downstream models."
    }
  },
  "steerable": {
    "problem": {
      "zh": "更高的 feature type 帶來的進步，可能混合了 dimension 增加的影響。",
      "en": "Higher feature types and larger dimensions are often confounded."
    },
    "contribution": {
      "zh": "拆開 feature type 與 dimension，分析 steerable features 真正帶來的效益。",
      "en": "Theory and experiments isolate feature type from feature dimension."
    }
  },
  "pcn": {
    "problem": {
      "zh": "Steering 可能只找到單一 mode，錯過其他同樣符合目標的結果。",
      "en": "Steering can collapse to one mode and miss other good solutions."
    },
    "contribution": {
      "zh": "以 pCN sampling 與 Parallel Tempering 探索多個 high-reward modes。",
      "en": "pCN sampling and parallel tempering explore multiple high-reward modes."
    }
  },
  "spt": {
    "problem": {
      "zh": "Reward 不一定提供 gradient，guidance 也可能卡在複雜的搜尋空間。",
      "en": "Rewards may lack gradients, and complex landscapes can trap guidance."
    },
    "contribution": {
      "zh": "在 source space 使用 Parallel Tempering，搜尋符合目標的 samples。",
      "en": "Source Parallel Tempering searches for high-reward samples in source space."
    }
  },
  "tempering": {
    "problem": {
      "zh": "合理的蛋白質或 DNA，還不一定符合指定目標。",
      "en": "Plausible proteins or DNA may still fail to meet a desired objective."
    },
    "contribution": {
      "zh": "以 Parallel Tempering 協調不同 temperature 的探索，改善 Masked Diffusion Models 的 test-time steering。",
      "en": "Parallel Tempering improves test-time steering for Masked Diffusion Models."
    }
  }
};

export const researchHighlights = entries.map(entry => {
  const paper = papers.find(paper => paper.title === entry.title);
  if (!paper) throw new Error(`Missing research highlight: ${entry.title}`);
  return { ...entry, paper, topic: topicByKind[entry.kind], preview: previews[entry.kind], conference: paper.venue.match(/^(ICLR|ICML|NeurIPS)/)![0] };
});

// Fail the build if a main-conference publication is omitted or counted twice.
const mainConferencePapers = papers.filter(p => /^(ICLR|ICML|NeurIPS) \d{4}(?: \[[^\]]+\])?$/.test(p.venue));
const highlightTitles = new Set(researchHighlights.map(h => h.paper.title));
if (highlightTitles.size !== researchHighlights.length || mainConferencePapers.length !== researchHighlights.length || mainConferencePapers.some(p => !highlightTitles.has(p.title))) {
  throw new Error('Research highlights must cover every ICLR, ICML and NeurIPS main-conference publication exactly once.');
}
