const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.material-symbols-rounded');
const themeText = themeToggle.querySelector('.theme-toggle-text');
const themeModes = ['auto', 'light', 'dark'];
const settingsHandle = document.getElementById('settingsHandle');
const settingsPanel = document.getElementById('settingsPanel');
const settingsClose = document.getElementById('settingsClose');
const monoToggle = document.getElementById('monoToggle');
const blueLightRange = document.getElementById('blueLightRange');
const blueLightValue = document.getElementById('blueLightValue');
const blueLightOverlay = document.getElementById('blueLightOverlay');

function updateTheme(preference) {
  const theme = preference === 'auto' ? (systemThemeQuery.matches ? 'dark' : 'light') : preference;
  const modeLabels = { auto: 'স্বয়ংক্রিয়', light: 'লাইট', dark: 'ডার্ক' };
  const modeIcons = { auto: 'brightness_auto', light: 'light_mode', dark: 'dark_mode' };
  const nextMode = themeModes[(themeModes.indexOf(preference) + 1) % themeModes.length];
  document.documentElement.dataset.themeMode = preference;
  document.documentElement.dataset.theme = theme;
  themeIcon.textContent = modeIcons[preference];
  themeText.textContent = modeLabels[preference];
  themeToggle.setAttribute('aria-label', `বর্তমান থিম ${modeLabels[preference]}; পরবর্তী ${modeLabels[nextMode]}`);
  themeToggle.title = `থিম: ${modeLabels[preference]}`;
}
function setPanel(open) {
  settingsPanel.classList.toggle('open', open);
  settingsHandle.setAttribute('aria-expanded', String(open));
}
settingsHandle.addEventListener('click', () => setPanel(!settingsPanel.classList.contains('open')));
settingsClose.addEventListener('click', () => setPanel(false));
document.addEventListener('click', (e) => {
  if (settingsPanel.classList.contains('open') && !settingsPanel.contains(e.target) && !settingsHandle.contains(e.target)) setPanel(false);
});

function applyBlueLight(v) {
  const n = Math.max(0, Math.min(80, Number(v) || 0));
  blueLightRange.value = String(n);
  blueLightValue.textContent = n + '%';
  const alpha = n / 100 * 0.5;
  // Inline styles win over any cached/stale CSS, so the tint survives mono mode
  // even if an older stylesheet still tries to grayscale the overlay.
  blueLightOverlay.style.filter = 'none';
  blueLightOverlay.style.background = 'rgb(255, 170, 60)';
  blueLightOverlay.style.opacity = String(alpha);
  const warm = `rgba(255, 170, 60, ${alpha})`;
  document.documentElement.style.setProperty('--blue-filter-color', warm);
  document.body.style.backgroundColor = '';
  try { localStorage.setItem('organic-reaction-blue-light', String(n)); } catch (_) {}
}
function applyMono(on) {
  document.documentElement.dataset.mono = String(on);
  monoToggle.checked = on;
  blueLightOverlay.style.filter = 'none';
  try { localStorage.setItem('organic-reaction-mono', on ? 'true' : 'false'); } catch (_) {}
}

updateTheme(document.documentElement.dataset.themeMode || 'auto');
try { applyMono(localStorage.getItem('organic-reaction-mono') === 'true'); } catch (_) { applyMono(false); }
try { applyBlueLight(localStorage.getItem('organic-reaction-blue-light') || '0'); } catch (_) { applyBlueLight(0); }

themeToggle.addEventListener('click', () => {
  const currentMode = document.documentElement.dataset.themeMode || 'auto';
  const nextMode = themeModes[(themeModes.indexOf(currentMode) + 1) % themeModes.length];
  try { localStorage.setItem(themePreferenceKey, nextMode); } catch (_) {}
  updateTheme(nextMode);
});
systemThemeQuery.addEventListener('change', () => {
  if (document.documentElement.dataset.themeMode === 'auto') updateTheme('auto');
});
monoToggle.addEventListener('change', () => applyMono(monoToggle.checked));
blueLightRange.addEventListener('input', () => applyBlueLight(blueLightRange.value));

const viewNotice = document.getElementById('viewNotice');
const dismissViewNotice = document.getElementById('dismissViewNotice');
const viewNoticeDismissedKey = 'organic-reaction-view-notice-dismissed';
try {
  viewNotice.hidden = localStorage.getItem(viewNoticeDismissedKey) === 'true';
} catch (_) {}
dismissViewNotice.addEventListener('click', () => {
  viewNotice.hidden = true;
  try {
    localStorage.setItem(viewNoticeDismissedKey, 'true');
  } catch (_) {}
});

