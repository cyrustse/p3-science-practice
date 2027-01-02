// 香港教育局小三科學課程：5 大互動探險島題庫（30 個混合互動實驗＋圖解挑戰）— 雙語 (ZH / HK EMI EN)
import { getLang } from './i18n.js';

export const STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: '水的三態實驗室',
    subtitle: '冰、水、水蒸氣・熔化、結冰、蒸發、凝結',
    icon: '💧',
    badgeName: '水之科學家徽章',
    color: '#0284c7',
    bg: 'linear-gradient(135deg, #e0f2fe, #cffafe)'
  },
  {
    id: 'stage2',
    num: 2,
    title: '電路小專家',
    subtitle: '閉合電路・導體與絕緣體・用電安全',
    icon: '⚡',
    badgeName: '電路工程師徽章',
    color: '#d97706',
    bg: 'linear-gradient(135deg, #fef3c7, #ffedd5)'
  },
  {
    id: 'stage3',
    num: 3,
    title: '磁鐵大探秘',
    subtitle: '磁性物料分類・異極相吸・同極相斥',
    icon: '🧲',
    badgeName: '磁力探索家徽章',
    color: '#dc2626',
    bg: 'linear-gradient(135deg, #fee2e2, #fce7f3)'
  },
  {
    id: 'stage4',
    num: 4,
    title: '生命與植物',
    subtitle: '植物生長過程・光合作用・動物分類',
    icon: '🌱',
    badgeName: '小小植物學家徽章',
    color: '#059669',
    bg: 'linear-gradient(135deg, #d1fae5, #ecfccb)'
  },
  {
    id: 'stage5',
    num: 5,
    title: '能源與地球',
    subtitle: '可再生能源・晝夜交替・太陽系與環保',
    icon: '🌍',
    badgeName: '地球守護者徽章',
    color: '#0891b2',
    bg: 'linear-gradient(135deg, #cffafe, #dbeafe)'
  }
];

const STAGES_EN = [
  {
    id: 'stage1',
    num: 1,
    title: 'States of Water Lab',
    subtitle: 'Ice, Water & Steam · Melting, Freezing, Evaporation & Condensation',
    icon: '💧',
    badgeName: 'Water Scientist Badge',
    color: '#0284c7',
    bg: 'linear-gradient(135deg, #e0f2fe, #cffafe)'
  },
  {
    id: 'stage2',
    num: 2,
    title: 'Circuit Explorers',
    subtitle: 'Closed Circuits · Conductors & Insulators · Electrical Safety',
    icon: '⚡',
    badgeName: 'Circuit Engineer Badge',
    color: '#d97706',
    bg: 'linear-gradient(135deg, #fef3c7, #ffedd5)'
  },
  {
    id: 'stage3',
    num: 3,
    title: 'Magnet Discovery',
    subtitle: 'Magnetic Materials · Unlike Poles Attract · Like Poles Repel',
    icon: '🧲',
    badgeName: 'Magnet Explorer Badge',
    color: '#dc2626',
    bg: 'linear-gradient(135deg, #fee2e2, #fce7f3)'
  },
  {
    id: 'stage4',
    num: 4,
    title: 'Living Things & Plants',
    subtitle: 'Plant Growth · Photosynthesis · Animal Classification',
    icon: '🌱',
    badgeName: 'Junior Botanist Badge',
    color: '#059669',
    bg: 'linear-gradient(135deg, #d1fae5, #ecfccb)'
  },
  {
    id: 'stage5',
    num: 5,
    title: 'Energy & Planet Earth',
    subtitle: 'Renewable Energy · Day & Night · Solar System & Green Living',
    icon: '🌍',
    badgeName: 'Earth Guardian Badge',
    color: '#0891b2',
    bg: 'linear-gradient(135deg, #cffafe, #dbeafe)'
  }
];

export const LAB_MATERIALS = [
  { id: 'copper', label: '銅線', emoji: '🟠', isConductor: true, color: '#d97706' },
  { id: 'iron', label: '鐵匙', emoji: '🥄', isConductor: true, color: '#64748b' },
  { id: 'foil', label: '鋁箔紙', emoji: '🪙', isConductor: true, color: '#94a3b8' },
  { id: 'plastic', label: '膠尺', emoji: '📏', isConductor: false, color: '#38bdf8' },
  { id: 'wood', label: '木棒', emoji: '🪵', isConductor: false, color: '#a16207' },
  { id: 'eraser', label: '橡皮擦', emoji: '🧽', isConductor: false, color: '#f472b6' }
];

const LAB_MATERIALS_EN = [
  { id: 'copper', label: 'Copper Wire', shortLabel: 'Copper', emoji: '🟠', isConductor: true, color: '#d97706' },
  { id: 'iron', label: 'Iron Spoon', shortLabel: 'Iron', emoji: '🥄', isConductor: true, color: '#64748b' },
  { id: 'foil', label: 'Aluminium Foil', shortLabel: 'Al. Foil', emoji: '🪙', isConductor: true, color: '#94a3b8' },
  { id: 'plastic', label: 'Plastic Ruler', shortLabel: 'Plastic', emoji: '📏', isConductor: false, color: '#38bdf8' },
  { id: 'wood', label: 'Wooden Stick', shortLabel: 'Wood', emoji: '🪵', isConductor: false, color: '#a16207' },
  { id: 'eraser', label: 'Rubber Eraser', shortLabel: 'Eraser', emoji: '🧽', isConductor: false, color: '#f472b6' }
];

export function getLocalizedStages(lang = getLang()) {
  return lang === 'en' ? STAGES_EN : STAGES;
}

export function getLocalizedLabMaterials(lang = getLang()) {
  return lang === 'en' ? LAB_MATERIALS_EN : LAB_MATERIALS;
}

// ================= 互動實驗室動態 SVG =================
export function renderWaterStateSvg(temp, lang = getLang()) {
  const isEn = lang === 'en';
  const isIce = temp <= 0;
  const isSteam = temp >= 100;
  const stateLabel = isEn
    ? isIce
      ? '🧊 Solid (Ice)'
      : isSteam
        ? '💨 Gas (Water Vapour / Steam)'
        : '💧 Liquid (Water)'
    : isIce
      ? '🧊 固態（冰塊）'
      : isSteam
        ? '💨 氣態（水蒸氣）'
        : '💧 液態（水）';
  const moleculeTitle = isEn ? 'Particles' : '微觀分子排列';
  const fillBg = isIce ? '#eff6ff' : isSteam ? '#fff7ed' : '#ecfeff';
  const strokeCol = isIce ? '#93c5fd' : isSteam ? '#fdba74' : '#67e8f9';

  // Thermometer mercury height (temp -20..120 -> y 128..36)
  const clamped = Math.max(-20, Math.min(120, temp));
  const ratio = (clamped + 20) / 140;
  const mercH = Math.round(14 + ratio * 84);
  const mercY = 128 - mercH;
  const mercColor = isIce ? '#2563eb' : isSteam ? '#ef4444' : '#06b6d4';

  let beakerContent = '';
  let molecules = '';

  if (isIce) {
    beakerContent = `
      <rect x="74" y="92" width="38" height="34" rx="6" fill="#bfdbfe" stroke="#3b82f6" stroke-width="2.5"/>
      <rect x="116" y="96" width="36" height="30" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="2.5"/>
      <rect x="94" y="64" width="38" height="32" rx="6" fill="#93c5fd" stroke="#2563eb" stroke-width="2.5"/>
      <line x1="100" y1="72" x2="108" y2="72" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="82" y1="102" x2="92" y2="102" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
    `;
    const pts = [
      [218, 66], [234, 66], [250, 66],
      [218, 82], [234, 82], [250, 82],
      [218, 98], [234, 98], [250, 98]
    ];
    molecules = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#2563eb"/>`).join('');
  } else if (isSteam) {
    beakerContent = `
      <rect x="68" y="98" width="94" height="32" rx="4" fill="#38bdf8" opacity="0.65"/>
      <circle cx="92" cy="116" r="4" fill="#fff"/>
      <circle cx="116" cy="110" r="5" fill="#fff"/>
      <circle cx="138" cy="118" r="3.5" fill="#fff"/>
      <g class="steam-puff">
        <path d="M88 86 Q82 72 92 60 Q98 48 88 38" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
        <path d="M115 84 Q122 68 112 56 Q106 44 116 32" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round"/>
        <path d="M142 86 Q136 72 146 60 Q152 48 142 38" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
      </g>
      <path d="M90 144 Q100 132 108 144 Q116 130 124 144 Q134 132 142 144 Z" fill="#f97316"/>
    `;
    const pts = [
      [210, 56], [254, 62], [230, 76],
      [208, 96], [256, 102], [234, 112]
    ];
    molecules = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#ea580c"/>`).join('');
  } else {
    beakerContent = `
      <path d="M68 84 Q92 76 115 84 T162 84 L162 128 Q162 132 158 132 L72 132 Q68 132 68 128 Z" fill="#38bdf8" opacity="0.82"/>
      <path d="M74 96 Q96 90 118 96 T156 96" fill="none" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round"/>
    `;
    const pts = [
      [214, 72], [230, 78], [248, 74],
      [222, 92], [242, 90], [212, 106],
      [232, 104], [252, 106]
    ];
    molecules = pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#0891b2"/>`).join('');
  }

  return `
    <svg viewBox="0 0 290 160" class="sci-svg">
      <rect width="290" height="160" rx="16" fill="${fillBg}" stroke="${strokeCol}" stroke-width="2.5"/>
      <!-- Thermometer -->
      <rect x="26" y="24" width="14" height="106" rx="7" fill="#fff" stroke="#64748b" stroke-width="2"/>
      <rect x="29" y="${mercY}" width="8" height="${mercH}" rx="4" fill="${mercColor}"/>
      <circle cx="33" cy="134" r="11" fill="${mercColor}" stroke="#64748b" stroke-width="2"/>
      <text x="33" y="18" text-anchor="middle" font-size="11" font-weight="900" fill="#0f172a">${temp}°C</text>

      <!-- Beaker -->
      ${beakerContent}
      <path d="M64 46 L64 128 Q64 136 74 136 L156 136 Q166 136 166 128 L166 46" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="58" y1="46" x2="172" y2="46" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>

      <!-- Particle Zoom -->
      <rect x="192" y="34" width="84" height="94" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <text x="234" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">${moleculeTitle}</text>
      ${molecules}

      <!-- State Label -->
      <text x="145" y="153" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f172a">${stateLabel}</text>
    </svg>
  `;
}

