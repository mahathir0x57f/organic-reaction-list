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

const masterData = {
  "sections": [
    {
      "zone": "১. মূল বিক্রিয়া পথ ও অ্যালকেন (Central Core Pathways & Alkanes)",
      "reactions": [
        {"reactants": ["CaO", "3C"], "conditions": ["2200°C"], "products": ["CaC2", "CO"], "label": "ক্যালসিয়াম কার্বাইড প্রস্তুতি"},
        {"reactants": ["CaC2", "2H2O"], "conditions": ["কক্ষ তাপমাত্রা"], "products": ["CH≡CH", "Ca(OH)2"], "label": "কার্বাইড থেকে ইথাইন"},
        {"reactants": ["CH≡CH", "H2"], "conditions": ["Pd/BaSO4 (Lindlar's Catalyst)"], "products": ["CH2=CH2"], "label": "আংশিক হাইড্রোজেনেশন"},
        {"reactants": ["CH2=CH2", "H2"], "conditions": ["Ni", "180°C–200°C"], "products": ["CH3CH3"], "label": "সাবাতিয়ের-সেন্ডারেন্স বিক্রিয়া"},
        {"reactants": ["3CH≡CH"], "conditions": ["উত্তপ্ত Fe নল", "400°C–500°C"], "products": ["Benzene (C6H6)"], "label": "চাক্রিক পলিমারকরণ"},
        {"reactants": ["C6H6", "3H2"], "conditions": ["Ni", "200°C"], "products": ["Cyclohexane (C6H12)"], "label": "বেনজিনের হাইড্রোজেনেশন"},
        {"reactants": ["CH3CH2CH2CH3"], "conditions": ["Cr2O3 + Al2O3", "500°C"], "products": ["CH2=CH2 + C2H6 (বা CH3CH=CH2 + CH4)"], "label": "ক্র্যাকিং (তাপীয় বিয়োজন)"},
        {"reactants": ["(2n+1)H2", "nCO"], "conditions": ["Fe বা Co", "150°C–300°C"], "products": ["CnH2n+2", "nH2O"], "label": "ফিশার-ট্রপস পদ্ধতি"},
        {"reactants": ["2R-X", "2Na"], "conditions": ["শুষ্ক ইথার"], "products": ["R-R", "2NaX"], "label": "উর্টজ বিক্রিয়া (Wurtz)"},
        {"reactants": ["2CH3CH2Br", "2Na"], "conditions": ["শুষ্ক ইথার"], "products": ["CH3CH2CH2CH3", "2NaBr"], "label": "উর্টজ বিক্রিয়া (বিউটেন)"},
        {"reactants": ["2C2H5-X", "2Zn"], "conditions": ["শুষ্ক ইথার"], "products": ["(C2H5)2Zn", "ZnX2"], "label": "ফ্রাঙ্কল্যান্ড বিক্রিয়া"},
        {"reactants": ["R-COONa", "NaOH"], "conditions": ["CaO", "Δ"], "products": ["R-H", "Na2CO3"], "label": "ডুমা / ডিকার্বক্সিলেশন বিক্রিয়া"},
        {"reactants": ["2R-COONa", "2H2O"], "conditions": ["তড়িৎ বিশ্লেষণ"], "products": ["R-R", "2CO2↑", "H2↑", "2NaOH"], "label": "কোব তড়িৎ বিশ্লেষণ (অ্যালকেন)"}
      ]
    },
    {
      "zone": "২. অ্যালকিন ও অ্যালকাইন (Alkenes & Alkynes)",
      "reactions": [
        {"reactants": ["CH3CH2OH", "H2SO4"], "conditions": ["100°C–110°C"], "products": ["CH3CH2HSO4", "H2O"], "label": "ইথাইল হাইড্রোজেন সালফেট গঠন"},
        {"reactants": ["CH3CH2HSO4"], "conditions": ["গাঢ় H2SO4", "160°C–170°C"], "products": ["CH2=CH2", "H2SO4"], "label": "অ্যালকোহলের নিরুদন"},
        {"reactants": ["CH3CH2CH(Br)CH3", "KOH(alc)"], "conditions": ["Δ"], "products": ["CH3CH=CHCH3 (80%)", "CH3CH2CH=CH2 (20%)"], "label": "ডিহাইড্রোহ্যালোজিনেশন (সাইটজেফ)"},
        {"reactants": ["CH2=CH2", "HBr"], "conditions": ["–"], "products": ["CH3-CH2Br"], "label": "ইলেকট্রোফিলিক যুত বিক্রিয়া"},
        {"reactants": ["CH3CH=CH2", "HBr"], "conditions": ["–"], "products": ["CH3CHBrCH3 (90%)", "CH3CH2CH2Br (10%)"], "label": "মার্কনিকভ নীতি"},
        {"reactants": ["CH3CH=CH2", "HBr"], "conditions": ["R2O2 বা H2O2"], "products": ["CH3CH2CH2Br (99.1%)"], "label": "বিপরীত মার্কনিকভ / খারাসের নীতি"},
        {"reactants": ["CH2=CH2", "Br2"], "conditions": ["CCl4"], "products": ["CH2Br-CH2Br (বর্ণহীন)"], "label": "ব্রোমিন দ্রবণ পরীক্ষা"},
        {"reactants": ["CH2Br-CH2Br", "2KOH(alc)"], "conditions": ["Δ"], "products": ["CH≡CH", "2KBr", "2H2O"], "label": "ভিসিনাল ডাইহ্যালাইড → ইথাইন"},
        {"reactants": ["CH2=CH2", "H2O", "[O]"], "conditions": ["1% ক্ষারীয় KMnO4", "273K"], "products": ["CH2OH-CH2OH"], "label": "বেয়ার পরীক্ষা (অসম্পৃক্ততা)"},
        {"reactants": ["(CH3)2C=C(CH3)2", "O3"], "conditions": ["CHCl3", "Zn, H2O, Δ"], "products": ["2CH3COCH3", "ZnO"], "label": "অ্যালকিন ওজোনীকরণ"},
        {"reactants": ["CH≡CH", "O3"], "conditions": ["Zn, H2O"], "products": ["OHC-CHO (গ্লাইঅক্সাল)"], "label": "অ্যালকাইন ওজোনোলাইসিস (বিজারণমূলক)"},
        {"reactants": ["R-C≡CH", "H2O"], "conditions": ["2% Hg2+", "20% H2SO4", "60°C–80°C"], "products": ["R-CO-CH3 (ইথাইনে CH3CHO)"], "label": "কুচেরভ বিক্রিয়া (Kucherov's)"},
        {"reactants": ["R-C≡CH", "[Cu(NH3)2]Cl"], "conditions": ["কক্ষ তাপমাত্রা"], "products": ["R-C≡CCu↓ (লাল অধঃক্ষেপ)", "NH4Cl", "NH3"], "label": "১-অ্যালকাইন পরীক্ষা (Cu)"},
        {"reactants": ["R-C≡CH", "[Ag(NH3)2]NO3"], "conditions": ["কক্ষ তাপমাত্রা"], "products": ["R-C≡CAg↓ (সাদা অধঃক্ষেপ)", "NH4NO3", "NH3"], "label": "১-অ্যালকাইন পরীক্ষা (Ag)"},
        {"reactants": ["HC≡CH", "2Na"], "conditions": ["তরল NH3"], "products": ["NaC≡CNa", "H2↑"], "label": "অ্যালকাইনের অম্লধর্ম"}
      ]
    },
    {
      "zone": "৩. হ্যালোঅ্যালকেন, অ্যালকোহল, ইথার ও ক্লোরোফর্ম",
      "reactions": [
        {"reactants": ["CH3CH2Cl", "NaI"], "conditions": ["শুষ্ক CH3COCH3"], "products": ["CH3CH2I", "NaCl↓ (সাদা অধঃক্ষেপ)"], "label": "ফিনকেলস্টেইন বিক্রিয়া"},
        {"reactants": ["2CH3CH2Cl", "Hg2F2"], "conditions": ["–"], "products": ["2CH3CH2F", "Hg2Cl2"], "label": "সোয়ার্টস বিক্রিয়া (Swarts)"},
        {"reactants": ["R-OH", "SOCl2"], "conditions": ["পিরিডিন", "Δ"], "products": ["R-Cl", "HCl↑", "SO2↑"], "label": "ডার্জেন বিক্রিয়া (Darzen)"},
        {"reactants": ["R-X", "R'-ONa"], "conditions": ["Δ"], "products": ["R-O-R'", "NaX"], "label": "উইলিয়ামসন ইথার সংশ্লেষণ"},
        {"reactants": ["2CH3CH2OH"], "conditions": ["গাঢ় H2SO4", "140°C"], "products": ["C2H5-O-C2H5", "H2O"], "label": "ইথার প্রস্তুতি"},
        {"reactants": ["CH3CH2OH", "Na"], "conditions": ["কক্ষ তাপমাত্রা"], "products": ["C2H5ONa", "1/2 H2↑"], "label": "অ্যালকোহলের অম্লধর্ম (Na)"},
        {"reactants": ["(CH3)3C-OH / R2CH-OH / RCH2-OH", "HCl"], "conditions": ["অনার্দ্র ZnCl2", "25°C"], "products": ["R-Cl↓ + H2O (3° তাৎক্ষণিক, 2° ৫–১০ মি., 1° তাপ লাগে)"], "label": "লুকাস বিকারক পরীক্ষা"},
        {"reactants": ["HCHO / R'CHO / R'COR''", "RMgX"], "conditions": ["১. শুষ্ক ইথার", "২. H2O/H+, Δ"], "products": ["1° / 2° / 3° Alcohol", "Mg(OH)X"], "label": "গ্রিগনার্ড বিকারক বিক্রিয়া"},
        {"reactants": ["CH3CH2Cl", "KCN"], "conditions": ["Δ"], "products": ["CH3CH2CN", "KCl"], "label": "নাইট্রাইল প্রস্তুতি"},
        {"reactants": ["CH3CH2CN", "2H2O"], "conditions": ["H+ / HCl"], "products": ["CH3CH2COOH", "NH4Cl"], "label": "সায়ানাইডের আর্দ্রবিশ্লেষণ"},
        {"reactants": ["CH3CH2CN", "4[H]"], "conditions": ["LiAlH4 বা Na/C2H5OH"], "products": ["CH3CH2CH2NH2"], "label": "মেন্ডিয়াস বিজারণ"},
        {"reactants": ["CH3CH2CH2NH2", "HNO2"], "conditions": ["NaNO2 + HCl"], "products": ["CH3CH2CH2OH", "N2↑", "H2O"], "label": "১° অ্যালিফ্যাটিক অ্যামিন + HNO2"},
        {"reactants": ["CH3CH2OH", "[O]"], "conditions": ["K2Cr2O7 / গাঢ় H2SO4"], "products": ["CH3CHO → CH3COOH"], "label": "১° অ্যালকোহলের জারণ"},
        {"reactants": ["2(C6H10O5)n", "nH2O"], "conditions": ["ডায়াস্টেজ → মল্টেজ → জাইমেজ", "25°C–30°C"], "products": ["CH3CH2OH", "CO2↑"], "label": "গাঁজন প্রক্রিয়ায় ইথানল"},
        {"reactants": ["CH2OH-CHOH-CH2OH"], "conditions": ["KHSO4 বা P2O5", "Δ"], "products": ["CH2=CH-CHO (অ্যাক্রোলিন)", "2H2O"], "label": "অ্যাক্রোলিন পরীক্ষা (গ্লিসারিন)"},
        {"reactants": ["2CHCl3", "O2"], "conditions": ["সূর্যালোক (hν)"], "products": ["2COCl2 (বিষাক্ত ফসজিন)", "2HCl"], "label": "ক্লোরোফর্মের জারণ (রোধে ১% EtOH)"},
        {"reactants": ["CHCl3", "HNO3"], "conditions": ["Δ"], "products": ["CCl3-NO2 (ক্লোরোপিক্রিন)", "H2O"], "label": "ক্লোরোপিক্রিন (কাঁদানে গ্যাস)"}
      ]
    },
    {
      "zone": "৪. অ্যালডিহাইড ও কিটোন (Aldehydes & Ketones)",
      "reactions": [
        {"reactants": ["HCHO", "[O]"], "conditions": ["K2Cr2O7 / H+"], "products": ["HCOOH"], "label": "মিথান্যালের জারণ"},
        {"reactants": ["2HCHO"], "conditions": ["50% NaOH", "20°C–30°C"], "products": ["CH3OH", "HCOONa"], "label": "ক্যানিজারো বিক্রিয়া (α-H বিহীন)"},
        {"reactants": ["2CH3CHO"], "conditions": ["লঘু NaOH", "20°C–30°C"], "products": ["CH3CH(OH)CH2CHO → CH3CH=CHCHO"], "label": "অ্যালডল ঘনীভবন (α-H যুক্ত)"},
        {"reactants": ["R-CO-CH3", "3I2", "4NaOH"], "conditions": ["Δ (60°C)"], "products": ["CHI3↓ (হলুদ অধঃক্ষেপ)", "RCOONa", "3NaI", "3H2O"], "label": "হ্যালোফরম / আয়োডোফরম বিক্রিয়া"},
        {"reactants": ["RCHO", "2[Ag(NH3)2]OH"], "conditions": ["50°C–60°C"], "products": ["2Ag↓ (সিলভার মিরর)", "RCOONH4", "3NH3", "H2O"], "label": "টলেন বিকারক পরীক্ষা"},
        {"reactants": ["RCHO", "2Cu(OH)2", "NaOH"], "conditions": ["Δ"], "products": ["Cu2O↓ (লাল অধঃক্ষেপ)", "RCOONa", "3H2O"], "label": "ফেহলিং দ্রবণ পরীক্ষা"},
        {"reactants": ["RCHO / R2CO", "2,4-DNP"], "conditions": ["-H2O"], "products": ["2,4-DNP Hydrazone↓ (হলুদ/কমলা)"], "label": "কার্বনিল মূলক শনাক্তকরণ"},
        {"reactants": ["RCHO", "সিফ বিকারক (বর্ণহীন)"], "conditions": ["কক্ষ তাপমাত্রা"], "products": ["গোলাপি/ম্যাজেন্টা বর্ণ"], "label": "সিফ বিকারক পরীক্ষা"},
        {"reactants": ["RCHO", "NH2-Y"], "conditions": ["-H2O"], "products": ["RCH=N-Y"], "label": "কার্বনিল ঘনীভবন বিক্রিয়া"},
        {"reactants": ["C6H5CHO", "H2N-R"], "conditions": ["–"], "products": ["C6H5-CH=N-R", "H2O"], "label": "সিফ-ক্ষারক প্রস্তুতি"},
        {"reactants": ["R-CO-R'", "4[H]"], "conditions": ["Zn-Hg", "গাঢ় HCl"], "products": ["R-CH2-R'", "H2O"], "label": "ক্লিমেনসন বিজারণ"},
        {"reactants": ["R-CO-R'"], "conditions": ["H2N-NH2", "KOH/গ্লাইকল", "Δ"], "products": ["R-CH2-R'", "N2", "H2O"], "label": "উলফ-কিশনার বিজারণ"},
        {"reactants": ["CH3CH2COCl", "H2"], "conditions": ["Pd, BaSO4"], "products": ["CH3CH2CHO", "HCl"], "label": "রোজেনমুন্ড বিজারণ"},
        {"reactants": ["R-C≡N", "2[H]"], "conditions": ["SnCl2 + HCl", "H2O, Δ"], "products": ["R-CHO", "NH4Cl"], "label": "স্টিফেন বিজারণ"},
        {"reactants": ["6HCHO", "4NH3"], "conditions": ["–"], "products": ["(CH2)6N4 (ইউরোট্রপিন)", "6H2O"], "label": "ইউরোট্রপিন প্রস্তুতি"},
        {"reactants": ["3CH3CHO / 4CH3CHO"], "conditions": ["গাঢ় H2SO4", "কক্ষ তাপ / 0°C"], "products": ["(CH3CHO)3 (প্যারালডিহাইড) / (CH3CHO)4 (মেটালডিহাইড)"], "label": "অ্যালডিহাইডের পলিমারকরণ"}
      ]
    },
    {
      "zone": "৫. কার্বক্সিলিক এসিড, জাতক ও অ্যামিন (Carboxylic Acids & Amines)",
      "reactions": [
        {"reactants": ["CH3COONa", "NaOH"], "conditions": ["CaO, Δ"], "products": ["CH4", "Na2CO3"], "label": "ডিকার্বক্সিলেশন"},
        {"reactants": ["2CH3COONa"], "conditions": ["তড়িৎ বিশ্লেষণ (H2O)"], "products": ["CH3CH3", "2CO2↑", "H2↑"], "label": "কোব তড়িৎ বিশ্লেষণ"},
        {"reactants": ["CH3COOH", "NH3"], "conditions": ["কক্ষ তাপমাত্রা"], "products": ["CH3COONH4"], "label": "অ্যামোনিয়াম অ্যাসিটেট গঠন"},
        {"reactants": ["CH3COONH4"], "conditions": ["Δ (-H2O)"], "products": ["CH3CONH2"], "label": "অ্যাসিটামাইড প্রস্তুতি"},
        {"reactants": ["CH3CONH2", "Br2", "4KOH"], "conditions": ["Δ"], "products": ["CH3NH2", "2KBr", "K2CO3", "2H2O"], "label": "হফম্যান ক্ষুদ্রাংশকরণ"},
        {"reactants": ["CH3COOH", "4[H]"], "conditions": ["LiAlH4"], "products": ["C2H5OH", "H2O"], "label": "কার্বক্সিলিক এসিডের বিজারণ"},
        {"reactants": ["CH3CH2COOH"], "conditions": ["PCl5 বা SOCl2"], "products": ["CH3CH2COCl"], "label": "অ্যাসাইল ক্লোরাইড প্রস্তুতি"},
        {"reactants": ["CH3CH2COOH", "Br2"], "conditions": ["Red P", "Δ"], "products": ["CH3CH(Br)COOH", "HBr"], "label": "HVZ Reaction"},
        {"reactants": ["4CH3COONa", "As2O3"], "conditions": ["Δ"], "products": ["[(CH3)2As]2O (তীব্র দুর্গন্ধ)", "2Na2CO3", "2CO2"], "label": "ক্যাকোডিল অক্সাইড পরীক্ষা"},
        {"reactants": ["R-COOH", "R'-OH"], "conditions": ["গাঢ় H2SO4", "Δ"], "products": ["R-COOR'", "H2O"], "label": "ফিশার এস্টারীকরণ"},
        {"reactants": ["2R-CH2-COOR'"], "conditions": ["NaOR'", "H3O+"], "products": ["R-CH2-CO-CH(R)-COOR' (β-কিটো এস্টার)", "R'OH"], "label": "ক্লেইজেন ঘনীভবন"},
        {"reactants": ["ট্রাইগ্লিসারাইড", "3NaOH"], "conditions": ["Δ"], "products": ["3RCOONa (সাবান)", "গ্লিসারিন"], "label": "সাবানায়ন বিক্রিয়া"},
        {"reactants": ["থ্যালিমাইড"], "conditions": ["১. KOH ২. R-X ৩. NaOH(aq)"], "products": ["R-NH2 (শুধু ১° অ্যালিফ্যাটিক অ্যামিন)"], "label": "গ্যাব্রিয়েল থ্যালিমাইড সংশ্লেষণ"},
        {"reactants": ["1° / 2° / 3° Amine", "C6H5SO2Cl"], "conditions": ["NaOH"], "products": ["দ্রবণীয় / অদ্রবণীয় অধঃক্ষেপ / বিক্রিয়া নেই"], "label": "হিনসবার্গ পরীক্ষণ"},
        {"reactants": ["R/Ar-NH2", "CHCl3", "3KOH(alc)"], "conditions": ["60°C–70°C"], "products": ["R/Ar-N≡C (দুর্গন্ধ)", "3KCl", "3H2O"], "label": "কার্বিল অ্যামিন বিক্রিয়া"}
      ]
    },
    {
      "zone": "৬. অ্যারোমেটিক যৌগসমূহ (Aromatic Compounds)",
      "reactions": [
        {"reactants": ["Benzene", "HNO3"], "conditions": ["গাঢ় H2SO4", "55°C–60°C"], "products": ["Nitrobenzene", "H2O"], "label": "নাইট্রেশন"},
        {"reactants": ["Benzene", "H2SO4(SO3)"], "conditions": ["80°C"], "products": ["C6H5SO3H", "H2O"], "label": "সালফোনেশন"},
        {"reactants": ["Benzene", "Cl2"], "conditions": ["FeCl3 / AlCl3"], "products": ["Chlorobenzene", "HCl"], "label": "হ্যালোজেনেশন"},
        {"reactants": ["Benzene", "CH3Cl"], "conditions": ["anhydrous AlCl3"], "products": ["Toluene", "HCl"], "label": "ফ্রিডেল-ক্রাফটস অ্যালকাইলেশন"},
        {"reactants": ["Benzene", "CH3COCl"], "conditions": ["anhydrous AlCl3"], "products": ["Acetophenone", "HCl"], "label": "ফ্রিডেল-ক্রাফটস অ্যাসাইলেশন"},
        {"reactants": ["C6H6", "CO", "HCl"], "conditions": ["অনার্দ্র AlCl3"], "products": ["C6H5CHO"], "label": "গ্যাটারম্যান-কচ বিক্রিয়া"},
        {"reactants": ["C6H5CH3", "2[O]"], "conditions": ["CrO2Cl2 বা MnO2/65% H2SO4", "45°C"], "products": ["C6H5CHO", "H2O"], "label": "ইটার্ড বিক্রিয়া (Etard)"},
        {"reactants": ["C6H5CH3", "3[O]"], "conditions": ["KMnO4 (H+/OH-)", "Δ"], "products": ["C6H5COOH", "H2O"], "label": "টলুইনের পার্শ্ব-শিকল জারণ"},
        {"reactants": ["C6H5CHO", "(CH3CO)2O"], "conditions": ["CH3COONa", "180°C"], "products": ["C6H5CH=CH-COOH (সিনামিক এসিড)", "CH3COOH"], "label": "পার্কিন বিক্রিয়া"},
        {"reactants": ["C6H5OH", "Zn"], "conditions": ["Δ"], "products": ["C6H6", "ZnO"], "label": "ফেনল থেকে বেনজিন"},
        {"reactants": ["C6H5OH", "CHCl3", "3KOH"], "conditions": ["60°C", "H3O+"], "products": ["o-C6H4(OH)CHO", "3KCl", "2H2O"], "label": "রাইমার-টাইম্যান বিক্রিয়া"},
        {"reactants": ["C6H5ONa", "CO2"], "conditions": ["130°C, 5–7 atm", "H3O+"], "products": ["স্যালিসাইলিক এসিড"], "label": "কোব বিক্রিয়া (Kolbe)"},
        {"reactants": ["C6H5Cl", "2NaOH"], "conditions": ["400°C, 150 atm", "H3O+"], "products": ["C6H5OH", "NaCl"], "label": "ডাউ পদ্ধতি (Dow's Process)"},
        {"reactants": ["C6H5CH(CH3)2", "O2"], "conditions": ["Co, 130°C", "লঘু H2SO4"], "products": ["C6H5OH", "CH3COCH3"], "label": "কিউমিন-ফেনল প্রস্তুতি"},
        {"reactants": ["C6H5-OCOCH3"], "conditions": ["অনার্দ্র AlCl3", "Δ"], "products": ["o/p-হাইড্রক্সি অ্যাসিটোফেনোন"], "label": "ফ্রিজ পুনর্বিন্যাস (Fries)"},
        {"reactants": ["C6H5OH / C6H5NH2", "3Br2(aq)"], "conditions": ["কক্ষ তাপমাত্রা"], "products": ["2,4,6-ট্রাইব্রোমো যৌগ↓ (সাদা)", "3HBr"], "label": "ব্রোমিন পানি পরীক্ষা"},
        {"reactants": ["6C6H5OH", "FeCl3"], "conditions": ["কক্ষ তাপমাত্রা"], "products": ["[Fe(OC6H5)6]3- (বেগুনি বর্ণ)"], "label": "FeCl3 দ্বারা ফেনল শনাক্তকরণ"},
        {"reactants": ["C6H5OH", "NaNO2 + গাঢ় H2SO4"], "conditions": ["NaOH"], "products": ["ইন্ডোফেনল (লাল ⟶ নীল/সবুজ)"], "label": "লিবারম্যান পরীক্ষা"},
        {"reactants": ["C6H5NO2", "[H]"], "conditions": ["Sn/HCl | Zn/NH4Cl | Zn/NaOH"], "products": ["C6H5NH2 | C6H5NHOH | C6H5NH-NHC6H5"], "label": "নাইট্রোবেনজিনের বিজারণ"},
        {"reactants": ["Aniline", "NaNO2 + 2HCl"], "conditions": ["0°C–5°C"], "products": ["C6H5N2+Cl- (ডায়াজোনিয়াম ক্লোরাইড)"], "label": "ডায়াজোটাইজেশন বিক্রিয়া"},
        {"reactants": ["C6H5N2+Cl-", "H3PO2", "H2O"], "conditions": ["উষ্ণ"], "products": ["C6H6", "N2", "H3PO3", "HCl"], "label": "ডায়াজোনিয়াম থেকে বেনজিন"},
        {"reactants": ["C6H5N2+Cl-"], "conditions": ["Cu2X2, HX, 100°C"], "products": ["C6H5-X (X=Cl,Br,CN)", "N2↑"], "label": "স্যান্ডমেয়ার বিক্রিয়া"},
        {"reactants": ["C6H5N2+Cl-"], "conditions": ["Cu, HCl, Δ"], "products": ["C6H5-Cl", "N2↑"], "label": "গ্যাটারম্যান বিক্রিয়া"},
        {"reactants": ["C6H5N2+Cl-", "HBF4"], "conditions": ["Δ"], "products": ["Fluorobenzene (C6H5F)", "N2↑", "BF3↑"], "label": "Balz-Schiemann Reaction"},
        {"reactants": ["C6H5N2+Cl-", "Phenol"], "conditions": ["NaOH, 0°C–5°C"], "products": ["p-Hydroxyazobenzene", "HCl"], "label": "কাপলিং / যুগলায়ন বিক্রিয়া"},
        {"reactants": ["2C6H5-X", "2Na / 2Cu"], "conditions": ["শুষ্ক ইথার, Δ / Δ"], "products": ["বাইফিনাইল (C6H5-C6H5)"], "label": "ফিটিগ / উলম্যান বিক্রিয়া"},
        {"reactants": ["C6H5-X", "2Na", "R-X"], "conditions": ["শুষ্ক ইথার, Δ"], "products": ["C6H5-R", "2NaX"], "label": "উর্টজ-ফিটিগ বিক্রিয়া"},
        {"reactants": ["C6H6", "2[H]"], "conditions": ["Na/তরল NH3, EtOH", "-33°C"], "products": ["1,4-সাইক্লোহেক্সাডাইইন"], "label": "বার্চ বিজারণ (Birch)"}
      ]
    },
    {
      "zone": "৭. দৈনন্দিন জীবনের বিশেষ যৌগ (TNT, ডেটল, প্যারাসিটামল, অ্যাসপিরিন, DDT)",
      "reactions": [
        {"reactants": ["C6H5CH3", "3HNO3"], "conditions": ["গাঢ় H2SO4", "30°C → 60°C → 110°C"], "products": ["2,4,6-Trinitrotoluene (TNT)", "3H2O"], "label": "TNT প্রস্তুতি (৩ ধাপে)"},
        {"reactants": ["C6H5OH", "3HNO3"], "conditions": ["গাঢ় H2SO4", "100°C"], "products": ["2,4,6-ট্রাইনাইট্রোফেনল (পিকরিক এসিড)", "3H2O"], "label": "পিকরিক এসিড প্রস্তুতি"},
        {"reactants": ["CH2OH-CHOH-CH2OH", "3HONO2"], "conditions": ["গাঢ় H2SO4", "10°C–20°C"], "products": ["গ্লিসারিল ট্রাইনাইট্রেট (নাইট্রোগ্লিসারিন)", "3H2O"], "label": "নাইট্রোগ্লিসারিন (ডিনামাইট)"},
        {"reactants": ["3,5-(CH3)2C6H3OH", "Cl2"], "conditions": ["FeCl3"], "products": ["4-Cl-3,5-(CH3)2C6H2OH (ক্লোরোজাইলিনল/ডেটল)", "HCl"], "label": "ডেটলের সক্রিয় উপাদান (ক্লোরোজাইলিনল)"},
        {"reactants": ["C6H5OH"], "conditions": ["১. লঘু HNO3 (20°C)", "২. Sn/HCl", "৩. (CH3CO)2O"], "products": ["p-HO-C6H4-NHCOCH3 (প্যারাসিটামল)"], "label": "প্যারাসিটামল (অ্যাসিট্যামিনোফেন)"},
        {"reactants": ["o-C6H4(OH)COOH", "(CH3CO)2O"], "conditions": ["গাঢ় H2SO4 / H3PO4", "50°C–60°C"], "products": ["o-C6H4(OCOCH3)COOH (অ্যাসপিরিন)", "CH3COOH"], "label": "অ্যাসপিরিন প্রস্তুতি"},
        {"reactants": ["o-C6H4(OH)COOH", "CH3OH"], "conditions": ["গাঢ় H2SO4", "Δ"], "products": ["মিথাইল স্যালিসাইলেট (উইন্টারগ্রিন)", "H2O"], "label": "অয়েল অব উইন্টারগ্রিন"},
        {"reactants": ["CCl3CHO", "2C6H5Cl"], "conditions": ["গাঢ় H2SO4", "Δ"], "products": ["CCl3-CH(C6H4Cl)2 (DDT)", "H2O"], "label": "ডিডিটি (DDT) প্রস্তুতি"},
        {"reactants": ["C6H6", "3Cl2"], "conditions": ["সূর্যালোক (hν)"], "products": ["C6H6Cl6 (গ্যামাক্সিন / BHC)"], "label": "গ্যামাক্সিন (লিন্ডেন)"},
        {"reactants": ["R-C6H5 (লরাইল বেনজিন)"], "conditions": ["১. গাঢ় H2SO4", "২. NaOH"], "products": ["R-C6H4-SO3-Na+ (ডিটারজেন্ট)"], "label": "ডিটারজেন্ট প্রস্তুতি"}
      ]
    },
    {
      "zone": "৮. পলিমারসমূহ (Polymers — সংযোজন ও ঘনীভবন)",
      "reactions": [
        {"reactants": ["n(CH2=CH2)"], "conditions": ["1000–1200 atm", "473K (200°C), O2"], "products": ["(-CH2-CH2-)n (LDPE)"], "label": "পলিথিন (LDPE) পলিমারকরণ"},
        {"reactants": ["n(CH2=CH2)"], "conditions": ["TiCl4 + (C2H5)3Al", "60°C–70°C, 1–10 atm"], "products": ["(-CH2-CH2-)n (HDPE)"], "label": "উচ্চ ঘনত্বের পলিথিন (HDPE)"},
        {"reactants": ["n(CH3-CH=CH2)"], "conditions": ["জিগলার-নাটা প্রভাবক"], "products": ["(-CH(CH3)-CH2-)n (পলিপ্রোপিন)"], "label": "পলিপ্রোপিন (PP)"},
        {"reactants": ["n(CH2=CHCl)"], "conditions": ["R2O2 (পারঅক্সাইড)", "উচ্চ তাপ ও চাপ"], "products": ["(-CH2-CHCl-)n (PVC)"], "label": "পিভিসি (PVC)"},
        {"reactants": ["n(C6H5CH=CH2)"], "conditions": ["পারঅক্সাইড"], "products": ["(-CH(C6H5)-CH2-)n (পলিস্টাইরিন)"], "label": "পলিস্টাইরিন (PS)"},
        {"reactants": ["n(CH2=CH-CN)"], "conditions": ["পারঅক্সাইড"], "products": ["(-CH2-CH(CN)-)n (অরলন/PAN)"], "label": "অরলন / এক্রিলান"},
        {"reactants": ["n(CF2=CF2)"], "conditions": ["(NH4)2S2O8", "উচ্চ চাপ"], "products": ["(-CF2-CF2-)n (টেফলন/PTFE)"], "label": "টেফলন (PTFE)"},
        {"reactants": ["n(CH2=C(CH3)COOCH3)"], "conditions": ["পারঅক্সাইড"], "products": ["(-CH2-C(CH3)(COOCH3)-)n (PMMA)"], "label": "প্লেক্সিগ্লাস (PMMA)"},
        {"reactants": ["n(CH2=C(Cl)-CH=CH2)"], "conditions": ["পারঅক্সাইড"], "products": ["(-CH2-C(Cl)=CH-CH2-)n (নিওপ্রিন)"], "label": "নিওপ্রিন (কৃত্রিম রাবার)"},
        {"reactants": ["n(CH2=CH-CH=CH2)", "n(C6H5CH=CH2)"], "conditions": ["Na"], "products": ["বিউনা-এস (Buna-S কো-পলিমার)"], "label": "বিউনা-এস রাবার"},
        {"reactants": ["n(আইসোপ্রিন)"], "conditions": ["+ S (3–5%), 140°C"], "products": ["প্রাকৃতিক রাবার → ভলকানাইজড রাবার"], "label": "রাবার ও ভলকানাইজেশন"},
        {"reactants": ["অ্যাডিপিক এসিড", "হেক্সামিথিলিন ডাইঅ্যামিন"], "conditions": ["200°C–280°C (Δ)"], "products": ["নাইলন-৬,৬", "2nH2O"], "label": "নাইলন-৬,৬ (পলিঅ্যামাইড)"},
        {"reactants": ["n(ক্যাপ্রোল্যাকটাম)"], "conditions": ["H2O", "260°C–270°C"], "products": ["নাইলন-৬"], "label": "নাইলন-৬"},
        {"reactants": ["টেরিথ্যালিক এসিড", "ইথিলিন গ্লাইকল"], "conditions": ["Zn(OAc)2 / Sb2O3", "190°C–200°C"], "products": ["টেরিলিন / ড্যাক্রন (PET)", "2nH2O"], "label": "টেরিলিন (পলিয়েস্টার)"},
        {"reactants": ["ফেনল", "ফরমালডিহাইড"], "conditions": ["H+ / OH-", "Δ"], "products": ["নোভোলাক → ব্যাকেলাইট", "nH2O"], "label": "ব্যাকেলাইট (থার্মোসেটিং)"},
        {"reactants": ["মেলামাইন / ইউরিয়া", "HCHO"], "conditions": ["Δ"], "products": ["মেলামাইন / ইউরিয়া-ফরমালডিহাইড রেজিন"], "label": "মেলামাইন ও ইউরিয়া রেজিন"}
      ]
    }
  ]
};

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
  for (const [label, className] of precipitateColors) {
    const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = /^[a-z]+$/i.test(label)
      ? `(?<![A-Za-z])${escapedLabel}(?![A-Za-z])`
      : escapedLabel;
    html = html.replace(
      new RegExp(pattern, 'gi'),
      match => `<span class="precipitate--${className}">${match}</span>`
    );
  }
  return html;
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
    const condText = formatConditions(rxn.conditions);
    const condArrow = formatConditions(rxn.conditions, true);
    const reactHtml = formatChemicals(rxn.reactants, 'reactant-item');
    const prodHtml = rxn.products
      .map((product, index) => {
        const mainClass = index === 0 ? 'main-product' : '';
        return `<span class="product-item ${mainClass}">${formatProduct(product)}</span>`;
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
