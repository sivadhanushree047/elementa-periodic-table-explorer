import { ELEMENTS, getElementByNumber, getRandomElement } from './data/elements.js';
import { CATEGORY_LIST } from './data/categories.js';
import { storage } from './utils/storage.js';
import { escapeHtml } from './utils/formatters.js';
import { PeriodicTable } from './components/PeriodicTable.js';
import { ElementModal } from './components/ElementModal.js';
import { CompareView } from './components/CompareView.js';
import { LearnView } from './components/LearnView.js';

const state = {
  view: 'explorer',
  search: '',
  category: 'all',
  physicalState: 'all',
  sortBy: 'number',
  theme: storage.getTheme(),
  favorites: storage.getFavorites(),
  recent: storage.getRecent(),
  compareIds: storage.getCompare()
};

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  storage.setTheme(theme);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
  }
}

function getFilteredAndSortedElements() {
  const q = state.search.trim().toLowerCase();

  const filtered = ELEMENTS.filter((el) => {
    const matchesSearch =
      !q ||
      el.name.toLowerCase().includes(q) ||
      el.symbol.toLowerCase().includes(q) ||
      String(el.number) === q;

    const matchesCategory = state.category === 'all' || el.category === state.category;
    const matchesState = state.physicalState === 'all' || el.state === state.physicalState;
    return matchesSearch && matchesCategory && matchesState;
  });

  const sorted = [...ELEMENTS];
  if (state.sortBy === 'mass-asc') {
    sorted.sort((a, b) => a.mass - b.mass);
  } else if (state.sortBy === 'mass-desc') {
    sorted.sort((a, b) => b.mass - a.mass);
  } else {
    sorted.sort((a, b) => a.number - b.number);
  }

  return {
    sortedElements: sorted,
    matchedNumbers: filtered.map((e) => e.number)
  };
}

function renderLegend() {
  const legendBar = document.getElementById('legend-bar');
  legendBar.innerHTML = CATEGORY_LIST.map(
    (cat) => `
      <button
        type="button"
        class="legend-item ${state.category === cat.id ? 'active' : ''}"
        data-cat="${cat.id}"
        style="--cat-color: ${cat.color};"
        title="${escapeHtml(cat.description)}"
      >
        <span class="legend-dot"></span>
        <span>${escapeHtml(cat.name)}</span>
      </button>
    `
  ).join('');

  legendBar.querySelectorAll('.legend-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = state.category === btn.dataset.cat ? 'all' : btn.dataset.cat;
      document.getElementById('filter-category').value = state.category;
      refreshExplorer();
    });
  });
}

function renderQuickStrips(openModal) {
  const favContainer = document.getElementById('favorites-strip');
  const recentContainer = document.getElementById('recent-strip');

  const renderChipList = (ids, emptyText) => {
    if (!ids.length) return `<span class="chip-empty">${emptyText}</span>`;
    return ids
      .map((id) => getElementByNumber(id))
      .filter(Boolean)
      .map(
        (el) => `
          <button type="button" class="element-chip" data-chip="${el.number}">
            <strong>${escapeHtml(el.symbol)}</strong>
            <span>${escapeHtml(el.name)}</span>
          </button>
        `
      )
      .join('');
  };

  favContainer.innerHTML = renderChipList(state.favorites, 'Star elements in details view');
  recentContainer.innerHTML = renderChipList(state.recent, 'Click any element tile');

  document.querySelectorAll('[data-chip]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const el = getElementByNumber(Number(chip.dataset.chip));
      if (el) openModal(el);
    });
  });
}

function init() {
  applyTheme(state.theme);

  // Populate Category Filter dropdown
  const catSelect = document.getElementById('filter-category');
  CATEGORY_LIST.forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = cat.name;
    catSelect.appendChild(opt);
  });

  const modal = new ElementModal({
    backdropEl: document.getElementById('modal-backdrop'),
    dialogEl: document.getElementById('element-modal'),
    onToggleFavorite(num) {
      const exists = state.favorites.includes(num);
      state.favorites = exists
        ? state.favorites.filter((id) => id !== num)
        : [num, ...state.favorites].slice(0, 12);
      storage.setFavorites(state.favorites);
      refreshExplorer();
      return !exists;
    },
    onAddToCompare(num) {
      if (!state.compareIds.includes(num)) {
        state.compareIds = [...state.compareIds, num];
        storage.setCompare(state.compareIds);
        compareView.render();
      }
      return true;
    }
  });

  const openElementDetails = (el) => {
    state.recent = [el.number, ...state.recent.filter((id) => id !== el.number)].slice(0, 8);
    storage.setRecent(state.recent);
    renderQuickStrips(openElementDetails);
    modal.open(el, {
      isFavorite: state.favorites.includes(el.number),
      inCompare: state.compareIds.includes(el.number)
    });
  };

  const table = new PeriodicTable({
    gridEl: document.getElementById('periodic-grid'),
    tooltipEl: document.getElementById('element-tooltip'),
    metaEl: document.getElementById('results-meta-count'),
    onSelectElement: openElementDetails
  });

  const compareView = new CompareView({
    containerEl: document.getElementById('compare-container'),
    getCompareIds: () => state.compareIds,
    onAddId(num) {
      if (!state.compareIds.includes(num)) {
        state.compareIds = [...state.compareIds, num];
        storage.setCompare(state.compareIds);
      }
    },
    onRemoveId(num) {
      state.compareIds = state.compareIds.filter((id) => id !== num);
      storage.setCompare(state.compareIds);
    },
    onClear() {
      state.compareIds = [];
      storage.setCompare(state.compareIds);
    }
  });

  const learnView = new LearnView({
    containerEl: document.getElementById('learn-container'),
    storage,
    onInspectElement: openElementDetails
  });

  window.refreshExplorer = () => {
    const { sortedElements, matchedNumbers } = getFilteredAndSortedElements();
    renderLegend();
    renderQuickStrips(openElementDetails);
    table.render({
      elements: sortedElements,
      matchedNumbers,
      sortBy: state.sortBy,
      favorites: state.favorites
    });
  };

  const switchView = (nextView) => {
    state.view = nextView;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${nextView}`);
    });
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.view === nextView);
    });
    document.getElementById('nav-links').classList.remove('open');
    if (nextView === 'compare') compareView.render();
    if (nextView === 'learn') learnView.render();
  };

  // Navigation buttons & hero CTAs
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('mobile-menu-btn').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('open');
  });

  // Theme toggle
  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // Random Element buttons
  document.querySelectorAll('[data-random-element]').forEach((btn) => {
    btn.addEventListener('click', () => openElementDetails(getRandomElement()));
  });

  // Search, Filters & Sort
  document.getElementById('search-input').addEventListener('input', (e) => {
    state.search = e.target.value;
    window.refreshExplorer();
  });

  catSelect.addEventListener('change', (e) => {
    state.category = e.target.value;
    window.refreshExplorer();
  });

  document.getElementById('filter-state').addEventListener('change', (e) => {
    state.physicalState = e.target.value;
    window.refreshExplorer();
  });

  document.getElementById('sort-select').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    window.refreshExplorer();
  });

  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    state.search = '';
    state.category = 'all';
    state.physicalState = 'all';
    state.sortBy = 'number';
    document.getElementById('search-input').value = '';
    catSelect.value = 'all';
    document.getElementById('filter-state').value = 'all';
    document.getElementById('sort-select').value = 'number';
    window.refreshExplorer();
  });

  // Initial render
  window.refreshExplorer();
  compareView.render();
  learnView.render();
}

document.addEventListener('DOMContentLoaded', init);