export function renderCircuitSvg({ hasBattery, switchClosed, material, isLit, lang = getLang() }) {
  const isEn = lang === 'en';
  const wireColor = isLit ? '#f59e0b' : '#475569';
  const bulbFill = isLit ? '#fde047' : '#e2e8f0';
  const rays = isLit
    ? `<g class="bulb-glow" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round">
         <line x1="150" y1="8" x2="150" y2="18"/>
         <line x1="115" y1="22" x2="123" y2="29"/>
         <line x1="185" y1="22" x2="177" y2="29"/>
         <line x1="106" y1="46" x2="116" y2="46"/>
         <line x1="194" y1="46" x2="184" y2="46"/>
       </g>`
    : '';

  const noBatteryText = isEn ? 'No Cell' : '無電池';
  const batterySvg = hasBattery
    ? `<rect x="26" y="64" width="32" height="54" rx="6" fill="#10b981" stroke="#065f46" stroke-width="2.5"/>
       <rect x="35" y="57" width="14" height="7" rx="2" fill="#94a3b8"/>
       <text x="42" y="84" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">＋</text>
       <text x="42" y="110" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">－</text>`
    : `<rect x="26" y="64" width="32" height="54" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
       <text x="42" y="95" text-anchor="middle" font-size="9" font-weight="800" fill="#94a3b8">${noBatteryText}</text>`;

  const switchLine = switchClosed
    ? `<line x1="110" y1="138" x2="162" y2="138" stroke="${wireColor}" stroke-width="5" stroke-linecap="round"/>`
    : `<line x1="110" y1="138" x2="156" y2="116" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>`;

  const matSlotText = material
    ? isEn
      ? material.shortLabel || material.label
      : material.label
    : isEn
      ? 'None'
      : '未選';

  const switchLabel = isEn
    ? `Switch: ${switchClosed ? 'Closed (ON)' : 'Open (OFF)'}`
    : `開關：${switchClosed ? '閉合（通電）' : '斷開'}`;

  return `
    <svg viewBox="0 0 300 170" class="sci-svg">
      <rect width="300" height="170" rx="16" fill="${isLit ? '#fefce8' : '#f8fafc'}" stroke="${isLit ? '#facc15' : '#cbd5e1'}" stroke-width="2.5"/>
      <!-- Wires -->
      <path d="M42 57 L42 46 L128 46" fill="none" stroke="${wireColor}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M172 46 L256 46 L256 68" fill="none" stroke="${wireColor}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M256 116 L256 138 L162 138" fill="none" stroke="${wireColor}" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M110 138 L42 138 L42 118" fill="none" stroke="${wireColor}" stroke-width="4.5" stroke-linecap="round"/>

      <!-- Bulb -->
      ${rays}
      <circle cx="150" cy="46" r="22" fill="${bulbFill}" stroke="#64748b" stroke-width="2.5"/>
      <path d="M142 52 Q150 36 158 52" fill="none" stroke="${isLit ? '#b45309' : '#94a3b8'}" stroke-width="2.5"/>
      <rect x="140" y="66" width="20" height="10" rx="3" fill="#64748b"/>

      <!-- Battery -->
      ${batterySvg}

      <!-- Test Material Slot -->
      <rect x="226" y="68" width="60" height="48" rx="10" fill="${material ? material.color : '#e2e8f0'}" stroke="#334155" stroke-width="2"/>
      <text x="256" y="90" text-anchor="middle" font-size="16">${material ? material.emoji : '❓'}</text>
      <text x="256" y="108" text-anchor="middle" font-size="10.5" font-weight="900" fill="#ffffff">${matSlotText}</text>

      <!-- Switch -->
      <circle cx="110" cy="138" r="5" fill="#0f172a"/>
      <circle cx="162" cy="138" r="5" fill="#0f172a"/>
      ${switchLine}
      <text x="136" y="158" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">
        ${switchLabel}
      </text>
    </svg>
  `;
}

// ================= 圖解選擇題專用 SVG =================
function svgEvaporation(lang = getLang()) {
  const caption =
    lang === 'en'
      ? 'Wet clothes dry in the sun (Liquid → Vapour)'
      : '太陽曬乾濕衣服（液態水 → 水蒸氣）';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>
      <circle cx="236" cy="34" r="20" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>
      <line x1="20" y1="44" x2="195" y2="44" stroke="#475569" stroke-width="3"/>
      <path d="M55 44 L95 44 L105 62 L92 68 L88 58 L88 106 L62 106 L62 58 L58 68 L45 62 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <path d="M128 44 L168 44 L178 62 L165 68 L161 58 L161 106 L135 106 L135 58 L131 68 L118 62 Z" fill="#f472b6" stroke="#db2777" stroke-width="2"/>
      <path d="M75 38 Q70 26 78 18" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="3 3"/>
      <path d="M148 38 Q143 26 151 18" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="3 3"/>
      <text x="140" y="128" text-anchor="middle" font-size="${lang === 'en' ? '10.5' : '12'}" font-weight="800" fill="#0369a1">${caption}</text>
    </svg>
  `;
}

function svgCondensation(lang = getLang()) {
  const caption =
    lang === 'en'
      ? 'Water droplets form outside an iced cup'
      : '冰凍汽水杯外壁出現小水珠';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#f0f9ff" stroke="#bae6fd" stroke-width="2"/>
      <polygon points="105,30 175,30 165,112 115,112" fill="#7dd3fc" stroke="#0284c7" stroke-width="3"/>
      <rect x="120" y="42" width="18" height="16" rx="3" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="142" y="48" width="16" height="16" rx="3" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="101" cy="60" r="4" fill="#0ea5e9"/>
      <circle cx="104" cy="84" r="5" fill="#0ea5e9"/>
      <circle cx="177" cy="64" r="4.5" fill="#0ea5e9"/>
      <circle cx="174" cy="88" r="4" fill="#0ea5e9"/>
      <text x="140" y="130" text-anchor="middle" font-size="${lang === 'en' ? '11' : '12'}" font-weight="800" fill="#0369a1">${caption}</text>
    </svg>
  `;
}

