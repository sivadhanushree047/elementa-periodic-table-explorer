# ELEMENTA — The Interactive Periodic Table Explorer

An interactive, educational periodic table web application featuring **all 118 IUPAC-recognized chemical elements**, atomic & thermodynamic data, Bohr electron-shell visualizations, instant search & filtering, side-by-side element comparison, flashcards, and tiered chemistry quizzes.

[![Live Demo](https://img.shields.io/badge/GitHub_Pages-Live_Explorer-0EA5E9?style=flat-square)](https://sivadhanushree047.github.io/elementa-periodic-table-explorer/)
[![Elements](https://img.shields.io/badge/Elements-118_IUPAC-10B981?style=flat-square)](#features)
[![Architecture](https://img.shields.io/badge/Stack-HTML5_%7C_CSS3_%7C_ES6_Modules-6366F1?style=flat-square)](#technologies-used)
[![License: MIT](https://img.shields.io/badge/License-MIT-475569?style=flat-square)](LICENSE)

---

## Project Overview

**ELEMENTA** is built to turn static periodic table reference sheets into a fast, distraction-free scientific learning platform. Designed with a dark-navy laboratory aesthetic (plus a crisp light theme), it separates modular ES6 UI components from an offline-ready 118-element dataset and requires **zero build tools or external runtime dependencies**, making it deployable directly on **GitHub Pages**.

---

## Features

- **Complete 118-Element Periodic Table:** True 18-column grid with Lanthanide (`57–71`) and Actinide (`89–103`) series, color-coded across all **10 standard element categories**.
- **Detailed Element Inspector Modal:** Displays atomic number, atomic weight/mass number, category, group & period, electron configuration, protons/electrons/approximate neutrons, room-temperature state, melting & boiling points (Kelvin & Celsius), density, Pauling electronegativity, discovery history, common applications, scientific facts, and a live **SVG Bohr-shell diagram**. Unknown or unmeasured superheavy properties are explicitly labeled `Unavailable`.
- **Instant Search, Filtering & Sorting:** Search by name, chemical symbol, or atomic number; filter by category or physical state; sort by atomic number or atomic mass (ascending/descending); reset all filters in one click.
- **Side-by-Side Comparison:** Select two or more elements to compare atomic number, mass, category, electronegativity, density, melting point, boiling point, state, and electron configuration in a clean table.
- **Learning Mode:**
  - Interactive 3D-flip **Element Flashcards** with a random element generator and session mastery counter.
  - **Chemistry Quizzes** across **Easy**, **Medium**, and **Hard** tiers with score tracking, persisted high scores (`localStorage`), and instant scientific explanations.
- **Quality-of-Life Features:** Dark/light theme toggle, ★ Favorite elements, ◷ Recently Viewed chips, Random Element button, interactive hover tooltips, and responsive mobile navigation.

---

## Technologies Used

- **HTML5:** Semantic landmarks, accessible ARIA labels, and modal/dialog structure.
- **CSS3:** Custom properties (`variables.css`) for dark/light theming, CSS Grid 18-column periodic layout, responsive breakpoints, and smooth transitions.
- **Vanilla JavaScript (ES6 Modules):** Zero-dependency modular architecture separating data (`js/data/`), formatting & persistence utilities (`js/utils/`), reusable UI components (`js/components/`), and application state (`js/app.js`).
- **SVG:** Dynamic Bohr electron-shell orbital rendering per element.

---

## Screenshots

### Desktop View (Dark Theme — Full 118-Element Grid)
![ELEMENTA Desktop View](screenshots/explorer-desktop.png)

### Mobile Responsive View (`390px`)
![ELEMENTA Mobile View](screenshots/explorer-mobile.png)

---

## Installation & How to Run Locally

Because ELEMENTA uses native **ES6 Modules** (`<script type="module">`), serve the directory over a local HTTP server rather than opening `index.html` via `file://`:

```bash
# 1. Clone the repository
git clone https://github.com/sivadhanushree047/elementa-periodic-table-explorer.git
cd elementa-periodic-table-explorer

# 2. Start any static HTTP server (examples below)
python -m http.server 8000
# OR using Node.js:
npx serve .
```

Then open `http://localhost:8000` (or the port printed by your server) in any modern browser.

---

## Project Folder Structure

```text
elementa-periodic-table-explorer/
├── index.html
├── .gitignore
├── LICENSE
├── README.md
├── css/
│   ├── variables.css          # Theme palettes & 10 element category tokens
│   ├── base.css               # Global styles, navbar, hero landing section, footer
│   ├── table.css              # 18-column grid, element tiles, filters, tooltips
│   ├── modal.css              # Element inspector modal & Bohr-shell visualizer
│   └── modules.css            # Comparison table, flashcards, quiz UI
├── js/
│   ├── data/
│   │   ├── categories.js      # 10 IUPAC/standard category definitions
│   │   ├── elements-1-60.js   # Scientific dataset for elements 1–60
│   │   ├── elements-61-118.js # Scientific dataset for elements 61–118
│   │   ├── elements.js        # Merged 118-element array & lookup helpers
│   │   └── quizzes.js         # Curated + dynamic multi-tier quiz generator
│   ├── utils/
│   │   ├── formatters.js      # Temperature, mass, density & safe null formatters
│   │   └── storage.js         # LocalStorage wrapper (theme, favorites, recent, scores)
│   ├── components/
│   │   ├── PeriodicTable.js   # Periodic grid & interactive tooltip renderer
│   │   ├── ElementModal.js    # Element detail modal & SVG shell diagram
│   │   ├── CompareView.js     # Multi-element side-by-side comparison table
│   │   └── LearnView.js       # Flashcards, randomizer & difficulty-tiered quiz
│   └── app.js                 # Central state, routing, search/filter & theme toggle
└── screenshots/
    ├── explorer-desktop.png
    └── explorer-mobile.png
```

---

## Future Improvements

- Interactive periodic trend heatmaps (electronegativity, atomic radius, first ionization energy).
- Isotope stability table and radioactive decay-chain explorer.
- Keyboard arrow-key navigation across the 18-column periodic grid.
- Exportable comparison tables (CSV / printable PDF summary).

---

## Author

**Siva Dhanushree**  
GitHub: [@sivadhanushree047](https://github.com/sivadhanushree047)
