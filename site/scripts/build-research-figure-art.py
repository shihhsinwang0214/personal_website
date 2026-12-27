"""Reproduce the research-card crops from source PDFs without redrawing scientific content.

Run from the repository root with PyMuPDF installed. Source files and PDF-point crop
rectangles are recorded in crops.json; downloaded PDFs stay in ignored output/.
"""
from pathlib import Path
from contextlib import ExitStack
import hashlib, json, math
import fitz

ROOT = Path(__file__).resolve().parents[2]
DEST = ROOT / 'site/src/assets/research-highlights'
recipe = json.loads((DEST/'crops.json').read_text())
audit = []
for figure in recipe['figures']:
    source_path = ROOT / figure['source_file']
    with ExitStack() as stack:
        source = stack.enter_context(fitz.open(source_path))
        result = stack.enter_context(fitz.open())
        documents = {figure['source_file']: source}
        additional_sources = {}
        page = result.new_page(width=recipe['canvas'][0], height=recipe['canvas'][1])
        for panel in figure['panels']:
            clip = fitz.Rect(panel['clip'])
            panel_file = panel.get('source_file', figure['source_file'])
            if panel_file not in documents:
                panel_path = ROOT / panel_file
                documents[panel_file] = stack.enter_context(fitz.open(panel_path))
                additional_sources[panel_file] = {
                    'source_file': panel_file,
                    'source_url': panel['source_url'],
                    'source_version': panel['source_version'],
                    'sha256': hashlib.sha256(panel_path.read_bytes()).hexdigest(),
                }
            panel_source = documents[panel_file]
            original = panel_source[panel['page']-1]
            if not original.rect.contains(clip):
                raise ValueError(f"Crop outside source page: {figure['id']}")
            page.show_pdf_page(fitz.Rect(panel['place']), panel_source, panel['page']-1, clip=clip)
        for x1,y1,x2,y2 in figure.get('arrows', []):
            color = (0.91, 0.63, 0.37)
            page.draw_line((x1,y1),(x2,y2), color=color, width=7)
            angle = math.atan2(y2-y1,x2-x1)
            arms = [(x2-24*math.cos(angle-d),y2-24*math.sin(angle-d)) for d in [0.5,-0.5]]
            page.draw_polyline([arms[0],(x2,y2),arms[1]], color=color, width=7)
        for x,y,label in figure.get('labels', []):
            page.insert_text((x,y),label,fontsize=figure.get('label_font_size',44),fontname='hebo',color=(0.14,0.22,0.30))
        page.get_pixmap(alpha=False).save(DEST/f"{figure['id']}-paper-collage.png")
        record = {'id':figure['id'], 'source_url':figure['source_url'], 'source_version':figure['source_version'], 'sha256':hashlib.sha256(source_path.read_bytes()).hexdigest(), 'panels':figure['panels']}
        if additional_sources:
            record['additional_sources'] = list(additional_sources.values())
        audit.append(record)
        print(figure['id'], source_path.name)
(DEST/'sources.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n')
