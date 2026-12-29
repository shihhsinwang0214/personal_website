# Research figure collages

These images use the author's original conference- and workshop-paper figures,
not generated scientific drawings. Plot values, graph vertices, edges and labels are
preserved. Crops, placements, PDF page numbers, public sources and source SHA-256
checksums are recorded in `crops.json` and `sources.json`.

- `rigidity-paper-collage.png`: top row from ICLR 2025 Oral paper, Figure 1(a–c).
  Bottom row uses the four original construction diagrams from the linked Oral
  poster (`site/public/assets/ICLR25/ICLR_2025_oral_poster.pdf`), rearranged left to
  right. Apricot arrows and Step 1–3 labels are new layout guides.
- `protein-paper-collage.png`: NeurIPS 2025 paper, Figure 4. The original three panels
  are rearranged. The two apricot arrows are new layout guides.
- `flow-paper-collage.png`: ICML 2025 paper, Figures 3 and 4. Original probability-path
  surfaces and checkerboard samples are composed together. FM/FDM headers are new
  identification labels; the original sample captions are preserved.

- `tempering-paper-collage.png`: ICML 2026 GenBio workshop paper, Figures 1 and 2.
  This is explicitly credited as the earlier workshop version, not the ICLR 2027 paper.

Reproduce from repository root:

```sh
python3 -m pip install pymupdf
python3 site/scripts/build-research-figure-art.py
```

Download the source PDFs to the ignored `output/research-paper-art/sources/`
paths listed in the recipe first. The two OpenReview PDFs may need to be downloaded in a browser first.
The script uses PDF clipping and placement, then rasterizes at 1600×1000; it does not
redraw or synthesize paper content. Astro creates responsive WebP versions for the site.

Additional main-conference figures:
- RMFlow: ICLR 2026 Figures 2 and 3.
- Frame construction: ICML 2024 Figure 1, rows rearranged into 2×2.
- Source Parallel Tempering: ICML 2026 Figure 1, panels rearranged.
- Steerable features: ICLR 2024 Figures 1 and 2.

- pCN sequential steering: NeurIPS 2026 Figure 1, from the PDF supplied by the author.
