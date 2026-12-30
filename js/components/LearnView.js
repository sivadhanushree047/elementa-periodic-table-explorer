import { getRandomElement } from '../data/elements.js';
import { CATEGORIES } from '../data/categories.js';
import { buildQuizSet } from '../data/quizzes.js';
import { formatMass, formatState, escapeHtml } from '../utils/formatters.js';

export class LearnView {
  constructor({ containerEl, storage, onInspectElement }) {
    this.containerEl = containerEl;
    this.storage = storage;
    this.onInspectElement = onInspectElement;

    this.cardElement = getRandomElement();
    this.cardFlipped = false;
    this.masteredCount = 0;

    this.difficulty = 'easy';
    this.quizQuestions = buildQuizSet(this.difficulty, 8);
    this.quizIndex = 0;
    this.quizScore = 0;
    this.answered = false;
    this.selectedOption = null;
  }

  render() {
    const el = this.cardElement;
    const cat = CATEGORIES[el.category];
    const bestScores = this.storage.getBestScores();
    const isFinished = this.quizIndex >= this.quizQuestions.length;

    let quizBodyHtml = '';
    if (isFinished) {
      const total = this.quizQuestions.length;
      const pct = Math.round((this.quizScore / total) * 100);
      quizBodyHtml = `
        <div class="empty-state">
          <h4 style="font-size: 1.25rem; color: var(--text-primary); margin-bottom: 8px;">Quiz Complete!</h4>
          <p style="margin-bottom: 14px;">
            You scored <strong>${this.quizScore} / ${total}</strong> (${pct}%) on <strong>${this.difficulty.toUpperCase()}</strong> difficulty.
          </p>
          <button type="button" class="btn btn-primary" id="quiz-restart-btn">Play Again</button>
        </div>
      `;
    } else {
      const q = this.quizQuestions[this.quizIndex];
      quizBodyHtml = `
        <div class="quiz-question">
          Q${this.quizIndex + 1}/${this.quizQuestions.length}: ${escapeHtml(q.question)}
        </div>
        <div class="quiz-options">
          ${q.options
            .map((opt, idx) => {
              let cls = 'quiz-option';
              if (this.answered) {
                if (idx === q.answerIndex) cls += ' correct';
                else if (idx === this.selectedOption) cls += ' wrong';
              }
              return `
                <button type="button" class="${cls}" data-opt="${idx}" ${this.answered ? 'disabled' : ''}>
                  ${escapeHtml(opt)}
                </button>
              `;
            })
            .join('')}
        </div>
        ${
          this.answered
            ? `
              <div class="quiz-explanation">
                <strong>${this.selectedOption === q.answerIndex ? 'Correct!' : 'Not quite.'}</strong>
                ${escapeHtml(q.explanation)}
              </div>
              <button type="button" class="btn btn-primary" id="quiz-next-btn">
                ${this.quizIndex + 1 === this.quizQuestions.length ? 'See Results' : 'Next Question →'}
              </button>
            `
            : ''
        }
      `;
    }

    this.containerEl.innerHTML = `
      <div class="learn-grid">
        <!-- Flashcard & Random Generator -->
        <div class="learn-card">
          <h3>Element Flashcards &amp; Random Explorer</h3>
          <p class="learn-subtitle">Click the card to flip between symbol and full chemical summary. Mastered this session: <strong>${this.masteredCount}</strong></p>

          <div class="flashcard ${this.cardFlipped ? 'flipped' : ''}" id="learn-flashcard" role="button" tabindex="0" aria-label="Flip flashcard">
            <div class="flashcard-inner">
              <div class="flashcard-face">
                <span style="font-family: var(--font-mono); color: var(--text-secondary); font-size: 0.85rem;">Atomic Number ${el.number}</span>
                <div class="flashcard-symbol" style="color: ${cat.color};">${escapeHtml(el.symbol)}</div>
                <span style="color: var(--text-secondary); font-size: 0.82rem; margin-top: 8px;">Click to reveal element</span>
              </div>
              <div class="flashcard-face flashcard-back">
                <strong style="font-size: 1.4rem; margin-bottom: 4px;">${escapeHtml(el.name)}</strong>
                <span style="color: ${cat.color}; font-size: 0.85rem; font-weight: 600; margin-bottom: 10px;">${escapeHtml(cat.name)}</span>
                <span style="font-size: 0.86rem; color: var(--text-secondary);">Mass: ${escapeHtml(formatMass(el))} • State: ${escapeHtml(formatState(el))}</span>
                <span style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 6px; font-family: var(--font-mono);">${escapeHtml(el.electronConfig)}</span>
              </div>
            </div>
          </div>

          <div class="flashcard-actions">
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <button type="button" class="btn btn-primary" id="fc-next-btn">Next Random Element</button>
              <button type="button" class="btn" id="fc-known-btn">✓ Mark Known</button>
            </div>
            <button type="button" class="btn" id="fc-inspect-btn">Open Full Details</button>
          </div>
        </div>

        <!-- Quiz Engine -->
        <div class="learn-card">
          <h3>Chemistry Quiz Challenge</h3>
          <p class="learn-subtitle">Test your mastery across difficulty levels with instant scientific explanations.</p>

          <div class="quiz-header-bar">
            <div class="difficulty-tabs" role="group" aria-label="Quiz difficulty">
              ${['easy', 'medium', 'hard']
                .map(
                  (d) =>
                    `<button type="button" class="diff-btn ${this.difficulty === d ? 'active' : ''}" data-diff="${d}">${d.charAt(0).toUpperCase() + d.slice(1)}</button>`
                )
                .join('')}
            </div>
            <div class="quiz-score-pill">
              Score: <strong>${this.quizScore}</strong> • Best: <strong>${bestScores[this.difficulty] || 0}</strong>
            </div>
          </div>

          ${quizBodyHtml}
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const fc = this.containerEl.querySelector('#learn-flashcard');
    fc.addEventListener('click', () => {
      this.cardFlipped = !this.cardFlipped;
      fc.classList.toggle('flipped', this.cardFlipped);
    });

    this.containerEl.querySelector('#fc-next-btn').addEventListener('click', () => {
      this.cardElement = getRandomElement();
      this.cardFlipped = false;
      this.render();
    });

    this.containerEl.querySelector('#fc-known-btn').addEventListener('click', () => {
      this.masteredCount++;
      this.cardElement = getRandomElement();
      this.cardFlipped = false;
      this.render();
    });

    this.containerEl.querySelector('#fc-inspect-btn').addEventListener('click', () => {
      this.onInspectElement(this.cardElement);
    });

    this.containerEl.querySelectorAll('[data-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.difficulty = btn.dataset.diff;
        this.resetQuiz();
      });
    });

    this.containerEl.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.answered) return;
        const idx = Number(btn.dataset.opt);
        const q = this.quizQuestions[this.quizIndex];
        this.answered = true;
        this.selectedOption = idx;
        if (idx === q.answerIndex) {
          this.quizScore++;
          this.storage.setBestScore(this.difficulty, this.quizScore);
        }
        this.render();
      });
    });

    const nextBtn = this.containerEl.querySelector('#quiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.quizIndex++;
        this.answered = false;
        this.selectedOption = null;
        this.render();
      });
    }

    const restartBtn = this.containerEl.querySelector('#quiz-restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => this.resetQuiz());
    }
  }

  resetQuiz() {
    this.quizQuestions = buildQuizSet(this.difficulty, 8);
    this.quizIndex = 0;
    this.quizScore = 0;
    this.answered = false;
    this.selectedOption = null;
    this.render();
  }
}