const accuracyNotice = document.getElementById('accuracyNotice');
const dismissAccuracyNotice = document.getElementById('dismissAccuracyNotice');
const accuracyNoticeDismissedKey = 'organic-reaction-accuracy-notice-dismissed';
try {
  accuracyNotice.hidden = localStorage.getItem(accuracyNoticeDismissedKey) === 'true';
} catch (_) {}
dismissAccuracyNotice.addEventListener('click', () => {
  accuracyNotice.hidden = true;
  try {
    localStorage.setItem(accuracyNoticeDismissedKey, 'true');
  } catch (_) {}
});

// Browser snapshot generated from data/reactions.sqlite by tools/build_db.py.
// Edit the database, then run `python3 tools/build_db.py` to refresh this file.
const masterData = window.REACTION_DB;
if (!masterData || !Array.isArray(masterData.sections)) {
  throw new Error('Reaction database snapshot is missing. Run tools/build_db.py.');
}

function fmtChem(str) {
  let s = String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/Hg2\+/g, 'Hg<sup>2+</sup>')
    .replace(/\[Fe\(OC6H5\)6\]3-/g, '[Fe(OC<sub>6</sub>H<sub>5</sub>)<sub>6</sub>]<sup>3&minus;</sup>')
    .replace(/N2\+Cl-/g, 'N<sub>2</sub><sup>+</sup>Cl<sup>&minus;</sup>')
    .replace(/H3O\+/g, 'H<sub>3</sub>O<sup>+</sup>')
    .replace(/SO3-Na\+/g, 'SO<sub>3</sub><sup>&minus;</sup>Na<sup>+</sup>')
    .replace(/H\+(?![A-Za-z0-9])/g, 'H<sup>+</sup>')
    .replace(/OH-(?![A-Za-z0-9])/g, 'OH<sup>&minus;</sup>')
    .replace(/([A-Za-z\)])(\d+)/g, '$1<sub>$2</sub>')
    .replace(/\)n\b/g, ')<sub>n</sub>');
  return s;
}

// Split on commas that are not inside (...) or [...]
function splitConditions(text) {
  const parts = [];
  let depth = 0, current = '';
  for (const ch of text) {
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { parts.push(current.trim()); current = ''; continue; }
    current += ch;
  }
  parts.push(current.trim());
  return parts.filter(Boolean);
}

// Match known catalysts, not reducing or oxidizing agents that happen to contain metal symbols.
const catalystPattern = new RegExp((
  '(?<![A-Za-z-])(?:Pd|Pt|Ni|Co|Fe|Cu|Zn)(?![a-z])|Hg2\\+' +
  '|BaSO4|Pd(?:\\/C|-C)?|PtO2|Raney(?: Ni)?|AlCl3|FeCl3|ZnCl2|Cr2O3|Al2O3|TiCl4|Sb2O3|Zn\\(OAc\\)2|Cu2X2|Red P|HgSO4|H3PO4|P2O5|KHSO4|NaOR|CaO|R2O2|H2O2' +
  '|Lindlar|Ziegler|জিগলার|প্রভাবক|[Cc]atalyst|ডায়াস্টেজ|মল্টেজ|জাইমেজ|পারঅক্সাইড').normalize('NFC')
);
// Acid and base catalysts must match the whole condition.
const catalystExact = new RegExp('^(?:CH3COONa|NaOH(?:\\(CaO\\))?|KOH(?:\\(alc\\))?|NaOR\\x27|পিরিডিন|H3PO4|CaO|(?:\\S+\\. )?(?:(?:গাঢ়|গাঢ়) |লঘু |\\d+% )?H2SO4(?: \\/ H3PO4)?)$'.normalize('NFC'));
const temperaturePattern = new RegExp('কক্ষ তাপ|তাপ|চাপ|উষ্ণ|উত্তপ্ত|Δ|h[νv]|\\d+(?:\\.\\d+)?\\s*(?:°\\s*C|K\\b|atm\\b)'.normalize('NFC'));

function conditionCategory(rawCondition) {
  const condition = rawCondition.normalize('NFC').trim();
  if (!condition || condition === '–' || condition === '-') return '';
  if (temperaturePattern.test(condition)) return 'condition-temperature';
  // Treat remaining named reagents/catalysts/solvents/steps as reagent conditions.
  return 'condition-catalyst';
}

function formatConditions(conditions, forArrow = false) {
  if (!conditions.length) return forArrow ? '' : '–';
  const items = conditions.flatMap(splitConditions).map(condition =>
    `<span class="condition-item ${conditionCategory(condition)}">${fmtChem(condition)}</span>`
  );
  const separator = '<span class="condition-separator">·</span>';
  return `<span class="condition-list${forArrow ? ' condition-list--arrow' : ''}">${items.join(separator)}</span>`;
}