function svgMelting(lang = getLang()) {
  const topLabel = lang === 'en' ? '☀️ Absorbs Heat' : '☀️ 吸收熱量';
  const bottomLabel = lang === 'en' ? 'Solid Ice → Liquid Water' : '固態冰塊 → 液態水';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#fffbeb" stroke="#fde68a" stroke-width="2"/>
      <ellipse cx="140" cy="102" rx="72" ry="16" fill="#38bdf8" opacity="0.75"/>
      <rect x="112" y="54" width="54" height="46" rx="8" fill="#bfdbfe" stroke="#2563eb" stroke-width="3"/>
      <line x1="122" y1="66" x2="138" y2="66" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <text x="140" y="34" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706">${topLabel}</text>
      <text x="140" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">${bottomLabel}</text>
    </svg>
  `;
}

function svgOpenCircuit(lang = getLang()) {
  const mats = getLocalizedLabMaterials(lang);
  return renderCircuitSvg({
    hasBattery: true,
    switchClosed: false,
    material: mats[0],
    isLit: false,
    lang
  });
}

function svgWetHandSafety(lang = getLang()) {
  const caption =
    lang === 'en'
      ? 'Never touch sockets with wet hands!'
      : '濕手切勿觸摸電源插座！';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#fef2f2" stroke="#fca5a5" stroke-width="2"/>
      <rect x="166" y="30" width="68" height="72" rx="10" fill="#fff" stroke="#475569" stroke-width="3"/>
      <rect x="196" y="46" width="8" height="14" rx="2" fill="#0f172a"/>
      <rect x="180" y="70" width="14" height="8" rx="2" fill="#0f172a"/>
      <rect x="206" y="70" width="14" height="8" rx="2" fill="#0f172a"/>
      <text x="78" y="76" text-anchor="middle" font-size="40">✋💧</text>
      <circle cx="140" cy="64" r="22" fill="none" stroke="#dc2626" stroke-width="5"/>
      <line x1="125" y1="49" x2="155" y2="79" stroke="#dc2626" stroke-width="5"/>
      <text x="140" y="126" text-anchor="middle" font-size="11.5" font-weight="900" fill="#b91c1c">${caption}</text>
    </svg>
  `;
}

function svgBatteryPoles(lang = getLang()) {
  const topLabel = lang === 'en' ? 'Raised cap: Positive (+)' : '凸起端：正極（＋）';
  const bottomLabel = lang === 'en' ? 'Flat end: Which terminal?' : '平底端：是什麼極？';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#fffbeb" stroke="#fcd34d" stroke-width="2"/>
      <rect x="65" y="42" width="140" height="56" rx="10" fill="#10b981" stroke="#065f46" stroke-width="3"/>
      <rect x="205" y="56" width="14" height="28" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
      <text x="182" y="78" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">＋</text>
      <text x="90" y="78" text-anchor="middle" font-size="24" font-weight="900" fill="#fff">?</text>
      <text x="172" y="28" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">${topLabel}</text>
      <text x="112" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b45309">${bottomLabel}</text>
    </svg>
  `;
}

function svgMagnetPoles(mode, lang = getLang()) {
  const rightFirst = mode === 'attract' ? 'S' : 'N';
  const rightSecond = mode === 'attract' ? 'N' : 'S';
  const rightFirstCol = mode === 'attract' ? '#2563eb' : '#ef4444';
  const rightSecondCol = mode === 'attract' ? '#ef4444' : '#2563eb';
  const arrows = mode === 'attract'
    ? `<text x="140" y="54" text-anchor="middle" font-size="20" font-weight="900" fill="#16a34a">→ ←</text>`
    : `<text x="140" y="54" text-anchor="middle" font-size="20" font-weight="900" fill="#dc2626">← →</text>`;
  const caption =
    lang === 'en'
      ? `N pole near ${rightFirst} pole`
      : `N 極 靠近 ${rightFirst} 極`;
  return `
    <svg viewBox="0 0 280 130" class="sci-svg">
      <rect width="280" height="130" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <!-- Left magnet S - N -->
      <rect x="24" y="64" width="46" height="34" rx="4" fill="#2563eb"/>
      <rect x="70" y="64" width="46" height="34" rx="4" fill="#ef4444"/>
      <text x="47" y="87" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">S</text>
      <text x="93" y="87" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">N</text>
      <!-- Right magnet -->
      <rect x="164" y="64" width="46" height="34" rx="4" fill="${rightFirstCol}"/>
      <rect x="210" y="64" width="46" height="34" rx="4" fill="${rightSecondCol}"/>
      <text x="187" y="87" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${rightFirst}</text>
      <text x="233" y="87" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">${rightSecond}</text>
      ${arrows}
      <text x="140" y="118" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">${caption}</text>
    </svg>
  `;
}

function svgMagnetStrongest(lang = getLang()) {
  const caption =
    lang === 'en'
      ? 'Most paper clips stick to both ends'
      : '萬字夾大量吸附在磁鐵兩端';
  return `
    <svg viewBox="0 0 280 130" class="sci-svg">
      <rect width="280" height="130" rx="14" fill="#fef2f2" stroke="#fecaca" stroke-width="2"/>
      <rect x="65" y="46" width="75" height="36" rx="4" fill="#ef4444"/>
      <rect x="140" y="46" width="75" height="36" rx="4" fill="#2563eb"/>
      <text x="100" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">N</text>
      <text x="180" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">S</text>
      <!-- Clips clustered at ends -->
      <text x="58" y="42" text-anchor="middle" font-size="18">📎📎</text>
      <text x="58" y="102" text-anchor="middle" font-size="18">📎📎</text>
      <text x="220" y="42" text-anchor="middle" font-size="18">📎📎</text>
      <text x="220" y="102" text-anchor="middle" font-size="18">📎📎</text>
      <text x="140" y="120" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7f1d1d">${caption}</text>
    </svg>
  `;
}

function svgPhotosynthesis(lang = getLang()) {
  const line1 = lang === 'en' ? 'Absorbs sunlight ☀️' : '吸收陽光☀️';
  const line2 = lang === 'en' ? 'Makes food 🌿' : '製造養分🌿';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="2"/>
      <circle cx="48" cy="34" r="20" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>
      <line x1="72" y1="44" x2="112" y2="62" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 3"/>
      <rect x="136" y="64" width="8" height="58" fill="#15803d"/>
      <ellipse cx="114" cy="76" rx="26" ry="13" fill="#22c55e" transform="rotate(-20 114 76)"/>
      <ellipse cx="166" cy="76" rx="26" ry="13" fill="#22c55e" transform="rotate(20 166 76)"/>
      <circle cx="140" cy="50" r="14" fill="#fbbf24"/>
      <text x="218" y="54" text-anchor="middle" font-size="${lang === 'en' ? '10.5' : '12'}" font-weight="900" fill="#047857">${line1}</text>
      <text x="218" y="74" text-anchor="middle" font-size="${lang === 'en' ? '10.5' : '12'}" font-weight="900" fill="#047857">${line2}</text>
    </svg>
  `;
}

function svgPlantRoots(lang = getLang()) {
  const caption = lang === 'en' ? 'Roots underground in soil' : '泥土裡的根部';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#f0fdf4" stroke="#bbf7d0" stroke-width="2"/>
      <rect y="74" width="280" height="66" rx="0" fill="#92400e" opacity="0.25"/>
      <rect x="136" y="28" width="8" height="48" fill="#16a34a"/>
      <ellipse cx="118" cy="44" rx="20" ry="10" fill="#22c55e" transform="rotate(-20 118 44)"/>
      <ellipse cx="162" cy="44" rx="20" ry="10" fill="#22c55e" transform="rotate(20 162 44)"/>
      <path d="M140 76 L140 118 M140 84 L112 110 M140 86 L168 110 M140 98 L124 122 M140 98 L156 122" fill="none" stroke="#78350f" stroke-width="3.5" stroke-linecap="round"/>
      <text x="72" y="106" font-size="16">💧</text>
      <text x="192" y="106" font-size="16">💧</text>
      <text x="140" y="134" text-anchor="middle" font-size="11" font-weight="900" fill="#78350f">${caption}</text>
    </svg>
  `;
}

function svgSeedGermination(lang = getLang()) {
  const leftLabel = lang === 'en' ? '🌡️ Warmth' : '🌡️ 適宜溫度';
  const rightLabel = lang === 'en' ? '💨 Air' : '💨 空氣';
  const bottomLabel = lang === 'en' ? 'Also needs: ❓' : '還需要：❓';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#ecfccb" stroke="#bef264" stroke-width="2"/>
      <ellipse cx="140" cy="84" rx="26" ry="18" fill="#a16207"/>
      <path d="M140 66 Q146 42 164 46" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/>
      <text x="64" y="54" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0369a1">${leftLabel}</text>
      <text x="216" y="54" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0369a1">${rightLabel}</text>
      <text x="140" y="124" text-anchor="middle" font-size="14" font-weight="900" fill="#0284c7">${bottomLabel}</text>
    </svg>
  `;
}

