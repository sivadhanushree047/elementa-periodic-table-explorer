// Scientific dataset for elements 1 (Hydrogen) through 60 (Neodymium)
// Note: null values indicate unavailable, unmeasured, or not applicable properties.
export const ELEMENTS_1_TO_60 = [
  {
    number: 1, symbol: 'H', name: 'Hydrogen', mass: 1.008, category: 'reactive-nonmetal',
    group: 1, period: 1, state: 'Gas', electronConfig: '1s¹', shells: [1],
    meltingPoint: 13.99, boilingPoint: 20.271, density: 0.08988, densityUnit: 'g/L', electronegativity: 2.20,
    discovery: '1766 by Henry Cavendish (named by Antoine Lavoisier, 1783)',
    applications: ['Ammonia synthesis (Haber–Bosch)', 'Hydrogen fuel cells', 'Petroleum refining', 'Rocket propellant'],
    facts: ['Most abundant chemical substance in the universe (~75% of baryonic mass).', 'Protium (¹H) is the only stable isotope without neutrons.']
  },
  {
    number: 2, symbol: 'He', name: 'Helium', mass: 4.0026, category: 'noble-gas',
    group: 18, period: 1, state: 'Gas', electronConfig: '1s²', shells: [2],
    meltingPoint: null, boilingPoint: 4.222, density: 0.1786, densityUnit: 'g/L', electronegativity: null,
    discovery: '1868 by Pierre Janssen & Norman Lockyer (solar spectrum); isolated 1895 by William Ramsay',
    applications: ['MRI superconducting magnet cooling', 'Deep-sea breathing mixtures', 'Leak detection', 'Lifting gas'],
    facts: ['First element detected in space before being found on Earth.', 'Does not solidify at standard atmospheric pressure even near absolute zero.']
  },
  {
    number: 3, symbol: 'Li', name: 'Lithium', mass: 6.94, category: 'alkali-metal',
    group: 1, period: 2, state: 'Solid', electronConfig: '[He] 2s¹', shells: [2, 1],
    meltingPoint: 453.65, boilingPoint: 1603, density: 0.534, densityUnit: 'g/cm³', electronegativity: 0.98,
    discovery: '1817 by Johan August Arfwedson',
    applications: ['Lithium-ion rechargeable batteries', 'Ceramics and glass heat resistance', 'Aerospace alloys', 'Mood-stabilizing medication'],
    facts: ['Least dense of all solid elements; floats on water while reacting with it.', 'Produced in small amounts during Big Bang nucleosynthesis.']
  },
  {
    number: 4, symbol: 'Be', name: 'Beryllium', mass: 9.0122, category: 'alkaline-earth',
    group: 2, period: 2, state: 'Solid', electronConfig: '[He] 2s²', shells: [2, 2],
    meltingPoint: 1560, boilingPoint: 2742, density: 1.85, densityUnit: 'g/cm³', electronegativity: 1.57,
    discovery: '1798 by Louis Nicolas Vauquelin',
    applications: ['X-ray tube windows', 'Aerospace structural alloys', 'James Webb Space Telescope mirrors', 'Non-sparking tools'],
    facts: ['Nearly transparent to X-rays due to its low atomic number.', 'Gives emeralds and aquamarine their mineral structure (beryl).']
  },
  {
    number: 5, symbol: 'B', name: 'Boron', mass: 10.81, category: 'metalloid',
    group: 13, period: 2, state: 'Solid', electronConfig: '[He] 2s² 2p¹', shells: [2, 3],
    meltingPoint: 2349, boilingPoint: 4200, density: 2.34, densityUnit: 'g/cm³', electronegativity: 2.04,
    discovery: '1808 by Joseph Louis Gay-Lussac, Louis Jacques Thénard, and Humphry Davy',
    applications: ['Borosilicate lab glassware', 'Neodymium-iron-boron magnets', 'Neutron shielding in nuclear reactors', 'Fiberglass'],
    facts: ['Essential micronutrient for plant cell walls.', 'Forms icosahedral B₁₂ molecular clusters in its crystalline forms.']
  },
  {
    number: 6, symbol: 'C', name: 'Carbon', mass: 12.011, category: 'reactive-nonmetal',
    group: 14, period: 2, state: 'Solid', electronConfig: '[He] 2s² 2p²', shells: [2, 4],
    meltingPoint: null, boilingPoint: null, density: 2.267, densityUnit: 'g/cm³', electronegativity: 2.55,
    discovery: 'Known since antiquity',
    applications: ['Organic chemistry & polymers', 'Steelmaking', 'Carbon-fiber composites', 'Graphene & battery electrodes'],
    facts: ['Forms more known compounds than all other elements combined due to catenation.', 'Sublimes at ~3915 K at 1 atm rather than melting.']
  },
  {
    number: 7, symbol: 'N', name: 'Nitrogen', mass: 14.007, category: 'reactive-nonmetal',
    group: 15, period: 2, state: 'Gas', electronConfig: '[He] 2s² 2p³', shells: [2, 5],
    meltingPoint: 63.15, boilingPoint: 77.355, density: 1.251, densityUnit: 'g/L', electronegativity: 3.04,
    discovery: '1772 by Daniel Rutherford',
    applications: ['Fertilizer production', 'Cryogenic liquid nitrogen', 'Inert food & electronics packaging', 'Amino acids & DNA'],
    facts: ['Makes up ~78% of Earth’s atmosphere by volume as N₂.', 'The N≡N triple bond is one of the strongest covalent bonds in chemistry.']
  },
  {
    number: 8, symbol: 'O', name: 'Oxygen', mass: 15.999, category: 'reactive-nonmetal',
    group: 16, period: 2, state: 'Gas', electronConfig: '[He] 2s² 2p⁴', shells: [2, 6],
    meltingPoint: 54.36, boilingPoint: 90.188, density: 1.429, densityUnit: 'g/L', electronegativity: 3.44,
    discovery: '1771–1774 by Carl Wilhelm Scheele & Joseph Priestley',
    applications: ['Cellular respiration & medical therapy', 'Steel refining', 'Liquid rocket oxidizer', 'Water treatment (ozone)'],
    facts: ['Most abundant element by mass in Earth’s crust (~46%) and human body (~65%).', 'Liquid oxygen is noticeably pale blue and paramagnetic.']
  },
  {
    number: 9, symbol: 'F', name: 'Fluorine', mass: 18.998, category: 'halogen',
    group: 17, period: 2, state: 'Gas', electronConfig: '[He] 2s² 2p⁵', shells: [2, 7],
    meltingPoint: 53.48, boilingPoint: 85.03, density: 1.696, densityUnit: 'g/L', electronegativity: 3.98,
    discovery: 'Isolated 1886 by Henri Moissan',
    applications: ['PTFE (Teflon) fluoropolymers', 'Dental fluoride compounds', 'Uranium enrichment (UF₆)', 'Semiconductor etching'],
    facts: ['Most electronegative and chemically reactive of all elements.', 'Can react with noble gases such as xenon under specific conditions.']
  },
  {
    number: 10, symbol: 'Ne', name: 'Neon', mass: 20.180, category: 'noble-gas',
    group: 18, period: 2, state: 'Gas', electronConfig: '[He] 2s² 2p⁶', shells: [2, 8],
    meltingPoint: 24.56, boilingPoint: 27.104, density: 0.9002, densityUnit: 'g/L', electronegativity: null,
    discovery: '1898 by William Ramsay & Morris Travers',
    applications: ['High-voltage indicator signs', 'Helium–neon lasers', 'Cryogenic refrigeration', 'Lightning arrestors'],
    facts: ['Glows bright reddish-orange in high-voltage gas-discharge tubes.', 'Has the narrowest liquid temperature range (2.5 K) of any element at 1 atm.']
  },
  {
    number: 11, symbol: 'Na', name: 'Sodium', mass: 22.990, category: 'alkali-metal',
    group: 1, period: 3, state: 'Solid', electronConfig: '[Ne] 3s¹', shells: [2, 8, 1],
    meltingPoint: 370.94, boilingPoint: 1156.09, density: 0.968, densityUnit: 'g/cm³', electronegativity: 0.93,
    discovery: '1807 by Humphry Davy',
    applications: ['Table salt (NaCl) & chemical feedstock', 'Street vapor lamps', 'Liquid-metal nuclear reactor coolant', 'Sodium-ion batteries'],
    facts: ['Soft enough to cut with a butter knife at room temperature.', 'Essential electrolyte for nerve-impulse transmission in animals.']
  },
  {
    number: 12, symbol: 'Mg', name: 'Magnesium', mass: 24.305, category: 'alkaline-earth',
    group: 2, period: 3, state: 'Solid', electronConfig: '[Ne] 3s²', shells: [2, 8, 2],
    meltingPoint: 923, boilingPoint: 1363, density: 1.738, densityUnit: 'g/cm³', electronegativity: 1.31,
    discovery: '1755 by Joseph Black; isolated 1808 by Humphry Davy',
    applications: ['Lightweight automotive & laptop alloys', 'Flares & pyrotechnics', 'Antacids (Mg(OH)₂)', 'Chlorophyll biochemistry'],
    facts: ['Central atom in every chlorophyll molecule, enabling photosynthesis.', 'Burns with an intensely bright white light containing UV wavelengths.']
  },
  {
    number: 13, symbol: 'Al', name: 'Aluminium', mass: 26.982, category: 'post-transition',
    group: 13, period: 3, state: 'Solid', electronConfig: '[Ne] 3s² 3p¹', shells: [2, 8, 3],
    meltingPoint: 933.47, boilingPoint: 2743, density: 2.70, densityUnit: 'g/cm³', electronegativity: 1.61,
    discovery: '1825 by Hans Christian Ørsted',
    applications: ['Aircraft fuselages', 'Beverage cans & foil', 'High-voltage power lines', 'Reflective telescope coatings'],
    facts: ['Most abundant metal in Earth’s crust (~8.2% by weight).', 'Protected from rapid corrosion by a self-healing nanometer-thick Al₂O₃ layer.']
  },
  {
    number: 14, symbol: 'Si', name: 'Silicon', mass: 28.085, category: 'metalloid',
    group: 14, period: 3, state: 'Solid', electronConfig: '[Ne] 3s² 3p²', shells: [2, 8, 4],
    meltingPoint: 1687, boilingPoint: 3538, density: 2.329, densityUnit: 'g/cm³', electronegativity: 1.90,
    discovery: '1824 by Jöns Jacob Berzelius',
    applications: ['Integrated circuits & microchips', 'Photovoltaic solar cells', 'Silicone polymers', 'Quartz & optical glass'],
    facts: ['Second most abundant element in Earth’s crust (~28%).', 'Ultra-pure monocrystalline silicon wafers reach 99.9999999% purity for chips.']
  },
  {
    number: 15, symbol: 'P', name: 'Phosphorus', mass: 30.974, category: 'reactive-nonmetal',
    group: 15, period: 3, state: 'Solid', electronConfig: '[Ne] 3s² 3p³', shells: [2, 8, 5],
    meltingPoint: 317.3, boilingPoint: 553.7, density: 1.823, densityUnit: 'g/cm³', electronegativity: 2.19,
    discovery: '1669 by Hennig Brand',
    applications: ['Phosphate fertilizers', 'Safety matchboxes (red phosphorus)', 'DNA/RNA & ATP biochemistry', 'Steelmaking'],
    facts: ['First element discovered by a named modern chemist (isolated from urine).', 'White phosphorus glows faintly in air (chemiluminescence) and ignites spontaneously.']
  },
  {
    number: 16, symbol: 'S', name: 'Sulfur', mass: 32.06, category: 'reactive-nonmetal',
    group: 16, period: 3, state: 'Solid', electronConfig: '[Ne] 3s² 3p⁴', shells: [2, 8, 6],
    meltingPoint: 388.36, boilingPoint: 717.8, density: 2.07, densityUnit: 'g/cm³', electronegativity: 2.58,
    discovery: 'Known since antiquity',
    applications: ['Sulfuric acid production', 'Rubber vulcanization', 'Fungicides', 'Amino acids (cysteine & methionine)'],
    facts: ['Forms bright yellow S₈ crown-shaped rings at room temperature.', 'Pure elemental sulfur is nearly odorless; volatile sulfur compounds cause strong odors.']
  },
  {
    number: 17, symbol: 'Cl', name: 'Chlorine', mass: 35.45, category: 'halogen',
    group: 17, period: 3, state: 'Gas', electronConfig: '[Ne] 3s² 3p⁵', shells: [2, 8, 7],
    meltingPoint: 171.6, boilingPoint: 239.11, density: 3.214, densityUnit: 'g/L', electronegativity: 3.16,
    discovery: '1774 by Carl Wilhelm Scheele',
    applications: ['Drinking-water disinfection', 'PVC plastics', 'Pharmaceutical synthesis', 'Bleaching agents'],
    facts: ['Appears as a pale yellow-green toxic gas at room temperature.', 'Chloride ions are essential for maintaining osmotic balance and stomach acid (HCl).']
  },
  {
    number: 18, symbol: 'Ar', name: 'Argon', mass: 39.948, category: 'noble-gas',
    group: 18, period: 3, state: 'Gas', electronConfig: '[Ne] 3s² 3p⁶', shells: [2, 8, 8],
    meltingPoint: 83.81, boilingPoint: 87.302, density: 1.784, densityUnit: 'g/L', electronegativity: null,
    discovery: '1894 by Lord Rayleigh & William Ramsay',
    applications: ['TIG/MIG welding shielding gas', 'Double-pane thermal window insulation', 'Incandescent bulb fill', 'Museum document preservation'],
    facts: ['Third most abundant gas in Earth’s atmosphere (~0.93%).', 'Its name comes from Greek "argos" (lazy/inactive) due to its chemical inertness.']
  },
  {
    number: 19, symbol: 'K', name: 'Potassium', mass: 39.098, category: 'alkali-metal',
    group: 1, period: 4, state: 'Solid', electronConfig: '[Ar] 4s¹', shells: [2, 8, 8, 1],
    meltingPoint: 336.7, boilingPoint: 1032, density: 0.862, densityUnit: 'g/cm³', electronegativity: 0.82,
    discovery: '1807 by Humphry Davy',
    applications: ['NPK agricultural fertilizers', 'Soaps & glassmaking', 'Salt substitutes (KCl)', 'Cellular nerve signaling'],
    facts: ['First metal isolated using electrolysis.', 'Natural potassium contains radioactive ⁴⁰K, making bananas mildly radioactive.']
  },
  {
    number: 20, symbol: 'Ca', name: 'Calcium', mass: 40.078, category: 'alkaline-earth',
    group: 2, period: 4, state: 'Solid', electronConfig: '[Ar] 4s²', shells: [2, 8, 8, 2],
    meltingPoint: 1115, boilingPoint: 1757, density: 1.55, densityUnit: 'g/cm³', electronegativity: 1.00,
    discovery: '1808 by Humphry Davy',
    applications: ['Portland cement & concrete', 'Steel deoxidation', 'Bone & tooth mineralization', 'Dietary supplements'],
    facts: ['Fifth most abundant element in Earth’s crust and most abundant mineral in the human body.', 'Produces a brick-red flame in flame tests.']
  },
  {
    number: 21, symbol: 'Sc', name: 'Scandium', mass: 44.956, category: 'transition-metal',
    group: 3, period: 4, state: 'Solid', electronConfig: '[Ar] 3d¹ 4s²', shells: [2, 8, 9, 2],
    meltingPoint: 1814, boilingPoint: 3109, density: 2.985, densityUnit: 'g/cm³', electronegativity: 1.36,
    discovery: '1879 by Lars Fredrik Nilson',
    applications: ['High-strength Al–Sc aerospace alloys', 'Baseball bats & bicycle frames', 'High-intensity stadium lamps', 'Solid oxide fuel cells'],
    facts: ['Predicted by Dmitri Mendeleev as "ekaboron" ten years before its discovery.', 'More common in Earth’s crust than lead, yet rarely found in concentrated ores.']
  },
  {
    number: 22, symbol: 'Ti', name: 'Titanium', mass: 47.867, category: 'transition-metal',
    group: 4, period: 4, state: 'Solid', electronConfig: '[Ar] 3d² 4s²', shells: [2, 8, 10, 2],
    meltingPoint: 1941, boilingPoint: 3560, density: 4.506, densityUnit: 'g/cm³', electronegativity: 1.54,
    discovery: '1791 by William Gregor (named by Martin Heinrich Klaproth, 1795)',
    applications: ['Jet engines & spacecraft', 'Biocompatible medical implants', 'White pigment (TiO₂)', 'Marine desalination hardware'],
    facts: ['Has the highest strength-to-density ratio of any metallic element.', 'Resists seawater and chlorine corrosion thanks to a tough TiO₂ surface film.']
  },
  {
    number: 23, symbol: 'V', name: 'Vanadium', mass: 50.942, category: 'transition-metal',
    group: 5, period: 4, state: 'Solid', electronConfig: '[Ar] 3d³ 4s²', shells: [2, 8, 11, 2],
    meltingPoint: 2183, boilingPoint: 3680, density: 6.11, densityUnit: 'g/cm³', electronegativity: 1.63,
    discovery: '1801 by Andrés Manuel del Río; rediscovered 1830 by Nils Gabriel Sefström',
    applications: ['High-strength tool & structural steels', 'Vanadium redox flow batteries', 'Sulfuric acid catalyst (V₂O₅)', 'Superconducting magnets'],
    facts: ['Named after Vanadis (Freyja), the Norse goddess of beauty, for its colorful compounds.', 'Its +2, +3, +4, and +5 oxidation states produce violet, green, blue, and yellow solutions.']
  },
  {
    number: 24, symbol: 'Cr', name: 'Chromium', mass: 51.996, category: 'transition-metal',
    group: 6, period: 4, state: 'Solid', electronConfig: '[Ar] 3d⁵ 4s¹', shells: [2, 8, 13, 1],
    meltingPoint: 2180, boilingPoint: 2944, density: 7.19, densityUnit: 'g/cm³', electronegativity: 1.66,
    discovery: '1797 by Louis Nicolas Vauquelin',
    applications: ['Stainless steel corrosion resistance', 'Decorative & hard chrome plating', 'Leather tanning', 'Refractory bricks'],
    facts: ['Trace Cr³⁺ impurities give rubies their red color and emeralds their green color.', 'Exhibits an anomalous [Ar] 3d⁵ 4s¹ configuration for half-filled d-shell stability.']
  },
  {
    number: 25, symbol: 'Mn', name: 'Manganese', mass: 54.938, category: 'transition-metal',
    group: 7, period: 4, state: 'Solid', electronConfig: '[Ar] 3d⁵ 4s²', shells: [2, 8, 13, 2],
    meltingPoint: 1519, boilingPoint: 2334, density: 7.47, densityUnit: 'g/cm³', electronegativity: 1.55,
    discovery: '1774 by Johan Gottlieb Gahn',
    applications: ['Steel desulfurization & hardening', 'Alkaline & Li-ion battery cathodes', 'Aluminum beverage can alloys', 'Water-splitting photosynthesis cofactor'],
    facts: ['Essential to oxygen-evolving complexes in plant photosynthesis.', 'Cannot be substituted easily in modern steelmaking.']
  },
  {
    number: 26, symbol: 'Fe', name: 'Iron', mass: 55.845, category: 'transition-metal',
    group: 8, period: 4, state: 'Solid', electronConfig: '[Ar] 3d⁶ 4s²', shells: [2, 8, 14, 2],
    meltingPoint: 1811, boilingPoint: 3134, density: 7.874, densityUnit: 'g/cm³', electronegativity: 1.83,
    discovery: 'Known since antiquity',
    applications: ['Steel & cast-iron infrastructure', 'Hemoglobin oxygen transport', 'Permanent & electromagnets', 'Haber-process catalyst'],
    facts: ['Most abundant element on Earth by total mass (dominating the planet’s core).', 'Nuclear fusion in massive stars stops releasing net energy at iron-56/nickel-62.']
  },
  {
    number: 27, symbol: 'Co', name: 'Cobalt', mass: 58.933, category: 'transition-metal',
    group: 9, period: 4, state: 'Solid', electronConfig: '[Ar] 3d⁷ 4s²', shells: [2, 8, 15, 2],
    meltingPoint: 1768, boilingPoint: 3200, density: 8.90, densityUnit: 'g/cm³', electronegativity: 1.88,
    discovery: '1735 by Georg Brandt',
    applications: ['Lithium-ion battery cathodes', 'Jet-turbine superalloys', 'Cobalt-blue glass & ceramics', 'Vitamin B₁₂ cofactor'],
    facts: ['Named from German "Kobold" (goblin) by medieval miners.', 'One of only three naturally ferromagnetic elements at room temperature (with Fe and Ni).']
  },
  {
    number: 28, symbol: 'Ni', name: 'Nickel', mass: 58.693, category: 'transition-metal',
    group: 10, period: 4, state: 'Solid', electronConfig: '[Ar] 3d⁸ 4s²', shells: [2, 8, 16, 2],
    meltingPoint: 1728, boilingPoint: 3003, density: 8.908, densityUnit: 'g/cm³', electronegativity: 1.91,
    discovery: '1751 by Axel Fredrik Cronstedt',
    applications: ['Austenitic stainless steel', 'Coinage & corrosion-resistant plating', 'EV battery cathodes', 'Hydrogenation catalysts'],
    facts: ['Forms a major component of iron meteorites alongside iron.', 'Retains magnetic properties up to its Curie temperature of 627 K.']
  },
  {
    number: 29, symbol: 'Cu', name: 'Copper', mass: 63.546, category: 'transition-metal',
    group: 11, period: 4, state: 'Solid', electronConfig: '[Ar] 3d¹⁰ 4s¹', shells: [2, 8, 18, 1],
    meltingPoint: 1357.77, boilingPoint: 2835, density: 8.96, densityUnit: 'g/cm³', electronegativity: 1.90,
    discovery: 'Known since antiquity (~9000 BCE)',
    applications: ['Electrical wiring & motors', 'Plumbing & heat exchangers', 'Bronze & brass alloys', 'Antimicrobial touch surfaces'],
    facts: ['Second highest electrical conductivity of any metal (after silver).', 'Develops a protective green carbonate patina (like the Statue of Liberty).']
  },
  {
    number: 30, symbol: 'Zn', name: 'Zinc', mass: 65.38, category: 'transition-metal',
    group: 12, period: 4, state: 'Solid', electronConfig: '[Ar] 3d¹⁰ 4s²', shells: [2, 8, 18, 2],
    meltingPoint: 692.68, boilingPoint: 1180, density: 7.14, densityUnit: 'g/cm³', electronegativity: 1.65,
    discovery: 'Isolated in India by ~1000 CE; identified in Europe 1746 by Andreas Sigismund Marggraf',
    applications: ['Galvanized steel corrosion protection', 'Brass alloys', 'Alkaline & zinc–air batteries', 'Sunscreen (ZnO) & enzyme biology'],
    facts: ['Over 300 enzymes in the human body require zinc ions for catalysis.', 'Sacrificial zinc anodes protect ship hulls from saltwater rusting.']
  },
  {
    number: 31, symbol: 'Ga', name: 'Gallium', mass: 69.723, category: 'post-transition',
    group: 13, period: 4, state: 'Solid', electronConfig: '[Ar] 3d¹⁰ 4s² 4p¹', shells: [2, 8, 18, 3],
    meltingPoint: 302.91, boilingPoint: 2673, density: 5.91, densityUnit: 'g/cm³', electronegativity: 1.81,
    discovery: '1875 by Paul-Émile Lecoq de Boisbaudran',
    applications: ['GaN & GaAs semiconductors', 'Blue & UV LEDs', 'High-frequency RF chips', 'Non-toxic liquid thermometers'],
    facts: ['Melts in the palm of a human hand (29.76 °C) yet boils above 2400 °C.', 'Predicted by Mendeleev as "eka-aluminium" with remarkable accuracy.']
  },
  {
    number: 32, symbol: 'Ge', name: 'Germanium', mass: 72.630, category: 'metalloid',
    group: 14, period: 4, state: 'Solid', electronConfig: '[Ar] 3d¹⁰ 4s² 4p²', shells: [2, 8, 18, 4],
    meltingPoint: 1211.4, boilingPoint: 3106, density: 5.323, densityUnit: 'g/cm³', electronegativity: 2.01,
    discovery: '1886 by Clemens Winkler',
    applications: ['Fiber-optic core dopants', 'Infrared night-vision optics', 'High-efficiency space solar cells', 'SiGe high-speed transistors'],
    facts: ['Used to build the first working semiconductor transistors in 1947.', 'Transparent to infrared wavelengths, making it ideal for thermal imaging lenses.']
  },
  {
    number: 33, symbol: 'As', name: 'Arsenic', mass: 74.922, category: 'metalloid',
    group: 15, period: 4, state: 'Solid', electronConfig: '[Ar] 3d¹⁰ 4s² 4p³', shells: [2, 8, 18, 5],
    meltingPoint: null, boilingPoint: null, density: 5.727, densityUnit: 'g/cm³', electronegativity: 2.18,
    discovery: 'Isolated ~1250 by Albertus Magnus',
    applications: ['Gallium arsenide (GaAs) optoelectronics', 'Lead-acid battery grid hardening', 'Semiconductor n-type doping', 'Historical pigments'],
    facts: ['Sublimes directly from solid to gas at 887 K under standard pressure.', 'Inorganic arsenic compounds are potent toxins, strictly regulated in drinking water.']
  },
  {
    number: 34, symbol: 'Se', name: 'Selenium', mass: 78.971, category: 'reactive-nonmetal',
    group: 16, period: 4, state: 'Solid', electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁴', shells: [2, 8, 18, 6],
    meltingPoint: 494, boilingPoint: 958, density: 4.81, densityUnit: 'g/cm³', electronegativity: 2.55,
    discovery: '1817 by Jöns Jacob Berzelius & Johan Gottlieb Gahn',
    applications: ['CIGS thin-film solar cells', 'Glass decolorizing & ruby-red glass', 'Photoconductors', 'Trace antioxidant enzymes'],
    facts: ['Electrical conductivity increases dramatically when illuminated (photoconductivity).', 'Named after Selene, the Greek goddess of the Moon.']
  },
  {
    number: 35, symbol: 'Br', name: 'Bromine', mass: 79.904, category: 'halogen',
    group: 17, period: 4, state: 'Liquid', electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁵', shells: [2, 8, 18, 7],
    meltingPoint: 265.8, boilingPoint: 332.0, density: 3.1028, densityUnit: 'g/cm³', electronegativity: 2.96,
    discovery: '1825–1826 by Carl Jacob Löwig & Antoine Jérôme Balard',
    applications: ['Flame retardants', 'Oilfield completion fluids', 'Water sanitization', 'Pharmaceutical intermediates'],
    facts: ['The only nonmetallic element that is liquid at standard room temperature.', 'Named from Greek "bromos" (stench) due to its sharp, irritating reddish-brown vapor.']
  },
  {
    number: 36, symbol: 'Kr', name: 'Krypton', mass: 83.798, category: 'noble-gas',
    group: 18, period: 4, state: 'Gas', electronConfig: '[Ar] 3d¹⁰ 4s² 4p⁶', shells: [2, 8, 18, 8],
    meltingPoint: 115.78, boilingPoint: 119.93, density: 3.749, densityUnit: 'g/L', electronegativity: 3.00,
    discovery: '1898 by William Ramsay & Morris Travers',
    applications: ['High-speed photography flash lamps', 'KrF excimer lasers for lithography', 'Satellite Hall-effect ion thrusters', 'Insulated glazing'],
    facts: ['From 1960 to 1983, the SI meter was defined using the orange-red spectral line of ⁸⁶Kr.', 'Produces a brilliant white light in high-intensity discharge lamps.']
  },
  {
    number: 37, symbol: 'Rb', name: 'Rubidium', mass: 85.468, category: 'alkali-metal',
    group: 1, period: 5, state: 'Solid', electronConfig: '[Kr] 5s¹', shells: [2, 8, 18, 8, 1],
    meltingPoint: 312.45, boilingPoint: 961, density: 1.532, densityUnit: 'g/cm³', electronegativity: 0.82,
    discovery: '1861 by Robert Bunsen & Gustav Kirchhoff',
    applications: ['Compact rubidium atomic clocks', 'Bose–Einstein condensate physics', 'Specialty optical glass', 'Vacuum-tube getters'],
    facts: ['Discovered via two deep-red emission lines in flame spectroscopy ("rubidus").', 'Ignites spontaneously in air and reacts violently with water.']
  },
  {
    number: 38, symbol: 'Sr', name: 'Strontium', mass: 87.62, category: 'alkaline-earth',
    group: 2, period: 5, state: 'Solid', electronConfig: '[Kr] 5s²', shells: [2, 8, 18, 8, 2],
    meltingPoint: 1050, boilingPoint: 1650, density: 2.64, densityUnit: 'g/cm³', electronegativity: 0.95,
    discovery: '1790 by Adair Crawford; isolated 1808 by Humphry Davy',
    applications: ['Crimson-red fireworks & flares', 'Optical lattice atomic clocks', 'Ferrite permanent magnets', 'Glow-in-the-dark SrAl₂O₄ phosphors'],
    facts: ['Strontium optical lattice clocks keep time to within a second over billions of years.', 'Named after the Scottish village of Strontian.']
  },
  {
    number: 39, symbol: 'Y', name: 'Yttrium', mass: 88.906, category: 'transition-metal',
    group: 3, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹ 5s²', shells: [2, 8, 18, 9, 2],
    meltingPoint: 1799, boilingPoint: 3203, density: 4.472, densityUnit: 'g/cm³', electronegativity: 1.22,
    discovery: '1794 by Johan Gadolin',
    applications: ['YAG (Y₃Al₅O₁₂) industrial & medical lasers', 'White LED phosphors', 'YBCO high-temperature superconductors', 'Zirconia ceramics'],
    facts: ['Named after Ytterby, Sweden — a single quarry that gave four elements their names (Y, Yb, Er, Tb).', 'Lunar rocks brought back by Apollo missions have unusually high yttrium content.']
  },
  {
    number: 40, symbol: 'Zr', name: 'Zirconium', mass: 91.224, category: 'transition-metal',
    group: 4, period: 5, state: 'Solid', electronConfig: '[Kr] 4d² 5s²', shells: [2, 8, 18, 10, 2],
    meltingPoint: 2128, boilingPoint: 4650, density: 6.52, densityUnit: 'g/cm³', electronegativity: 1.33,
    discovery: '1789 by Martin Heinrich Klaproth; isolated 1824 by Berzelius',
    applications: ['Nuclear fuel-rod cladding', 'Cubic zirconia gemstones', 'Dental & refractory zirconia ceramics', 'Chemical-process piping'],
    facts: ['Absorbs very few thermal neutrons, making it vital inside nuclear reactors.', 'Zircon crystals (ZrSiO₄) preserve the oldest known mineral fragments on Earth (>4.3 billion years).']
  },
  {
    number: 41, symbol: 'Nb', name: 'Niobium', mass: 92.906, category: 'transition-metal',
    group: 5, period: 5, state: 'Solid', electronConfig: '[Kr] 4d⁴ 5s¹', shells: [2, 8, 18, 12, 1],
    meltingPoint: 2750, boilingPoint: 5017, density: 8.57, densityUnit: 'g/cm³', electronegativity: 1.60,
    discovery: '1801 by Charles Hatchett',
    applications: ['Superconducting MRI & LHC accelerator cavities', 'High-strength pipeline & bridge steel', 'Jet-engine superalloys', 'Hypoallergenic jewelry'],
    facts: ['Has the highest superconducting transition temperature (9.2 K) of any pure element at 1 atm.', 'Named after Niobe, daughter of Tantalus in Greek mythology.']
  },
  {
    number: 42, symbol: 'Mo', name: 'Molybdenum', mass: 95.95, category: 'transition-metal',
    group: 6, period: 5, state: 'Solid', electronConfig: '[Kr] 4d⁵ 5s¹', shells: [2, 8, 18, 13, 1],
    meltingPoint: 2896, boilingPoint: 4912, density: 10.28, densityUnit: 'g/cm³', electronegativity: 2.16,
    discovery: '1778 by Carl Wilhelm Scheele; isolated 1781 by Peter Jacob Hjelm',
    applications: ['High-strength & heat-resistant steels', 'MoS₂ dry industrial lubricants', 'Hydrodesulfurization catalysts', 'Nitrogenase biological enzymes'],
    facts: ['Essential trace element used by nitrogen-fixing bacteria to convert N₂ into ammonia.', 'Retains mechanical strength at temperatures where most steels soften.']
  },
  {
    number: 43, symbol: 'Tc', name: 'Technetium', mass: 98, massIsApprox: true, category: 'transition-metal',
    group: 7, period: 5, state: 'Solid', electronConfig: '[Kr] 4d⁵ 5s²', shells: [2, 8, 18, 13, 2],
    meltingPoint: 2430, boilingPoint: 4538, density: 11, densityUnit: 'g/cm³', electronegativity: 1.90,
    discovery: '1937 by Carlo Perrier & Emilio Segrè',
    applications: ['Medical nuclear imaging (⁹⁹ᵐTc)', 'Corrosion-inhibitor research', 'Beta-radiation calibration sources'],
    facts: ['Lightest element with no stable isotopes; first element produced artificially.', 'Metastable ⁹⁹ᵐTc is used in tens of millions of medical diagnostic scans every year.']
  },
  {
    number: 44, symbol: 'Ru', name: 'Ruthenium', mass: 101.07, category: 'transition-metal',
    group: 8, period: 5, state: 'Solid', electronConfig: '[Kr] 4d⁷ 5s¹', shells: [2, 8, 18, 15, 1],
    meltingPoint: 2607, boilingPoint: 4423, density: 12.45, densityUnit: 'g/cm³', electronegativity: 2.20,
    discovery: '1844 by Karl Ernst Claus',
    applications: ['Hard-disk perpendicular magnetic media', 'Wear-resistant electrical contacts', 'Olefin metathesis & ammonia catalysts', 'Dye-sensitized solar cells'],
    facts: ['Even 0.1% ruthenium dramatically improves titanium’s corrosion resistance.', 'Named after Ruthenia (Latin for Rus’).']
  },
  {
    number: 45, symbol: 'Rh', name: 'Rhodium', mass: 102.91, category: 'transition-metal',
    group: 9, period: 5, state: 'Solid', electronConfig: '[Kr] 4d⁸ 5s¹', shells: [2, 8, 18, 16, 1],
    meltingPoint: 2237, boilingPoint: 3968, density: 12.41, densityUnit: 'g/cm³', electronegativity: 2.28,
    discovery: '1803 by William Hyde Wollaston',
    applications: ['Three-way automotive catalytic converters', 'White-gold & silver anti-tarnish plating', 'High-temperature thermocouples', 'Precision optical mirrors'],
    facts: ['One of the rarest and most valuable precious metals on Earth.', 'Its name comes from Greek "rhodon" (rose) because its chloride salts form rose-red solutions.']
  },
  {
    number: 46, symbol: 'Pd', name: 'Palladium', mass: 106.42, category: 'transition-metal',
    group: 10, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹⁰', shells: [2, 8, 18, 18],
    meltingPoint: 1828.05, boilingPoint: 3236, density: 12.023, densityUnit: 'g/cm³', electronegativity: 2.20,
    discovery: '1803 by William Hyde Wollaston',
    applications: ['Catalytic converters', 'Hydrogen purification membranes', 'Multilayer ceramic capacitors', 'Cross-coupling organic synthesis'],
    facts: ['Can absorb up to 900 times its own volume of hydrogen gas at room temperature.', 'Only element in period 5 with zero 5s electrons in its ground state ([Kr] 4d¹⁰).']
  },
  {
    number: 47, symbol: 'Ag', name: 'Silver', mass: 107.87, category: 'transition-metal',
    group: 11, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹⁰ 5s¹', shells: [2, 8, 18, 18, 1],
    meltingPoint: 1234.93, boilingPoint: 2435, density: 10.49, densityUnit: 'g/cm³', electronegativity: 1.93,
    discovery: 'Known since antiquity',
    applications: ['Solar-cell conductive paste', 'High-frequency electronics & contacts', 'Precision mirrors', 'Antimicrobial wound dressings'],
    facts: ['Highest electrical and thermal conductivity of all elements.', 'Reflects ~95% of visible light, making it ideal for optical mirrors.']
  },
  {
    number: 48, symbol: 'Cd', name: 'Cadmium', mass: 112.41, category: 'transition-metal',
    group: 12, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹⁰ 5s²', shells: [2, 8, 18, 18, 2],
    meltingPoint: 594.22, boilingPoint: 1040, density: 8.65, densityUnit: 'g/cm³', electronegativity: 1.69,
    discovery: '1817 by Friedrich Stromeyer & Karl Samuel Leberecht Hermann',
    applications: ['CdTe thin-film solar panels', 'Nuclear reactor control rods', 'Quantum-dot displays (CdSe)', 'Legacy NiCd batteries'],
    facts: ['Strongly absorbs thermal neutrons, useful in nuclear shutdown systems.', 'Toxic heavy metal whose consumer battery and pigment uses are heavily restricted.']
  },
  {
    number: 49, symbol: 'In', name: 'Indium', mass: 114.82, category: 'post-transition',
    group: 13, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹⁰ 5s² 5p¹', shells: [2, 8, 18, 18, 3],
    meltingPoint: 429.75, boilingPoint: 2345, density: 7.31, densityUnit: 'g/cm³', electronegativity: 1.78,
    discovery: '1863 by Ferdinand Reich & Hieronymous Theodor Richter',
    applications: ['Indium tin oxide (ITO) touchscreens', 'Low-melting lead-free solders', 'Cryogenic vacuum seals', 'CIGS solar cells'],
    facts: ['Emits a crisp "tin cry" crackling sound when bent due to crystal twinning.', 'ITO combines electrical conductivity with optical transparency for flat-panel displays.']
  },
  {
    number: 50, symbol: 'Sn', name: 'Tin', mass: 118.71, category: 'post-transition',
    group: 14, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹⁰ 5s² 5p²', shells: [2, 8, 18, 18, 4],
    meltingPoint: 505.08, boilingPoint: 2875, density: 7.265, densityUnit: 'g/cm³', electronegativity: 1.96,
    discovery: 'Known since antiquity (~3000 BCE)',
    applications: ['Lead-free electronic solders', 'Tinplate steel food cans', 'Bronze alloys (Cu–Sn)', 'Float-glass manufacturing'],
    facts: ['Has 10 stable isotopes — the largest number of any element.', 'Below 13.2 °C, metallic white tin slowly transforms into powdery nonmetallic gray tin ("tin pest").']
  },
  {
    number: 51, symbol: 'Sb', name: 'Antimony', mass: 121.76, category: 'metalloid',
    group: 15, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹⁰ 5s² 5p³', shells: [2, 8, 18, 18, 5],
    meltingPoint: 903.78, boilingPoint: 1908, density: 6.697, densityUnit: 'g/cm³', electronegativity: 2.05,
    discovery: 'Known since antiquity',
    applications: ['Flame-retardant plastics (Sb₂O₃)', 'Lead-acid battery alloys', 'Infrared detectors (InSb)', 'Microelectronic dopants'],
    facts: ['Expands slightly upon solidifying, making sharp metal castings.', 'Stibnite (Sb₂S₃) was used as black eye cosmetic (kohl) in ancient Egypt.']
  },
  {
    number: 52, symbol: 'Te', name: 'Tellurium', mass: 127.60, category: 'metalloid',
    group: 16, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁴', shells: [2, 8, 18, 18, 6],
    meltingPoint: 722.66, boilingPoint: 1261, density: 6.24, densityUnit: 'g/cm³', electronegativity: 2.10,
    discovery: '1782 by Franz-Joseph Müller von Reichenstein',
    applications: ['CdTe solar photovoltaics', 'Thermoelectric coolers (Bi₂Te₃)', 'Phase-change optical/memory media', 'Free-machining steel additives'],
    facts: ['Rarer in Earth’s crust than platinum, yet common in cosmic dust and meteorites.', 'Named from Latin "tellus" (Earth).']
  },
  {
    number: 53, symbol: 'I', name: 'Iodine', mass: 126.90, category: 'halogen',
    group: 17, period: 5, state: 'Solid', electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁵', shells: [2, 8, 18, 18, 7],
    meltingPoint: 386.85, boilingPoint: 457.4, density: 4.933, densityUnit: 'g/cm³', electronegativity: 2.66,
    discovery: '1811 by Bernard Courtois',
    applications: ['Thyroid hormone synthesis & iodized salt', 'Povidone-iodine antiseptics', 'Medical X-ray contrast agents', 'LCD polarizing films'],
    facts: ['Sublimes into a vivid violet vapor when gently heated.', 'Has a lower atomic mass than tellurium (Z=52) despite having a higher atomic number (Z=53).']
  },
  {
    number: 54, symbol: 'Xe', name: 'Xenon', mass: 131.29, category: 'noble-gas',
    group: 18, period: 5, state: 'Gas', electronConfig: '[Kr] 4d¹⁰ 5s² 5p⁶', shells: [2, 8, 18, 18, 8],
    meltingPoint: 161.4, boilingPoint: 165.05, density: 5.894, densityUnit: 'g/L', electronegativity: 2.60,
    discovery: '1898 by William Ramsay & Morris Travers',
    applications: ['Spacecraft ion-propulsion thrusters', 'High-intensity cinema & automotive lamps', 'Dark-matter liquid detectors', 'Medical general anesthetic'],
    facts: ['First noble gas proved to form stable chemical compounds (XePtF₆, 1962).', 'Liquid xenon is used in underground detectors hunting WIMP dark matter.']
  },
  {
    number: 55, symbol: 'Cs', name: 'Caesium', mass: 132.91, category: 'alkali-metal',
    group: 1, period: 6, state: 'Solid', electronConfig: '[Xe] 6s¹', shells: [2, 8, 18, 18, 8, 1],
    meltingPoint: 301.7, boilingPoint: 944, density: 1.93, densityUnit: 'g/cm³', electronegativity: 0.79,
    discovery: '1860 by Robert Bunsen & Gustav Kirchhoff',
    applications: ['Primary SI atomic clocks', 'High-density oil-drilling brines', 'Infrared photocells', 'Ion propulsion research'],
    facts: ['Defines the SI second via the hyperfine transition of ¹³³Cs (9,192,631,770 Hz).', 'Pale-gold metal that melts just above room temperature (28.5 °C).']
  },
  {
    number: 56, symbol: 'Ba', name: 'Barium', mass: 137.33, category: 'alkaline-earth',
    group: 2, period: 6, state: 'Solid', electronConfig: '[Xe] 6s²', shells: [2, 8, 18, 18, 8, 2],
    meltingPoint: 1000, boilingPoint: 2118, density: 3.51, densityUnit: 'g/cm³', electronegativity: 0.89,
    discovery: '1772 by Carl Wilhelm Scheele; isolated 1808 by Humphry Davy',
    applications: ['GI-tract X-ray barium meals (BaSO₄)', 'Bright green fireworks', 'High-density drilling muds', 'YBCO superconductors'],
    facts: ['Barium sulfate is so insoluble that it passes safely through the digestive tract for X-rays despite soluble barium being toxic.', 'Emits bright apple-green light in flame tests.']
  },
  {
    number: 57, symbol: 'La', name: 'Lanthanum', mass: 138.91, category: 'lanthanide',
    group: null, period: 6, state: 'Solid', electronConfig: '[Xe] 5d¹ 6s²', shells: [2, 8, 18, 18, 9, 2],
    meltingPoint: 1193, boilingPoint: 3737, density: 6.162, densityUnit: 'g/cm³', electronegativity: 1.10,
    discovery: '1839 by Carl Gustaf Mosander',
    applications: ['High-refractive-index camera lenses', 'NiMH hybrid-vehicle batteries', 'Fluid catalytic cracking in refineries', 'Carbon-arc lighting'],
    facts: ['Gives its name to the entire lanthanide series.', 'Named from Greek "lanthanein" (to lie hidden) because it was concealed inside cerium ore.']
  },
  {
    number: 58, symbol: 'Ce', name: 'Cerium', mass: 140.12, category: 'lanthanide',
    group: null, period: 6, state: 'Solid', electronConfig: '[Xe] 4f¹ 5d¹ 6s²', shells: [2, 8, 18, 19, 9, 2],
    meltingPoint: 1068, boilingPoint: 3716, density: 6.77, densityUnit: 'g/cm³', electronegativity: 1.12,
    discovery: '1803 by Martin Heinrich Klaproth, Berzelius & Wilhelm Hisinger',
    applications: ['Ferrocerium lighter flints', 'Precision glass-polishing slurry (CeO₂)', 'Self-cleaning oven coatings', 'Automotive catalytic converters'],
    facts: ['Most abundant of all rare-earth elements in Earth’s crust (more common than copper).', 'Named after the dwarf planet Ceres, discovered two years earlier.']
  },
  {
    number: 59, symbol: 'Pr', name: 'Praseodymium', mass: 140.91, category: 'lanthanide',
    group: null, period: 6, state: 'Solid', electronConfig: '[Xe] 4f³ 6s²', shells: [2, 8, 18, 21, 8, 2],
    meltingPoint: 1208, boilingPoint: 3403, density: 6.77, densityUnit: 'g/cm³', electronegativity: 1.13,
    discovery: '1885 by Carl Auer von Welsbach',
    applications: ['High-strength aircraft magnets', 'Welder’s didymium safety goggles', 'Yellow-green ceramic glazes', 'Fiber-optic signal amplifiers'],
    facts: ['Slowed a light pulse down to a few hundred meters per second in Pr-doped crystal experiments.', 'Separated from "didymium" alongside neodymium in 1885.']
  },
  {
    number: 60, symbol: 'Nd', name: 'Neodymium', mass: 144.24, category: 'lanthanide',
    group: null, period: 6, state: 'Solid', electronConfig: '[Xe] 4f⁴ 6s²', shells: [2, 8, 18, 22, 8, 2],
    meltingPoint: 1297, boilingPoint: 3347, density: 7.01, densityUnit: 'g/cm³', electronegativity: 1.14,
    discovery: '1885 by Carl Auer von Welsbach',
    applications: ['Nd₂Fe₁₄B permanent magnets (EVs, wind turbines, headphones)', 'Nd:YAG surgical & industrial lasers', 'Glass coloring (violet-pink)'],
    facts: ['Neodymium magnets are the strongest permanent magnets commercially available.', 'Used in high-power lasers at inertial-confinement fusion facilities.']
  }
];
