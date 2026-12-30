import { ELEMENTS } from './elements.js';
import { CATEGORIES } from './categories.js';

const CURATED_QUESTIONS = [
  // EASY
  {
    difficulty: 'easy',
    question: 'Which chemical symbol represents Gold?',
    options: ['Go', 'Gd', 'Au', 'Ag'],
    answerIndex: 2,
    explanation: 'Gold has the symbol Au from the Latin word "aurum" (shining dawn).'
  },
  {
    difficulty: 'easy',
    question: 'Which element is the lightest and has atomic number 1?',
    options: ['Helium', 'Hydrogen', 'Lithium', 'Carbon'],
    answerIndex: 1,
    explanation: 'Hydrogen (H) has 1 proton in its nucleus, making its atomic number 1.'
  },
  {
    difficulty: 'easy',
    question: 'Which two elements are liquids at standard room temperature?',
    options: ['Gallium and Caesium', 'Bromine and Mercury', 'Sodium and Chlorine', 'Lead and Tin'],
    answerIndex: 1,
    explanation: 'Bromine (a halogen) and Mercury (a transition metal) are the only two elements liquid at ~20 °C.'
  },
  {
    difficulty: 'easy',
    question: 'Which gas makes up about 78% of Earth’s atmosphere?',
    options: ['Oxygen', 'Argon', 'Carbon Dioxide', 'Nitrogen'],
    answerIndex: 3,
    explanation: 'Diatomic nitrogen (N₂) accounts for approximately 78% of Earth’s dry atmosphere by volume.'
  },
  {
    difficulty: 'easy',
    question: 'To which category does Neon (Ne) belong?',
    options: ['Halogens', 'Noble Gases', 'Alkali Metals', 'Metalloids'],
    answerIndex: 1,
    explanation: 'Neon is in Group 18, the Noble Gases, characterized by a full valence shell.'
  },

  // MEDIUM
  {
    difficulty: 'medium',
    question: 'Which element has the highest electronegativity on the Pauling scale (3.98)?',
    options: ['Oxygen', 'Chlorine', 'Fluorine', 'Nitrogen'],
    answerIndex: 2,
    explanation: 'Fluorine (F) has a Pauling electronegativity of 3.98, the highest of any element.'
  },
  {
    difficulty: 'medium',
    question: 'Which element sits at the center of every chlorophyll molecule?',
    options: ['Iron', 'Magnesium', 'Calcium', 'Zinc'],
    answerIndex: 1,
    explanation: 'A magnesium ion (Mg²⁺) coordinates at the center of chlorophyll’s porphyrin ring.'
  },
  {
    difficulty: 'medium',
    question: 'Which element has the highest melting point of any metallic element (3695 K)?',
    options: ['Titanium', 'Platinum', 'Tungsten', 'Osmium'],
    answerIndex: 2,
    explanation: 'Tungsten (W) melts at 3695 K (3422 °C), the highest of all metals.'
  },
  {
    difficulty: 'medium',
    question: 'Which element is a metalloid foundational to modern microchips and solar cells?',
    options: ['Aluminium', 'Silicon', 'Phosphorus', 'Gallium'],
    answerIndex: 1,
    explanation: 'Silicon (Si) is a Group 14 metalloid whose semiconducting properties power integrated circuits and photovoltaics.'
  },
  {
    difficulty: 'medium',
    question: 'How many protons are in an atom of Carbon-12?',
    options: ['4', '6', '12', '8'],
    answerIndex: 1,
    explanation: 'Carbon has atomic number 6, so every carbon atom has exactly 6 protons.'
  },

  // HARD
  {
    difficulty: 'hard',
    question: 'Which element is the densest naturally occurring element on Earth (22.59 g/cm³)?',
    options: ['Iridium', 'Platinum', 'Osmium', 'Uranium'],
    answerIndex: 2,
    explanation: 'Osmium (Os, 22.59 g/cm³) narrowly edges out Iridium (22.56 g/cm³) as the densest natural element.'
  },
  {
    difficulty: 'hard',
    question: 'Which element was the first synthetic transuranium actinide ever produced (1940)?',
    options: ['Plutonium', 'Technetium', 'Neptunium', 'Americium'],
    answerIndex: 2,
    explanation: 'Neptunium (Z=93) was synthesized in 1940 by McMillan and Abelson; Technetium (Z=43) was synthetic but lighter than uranium.'
  },
  {
    difficulty: 'hard',
    question: 'Which element defines the SI second via its hyperfine atomic transition?',
    options: ['Rubidium', 'Caesium', 'Strontium', 'Hydrogen'],
    answerIndex: 1,
    explanation: 'The SI second is defined by 9,192,631,770 periods of radiation from the ground-state hyperfine transition of ¹³³Cs.'
  },
  {
    difficulty: 'hard',
    question: 'Which element has the anomalous ground-state electron configuration [Kr] 4d¹⁰ (zero 5s electrons)?',
    options: ['Silver', 'Rhodium', 'Palladium', 'Cadmium'],
    answerIndex: 2,
    explanation: 'Palladium (Z=46) promotes both 5s electrons to complete its 4d¹⁰ subshell.'
  },
  {
    difficulty: 'hard',
    question: 'Which Period 7 element (Z=118) is currently the heaviest officially recognized element?',
    options: ['Tennessine', 'Moscovium', 'Flerovium', 'Oganesson'],
    answerIndex: 3,
    explanation: 'Oganesson (Og, Z=118) sits at the end of Period 7 in Group 18.'
  }
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateDynamicQuestion(difficulty) {
  const pool =
    difficulty === 'easy'
      ? ELEMENTS.filter((e) => e.number <= 36)
      : difficulty === 'medium'
        ? ELEMENTS.filter((e) => e.number <= 86)
        : ELEMENTS;

  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = shuffle(pool.filter((e) => e.number !== target.number)).slice(0, 3);
  const type = Math.floor(Math.random() * 3);

  if (type === 0) {
    const opts = shuffle([target, ...distractors]);
    return {
      difficulty,
      question: `What is the chemical symbol for ${target.name} (Z = ${target.number})?`,
      options: opts.map((o) => o.symbol),
      answerIndex: opts.findIndex((o) => o.number === target.number),
      explanation: `${target.name} has atomic number ${target.number} and chemical symbol ${target.symbol}.`
    };
  }

  if (type === 1) {
    const opts = shuffle([target, ...distractors]);
    return {
      difficulty,
      question: `Which element has atomic number ${target.number}?`,
      options: opts.map((o) => `${o.name} (${o.symbol})`),
      answerIndex: opts.findIndex((o) => o.number === target.number),
      explanation: `Atomic number ${target.number} corresponds to ${target.name} (${target.symbol}), a member of ${CATEGORIES[target.category].name}.`
    };
  }

  const allCats = shuffle(Object.values(CATEGORIES).filter((c) => c.id !== target.category)).slice(0, 3);
  const catOpts = shuffle([CATEGORIES[target.category], ...allCats]);
  return {
    difficulty,
    question: `To which periodic category does ${target.name} (${target.symbol}) belong?`,
    options: catOpts.map((c) => c.name),
    answerIndex: catOpts.findIndex((c) => c.id === target.category),
    explanation: `${target.name} (${target.symbol}) is classified as ${CATEGORIES[target.category].name}.`
  };
}

export function buildQuizSet(difficulty = 'easy', count = 8) {
  const curated = shuffle(CURATED_QUESTIONS.filter((q) => q.difficulty === difficulty));
  const selected = curated.slice(0, Math.min(curated.length, count));
  const seenQuestions = new Set(selected.map((q) => q.question));

  let guard = 0;
  while (selected.length < count && guard < 40) {
    guard++;
    const dyn = generateDynamicQuestion(difficulty);
    if (!seenQuestions.has(dyn.question)) {
      seenQuestions.add(dyn.question);
      selected.push(dyn);
    }
  }
  return selected;
}
