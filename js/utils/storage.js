const KEYS = {
  THEME: 'elementa_theme',
  FAVORITES: 'elementa_favorites',
  RECENT: 'elementa_recent',
  COMPARE: 'elementa_compare',
  BEST_SCORE: 'elementa_best_quiz'
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing errors gracefully
  }
}

export const storage = {
  getTheme() {
    try {
      return localStorage.getItem(KEYS.THEME) || 'dark';
    } catch {
      return 'dark';
    }
  },
  setTheme(theme) {
    try {
      localStorage.setItem(KEYS.THEME, theme);
    } catch {
      // Ignore
    }
  },
  getFavorites() {
    return safeRead(KEYS.FAVORITES, []);
  },
  setFavorites(list) {
    safeWrite(KEYS.FAVORITES, list);
  },
  getRecent() {
    return safeRead(KEYS.RECENT, []);
  },
  setRecent(list) {
    safeWrite(KEYS.RECENT, list);
  },
  getCompare() {
    return safeRead(KEYS.COMPARE, [1, 6, 79]);
  },
  setCompare(list) {
    safeWrite(KEYS.COMPARE, list);
  },
  getBestScores() {
    return safeRead(KEYS.BEST_SCORE, { easy: 0, medium: 0, hard: 0 });
  },
  setBestScore(difficulty, score) {
    const current = this.getBestScores();
    if (score > (current[difficulty] || 0)) {
      current[difficulty] = score;
      safeWrite(KEYS.BEST_SCORE, current);
    }
    return current;
  }
};