function svgDayNight(lang = getLang()) {
  const dayLabel = lang === 'en' ? 'Day' : '白天';
  const nightLabel = lang === 'en' ? 'Night' : '黑夜';
  const caption = lang === 'en' ? '🔄 Earth rotates continuously' : '🔄 地球不停自轉';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#0f172a"/>
      <circle cx="44" cy="70" r="24" fill="#facc15"/>
      <line x1="76" y1="54" x2="114" y2="54" stroke="#fde047" stroke-width="2.5"/>
      <line x1="76" y1="70" x2="114" y2="70" stroke="#fde047" stroke-width="2.5"/>
      <line x1="76" y1="86" x2="114" y2="86" stroke="#fde047" stroke-width="2.5"/>
      <!-- Earth half day / half night -->
      <circle cx="176" cy="70" r="38" fill="#1e3a8a"/>
      <path d="M176 32 A38 38 0 0 0 176 108 Z" fill="#38bdf8"/>
      <text x="156" y="75" text-anchor="middle" font-size="11.5" font-weight="900" fill="#0f172a">${dayLabel}</text>
      <text x="196" y="75" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff">${nightLabel}</text>
      <text x="176" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="#bae6fd">${caption}</text>
    </svg>
  `;
}

function svgMoonReflection(lang = getLang()) {
  const sunLabel = lang === 'en' ? 'Sun' : '太陽';
  const earthLabel = lang === 'en' ? 'Earth' : '地球';
  const moonLabel = lang === 'en' ? 'Moon' : '月球';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#0f172a"/>
      <circle cx="42" cy="70" r="22" fill="#facc15"/>
      <circle cx="145" cy="90" r="20" fill="#38bdf8"/>
      <circle cx="232" cy="48" r="18" fill="#e2e8f0"/>
      <line x1="68" y1="64" x2="210" y2="48" stroke="#fde047" stroke-width="2.5" stroke-dasharray="4 3"/>
      <line x1="214" y1="56" x2="166" y2="82" stroke="#fef08a" stroke-width="2.5"/>
      <text x="42" y="112" text-anchor="middle" font-size="11" font-weight="800" fill="#fde047">${sunLabel}</text>
      <text x="145" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="#7dd3fc">${earthLabel}</text>
      <text x="232" y="82" text-anchor="middle" font-size="11" font-weight="800" fill="#f8fafc">${moonLabel}</text>
    </svg>
  `;
}

function svgSolarPanel(lang = getLang()) {
  const caption = lang === 'en' ? '⚡ Solar Power' : '⚡ 太陽能發電';
  return `
    <svg viewBox="0 0 280 140" class="sci-svg">
      <rect width="280" height="140" rx="14" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>
      <circle cx="232" cy="34" r="20" fill="#facc15" stroke="#f59e0b" stroke-width="3"/>
      <rect x="66" y="74" width="120" height="48" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <polygon points="56,74 126,34 196,74" fill="#0284c7" stroke="#0369a1" stroke-width="2.5"/>
      <line x1="90" y1="55" x2="162" y2="55" stroke="#bae6fd" stroke-width="2"/>
      <line x1="126" y1="34" x2="126" y2="74" stroke="#bae6fd" stroke-width="2"/>
      <text x="126" y="106" text-anchor="middle" font-size="${lang === 'en' ? '15' : '18'}" font-weight="800" fill="#92400e">${caption}</text>
    </svg>
  `;
}

