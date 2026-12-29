import pcn from '../assets/research-highlights/pcn-paper-collage.png';
import type { ImageMetadata } from 'astro';
import { withBase } from '../lib/url';
import rigidity from '../assets/research-highlights/rigidity-paper-collage.png';
import protein from '../assets/research-highlights/protein-paper-collage.png';
import flow from '../assets/research-highlights/flow-paper-collage.png';
import tempering from '../assets/research-highlights/tempering-paper-collage.png';

import rmflow from '../assets/research-highlights/rmflow-paper-collage.png';
import frame from '../assets/research-highlights/frame-paper-collage.png';
import spt from '../assets/research-highlights/spt-paper-collage.png';
import steerable from '../assets/research-highlights/steerable-paper-collage.png';

interface FigureArt {
  image: ImageMetadata;
  source: string;
  alt: Record<'zh' | 'en', string>;
  caption: Record<'zh' | 'en', string>;
}

export const researchFigureArt: Record<string, FigureArt> = {
  pcn: { image: pcn, source: 'https://openreview.net/pdf?id=N7zXHlKXnl#page=1', alt: { zh: '論文原圖對照 FK Steering 集中在單一 mode 與 RpCN 找到多個 modes 的結果。', en: 'Original paper comparison of FK Steering collapsing to one mode and RpCN recovering multiple modes.' }, caption: { zh: '論文 Fig. 1 原圖：Gaussian 到 multimodal target 的 transport 範例。', en: 'Original Figure 1: transport from a Gaussian to a multimodal target.' } },
  rmflow: { image: rmflow, source: "https://proceedings.iclr.cc/paper_files/paper/2026/file/7b8c48c00dd5e3090ba0976e297fae5c-Paper-Conference.pdf", alt: {"zh": "RMFlow 論文原圖：MeanFlow 與 RMFlow 的分子生成對照，以及 transport 後的 noise-injection refinement。", "en": "RMFlow paper figures comparing molecular samples and showing transport followed by noise-injection refinement."}, caption: {"zh": "論文 Fig. 2、3 原圖拼版；保留原始對照與標籤。", "en": "Composed from paper Figures 2 and 3 with original comparisons and labels."} },
  frame: { image: frame, source: "https://raw.githubusercontent.com/mlresearch/v235/main/assets/baker24a/baker24a.pdf", alt: {"zh": "論文中的 NH3 旋轉輸入及 PCA、learning-based、本文 normalization 結果。", "en": "Paper panels showing rotated NH3 inputs and PCA, learned and proposed normalization."}, caption: {"zh": "論文 Fig. 1 四列原圖改排為 2×2，依序為輸入、PCA、learning-based 與本文方法。", "en": "Figure 1 rows rearranged into a 2×2 layout: input, PCA, learned and proposed normalization."} },
  spt: { image: spt, source: "https://raw.githubusercontent.com/mlresearch/v306/main/assets/wang26da/wang26da.pdf", alt: {"zh": "論文中 FK Steering 與 SPT 的尖峰分布取樣對照，以及 Wasserstein distance 結果。", "en": "Paper comparison of FK Steering and SPT on a sharp distribution, with Wasserstein distance results."}, caption: {"zh": "論文 Fig. 1 原圖重排：一維尖峰分布的 sampling 範例與距離比較。", "en": "Rearranged Figure 1: a one-dimensional sharp-distribution sampling example and distance comparison."} },
  steerable: { image: steerable, source: "https://proceedings.iclr.cc/paper_files/paper/2024/file/d74d002a9154b4cc433a234feb27c5f4-Paper-Conference.pdf", alt: {"zh": "論文中的 k-hop 局部結構反例與固定 feature dimension 的 feature type 實驗曲線。", "en": "Paper figures showing a k-hop graph example and feature-type experiments at fixed feature dimension."}, caption: {"zh": "論文 Fig. 1、2 原圖拼版：局部結構反例與 feature type 的實驗分析。", "en": "Composed from paper Figures 1 and 2: a local-structure example and feature-type experiments."} },

  rigidity: {
    image: rigidity,
    source: withBase('assets/ICLR25/ICLR_2025_oral_poster.pdf') + '#page=1',
    alt: { zh: '上排為論文中的蛋白質、radial cutoff 圖與 SCHull 圖對照；下排使用海報原圖，由左至右呈現點雲、球面投影、球面凸包與 SCHull 圖。', en: 'Top: paper panels comparing the protein, radial cutoff graph and SCHull graph. Bottom: original poster diagrams arranged left to right as point cloud, sphere projection, spherical convex hull and SCHull graph.' },
    caption: { zh: '上排：論文 Fig. 1(a–c)；下排：ICLR 2025 Oral poster 的建構流程，橫向重排。', en: 'Top: paper Figure 1(a–c). Bottom: construction diagrams from the ICLR 2025 Oral poster, rearranged left to right.' },
  },
  protein: {
    image: protein,
    source: 'https://proceedings.neurips.cc/paper_files/paper/2025/file/fb6279dab0e9282261e4311301b7f822-Paper-Conference.pdf#page=6',
    alt: { zh: '論文圖 4 的原始圖形重新編排：殘基分組形成局部圖，再組成跨結構圖。', en: 'Original Figure 4 panels rearranged from grouped residues to intra-structural graphs and an inter-structural graph.' },
    caption: { zh: '論文 Fig. 4 裁切重排；杏橙箭頭為拼版時新增的閱讀導引。', en: 'Cropped and rearranged from Figure 4. Apricot arrows were added as layout guides.' },
  },
  flow: {
    image: flow,
    source: 'https://proceedings.mlr.press/v267/huang25ag/huang25ag.pdf#page=5',
    alt: { zh: '上方為論文中的 FM 與 FDM 機率路徑曲面，下方為 FM、FDM 和真實棋盤分布的生成結果。', en: 'Paper figures comparing FM and FDM probability paths above, with FM, FDM and ground-truth checkerboard samples below.' },
    caption: { zh: '論文 Fig. 3、4 原圖裁切拼版；上方 FM／FDM 為補充辨識標籤。', en: 'Cropped and composed from Figures 3 and 4; FM/FDM headers were added for identification.' },
  },
  tempering: {
    image: tempering,
    source: 'https://openreview.net/pdf?id=RdCA2rtWXR#page=4',
    alt: { zh: 'Workshop 原圖拼版：Best-of-K、SMC 與 Parallel Tempering 比較，及 PT-MDM 在 7JJK 與 1F0M 的蛋白質案例。', en: 'Workshop figure collage: Best-of-K, SMC and parallel tempering comparison, with PT-MDM protein examples for 7JJK and 1F0M.' },
    caption: { zh: '圖源：前身 ICML 2026 GenBio workshop，Fig. 1、2。右上為 7JJK，右下為 1F0M。', en: 'From Figures 1 and 2 of the earlier ICML 2026 GenBio workshop paper, not the ICLR 2027 version. Upper right: 7JJK; lower right: 1F0M.' },
  },
};
