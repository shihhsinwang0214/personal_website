/** Progressively enhance the complete, linkable nine-paper collection. */
export function initResearchHighlights(section: HTMLElement) {
  const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-highlight]'));
  const controls = section.querySelector<HTMLElement>('.research-highlight-controls')!;
  const conferences = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-conference-filter]'));
  const topics = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-topic-filter]'));
  const views = Array.from(section.querySelectorAll<HTMLButtonElement>('[data-research-view]'));
  const more = section.querySelector<HTMLButtonElement>('[data-research-more]')!;
  const additional = section.querySelector<HTMLElement>('[data-research-additional]')!;
  const reset = section.querySelector<HTMLButtonElement>('[data-research-reset]')!;
  const status = section.querySelector<HTMLElement>('[data-research-count]')!;
  const guide = section.querySelector<HTMLElement>('[data-topic-guide-output]')!;
  const zh = section.dataset.lang === 'zh';
  const defaultGuide = guide.textContent;
  let topic = 'all';
  let conference = 'all';
  let expanded = false;

  function update() {
    let visible = 0;
    cards.forEach((card, index) => {
      const match = (conference === 'all' || card.dataset.conference === conference) && (topic === 'all' || card.dataset.topic === topic);
      card.hidden = !match || (!expanded && index >= 4);
      if (!card.hidden) visible++;
    });
    // Facet counts reflect the other active condition, never the four-paper preview.
    topics.forEach(button => {
      const value = button.dataset.topicFilter!;
      const count = cards.filter(card => (conference === 'all' || card.dataset.conference === conference) && (value === 'all' || card.dataset.topic === value)).length;
      button.querySelector('[data-filter-count]')!.textContent = `· ${count}`;
      button.disabled = value !== 'all' && count === 0;
      button.setAttribute('aria-pressed', String(value === topic));
    });
    conferences.forEach(button => {
      const value = button.dataset.conferenceFilter!;
      const count = cards.filter(card => (topic === 'all' || card.dataset.topic === topic) && (value === 'all' || card.dataset.conference === value)).length;
      button.querySelector('[data-filter-count]')!.textContent = `· ${count}`;
      button.disabled = value !== 'all' && count === 0;
      button.setAttribute('aria-pressed', String(value === conference));
    });
    views.forEach(button => button.setAttribute('aria-pressed', String((button.dataset.researchView === 'all') === expanded)));
    const topicButton = topics.find(button => button.dataset.topicFilter === topic)!;
    guide.textContent = topic === 'all'
      ? (expanded ? (zh ? '選擇主題，可進一步聚焦你想了解的研究問題。' : 'Choose a topic to focus on the research question that interests you.') : defaultGuide)
      : topicButton.dataset.topicGuide!;
    const conditions = [topic !== 'all' ? topicButton.dataset.filterLabel : '', conference !== 'all' ? conference : ''].filter(Boolean);
    const filtered = conditions.length > 0;
    status.textContent = zh
      ? `${expanded ? '全部研究' : '精選研究'}${filtered ? ` · ${conditions.join(' + ')}` : ''} · 顯示 ${visible} / ${cards.length} 篇`
      : `${expanded ? 'All papers' : 'Featured papers'}${filtered ? ` · ${conditions.join(' + ')}` : ''} · Showing ${visible} of ${cards.length}`;
    reset.hidden = !filtered;
    section.querySelector('[data-conference-selection]')!.textContent = conference === 'all' ? '' : `· ${conference}`;
    additional.hidden = !expanded || filtered;
    more.hidden = filtered || cards.length <= 4;
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? (zh ? '收合為四篇精選' : 'Show four featured papers') : (zh ? `查看全部 ${cards.length} 篇研究` : `View all ${cards.length} papers`);
    section.querySelector<HTMLElement>('[data-research-back]')!.hidden = !expanded;
  }

  function focusAt(element: HTMLElement | null) {
    if (!element) return;
    if (!element.matches('button, a[href]')) element.setAttribute('tabindex', '-1');
    element.focus({ preventScroll: true });
    element.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function showFeatured(returnToControls: boolean) {
    expanded = false;
    topic = conference = 'all';
    update();
    if (returnToControls) focusAt(views[0]);
  }
  views.forEach(button => button.addEventListener('click', () => {
    if (button.dataset.researchView === 'featured') showFeatured(false);
    else { expanded = true; update(); }
  }));
  conferences.forEach(button => button.addEventListener('click', () => { conference = button.dataset.conferenceFilter!; expanded = true; update(); }));
  topics.forEach(button => button.addEventListener('click', () => { topic = button.dataset.topicFilter!; expanded = true; update(); }));
  reset.addEventListener('click', () => {
    topic = conference = 'all';
    update();
    // Reset disappears after activation; keep keyboard focus in a visible control.
    topics[0].focus({ preventScroll: true });
  });
  section.querySelector('[data-research-collapse]')!.addEventListener('click', () => showFeatured(true));
  more.addEventListener('click', () => {
    if (expanded) showFeatured(true);
    else { expanded = true; update(); focusAt(additional.querySelector('h3')); }
  });

  function reveal(kind: string) {
    const card = cards.find(card => card.dataset.highlight === kind);
    if (!card) return;
    expanded = true;
    topic = conference = 'all';
    update();
    focusAt(card.querySelector('h3'));
  }
  document.querySelectorAll<HTMLAnchorElement>('[data-research-target]').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, '', link.hash);
    reveal(link.dataset.researchTarget!);
  }));
  const revealHash = () => {
    if (location.hash.startsWith('#research-') && cards.some(card => `#${card.id}` === location.hash)) reveal(location.hash.slice('#research-'.length));
  };
  window.addEventListener('hashchange', revealHash);
  controls.hidden = false;
  update();
  revealHash();
}