// ================= 30 關挑戰題庫（每島 6 關：3 互動實驗 + 3 圖解選擇） =================
export const CHALLENGES = [
  // ==================== STAGE 1: 💧 水的三態實驗室 (6關) ====================
  {
    id: 's1',
    stageId: 'stage1',
    type: 'temp_slider',
    topic: '互動實驗・結冰（凝固）',
    prompt: '🌡️ 溫度實驗 1：請拖動下面嘅溫度滑桿，把水降溫到「結冰變成固態冰塊」（0°C 或以下）！',
    initialTemp: 25,
    targetMin: -20,
    targetMax: 0,
    targetLabel: '0°C 或以下（固態冰塊）',
    explanation: '做得好！當水降溫至 0°C 或以下時，液態水會凝固（結冰）變成固態的冰塊！'
  },
  {
    id: 's2',
    stageId: 'stage1',
    type: 'temp_slider',
    topic: '互動實驗・沸騰（汽化）',
    prompt: '🌡️ 溫度實驗 2：請拖動溫度滑桿加熱，把水加熱到「沸騰變成氣態水蒸氣」（100°C 或以上）！',
    initialTemp: 25,
    targetMin: 100,
    targetMax: 120,
    targetLabel: '100°C 或以上（氣態水蒸氣）',
    explanation: '好厲害！在標準大氣壓力下，水在 100°C 會沸騰，迅速變成氣態的水蒸氣！'
  },
  {
    id: 's3',
    stageId: 'stage1',
    type: 'choice',
    topic: '蒸發現象',
    svg: () => svgEvaporation('zh'),
    prompt: '濕衣服掛在太陽下慢慢變乾，液態水變成水蒸氣散發到空氣中，這個過程叫做什麼？',
    options: ['蒸發', '結冰', '熔化', '凝結'],
    answer: '蒸發',
    explanation: '液態水受熱（或在空氣流動下）慢慢變成看不見的水蒸氣，這個現象叫做「蒸發」。'
  },
  {
    id: 's4',
    stageId: 'stage1',
    type: 'choice',
    topic: '凝結現象',
    svg: () => svgCondensation('zh'),
    prompt: '從雪櫃拿出的冰凍汽水，杯子外壁很快出現一顆顆小水珠，這是空氣中的水蒸氣遇冷發生了什麼變化？',
    options: ['熔化', '蒸發', '凝結', '沸騰'],
    answer: '凝結',
    explanation: '空氣中溫暖的水蒸氣碰到冰冷的杯壁，遇冷變回液態小水珠，這就是「凝結」！'
  },
  {
    id: 's5',
    stageId: 'stage1',
    type: 'temp_slider',
    topic: '互動實驗・液態水',
    prompt: '🌡️ 溫度實驗 3：燒杯裡原本是 -15°C 的冰塊，請把溫度調到適合飲用的「室溫液態水」（10°C 至 40°C）！',
    initialTemp: -15,
    targetMin: 10,
    targetMax: 40,
    targetLabel: '10°C 至 40°C（室溫液態水）',
    explanation: '答啱喇！冰塊受熱超過 0°C 會熔化成液態水，10°C 至 40°C 正好是涼爽或微溫的液態水。'
  },
  {
    id: 's6',
    stageId: 'stage1',
    type: 'choice',
    topic: '熔化現象',
    svg: () => svgMelting('zh'),
    prompt: '把固態冰塊放在室溫桌面上，冰塊吸收熱量慢慢變成液態水，這個過程叫做什麼？',
    options: ['凝固', '熔化', '凝結', '蒸發'],
    answer: '熔化',
    explanation: '固體受熱變成液體的過程叫做「熔化」，例如冰塊熔化成水、雪糕熔化。'
  },

  // ==================== STAGE 2: ⚡ 電路小專家 (6關) ====================
  {
    id: 's7',
    stageId: 'stage2',
    type: 'circuit_builder',
    topic: '互動實驗・組裝閉合電路',
    prompt: '⚡ 電路實驗 1：請安裝「電池」、把「開關」調到閉合（開），並選擇可以導電的物料，令燈泡發亮！',
    initialBattery: false,
    initialSwitch: false,
    initialMaterialId: 'plastic',
    allowedMaterials: ['copper', 'plastic', 'wood'],
    explanation: '成功點亮燈泡！要有電池提供電力、閉合開關，再加上「銅線」等導體，才能形成閉合電路！'
  },
  {
    id: 's8',
    stageId: 'stage2',
    type: 'sort_bins',
    topic: '互動分類・導體與絕緣體',
    prompt: '🔌 物料檢測站：請將下面 4 件物品，分類放入「⚡ 導體（會導電）」同「🛡️ 絕緣體（不會導電）」！',
    bins: [
      { id: 'cond', label: '⚡ 導體（會導電）' },
      { id: 'ins', label: '🛡️ 絕緣體（不會導電）' }
    ],
    items: [
      { id: 'c_key', label: '鐵鎖匙', emoji: '🔑', bin: 'cond' },
      { id: 'c_coin', label: '銅硬幣', emoji: '🪙', bin: 'cond' },
      { id: 'c_ruler', label: '塑膠尺', emoji: '📏', bin: 'ins' },
      { id: 'c_eraser', label: '橡皮擦', emoji: '🧽', bin: 'ins' }
    ],
    explanation: '分類完全正確！金屬（鐵、銅）容易導電，是導體；塑膠和橡膠不容易導電，是絕緣體。'
  },
  {
    id: 's9',
    stageId: 'stage2',
    type: 'circuit_builder',
    topic: '互動實驗・尋找導體',
    prompt: '⚡ 電路實驗 2：電池已裝好，請閉合開關，並從「鐵匙、木棒、橡皮擦」中換上正確的導體，令燈泡發亮！',
    initialBattery: true,
    initialSwitch: false,
    initialMaterialId: 'wood',
    allowedMaterials: ['iron', 'wood', 'eraser'],
    explanation: '太棒了！「鐵匙」是金屬導體，接通閉合電路後電流順利通過，燈泡立即發亮！'
  },
  {
    id: 's10',
    stageId: 'stage2',
    type: 'choice',
    topic: '閉合與斷開電路',
    svg: () => svgOpenCircuit('zh'),
    prompt: '觀察圖中的簡單電路：開關處於「斷開」狀態，燈泡會不會發亮？為什麼？',
    options: [
      '不會，因為電路斷開了，電流無法流通',
      '會，因為有電池就會自動發亮',
      '會，因為銅線自己會發光',
      '有時會，有時不會'
    ],
    answer: '不會，因為電路斷開了，電流無法流通',
    explanation: '電流必須在「閉合電路」中才能流通；開關斷開時電路出現缺口，所以燈泡不會發亮。'
  },
  {
    id: 's11',
    stageId: 'stage2',
    type: 'choice',
    topic: '家居用電安全',
    svg: () => svgWetHandSafety('zh'),
    prompt: '剛洗完手還沒抹乾，可以去觸摸電源插座或電器開關嗎？為什麼？',
    options: [
      '不可以，因為水會導電，容易觸電',
      '可以，因為水可以幫忙降溫',
      '可以，只要動作夠快就沒事',
      '不可以，因為會令插座生鏽而已'
    ],
    answer: '不可以，因為水會導電，容易觸電',
    explanation: '日常生活中的自來水含有雜質會導電，濕手接觸電器開關或插座非常危險，容易觸電！'
  },
  {
    id: 's12',
    stageId: 'stage2',
    type: 'choice',
    topic: '認識乾電池',
    svg: () => svgBatteryPoles('zh'),
    prompt: '觀察這粒乾電池：有凸起金屬帽的一端是正極（＋），那麼平底的另一端是什麼極？',
    options: ['負極（－）', '北極（N）', '南極（S）', '中性極'],
    answer: '負極（－）',
    explanation: '乾電池有正極（＋，凸起一端）和負極（－，平底一端），安裝電池時必須對準正負極方向。'
  },

  // ==================== STAGE 3: 🧲 磁鐵大探秘 (6關) ====================
  {
    id: 's13',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・磁力測試 1',
    prompt: '🧲 磁力實驗室 1：把下面 4 件日常物品分類到「🧲 會被磁鐵吸引」同「❌ 不會被吸引」！',
    bins: [
      { id: 'mag', label: '🧲 會被磁鐵吸引' },
      { id: 'non', label: '❌ 不會被吸引' }
    ],
    items: [
      { id: 'm_nail', label: '鐵釘', emoji: '🔩', bin: 'mag' },
      { id: 'm_clip', label: '萬字夾', emoji: '📎', bin: 'mag' },
      { id: 'm_wood', label: '木尺', emoji: '📏', bin: 'non' },
      { id: 'm_eraser', label: '膠擦', emoji: '🧽', bin: 'non' }
    ],
    explanation: '全對！磁鐵能吸引含鐵、鋼等磁性金屬（如鐵釘、萬字夾），不會吸引木頭或橡膠。'
  },
  {
    id: 's14',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・磁力測試 2',
    prompt: '🧲 磁力實驗室 2：再試下呢 4 件物品，邊啲會被磁鐵吸引，邊啲唔會？',
    bins: [
      { id: 'mag', label: '🧲 會被磁鐵吸引' },
      { id: 'non', label: '❌ 不會被吸引' }
    ],
    items: [
      { id: 'm_spoon', label: '鐵湯匙', emoji: '🥄', bin: 'mag' },
      { id: 'm_pin', label: '鐵圖釘', emoji: '📌', bin: 'mag' },
      { id: 'm_cup', label: '膠水杯', emoji: '🥤', bin: 'non' },
      { id: 'm_paper', label: '紙張', emoji: '📄', bin: 'non' }
    ],
    explanation: '好醒目！鐵湯匙和鐵圖釘含有鐵質，會被磁鐵吸引；膠水杯和紙張都不是磁性物料。'
  },
  {
    id: 's15',
    stageId: 'stage3',
    type: 'sort_bins',
    topic: '互動分類・磁極相吸與相斥',
    prompt: '🧭 磁極規律挑戰：將下面 4 組靠近的磁極，分類到「🧲 互相吸引」同「💨 互相排斥」！',
    bins: [
      { id: 'attr', label: '🧲 互相吸引（異極）' },
      { id: 'rep', label: '💨 互相排斥（同極）' }
    ],
    items: [
      { id: 'p_ns', label: 'N極 ↔ S極', emoji: '🔴🔵', bin: 'attr' },
      { id: 'p_sn', label: 'S極 ↔ N極', emoji: '🔵🔴', bin: 'attr' },
      { id: 'p_nn', label: 'N極 ↔ N極', emoji: '🔴🔴', bin: 'rep' },
      { id: 'p_ss', label: 'S極 ↔ S極', emoji: '🔵🔵', bin: 'rep' }
    ],
    explanation: '記住口訣：「同極相斥，異極相吸」！N 與 S 互相吸引，N 與 N、S 與 S 會互相推開。'
  },
  {
    id: 's16',
    stageId: 'stage3',
    type: 'choice',
    topic: '磁極特性・異極相吸',
    svg: () => svgMagnetPoles('attract', 'zh'),
    prompt: '觀察圖片：當兩塊條形磁鐵的「N 極（北極）」和「S 極（南極）」互相靠近時，會發生什麼現象？',
    options: ['互相吸引（異極相吸）', '互相排斥（同極相斥）', '完全沒有反應', '磁鐵會消失'],
    answer: '互相吸引（異極相吸）',
    explanation: '不同的磁極（N 極和 S 極）互相靠近時會緊緊吸在一起，這叫做「異極相吸」。'
  },
  {
    id: 's17',
    stageId: 'stage3',
    type: 'choice',
    topic: '磁極特性・同極相斥',
    svg: () => svgMagnetPoles('repel', 'zh'),
    prompt: '觀察圖片：當兩塊磁鐵的「N 極」和「N 極」互相靠近時，會發生什麼現象？',
    options: ['互相吸引', '互相排斥（同極相斥）', '變成一塊大磁鐵', '立刻失去磁力'],
    answer: '互相排斥（同極相斥）',
    explanation: '相同的磁極（N 極對 N 極，或 S 極對 S 極）靠近時會互相推開，這叫做「同極相斥」。'
  },
  {
    id: 's18',
    stageId: 'stage3',
    type: 'choice',
    topic: '磁鐵磁力分佈',
    svg: () => svgMagnetStrongest('zh'),
    prompt: '用條形磁鐵去吸萬字夾，你會發現磁鐵的哪個部分磁力最強？',
    options: ['中間部分', '兩端（N 極和 S 極）', '全部位置一樣強', '只有背面有磁力'],
    answer: '兩端（N 極和 S 極）',
    explanation: '磁鐵的兩端（N 極和 S 極）磁力最強，所以兩端吸起的萬字夾最多，中間磁力最弱。'
  },

  // ==================== STAGE 4: 🌱 生命與植物 (6關) ====================
  {
    id: 's19',
    stageId: 'stage4',
    type: 'order_sequence',
    topic: '互動排序・植物生長過程',
    prompt: '🌱 植物成長記：請按正確順序點擊下面 4 個階段，排出開花植物的一生（由種子開始）！',
    items: [
      { id: 'leaf', label: '🌿 長出葉子' },
      { id: 'flower', label: '🌻 開花結果' },
      { id: 'seed', label: '🌰 種子' },
      { id: 'sprout', label: '🌱 發芽' }
    ],
    targetOrder: ['seed', 'sprout', 'leaf', 'flower'],
    explanation: '排得完全正確！開花植物的生長順序是：種子 → 發芽 → 長出葉子 → 開花結果！'
  },
  {
    id: 's20',
    stageId: 'stage4',
    type: 'sort_bins',
    topic: '互動分類・胎生與卵生動物',
    prompt: '🐾 動物繁殖分類：請將下面 4 種動物，分類放入「🍼 胎生動物」同「🥚 卵生動物」！',
    bins: [
      { id: 'viv', label: '🍼 胎生動物（直接生寶寶）' },
      { id: 'ovi', label: '🥚 卵生動物（生蛋孵化）' }
    ],
    items: [
      { id: 'an_cat', label: '貓', emoji: '🐱', bin: 'viv' },
      { id: 'an_dog', label: '狗', emoji: '🐕', bin: 'viv' },
      { id: 'an_bird', label: '麻雀', emoji: '🐦', bin: 'ovi' },
      { id: 'an_turtle', label: '烏龜', emoji: '🐢', bin: 'ovi' }
    ],
    explanation: '答對了！貓和狗屬於哺乳類胎生動物；麻雀（鳥類）和烏龜（爬行類）屬於卵生動物。'
  },
  {
    id: 's21',
    stageId: 'stage4',
    type: 'order_sequence',
    topic: '互動排序・蝴蝶的成長',
    prompt: '🦋 蝴蝶變身記：請按順序點擊下面 4 個階段，排出蝴蝶完全變態的一生！',
    items: [
      { id: 'pupa', label: '🫛 蛹' },
      { id: 'egg', label: '🥚 卵' },
      { id: 'adult', label: '🦋 成蟲（蝴蝶）' },
      { id: 'larva', label: '🐛 幼蟲（毛毛蟲）' }
    ],
    targetOrder: ['egg', 'larva', 'pupa', 'adult'],
    explanation: '太棒了！蝴蝶會經歷四個奇妙階段：卵 → 幼蟲（毛毛蟲） → 蛹 → 成蟲（蝴蝶）！'
  },
  {
    id: 's22',
    stageId: 'stage4',
    type: 'choice',
    topic: '光合作用與植物部位',
    svg: () => svgPhotosynthesis('zh'),
    prompt: '綠色植物的哪一個部分主要負責吸收陽光，進行「光合作用」來製造養分？',
    options: ['根', '葉子', '泥土', '花盆'],
    answer: '葉子',
    explanation: '綠色植物的葉子含有葉綠素，能吸收陽光進行光合作用，為植物製造養分並釋放氧氣！'
  },
  {
    id: 's23',
    stageId: 'stage4',
    type: 'choice',
    topic: '植物根部的功能',
    svg: () => svgPlantRoots('zh'),
    prompt: '植物的「根」深埋在泥土裡，它的主要功能是什麼？',
    options: [
      '吸收水分和礦物質，並固定植物',
      '吸收陽光開花',
      '吸引蜜蜂採蜜',
      '製造果實和種子'
    ],
    answer: '吸收水分和礦物質，並固定植物',
    explanation: '植物的根就像地底下的吸管和錨，負責吸收泥土裡的水分與養分，並牢牢抓緊泥土固定植物。'
  },
  {
    id: 's24',
    stageId: 'stage4',
    type: 'choice',
    topic: '種子發芽條件',
    svg: () => svgSeedGermination('zh'),
    prompt: '種子要順利發芽，除了合適的溫度和空氣之外，還必須具備哪一種重要條件？',
    options: ['水分', '冰塊', '音樂', '磁鐵'],
    answer: '水分',
    explanation: '種子發芽的三個必要條件是：充足的水分、空氣和適宜的溫度！'
  },

  // ==================== STAGE 5: 🌍 能源與地球 (6關) ====================
  {
    id: 's25',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・能源大分類',
    prompt: '⚡ 能源分類站：把下面 4 種能源，分類放入「♻️ 可再生能源」同「⛽ 不可再生能源」！',
    bins: [
      { id: 'ren', label: '♻️ 可再生能源' },
      { id: 'nonren', label: '⛽ 不可再生能源' }
    ],
    items: [
      { id: 'e_solar', label: '太陽能', emoji: '☀️', bin: 'ren' },
      { id: 'e_wind', label: '風能', emoji: '🌬️', bin: 'ren' },
      { id: 'e_coal', label: '煤炭', emoji: '🪨', bin: 'nonren' },
      { id: 'e_oil', label: '石油', emoji: '🛢️', bin: 'nonren' }
    ],
    explanation: '完全正確！太陽能和風能取之不盡，是可再生能源；煤炭和石油用完就無法在短期內再生。'
  },
  {
    id: 's26',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・環保節能行動',
    prompt: '🌿 地球小衛士：把下面 4 個日常習慣分類到「🌿 環保節能好習慣」同「⚠️ 浪費資源壞習慣」！',
    bins: [
      { id: 'good', label: '🌿 環保節能好習慣' },
      { id: 'bad', label: '⚠️ 浪費資源壞習慣' }
    ],
    items: [
      { id: 'g_light', label: '離開房間關燈', emoji: '💡', bin: 'good' },
      { id: 'g_bag', label: '自備環保袋', emoji: '🛍️', bin: 'good' },
      { id: 'g_ac', label: '開冷氣不關窗', emoji: '❄️', bin: 'bad' },
      { id: 'g_tap', label: '刷牙長開水龍頭', emoji: '🚰', bin: 'bad' }
    ],
    explanation: '做得好！隨手關燈、節約用水、自備環保袋都能減少碳排放，一起保護地球！'
  },
  {
    id: 's27',
    stageId: 'stage5',
    type: 'order_sequence',
    topic: '互動排序・太陽系距離排序',
    prompt: '🚀 太空探險：請由「最中心」往外排，依次點擊排列下面 4 個天體的位置！',
    items: [
      { id: 'earth', label: '🌍 地球（第 3 顆行星）' },
      { id: 'mars', label: '🔴 火星（第 4 顆行星）' },
      { id: 'sun', label: '☀️ 太陽（中心恆星）' },
      { id: 'mercury', label: '☿️ 水星（最接近太陽）' }
    ],
    targetOrder: ['sun', 'mercury', 'earth', 'mars'],
    explanation: '太空導航成功！由太陽往外的順序是：太陽 → 水星 →（金星）→ 地球 → 火星！'
  },
  {
    id: 's28',
    stageId: 'stage5',
    type: 'choice',
    topic: '地球自轉與晝夜交替',
    svg: () => svgDayNight('zh'),
    prompt: '地球上每天都會出現「白天和黑夜」交替的現象，主要是因為什麼原因？',
    options: [
      '地球不停自轉',
      '太陽每天晚上都會熄滅',
      '雲層把太陽完全遮住',
      '月亮每天撞擊太陽'
    ],
    answer: '地球不停自轉',
    explanation: '地球每約 24 小時自轉一圈，面向太陽的一面是白天，背向太陽的一面是黑夜。'
  },
  {
    id: 's29',
    stageId: 'stage5',
    type: 'choice',
    topic: '月球與陽光反射',
    svg: () => svgMoonReflection('zh'),
    prompt: '夜晚我們在天空看到明亮的月亮，其實月球本身會發光嗎？',
    options: [
      '不會，它只是反射太陽的光',
      '會，月球表面有大火球',
      '會，月球裡面裝滿了電燈',
      '不會，它反射地球上的路燈'
    ],
    answer: '不會，它只是反射太陽的光',
    explanation: '月球本身不會發光，我們看到的月光其實是月球表面反射了太陽的光線！'
  },
  {
    id: 's30',
    stageId: 'stage5',
    type: 'choice',
    topic: '太陽能與清潔能源',
    svg: () => svgSolarPanel('zh'),
    prompt: '屋頂上的太陽能發電板能把陽光轉化成電能，太陽能屬於哪一類能源？',
    options: [
      '可再生清潔能源',
      '不可再生化石燃料',
      '會產生大量黑煙的能源',
      '用一次就沒了的能源'
    ],
    answer: '可再生清潔能源',
    explanation: '太陽能源源不絕且發電過程不會排放廢氣，是最環保的可再生清潔能源之一！'
  }
];

