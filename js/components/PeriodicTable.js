import { CATEGORIES } from '../data/categories.js';
import { formatMass, formatState, escapeHtml } from '../utils/formatters.js';

export class PeriodicTable {
  constructor({ gridEl, tooltipEl, metaEl, onSelectElement }) {
    this.gridEl = gridEl;
    this.tooltipEl = tooltipEl;
    this.metaEl = metaEl;
    this.onSelectElement = onSelectElement;
  }

  render({ elements, matchedNumbers, sortBy, favorites }) {
    const isSortedView = sortBy !== 'number';
    this.gridEl.classList.toggle('sorted-grid', isSortedView);

    const matchedSet = new Set(matchedNumbers);
    const favSet = new Set(favorites);
    const visibleCount = matchedNumbers.length;

    if (this.metaEl) {
      this.metaEl.textContent = `Showing ${visibleCount} of 118 elements`;
    }

    if (visibleCount === 0 && isSortedView) {
      this.gridEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          No elements match your current search or filter criteria. Try resetting filters.
        </div>`;
      return;
    }

    const fragments = [];

    if (!isSortedView) {
      fragments.push(`
        <div class="series-marker" style="grid-row: 6; grid-column: 3;">
          <span>57–71</span>
          <small>La–Lu</small>
        </div>
        <div class="series-marker" style="grid-row: 7; grid-column: 3;">
          <span>89–103</span>
          <small>Ac–Lr</small>
        </div>
        <div class="series-label-cell" style="grid-row: 9;">Lanthanides</div>
        <div class="series-label-cell" style="grid-row: 10;">Actinides</div>
      `);
    }

    const itemsToRender = isSortedView
      ? elements.filter((el) => matchedSet.has(el.number))
      : elements;

    for (const el of itemsToRender) {
      const cat = CATEGORIES[el.category];
      const isDimmed = !isSortedView && !matchedSet.has(el.number);
      const isFav = favSet.has(el.number);
      const gridPos = isSortedView
        ? ''
        : `style="grid-row: ${el.gridRow}; grid-column: ${el.gridCol}; --cat-color: ${cat.color};"`;
      const tileStyle = isSortedView ? `style="--cat-color: ${cat.color};"` : gridPos;

      fragments.push(`
        <button
          type="button"
          class="element-tile ${isDimmed ? 'dimmed' : ''} ${isFav ? 'fav-active' : ''}"
          data-number="${el.number}"
          aria-label="${escapeHtml(el.name)} (${escapeHtml(el.symbol)}), Atomic number ${el.number}"
          ${tileStyle}
        >
          <span class="tile-num">${el.number}</span>
          <span class="tile-symbol">${escapeHtml(el.symbol)}</span>
          <span class="tile-name">${escapeHtml(el.name)}</span>
          <span class="tile-mass">${escapeHtml(formatMass(el))}</span>
        </button>
      `);
    }

    this.gridEl.innerHTML = fragments.join('');
    this.bindTileEvents(elements);
  }

  bindTileEvents(elements) {
    const byNum = new Map(elements.map((e) => [e.number, e]));
    const tiles = this.gridEl.querySelectorAll('.element-tile');

    tiles.forEach((tile) => {
      const num = Number(tile.dataset.number);
      const el = byNum.get(num);
      if (!el) return;

      tile.addEventListener('click', () => {
        this.hideTooltip();
        this.onSelectElement(el);
      });

      tile.addEventListener('mouseenter', (ev) => this.showTooltip(el, ev));
      tile.addEventListener('mousemove', (ev) => this.positionTooltip(ev));
      tile.addEventListener('mouseleave', () => this.hideTooltip());
    });
  }

  showTooltip(el, ev) {
    const cat = CATEGORIES[el.category];
    this.tooltipEl.innerHTML = `
      <strong style="color: ${cat.color};">${el.number}. ${escapeHtml(el.name)} (${escapeHtml(el.symbol)})</strong>
      <span>Category: ${escapeHtml(cat.name)}</span>
      <span>Mass: ${escapeHtml(formatMass(el))}</span>
      <span>State (RT): ${escapeHtml(formatState(el))}</span>
    `;
    this.tooltipEl.classList.add('visible');
    this.positionTooltip(ev);
  }

  positionTooltip(ev) {
    const pad = 14;
    const rect = this.tooltipEl.getBoundingClientRect();
    let x = ev.clientX + pad;
    let y = ev.clientY + pad;
    if (x + rect.width > window.innerWidth - 10) {
      x = ev.clientX - rect.width - pad;
    }
    if (y + rect.height > window.innerHeight - 10) {
      y = ev.clientY - rect.height - pad;
    }
    this.tooltipEl.style.left = `${x}px`;
    this.tooltipEl.style.top = `${y}px`;
  }

  hideTooltip() {
    this.tooltipEl.classList.remove('visible');
  }
}