function formatChemicals(items, className) {
  return items
    .map(item => `<span class="${className}">${fmtChem(item)}</span>`)
    .join(' <span class="chem-separator">+</span> ');
}

const precipitateColors = [
  ['হলুদ', 'yellow'], ['yellow', 'yellow'],
  ['সাদা', 'white'], ['white', 'white'],
  ['লাল', 'red'], ['red', 'red'],
  ['নীল', 'blue'], ['blue', 'blue'],
  ['বেগুনি', 'purple'], ['purple', 'purple'],
  ['কমলা', 'orange'], ['orange', 'orange'],
  ['সবুজ', 'green'], ['green', 'green'],
  ['গোলাপি', 'pink'], ['ম্যাজেন্টা', 'pink'], ['magenta', 'pink'], ['pink', 'pink'],
  ['রূপালি', 'silver'], ['সিলভার', 'silver'], ['silver', 'silver'],
  ['ধূসর', 'gray'], ['gray', 'gray'], ['grey', 'gray'],
  ['কালো', 'black'], ['black', 'black'],
  ['বাদামি', 'brown'], ['brown', 'brown']
];

function formatProduct(product) {
  let html = fmtChem(product);
  // Only replace color words in text nodes (outside existing HTML tags) to avoid
  // mangling attributes. Use a single-pass replacement so inserted markup is never
  // re-matched (which previously produced broken nested spans).
  const parts = html.split(/(<[^>]+>)/g);
  const colorMap = new Map(precipitateColors.map(([label, className]) => [label.toLowerCase(), className]));
  // Build one alternation, longest labels first to prefer specific matches (e.g. "ম্যাজেন্টা").
  const labels = [...new Set(precipitateColors.map(([label]) => label))]
    .sort((a, b) => b.length - a.length)
    .map(label => label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(
    labels.map(label => /^[a-z]+$/i.test(label.replace(/\\./g, ''))
      ? `(?<![A-Za-z])${label}(?![A-Za-z])`
      : label
    ).join('|'),
    'gi'
  );

  for (let i = 0; i < parts.length; i++) {
    if (parts[i].startsWith('<')) continue;
    parts[i] = parts[i].replace(pattern, (match) => {
      const className = colorMap.get(match.toLowerCase()) || colorMap.get(match);
      if (!className) return match;
      return `<span class="precipitate--${className}">${match}</span>`;
    });
  }
  return parts.join('');
}

const app = document.getElementById('app');
const jumpNav = document.getElementById('jumpNav');
const toBn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
masterData.sections.forEach((sec, secIndex) => {
  const title = document.createElement('div');
  title.className = 'sec-title';
  title.id = 'sec-' + (secIndex + 1);
  const titleText = document.createElement('span');
  titleText.textContent = sec.zone;
  const count = document.createElement('span');
  count.className = 'sec-count';
  count.textContent = toBn(sec.reactions.length) + 'টি বিক্রিয়া';
  title.append(titleText, count);
  app.appendChild(title);

  const chip = document.createElement('a');
  chip.href = '#' + title.id;
  chip.textContent = sec.zone.split(' (')[0].split(',')[0];
  jumpNav.appendChild(chip);

  const wrap = document.createElement('div');
  wrap.className = 'table-wrap';
  const table = document.createElement('table');
  table.innerHTML = '<thead><tr><th>বিক্রিয়ার নাম / ধরন</th><th>তাপমাত্রা, চাপ ও প্রভাবক</th><th>বিক্রিয়া সমীকরণ</th></tr></thead>';
  const tbody = document.createElement('tbody');

  sec.reactions.forEach(rxn => {
    const tr = document.createElement('tr');
    const condText = formatConditions(rxn.catalysts);
    const condArrow = formatConditions(rxn.catalysts, true);
    const reactHtml = formatChemicals(rxn.reagents, 'reactant-item');
    const prodHtml = rxn.products
      .map(product => {
        const mainClass = product.is_main ? 'main-product' : '';
        return `<span class="product-item ${mainClass}">${formatProduct(product.formula)}</span>`;
      })
      .join(' <span class="chem-separator">+</span> ');
    const labelText = rxn.label ? rxn.label : 'সাধারণ বিক্রিয়া';

    tr.innerHTML = `
      <td class="c-name" data-label="">${labelText}</td>
      <td class="c-cond" data-label="শর্ত">${condText}</td>
      <td class="c-rxn" data-label="সমীকরণ">${reactHtml} <span class="ar"><span class="t">${condArrow}</span><span class="s">⟶</span></span> ${prodHtml}</td>
    `;
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  wrap.appendChild(table);
  app.appendChild(wrap);
});