const CHALLENGES_EN_MAP = {
  s1: {
    topic: 'Interactive Lab · Freezing (Solidifying)',
    prompt: '🌡️ Temperature Lab 1: Drag the temperature slider below to cool the water until it freezes into solid ice (0°C or below)!',
    targetLabel: '0°C or below (Solid Ice)',
    explanation: 'Well done! When water is cooled to 0°C or below, liquid water freezes (solidifies) into solid ice!'
  },
  s2: {
    topic: 'Interactive Lab · Boiling',
    prompt: '🌡️ Temperature Lab 2: Drag the temperature slider to heat the water until it boils into gaseous water vapour / steam (100°C or above)!',
    targetLabel: '100°C or above (Water Vapour / Steam)',
    explanation: 'Awesome! At standard atmospheric pressure, water boils at 100°C and rapidly changes into gaseous steam!'
  },
  s3: {
    topic: 'Evaporation',
    svg: () => svgEvaporation('en'),
    prompt: 'Wet clothes hung in the sun slowly dry as liquid water turns into water vapour in the air. What is this process called?',
    options: ['Evaporation', 'Freezing', 'Melting', 'Condensation'],
    answer: 'Evaporation',
    explanation: 'When liquid water gains heat (or is exposed to moving air) and slowly turns into invisible water vapour, the process is called evaporation.'
  },
  s4: {
    topic: 'Condensation',
    svg: () => svgCondensation('en'),
    prompt: 'Tiny water droplets quickly form on the outside of an iced drink cup taken from the fridge. What change happens to water vapour in the air when it touches the cold cup?',
    options: ['Melting', 'Evaporation', 'Condensation', 'Boiling'],
    answer: 'Condensation',
    explanation: 'Warm water vapour in the air cools down when it meets the cold cup surface and turns back into liquid water droplets. This is condensation!'
  },
  s5: {
    topic: 'Interactive Lab · Liquid Water',
    prompt: '🌡️ Temperature Lab 3: The beaker starts with ice at -15°C. Adjust the temperature to room-temperature drinking water (10°C to 40°C)!',
    targetLabel: '10°C to 40°C (Room-Temp Liquid Water)',
    explanation: 'Spot on! Ice melts into liquid water above 0°C, and 10°C to 40°C is cool to warm liquid water suitable for drinking.'
  },
  s6: {
    topic: 'Melting',
    svg: () => svgMelting('en'),
    prompt: 'When a solid ice cube sits on a table at room temperature, it absorbs heat and slowly turns into liquid water. What is this process called?',
    options: ['Freezing', 'Melting', 'Condensation', 'Evaporation'],
    answer: 'Melting',
    explanation: 'The change of state from a solid to a liquid when heated is called melting, such as ice melting into water or ice cream melting.'
  },
  s7: {
    topic: 'Interactive Lab · Build a Closed Circuit',
    prompt: '⚡ Circuit Lab 1: Install the battery, close the switch (ON), and choose an electrical conductor to light up the bulb!',
    explanation: 'You lit up the bulb! You need a battery to supply electricity, a closed switch, and a conductor such as copper wire to form a closed circuit!'
  },
  s8: {
    topic: 'Interactive Sorting · Conductors & Insulators',
    prompt: '🔌 Material Testing Station: Sort the 4 objects below into "⚡ Conductors (Conduct Electricity)" and "🛡️ Insulators (Do Not Conduct)"!',
    bins: [
      { id: 'cond', label: '⚡ Conductors (Conduct Electricity)' },
      { id: 'ins', label: '🛡️ Insulators (Do Not Conduct)' }
    ],
    items: [
      { id: 'c_key', label: 'Iron Key', emoji: '🔑', bin: 'cond' },
      { id: 'c_coin', label: 'Copper Coin', emoji: '🪙', bin: 'cond' },
      { id: 'c_ruler', label: 'Plastic Ruler', emoji: '📏', bin: 'ins' },
      { id: 'c_eraser', label: 'Rubber Eraser', emoji: '🧽', bin: 'ins' }
    ],
    explanation: 'All sorted correctly! Metals (iron and copper) conduct electricity easily and are conductors; plastic and rubber do not conduct electricity and are insulators.'
  },
  s9: {
    topic: 'Interactive Lab · Find the Conductor',
    prompt: '⚡ Circuit Lab 2: The battery is already installed. Close the switch and choose the right conductor from "Iron Spoon, Wooden Stick, Rubber Eraser" to light up the bulb!',
    explanation: 'Great job! The iron spoon is a metal conductor, so electric current flows through the closed circuit and lights up the bulb immediately!'
  },
  s10: {
    topic: 'Closed & Open Circuits',
    svg: () => svgOpenCircuit('en'),
    prompt: 'Look at the simple circuit diagram: the switch is open (OFF). Will the bulb light up, and why?',
    options: [
      'No, because the circuit is open and current cannot flow',
      'Yes, because a battery makes the bulb glow automatically',
      'Yes, because copper wire glows on its own',
      'Sometimes yes, sometimes no'
    ],
    answer: 'No, because the circuit is open and current cannot flow',
    explanation: 'Electric current can only flow around a closed circuit. When the switch is open, there is a gap in the circuit so the bulb will not light up.'
  },
  s11: {
    topic: 'Electrical Safety at Home',
    svg: () => svgWetHandSafety('en'),
    prompt: 'Should you touch an electrical socket or switch with wet hands right after washing them? Why?',
    options: [
      'No, because water conducts electricity and can cause an electric shock',
      'Yes, because water helps cool down the switch',
      'Yes, as long as you move quickly',
      'No, only because it makes the socket rusty'
    ],
    answer: 'No, because water conducts electricity and can cause an electric shock',
    explanation: 'Tap water contains impurities that conduct electricity. Touching switches or sockets with wet hands is very dangerous and can cause an electric shock!'
  },
  s12: {
    topic: 'Dry Cell Terminals',
    svg: () => svgBatteryPoles('en'),
    prompt: 'Look at this dry cell (battery): the end with the raised metal cap is the positive terminal (+). What is the flat end called?',
    options: ['Negative terminal (−)', 'North pole (N)', 'South pole (S)', 'Neutral pole'],
    answer: 'Negative terminal (−)',
    explanation: 'A dry cell has a positive terminal (+, raised cap) and a negative terminal (−, flat end). Always align both terminals correctly when inserting batteries.'
  },
  s13: {
    topic: 'Interactive Sorting · Magnetic Test 1',
    prompt: '🧲 Magnet Lab 1: Sort the 4 everyday objects below into "🧲 Attracted by a Magnet" and "❌ Not Attracted"!',
    bins: [
      { id: 'mag', label: '🧲 Attracted by a Magnet' },
      { id: 'non', label: '❌ Not Attracted' }
    ],
    items: [
      { id: 'm_nail', label: 'Iron Nail', emoji: '🔩', bin: 'mag' },
      { id: 'm_clip', label: 'Steel Paper Clip', emoji: '📎', bin: 'mag' },
      { id: 'm_wood', label: 'Wooden Ruler', emoji: '📏', bin: 'non' },
      { id: 'm_eraser', label: 'Rubber Eraser', emoji: '🧽', bin: 'non' }
    ],
    explanation: 'All correct! Magnets attract magnetic metals containing iron or steel (like iron nails and paper clips), not wood or rubber.'
  },
  s14: {
    topic: 'Interactive Sorting · Magnetic Test 2',
    prompt: '🧲 Magnet Lab 2: Test these 4 objects — which ones are attracted by a magnet and which are not?',
    bins: [
      { id: 'mag', label: '🧲 Attracted by a Magnet' },
      { id: 'non', label: '❌ Not Attracted' }
    ],
    items: [
      { id: 'm_spoon', label: 'Iron Spoon', emoji: '🥄', bin: 'mag' },
      { id: 'm_pin', label: 'Iron Drawing Pin', emoji: '📌', bin: 'mag' },
      { id: 'm_cup', label: 'Plastic Cup', emoji: '🥤', bin: 'non' },
      { id: 'm_paper', label: 'Paper Sheet', emoji: '📄', bin: 'non' }
    ],
    explanation: 'Smart work! Iron spoons and iron drawing pins contain iron and are attracted by magnets; plastic cups and paper are non-magnetic.'
  },
  s15: {
    topic: 'Interactive Sorting · Magnetic Poles',
    prompt: '🧭 Magnetic Pole Challenge: Sort the 4 pole pairs below into "🧲 Attract (Unlike Poles)" and "💨 Repel (Like Poles)"!',
    bins: [
      { id: 'attr', label: '🧲 Attract (Unlike Poles)' },
      { id: 'rep', label: '💨 Repel (Like Poles)' }
    ],
    items: [
      { id: 'p_ns', label: 'N Pole ↔ S Pole', emoji: '🔴🔵', bin: 'attr' },
      { id: 'p_sn', label: 'S Pole ↔ N Pole', emoji: '🔵🔴', bin: 'attr' },
      { id: 'p_nn', label: 'N Pole ↔ N Pole', emoji: '🔴🔴', bin: 'rep' },
      { id: 'p_ss', label: 'S Pole ↔ S Pole', emoji: '🔵🔵', bin: 'rep' }
    ],
    explanation: 'Remember the rule: "Like poles repel, unlike poles attract!" N and S attract each other, while N and N or S and S push each other away.'
  },
  s16: {
    topic: 'Magnetic Poles · Unlike Poles Attract',
    svg: () => svgMagnetPoles('attract', 'en'),
    prompt: 'Look at the picture: when the North pole (N) of one bar magnet is brought near the South pole (S) of another, what happens?',
    options: [
      'They attract each other (unlike poles attract)',
      'They repel each other (like poles repel)',
      'Nothing happens at all',
      'The magnets disappear'
    ],
    answer: 'They attract each other (unlike poles attract)',
    explanation: 'Different poles (N pole and S pole) pull together tightly when brought close. This is called "unlike poles attract".'
  },
  s17: {
    topic: 'Magnetic Poles · Like Poles Repel',
    svg: () => svgMagnetPoles('repel', 'en'),
    prompt: 'Look at the picture: when the North pole (N) of one magnet is brought near the North pole (N) of another, what happens?',
    options: [
      'They attract each other',
      'They repel each other (like poles repel)',
      'They merge into one big magnet',
      'They immediately lose magnetism'
    ],
    answer: 'They repel each other (like poles repel)',
    explanation: 'The same poles (N facing N, or S facing S) push each other apart. This is called "like poles repel".'
  },
  s18: {
    topic: 'Magnetic Strength',
    svg: () => svgMagnetStrongest('en'),
    prompt: 'When you pick up paper clips with a bar magnet, which part of the magnet has the strongest magnetic force?',
    options: [
      'The middle part',
      'Both ends (N pole and S pole)',
      'Every part is equally strong',
      'Only the back side'
    ],
    answer: 'Both ends (N pole and S pole)',
    explanation: 'The magnetic force is strongest at the two ends (the N pole and S pole), so most paper clips cluster at both ends, while the middle is weakest.'
  },
  s19: {
    topic: 'Interactive Ordering · Plant Life Cycle',
    prompt: '🌱 Plant Growth Story: Tap the 4 stages below in the correct order to show the life cycle of a flowering plant (starting from a seed)!',
    items: [
      { id: 'leaf', label: '🌿 Grows Leaves' },
      { id: 'flower', label: '🌻 Flowers & Fruits' },
      { id: 'seed', label: '🌰 Seed' },
      { id: 'sprout', label: '🌱 Germination (Sprouts)' }
    ],
    explanation: 'Perfect order! The life cycle of a flowering plant is: Seed → Germination (Sprouts) → Grows Leaves → Flowers & Fruits!'
  },
  s20: {
    topic: 'Interactive Sorting · Live-bearing & Egg-laying Animals',
    prompt: '🐾 Animal Reproduction Sort: Sort the 4 animals below into "🍼 Viviparous (Give Birth to Live Young)" and "🥚 Oviparous (Lay Eggs)"!',
    bins: [
      { id: 'viv', label: '🍼 Viviparous (Live Young)' },
      { id: 'ovi', label: '🥚 Oviparous (Lay Eggs)' }
    ],
    items: [
      { id: 'an_cat', label: 'Cat', emoji: '🐱', bin: 'viv' },
      { id: 'an_dog', label: 'Dog', emoji: '🐕', bin: 'viv' },
      { id: 'an_bird', label: 'Sparrow', emoji: '🐦', bin: 'ovi' },
      { id: 'an_turtle', label: 'Turtle', emoji: '🐢', bin: 'ovi' }
    ],
    explanation: 'Correct! Cats and dogs are mammals that give birth to live young (viviparous); sparrows (birds) and turtles (reptiles) lay eggs (oviparous).'
  },
  s21: {
    topic: 'Interactive Ordering · Butterfly Life Cycle',
    prompt: '🦋 Butterfly Metamorphosis: Tap the 4 stages in the correct order to show the complete life cycle of a butterfly!',
    items: [
      { id: 'pupa', label: '🫛 Pupa (Chrysalis)' },
      { id: 'egg', label: '🥚 Egg' },
      { id: 'adult', label: '🦋 Adult (Butterfly)' },
      { id: 'larva', label: '🐛 Larva (Caterpillar)' }
    ],
    explanation: 'Well done! A butterfly goes through four stages: Egg → Larva (Caterpillar) → Pupa (Chrysalis) → Adult (Butterfly)!'
  },
  s22: {
    topic: 'Photosynthesis & Plant Parts',
    svg: () => svgPhotosynthesis('en'),
    prompt: 'Which part of a green plant mainly absorbs sunlight to carry out photosynthesis and make food?',
    options: ['Roots', 'Leaves', 'Soil', 'Flowerpot'],
    answer: 'Leaves',
    explanation: 'Green leaves contain chlorophyll, which absorbs sunlight to carry out photosynthesis, making food for the plant and releasing oxygen!'
  },
  s23: {
    topic: 'Functions of Plant Roots',
    svg: () => svgPlantRoots('en'),
    prompt: 'A plant’s roots grow deep in the soil. What is their main function?',
    options: [
      'Absorb water and minerals, and anchor the plant',
      'Absorb sunlight to make flowers',
      'Attract bees to collect nectar',
      'Produce fruits and seeds'
    ],
    answer: 'Absorb water and minerals, and anchor the plant',
    explanation: 'Roots act like underground straws and anchors — they absorb water and minerals from the soil and hold the plant firmly in place.'
  },
  s24: {
    topic: 'Conditions for Seed Germination',
    svg: () => svgSeedGermination('en'),
    prompt: 'Besides suitable warmth and air, what other essential condition do seeds need to germinate?',
    options: ['Water', 'Ice cubes', 'Music', 'A magnet'],
    answer: 'Water',
    explanation: 'The three essential conditions for seed germination are: enough water, air, and a suitable temperature (warmth)!'
  },
  s25: {
    topic: 'Interactive Sorting · Renewable vs Non-renewable Energy',
    prompt: '⚡ Energy Sorting Station: Sort the 4 energy sources below into "♻️ Renewable Energy" and "⛽ Non-renewable Energy"!',
    bins: [
      { id: 'ren', label: '♻️ Renewable Energy' },
      { id: 'nonren', label: '⛽ Non-renewable Energy' }
    ],
    items: [
      { id: 'e_solar', label: 'Solar Energy', emoji: '☀️', bin: 'ren' },
      { id: 'e_wind', label: 'Wind Energy', emoji: '🌬️', bin: 'ren' },
      { id: 'e_coal', label: 'Coal', emoji: '🪨', bin: 'nonren' },
      { id: 'e_oil', label: 'Crude Oil', emoji: '🛢️', bin: 'nonren' }
    ],
    explanation: 'Spot on! Solar energy and wind energy are naturally replenished and renewable; coal and crude oil cannot be quickly replaced once used up.'
  },
  s26: {
    topic: 'Interactive Sorting · Green Habits',
    prompt: '🌿 Earth Guardians: Sort the 4 daily habits below into "🌿 Eco-friendly Habits" and "⚠️ Wasteful Habits"!',
    bins: [
      { id: 'good', label: '🌿 Eco-friendly Habits' },
      { id: 'bad', label: '⚠️ Wasteful Habits' }
    ],
    items: [
      { id: 'g_light', label: 'Switch off lights when leaving', emoji: '💡', bin: 'good' },
      { id: 'g_bag', label: 'Bring a reusable bag', emoji: '🛍️', bin: 'good' },
      { id: 'g_ac', label: 'Run air-con with windows open', emoji: '❄️', bin: 'bad' },
      { id: 'g_tap', label: 'Leave tap running while brushing', emoji: '🚰', bin: 'bad' }
    ],
    explanation: 'Great choices! Switching off lights, saving water, and bringing reusable bags help reduce carbon emissions and protect our planet!'
  },
  s27: {
    topic: 'Interactive Ordering · Solar System Order',
    prompt: '🚀 Space Explorer: Tap the 4 celestial bodies below in order from the centre outwards!',
    items: [
      { id: 'earth', label: '🌍 Earth (3rd planet)' },
      { id: 'mars', label: '🔴 Mars (4th planet)' },
      { id: 'sun', label: '☀️ Sun (Centre star)' },
      { id: 'mercury', label: '☿️ Mercury (Closest to Sun)' }
    ],
    explanation: 'Space navigation succeeded! Going outwards from the Sun: Sun → Mercury → (Venus) → Earth → Mars!'
  },
  s28: {
    topic: 'Earth’s Rotation & Day and Night',
    svg: () => svgDayNight('en'),
    prompt: 'What is the main reason we experience day and night every day on Earth?',
    options: [
      'The Earth rotates continuously on its axis',
      'The Sun switches off every night',
      'Clouds completely block the Sun',
      'The Moon bumps into the Sun every day'
    ],
    answer: 'The Earth rotates continuously on its axis',
    explanation: 'The Earth makes one full rotation about every 24 hours. The side facing the Sun has daytime, while the side facing away has night-time.'
  },
  s29: {
    topic: 'The Moon & Reflected Sunlight',
    svg: () => svgMoonReflection('en'),
    prompt: 'We see a bright Moon in the night sky. Does the Moon give off its own light?',
    options: [
      'No, it only reflects light from the Sun',
      'Yes, its surface is a giant ball of fire',
      'Yes, it is filled with electric lamps',
      'No, it reflects street lamps from Earth'
    ],
    answer: 'No, it only reflects light from the Sun',
    explanation: 'The Moon does not produce its own light. The moonlight we see is actually sunlight reflected off the Moon’s surface!'
  },
  s30: {
    topic: 'Solar Energy & Clean Power',
    svg: () => svgSolarPanel('en'),
    prompt: 'Solar panels on rooftops convert sunlight into electrical energy. What type of energy is solar energy?',
    options: [
      'Clean renewable energy',
      'Non-renewable fossil fuel',
      'Energy that produces thick black smoke',
      'Energy that runs out after one use'
    ],
    answer: 'Clean renewable energy',
    explanation: 'Solar energy is naturally replenished and generates electricity without releasing exhaust gases, making it a clean renewable energy source!'
  }
};

export function getLocalizedChallenges(lang = getLang()) {
  if (lang !== 'en') return CHALLENGES;
  return CHALLENGES.map((c) => {
    const en = CHALLENGES_EN_MAP[c.id];
    if (!en) return c;
    return { ...c, ...en };
  });
}