/** Keep controls outside the panning surface, even on short mobile viewports. */
export function initResearchFigureDialog(dialog: HTMLDialogElement) {
  if (typeof dialog.showModal !== 'function') return;
  const zh = document.documentElement.lang.startsWith('zh');
  const image = dialog.querySelector<HTMLImageElement>('[data-enlarged-figure]')!;
  const viewport = dialog.querySelector<HTMLElement>('.research-figure-viewport')!;
  const stage = dialog.querySelector<HTMLElement>('.research-figure-stage')!;
  const zoom = dialog.querySelector<HTMLButtonElement>('[data-figure-zoom]')!;
  const hint = dialog.querySelector<HTMLElement>('[data-figure-hint]')!;
  const loading = dialog.querySelector<HTMLElement>('[data-figure-loading]')!;
  const loadMessage = dialog.querySelector<HTMLElement>('[data-figure-load-message]')!;
  const retry = dialog.querySelector<HTMLButtonElement>('[data-figure-retry]')!;
  let trigger: HTMLAnchorElement | undefined;
  let previousOverflow = '';
  let zoomed = false;

  function setZoom(value: boolean, point = { x: .5, y: .5 }) {
    zoomed = value;
    viewport.classList.toggle('is-zoomed', value);
    image.style.width = value ? `${Math.min(image.naturalWidth, Math.max(viewport.clientWidth * 3, 800))}px` : '';
    zoom.setAttribute('aria-pressed', String(value));
    zoom.textContent = value ? (zh ? '縮回全圖' : 'Fit whole figure') : (zh ? '放大細節' : 'Zoom details');
    hint.textContent = value
      ? (zh ? '左右、上下滑動查看細節；點圖片或「縮回全圖」返回。' : 'Scroll in any direction to explore. Tap the image or “Fit whole figure” to return.')
      : (zh ? '點圖片可放大該處，或按「放大細節」查看中央。' : 'Tap a point to zoom there, or use “Zoom details” to view the center.');
    requestAnimationFrame(() => {
      viewport.scrollLeft = value ? image.clientWidth * point.x - viewport.clientWidth / 2 : 0;
      viewport.scrollTop = value ? image.clientHeight * point.y - viewport.clientHeight / 2 : 0;
    });
  }
  function loadImage() {
    stage.setAttribute('aria-busy', 'true');
    loading.hidden = false;
    retry.hidden = true;
    zoom.disabled = true;
    loadMessage.textContent = zh ? '原圖載入中…' : 'Loading original figure…';
    image.src = trigger!.href;
    if (image.complete && image.naturalWidth > 0) loaded();
  }
  function loaded() {
    stage.setAttribute('aria-busy', 'false');
    loading.hidden = true;
    zoom.disabled = false;
  }
  image.addEventListener('load', loaded);
  image.addEventListener('error', () => {
    stage.setAttribute('aria-busy', 'false');
    loadMessage.textContent = zh ? '圖片未能載入，請重試或另開原圖。' : 'Could not load the figure. Retry or open the image in a new tab.';
    retry.hidden = false;
  });
  retry.addEventListener('click', () => { image.removeAttribute('src'); loadImage(); });
  document.querySelectorAll<HTMLAnchorElement>('[data-paper-figure]').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    image.alt = link.querySelector('img')?.alt ?? '';
    dialog.querySelector('#research-figure-dialog-title')!.textContent = link.dataset.figureTitle ?? '';
    dialog.querySelector('[data-enlarged-caption]')!.textContent = link.dataset.figureCaption ?? '';
    dialog.querySelector<HTMLAnchorElement>('[data-enlarged-original]')!.href = link.href;
    dialog.querySelector<HTMLAnchorElement>('[data-enlarged-source]')!.href = link.dataset.figureSource!;
    dialog.querySelector<HTMLDetailsElement>('.research-figure-credit')!.open = false;
    setZoom(false);
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    loadImage();
  }));
  zoom.addEventListener('click', () => setZoom(!zoomed));
  image.addEventListener('click', event => {
    if (zoom.disabled) return;
    if (zoomed) { setZoom(false); return; }
    // object-fit may add white space: map the tap to the actual image, not its box.
    const rect = image.getBoundingClientRect();
    const scale = Math.min(rect.width / image.naturalWidth, rect.height / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    const x = (event.clientX - rect.left - (rect.width - width) / 2) / width;
    const y = (event.clientY - rect.top - (rect.height - height) / 2) / height;
    setZoom(true, { x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    trigger?.focus({ preventScroll: true });
  });
}
