export const CATEGORIES = {
  'alkali-metal': {
    id: 'alkali-metal',
    name: 'Alkali Metals',
    color: '#ef6c57',
    bgTint: 'rgba(239, 108, 87, 0.14)',
    description: 'Group 1 reactive soft metals with one valence electron (excluding hydrogen).'
  },
  'alkaline-earth': {
    id: 'alkaline-earth',
    name: 'Alkaline Earth Metals',
    color: '#f4a261',
    bgTint: 'rgba(244, 162, 97, 0.14)',
    description: 'Group 2 shiny, silvery-white metals with two valence electrons.'
  },
  'transition-metal': {
    id: 'transition-metal',
    name: 'Transition Metals',
    color: '#e9c46a',
    bgTint: 'rgba(233, 196, 106, 0.14)',
    description: 'd-block metallic elements known for variable oxidation states and catalytic activity.'
  },
  'post-transition': {
    id: 'post-transition',
    name: 'Post-Transition Metals',
    color: '#52b788',
    bgTint: 'rgba(82, 183, 136, 0.14)',
    description: 'p-block metals with softer structure and lower melting points than transition metals.'
  },
  'metalloid': {
    id: 'metalloid',
    name: 'Metalloids',
    color: '#2ec4b6',
    bgTint: 'rgba(46, 196, 182, 0.14)',
    description: 'Elements exhibiting intermediate properties between metals and nonmetals.'
  },
  'reactive-nonmetal': {
    id: 'reactive-nonmetal',
    name: 'Reactive Nonmetals',
    color: '#4ea8de',
    bgTint: 'rgba(78, 168, 222, 0.14)',
    description: 'Nonmetallic elements that readily form covalent or ionic bonds.'
  },
  'halogen': {
    id: 'halogen',
    name: 'Halogens',
    color: '#6c8cff',
    bgTint: 'rgba(108, 140, 255, 0.14)',
    description: 'Group 17 highly reactive nonmetals that form salts with metals.'
  },
  'noble-gas': {
    id: 'noble-gas',
    name: 'Noble Gases',
    color: '#b388eb',
    bgTint: 'rgba(179, 136, 235, 0.14)',
    description: 'Group 18 odorless, colorless monatomic gases with filled valence shells.'
  },
  'lanthanide': {
    id: 'lanthanide',
    name: 'Lanthanides',
    color: '#e07be0',
    bgTint: 'rgba(224, 123, 224, 0.14)',
    description: 'Rare-earth f-block elements (57–71) prized for magnetic and optical properties.'
  },
  'actinide': {
    id: 'actinide',
    name: 'Actinides',
    color: '#f28482',
    bgTint: 'rgba(242, 132, 130, 0.14)',
    description: 'Radioactive f-block elements (89–103), including nuclear fuels and synthetic transuranics.'
  }
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
