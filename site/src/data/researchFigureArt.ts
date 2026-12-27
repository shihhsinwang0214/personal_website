import type { ImageMetadata } from 'astro';
import { withBase } from '../lib/url';
import rigidity from '../assets/research-highlights/rigidity-paper-collage.png';
import protein from '../assets/research-highlights/protein-paper-collage.png';
import flow from '../assets/research-highlights/flow-paper-collage.png';
import tempering from '../assets/research-highlights/tempering-paper-collage.png';

interface FigureArt {
  image: ImageMetadata;
  source: string;
  alt: Record<'zh' | 'en', string>;
  caption: Record<'zh' | 'en', string>;
}

export const researchFigureArt: Record<string, FigureArt> = {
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
