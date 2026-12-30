import { ELEMENTS_1_TO_60 } from './elements-1-60.js';
import { ELEMENTS_61_TO_118 } from './elements-61-118.js';

function computeGridPosition(el) {
  if (el.number >= 57 && el.number <= 71) {
    return { gridRow: 9, gridCol: el.number - 57 + 4 };
  }
  if (el.number >= 89 && el.number <= 103) {
    return { gridRow: 10, gridCol: el.number - 89 + 4 };
  }
  return { gridRow: el.period, gridCol: el.group };
}

export const ELEMENTS = [...ELEMENTS_1_TO_60, ...ELEMENTS_61_TO_118].map((el) => {
  const { gridRow, gridCol } = computeGridPosition(el);
  const roundedMass = Math.round(el.mass);
  return {
    ...el,
    gridRow,
    gridCol,
    protons: el.number,
    electrons: el.number,
    neutronsApprox: roundedMass - el.number,
    massIsApprox: Boolean(el.massIsApprox)
  };
});

export function getElementByNumber(num) {
  return ELEMENTS.find((el) => el.number === Number(num)) || null;
}

export function getRandomElement() {
  const idx = Math.floor(Math.random() * ELEMENTS.length);
  return ELEMENTS[idx];
}
