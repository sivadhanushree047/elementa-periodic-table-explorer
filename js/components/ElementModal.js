import { CATEGORIES } from '../data/categories.js';
import {
  formatMass,
  formatTemperature,
  formatDensity,
  formatElectronegativity,
  formatState,
  formatGroupPeriod,
  formatNeutrons,
  escapeHtml
} from '../utils/formatters.js';

export class ElementModal {
  constructor({ backdropEl, dialogEl, onToggleFavorite, onAddToCompare }) {
    this.backdropEl = backdropEl;
    this.dialogEl = dialogEl;
    this.onToggleFavorite = onToggleFavorite;
    this.onAddToCompare = onAddToCompare;
    this.currentElement = null;

    this.backdropEl.addEventListener('click', (e) => {
      if (e.target === this.backdropEl) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.backdropEl.classList.contains('open')) {
        this.close();
      }
    });
  }

  renderBohrSvg(shells, color) {
    const size = 186;
    const center = size / 2;
    const maxR = 78;
    const count = shells.length || 1;
    const step = (maxR - 20) / Math.max(count, 1);

    const rings = shells
      .map((electrons, idx) => {
        const r = 20 + (idx + 1) * step;
        const dots = [];
        for (let i = 0; i < electrons; i++) {
          const angle = (2 * Math.PI * i) / electrons - Math.PI / 2;
          const cx = (center + r * Math.cos(angle)).toFixed(2);
          const cy = (center + r * Math.sin(angle)).toFixed(2);
          dots.push(`<circle cx="${cx}" cy="${cy}" r="2.6" fill="${color}" />`);
        }
        return `
          <circle cx="${center}" cy="${center}" r="${r.toFixed(1)}" fill="none" stroke="rgba(148,163,184,0.28)" stroke-width="1" />
          ${dots.join('')}
        `;
      })
      .join('');

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="Electron shell diagram">
        <circle cx="${center}" cy="${center}" r="11" fill="${color}" opacity="0.9" />
        ${rings}
      </svg>
    `;
  }

  open(el, { isFavorite, inCompare }) {
    this.currentElement = el;
    const cat = CATEGORIES[el.category];

    this.dialogEl.innerHTML = `
      <div class="modal-top">
        <div class="modal-hero-id">
          <div class="modal-symbol-badge" style="--cat-color: ${cat.color};">
            <span class="z-num">${el.number}</span>
            <span class="sym" style="color: ${cat.color};">${escapeHtml(el.symbol)}</span>
          </div>
          <div class="modal-title">
            <h2>${escapeHtml(el.name)}</h2>
            <span class="modal-cat-pill" style="--cat-color: ${cat.color};">${escapeHtml(cat.name)}</span>
          </div>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn" id="modal-fav-btn">
            ${isFavorite ? '★ Favorited' : '☆ Favorite'}
          </button>
          <button type="button" class="btn btn-primary" id="modal-compare-btn">
            ${inCompare ? '✓ In Compare' : '+ Compare'}
          </button>
          <button type="button" class="modal-close" id="modal-close-btn" aria-label="Close modal">×</button>
        </div>
      </div>

      <div class="modal-body-grid">
        <div class="prop-grid">
          <div class="prop-item">
            <span>Atomic Number</span>
            <strong>${el.number}</strong>
          </div>
          <div class="prop-item">
            <span>Atomic Weight / Mass</span>
            <strong>${escapeHtml(formatMass(el))}${el.massIsApprox ? ' (mass number)' : ''}</strong>
          </div>
          <div class="prop-item">
            <span>Group &amp; Period</span>
            <strong>${escapeHtml(formatGroupPeriod(el))}</strong>
          </div>
          <div class="prop-item">
            <span>State at Room Temp</span>
            <strong>${escapeHtml(formatState(el))}</strong>
          </div>
          <div class="prop-item">
            <span>Protons / Electrons</span>
            <strong>${el.protons} p⁺ / ${el.electrons} e⁻</strong>
          </div>
          <div class="prop-item">
            <span>Neutrons</span>
            <strong>${escapeHtml(formatNeutrons(el))}</strong>
          </div>
          <div class="prop-item">
            <span>Electron Configuration</span>
            <strong style="font-family: var(--font-mono);">${escapeHtml(el.electronConfig)}</strong>
          </div>
          <div class="prop-item">
            <span>Electronegativity</span>
            <strong>${escapeHtml(formatElectronegativity(el.electronegativity))}</strong>
          </div>
          <div class="prop-item">
            <span>Melting Point</span>
            <strong>${escapeHtml(formatTemperature(el.meltingPoint))}</strong>
          </div>
          <div class="prop-item">
            <span>Boiling Point</span>
            <strong>${escapeHtml(formatTemperature(el.boilingPoint))}</strong>
          </div>
          <div class="prop-item">
            <span>Density</span>
            <strong>${escapeHtml(formatDensity(el))}</strong>
          </div>
          <div class="prop-item">
            <span>Discovery</span>
            <strong>${escapeHtml(el.discovery || 'Unavailable')}</strong>
          </div>
        </div>

        <div class="bohr-box">
          <h4>Shell Structure</h4>
          ${this.renderBohrSvg(el.shells || [], cat.color)}
          <div class="bohr-shells-text">Shells: ${(el.shells || []).join(' – ')}</div>
        </div>
      </div>

      <div class="modal-details-cards">
        <div class="info-card">
          <h3>Common Applications</h3>
          <ul>
            ${(el.applications || ['Unavailable']).map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
          </ul>
        </div>
        <div class="info-card">
          <h3>Scientific Facts</h3>
          <ul>
            ${(el.facts || ['Unavailable']).map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    this.dialogEl.querySelector('#modal-close-btn').addEventListener('click', () => this.close());
    this.dialogEl.querySelector('#modal-fav-btn').addEventListener('click', () => {
      const nextFav = this.onToggleFavorite(el.number);
      this.dialogEl.querySelector('#modal-fav-btn').textContent = nextFav ? '★ Favorited' : '☆ Favorite';
    });
    this.dialogEl.querySelector('#modal-compare-btn').addEventListener('click', () => {
      const added = this.onAddToCompare(el.number);
      this.dialogEl.querySelector('#modal-compare-btn').textContent = added ? '✓ In Compare' : '+ Compare';
    });

    this.backdropEl.classList.add('open');
    this.backdropEl.setAttribute('aria-hidden', 'false');
  }

  close() {
    this.backdropEl.classList.remove('open');
    this.backdropEl.setAttribute('aria-hidden', 'true');
  }
}
