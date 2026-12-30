import { ELEMENTS, getElementByNumber } from '../data/elements.js';
import { CATEGORIES } from '../data/categories.js';
import {
  formatMass,
  formatElectronegativity,
  formatDensity,
  formatTemperature,
  formatState,
  escapeHtml
} from '../utils/formatters.js';

export class CompareView {
  constructor({ containerEl, getCompareIds, onAddId, onRemoveId, onClear }) {
    this.containerEl = containerEl;
    this.getCompareIds = getCompareIds;
    this.onAddId = onAddId;
    this.onRemoveId = onRemoveId;
    this.onClear = onClear;
  }

  render() {
    const ids = this.getCompareIds();
    const selected = ids.map(getElementByNumber).filter(Boolean);

    const optionsHtml = ELEMENTS.map(
      (el) => `<option value="${el.number}">${el.number}. ${escapeHtml(el.name)} (${escapeHtml(el.symbol)})</option>`
    ).join('');

    const pillsHtml = selected
      .map((el) => {
        const cat = CATEGORIES[el.category];
        return `
          <span class="compare-pill" style="border-color: ${cat.color};">
            <strong style="color: ${cat.color};">${escapeHtml(el.symbol)}</strong>
            <span>${escapeHtml(el.name)}</span>
            <button type="button" data-remove="${el.number}" aria-label="Remove ${escapeHtml(el.name)}">×</button>
          </span>
        `;
      })
      .join('');

    const tableHtml =
      selected.length < 2
        ? `<div class="empty-state">Select at least <strong>2 elements</strong> above to compare their properties side by side.</div>`
        : `
          <div class="compare-table-wrap">
            <table class="compare-table">
              <thead>
                <tr>
                  <th>Property</th>
                  ${selected
                    .map(
                      (el) =>
                        `<th><span style="color: ${CATEGORIES[el.category].color};">${escapeHtml(el.symbol)}</span> — ${escapeHtml(el.name)}</th>`
                    )
                    .join('')}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Atomic Number</td>
                  ${selected.map((el) => `<td>${el.number}</td>`).join('')}
                </tr>
                <tr>
                  <td>Atomic Mass</td>
                  ${selected.map((el) => `<td>${escapeHtml(formatMass(el))}</td>`).join('')}
                </tr>
                <tr>
                  <td>Element Category</td>
                  ${selected.map((el) => `<td>${escapeHtml(CATEGORIES[el.category].name)}</td>`).join('')}
                </tr>
                <tr>
                  <td>Electronegativity</td>
                  ${selected.map((el) => `<td>${escapeHtml(formatElectronegativity(el.electronegativity))}</td>`).join('')}
                </tr>
                <tr>
                  <td>Density</td>
                  ${selected.map((el) => `<td>${escapeHtml(formatDensity(el))}</td>`).join('')}
                </tr>
                <tr>
                  <td>Melting Point</td>
                  ${selected.map((el) => `<td>${escapeHtml(formatTemperature(el.meltingPoint))}</td>`).join('')}
                </tr>
                <tr>
                  <td>Boiling Point</td>
                  ${selected.map((el) => `<td>${escapeHtml(formatTemperature(el.boilingPoint))}</td>`).join('')}
                </tr>
                <tr>
                  <td>State at Room Temp</td>
                  ${selected.map((el) => `<td>${escapeHtml(formatState(el))}</td>`).join('')}
                </tr>
                <tr>
                  <td>Electron Configuration</td>
                  ${selected.map((el) => `<td style="font-family: var(--font-mono);">${escapeHtml(el.electronConfig)}</td>`).join('')}
                </tr>
              </tbody>
            </table>
          </div>
        `;

    this.containerEl.innerHTML = `
      <div class="compare-controls">
        <div class="control-group" style="min-width: 260px; flex: 1;">
          <label for="compare-select">Add Element to Comparison</label>
          <select id="compare-select" class="control-select">
            ${optionsHtml}
          </select>
        </div>
        <button type="button" class="btn btn-primary" id="compare-add-btn">+ Add Element</button>
        <button type="button" class="btn" id="compare-clear-btn">Clear All</button>
      </div>

      <div class="compare-selected-bar">
        ${pillsHtml || '<span class="chip-empty">No elements selected yet.</span>'}
      </div>

      ${tableHtml}
    `;

    this.containerEl.querySelector('#compare-add-btn').addEventListener('click', () => {
      const sel = this.containerEl.querySelector('#compare-select');
      this.onAddId(Number(sel.value));
      this.render();
    });

    this.containerEl.querySelector('#compare-clear-btn').addEventListener('click', () => {
      this.onClear();
      this.render();
    });

    this.containerEl.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.onRemoveId(Number(btn.dataset.remove));
        this.render();
      });
    });
  }
}
