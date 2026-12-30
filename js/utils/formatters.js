export function formatMass(el) {
  if (!el || el.mass === null || el.mass === undefined) return 'Unavailable';
  return el.massIsApprox ? `[${el.mass}]` : `${el.mass} u`;
}

export function formatTemperature(kelvin) {
  if (kelvin === null || kelvin === undefined) return 'Unavailable';
  const celsius = (kelvin - 273.15).toFixed(2).replace(/\.00$/, '');
  return `${kelvin} K (${celsius} °C)`;
}

export function formatDensity(el) {
  if (!el || el.density === null || el.density === undefined) return 'Unavailable';
  return `${el.density} ${el.densityUnit || 'g/cm³'}`;
}

export function formatElectronegativity(val) {
  if (val === null || val === undefined) return 'Unavailable';
  return `${val} (Pauling)`;
}

export function formatState(el) {
  if (!el) return 'Unavailable';
  if (el.state === 'Unknown' && el.stateNote) {
    return `Unknown (${el.stateNote})`;
  }
  return el.state || 'Unavailable';
}

export function formatGroupPeriod(el) {
  if (!el) return 'Unavailable';
  const g = el.group === null || el.group === undefined ? 'f-block' : `Group ${el.group}`;
  return `${g}, Period ${el.period}`;
}

export function formatNeutrons(el) {
  if (!el || el.neutronsApprox === null || el.neutronsApprox === undefined) return 'Unavailable';
  if (el.number === 1) return '~0 (protium ¹H; approx.)';
  return `~${el.neutronsApprox} (approx. most common/longest-lived isotope)`;
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
