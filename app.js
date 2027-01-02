import {
  playSfx,
  setSfxEnabled,
  isSfxEnabled,
  speakText
} from './audio-engine.js';
import {
  getLang,
  setLang,
  UI_TEXT,
  t
} from './i18n.js';
import {
  getLocalizedStages,
  getLocalizedChallenges,
  getLocalizedLabMaterials,
  renderWaterStateSvg,
  renderCircuitSvg
} from './stages-data.js';
import { getLocalizedDailyBank } from './daily-bank-en.js';

const STORAGE = {
  stars: 'p3_sci_stars',
  streak: 'p3_sci_streak',
  badges: 'p3_sci_badges',
  stageScores: 'p3_sci_stage_scores',
  wrongIds: 'p3_sci_wrong_ids',
  dailyDates: 'p3_sci_daily_dates',
  seenIds: 'p3_sci_seen_ids'
};

const DAILY_COUNT = 30;

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const state = {
  view: 'map',
  mode: 'stage', // 'stage' | 'daily' | 'wrong'
  stars: Number(localStorage.getItem(STORAGE.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE.streak) || 0),
  badges: JSON.parse(localStorage.getItem(STORAGE.badges) || '[]'),
  stageScores: JSON.parse(localStorage.getItem(STORAGE.stageScores) || '{}'),
  wrongIds: JSON.parse(localStorage.getItem(STORAGE.wrongIds) || '[]'),
  dailyDates: JSON.parse(localStorage.getItem(STORAGE.dailyDates) || '[]'),
  seenIds: JSON.parse(localStorage.getItem(STORAGE.seenIds) || '[]'),
  activeStage: null, // stage object or null (daily / wrong review)
  list: [],
  idx: 0,
  answered: false,
  sessionCorrect: 0,
  lastNewBadgeId: null,
  // per-challenge interactive states
  selectedChoiceIdx: null,
  sliderTemp: 25,
  circuitBattery: false,
  circuitSwitch: false,
  circuitMaterialId: 'copper',
  sortSelectedItem: null,
  sortPlacements: {},
  orderInput: []
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  badgeCount: document.getElementById('badgeCount'),
  wrongBadge: document.getElementById('wrongBadge'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),
  langToggle: document.getElementById('langToggle'),
  viewMap: document.getElementById('view-map'),
  viewPlay: document.getElementById('view-play'),
  viewLab: document.getElementById('view-lab'),
  viewBadges: document.getElementById('view-badges'),
  dailyBanner: document.getElementById('dailyBanner'),
  stagesGrid: document.getElementById('stagesGrid'),
  arenaCard: document.getElementById('arenaCard'),
  badgesGrid: document.getElementById('badgesGrid')
};

let refreshWaterLabFn = null;
let refreshCircuitLabFn = null;

function saveState() {
  localStorage.setItem(STORAGE.stars, String(state.stars));
  localStorage.setItem(STORAGE.streak, String(state.streak));
  localStorage.setItem(STORAGE.badges, JSON.stringify(state.badges));
  localStorage.setItem(STORAGE.stageScores, JSON.stringify(state.stageScores));
  localStorage.setItem(STORAGE.wrongIds, JSON.stringify(state.wrongIds));
  localStorage.setItem(STORAGE.dailyDates, JSON.stringify(state.dailyDates));
  localStorage.setItem(STORAGE.seenIds, JSON.stringify(state.seenIds));
  renderHUD();
}

function renderHUD() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.badgeCount.textContent = state.badges.length;
  el.wrongBadge.textContent = state.wrongIds.length;
}

function applyStaticI18n() {
  const dict = UI_TEXT[getLang()] || UI_TEXT.zh;
  const setText = (id, text) => {
    const node = document.getElementById(id);
    if (node) node.textContent = text;
  };
  const setTitle = (id, text) => {
    const node = document.getElementById(id);
    if (node) node.title = text;
  };

  setText('brandTitle', dict.brandTitle);
  setText('brandSub', dict.brandSub);
  setTitle('starPill', dict.starTitle);
  setTitle('streakPill', dict.streakTitle);
  setText('streakLabel', dict.streakLabel);
  setTitle('badgePill', dict.badgeTitle);
  el.sfxToggleBtn.textContent = isSfxEnabled() ? dict.sfxOn : dict.sfxOff;

  const mainNav = document.getElementById('mainNav');
  if (mainNav) mainNav.setAttribute('aria-label', dict.navAria);
  setText('navMapBtn', dict.navMap);
  setText('navDailyBtn', dict.navDaily);
  setText('navLabBtn', dict.navLab);
  setText('navBadgesBtn', dict.navBadges);
  setText('navWrongText', dict.navWrong);

  setText('mapHeroTitle', dict.mapHeroTitle);
  setText('mapHeroDesc', dict.mapHeroDesc);

  setText('labWaterTitle', dict.labWaterTitle);
  setText('labWaterDesc', dict.labWaterDesc);
  setText('labPresetIce', dict.labPresetIce);
  setText('labPresetRoom', dict.labPresetRoom);
  setText('labPresetSteam', dict.labPresetSteam);
  setText('labCircuitTitle', dict.labCircuitTitle);
  setText('labCircuitDesc', dict.labCircuitDesc);

  setText('badgesHeroTitle', dict.badgesHeroTitle);
  setText('badgesHeroDesc', dict.badgesHeroDesc);

  if (el.langToggle) {
    el.langToggle.querySelectorAll('.lang-opt').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === getLang());
    });
  }
}

function refreshActivePlayListForLang() {
  const stages = getLocalizedStages();
  const challenges = getLocalizedChallenges();
  const dailyBank = getLocalizedDailyBank();
  const allById = new Map([...challenges, ...dailyBank].map((q) => [q.id, q]));

  if (state.activeStage) {
    state.activeStage = stages.find((s) => s.id === state.activeStage.id) || state.activeStage;
  }
  if (state.list.length > 0) {
    state.list = state.list.map((q) => allById.get(q.id) || q);
  }
}

function applyLanguage(lang) {
  setLang(lang);
  applyStaticI18n();
  refreshActivePlayListForLang();

  if (refreshWaterLabFn) refreshWaterLabFn(true);
  if (refreshCircuitLabFn) refreshCircuitLabFn(true);

  if (state.view === 'map') {
    renderMap();
  } else if (state.view === 'badges') {
    renderBadges();
  } else if (state.view === 'play' || state.view === 'daily' || state.view === 'wrong') {
    if (state.mode === 'wrong' && state.list.length === 0) {
      renderWrongEmpty();
    } else if (state.idx >= state.list.length) {
      renderStageComplete(true);
    } else {
      renderChallenge();
    }
  }
}

function switchView(view) {
  state.view = view;
  document.querySelectorAll('.nav-btn[data-view]').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === view);
  });

  el.viewMap.classList.toggle('hidden', view !== 'map');
  el.viewPlay.classList.toggle('hidden', view !== 'play' && view !== 'daily' && view !== 'wrong');
  el.viewLab.classList.toggle('hidden', view !== 'lab');
  el.viewBadges.classList.toggle('hidden', view !== 'badges');

  if (view === 'map') renderMap();
  if (view === 'daily') startDailyChallenge();
  if (view === 'badges') renderBadges();
  if (view === 'wrong') startWrongReview();
}

function renderDailyBanner() {
  if (!el.dailyBanner) return;
  const challenges = getLocalizedChallenges();
  const dailyBank = getLocalizedDailyBank();
  const today = getTodayStr();
  const checkedToday = state.dailyDates.includes(today);
  const totalDays = state.dailyDates.length;
  const seenCount = state.seenIds.filter((id) => dailyBank.some((q) => q.id === id)).length;
  const totalBank = challenges.length + dailyBank.length;

  el.dailyBanner.innerHTML = `
    <div class="daily-banner-card">
      <div class="daily-banner-info">
        <div class="daily-banner-title">${t('dailyBannerTitle', totalBank)}</div>
        <div class="daily-banner-desc">${t('dailyBannerDesc')}</div>
        <div class="daily-status-row">
          <span class="daily-pill ${checkedToday ? 'checked' : 'pending'}">
            ${checkedToday ? t('dailyDone') : t('dailyPending')}
          </span>
          <span class="daily-pill streak">${t('dailyStreak', totalDays)}</span>
          <span class="daily-pill">${t('dailyBankProgress', seenCount, dailyBank.length)}</span>
        </div>
      </div>
      <button class="daily-cta-btn" id="startDailyBannerBtn">${t('dailyCtaStart')}</button>
    </div>
  `;

  document.getElementById('startDailyBannerBtn').addEventListener('click', () => {
    switchView('daily');
  });
}

function renderMap() {
  renderDailyBanner();
  const stages = getLocalizedStages();
  const challenges = getLocalizedChallenges();

  el.stagesGrid.innerHTML = stages.map((st) => {
    const best = state.stageScores[st.id] || 0;
    const total = challenges.filter((c) => c.stageId === st.id).length;
    const starsEarned = best >= total ? 3 : best >= 5 ? 2 : best >= 3 ? 1 : 0;
    const starStr = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    const hasBadge = state.badges.includes(st.id);

    return `
      <div class="stage-card" style="background:${st.bg}" data-stage="${st.id}">
        <div class="stage-top">
          <div class="stage-icon">${st.icon}</div>
          <div>
            <div class="stage-num" style="color:${st.color}">${t('stageNum', st.num, hasBadge)}</div>
            <div class="stage-title">${st.title}</div>
            <div class="stage-sub">${st.subtitle}</div>
          </div>
        </div>
        <div class="stage-footer">
          <div class="stage-stars" title="${t('stageBestTitle', best, total)}">${starStr}</div>
          <span class="play-pill">${t('stageStartBtn')}</span>
        </div>
      </div>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => startStage(card.dataset.stage));
  });
}

function renderBadges() {
  const stages = getLocalizedStages();
  el.badgesGrid.innerHTML = stages.map((st) => {
    const unlocked = state.badges.includes(st.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${st.icon}</div>
        <div style="font-weight:900;font-size:1.05rem;">${st.badgeName}</div>
        <div style="font-size:0.84rem;color:#475569;margin-top:4px;">
          ${unlocked ? t('badgeUnlocked') : t('badgeLocked', st.title)}
        </div>
      </div>
    `;
  }).join('');
}

function startStage(stageId) {
  const stages = getLocalizedStages();
  const challenges = getLocalizedChallenges();
  state.mode = 'stage';
  state.activeStage = stages.find((s) => s.id === stageId);
  state.list = challenges.filter((c) => c.stageId === stageId);
  state.idx = 0;
  state.sessionCorrect = 0;
  state.lastNewBadgeId = null;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewLab.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function startDailyChallenge() {
  const dailyBank = getLocalizedDailyBank();
  state.mode = 'daily';
  state.activeStage = null;
  state.lastNewBadgeId = null;

  // 1. Prioritize wrong IDs in DAILY_BANK
  const wrongPool = shuffleArray(dailyBank.filter((q) => state.wrongIds.includes(q.id)));
  const wrongIdSet = new Set(wrongPool.map((q) => q.id));

  // 2. Prioritize unseen IDs in DAILY_BANK (auto-reset cycle when all 150 seen)
  let unseenPool = dailyBank.filter((q) => !wrongIdSet.has(q.id) && !state.seenIds.includes(q.id));
  if (unseenPool.length === 0) {
    state.seenIds = [];
    saveState();
    unseenPool = dailyBank.filter((q) => !wrongIdSet.has(q.id));
  }
  unseenPool = shuffleArray(unseenPool);

  // 3. Fallback to already-seen items if wrong + unseen < 30
  const picked = [...wrongPool, ...unseenPool].slice(0, DAILY_COUNT);
  if (picked.length < DAILY_COUNT) {
    const pickedIds = new Set(picked.map((q) => q.id));
    const restPool = shuffleArray(dailyBank.filter((q) => !pickedIds.has(q.id)));
    picked.push(...restPool.slice(0, DAILY_COUNT - picked.length));
  }

  state.list = shuffleArray(picked);
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewLab.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function renderWrongEmpty() {
  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:30px 10px;">
      <div style="font-size:3.2rem">🎉</div>
      <h2 style="margin:10px 0">${t('wrongEmptyTitle')}</h2>
      <p style="color:#475569;margin-bottom:18px;">${t('wrongEmptyDesc')}</p>
      <button class="btn-primary" id="emptyBackBtn">${t('wrongEmptyBack')}</button>
    </div>
  `;
  document.getElementById('emptyBackBtn').addEventListener('click', () => switchView('map'));
}

function startWrongReview() {
  const challenges = getLocalizedChallenges();
  const dailyBank = getLocalizedDailyBank();
  state.mode = 'wrong';
  state.activeStage = null;
  state.lastNewBadgeId = null;
  const allQuestions = [...challenges, ...dailyBank];
  state.list = allQuestions.filter((c) => state.wrongIds.includes(c.id));
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewLab.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');

  if (state.list.length === 0) {
    renderWrongEmpty();
    return;
  }
  renderChallenge();
}

function resetPerChallengeState(c) {
  state.answered = false;
  state.selectedChoiceIdx = null;
  state.sliderTemp = c.initialTemp !== undefined ? c.initialTemp : 25;
  state.circuitBattery = Boolean(c.initialBattery);
  state.circuitSwitch = Boolean(c.initialSwitch);
  state.circuitMaterialId = c.initialMaterialId || 'copper';
  state.sortSelectedItem = null;
  state.sortPlacements = {};
  state.orderInput = [];
}

function getWaterStateBadgeHtml(temp) {
  if (temp <= 0) return `<span class="state-badge state-ice">${t('waterBadgeIce')}</span>`;
  if (temp >= 100) return `<span class="state-badge state-steam">${t('waterBadgeSteam')}</span>`;
  return `<span class="state-badge state-water">${t('waterBadgeLiquid')}</span>`;
}

function renderChallenge() {
  if (state.idx >= state.list.length) {
    renderStageComplete(false);
    return;
  }

  const c = state.list[state.idx];
  const lang = getLang();
  const labMaterials = getLocalizedLabMaterials(lang);
  resetPerChallengeState(c);
  const total = state.list.length;
  const pct = Math.round((state.idx / total) * 100);
  const stageLabel =
    state.mode === 'daily'
      ? t('stageDailyLabel')
      : state.activeStage
        ? `${state.activeStage.icon} ${state.activeStage.title}`
        : t('stageWrongLabel');
  const counterLabel =
    state.mode === 'stage'
      ? t('levelCounterStage', state.idx + 1, total)
      : t('levelCounterQuestion', state.idx + 1, total);
  const nextLabel =
    state.idx + 1 < total
      ? state.mode === 'stage'
        ? t('nextStage')
        : t('nextQuestion')
      : state.mode === 'daily'
        ? t('finishDaily')
        : t('viewReward');
  const submitLabel = state.mode === 'daily' ? t('submitDaily') : t('submitStage');

  let interactiveHtml = '';
  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${c.options
          .map(
            (opt, i) => `
          <button class="opt-btn" data-idx="${i}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (c.type === 'temp_slider') {
    interactiveHtml = `
      <div class="sim-stage" id="gameWaterVisual">${renderWaterStateSvg(state.sliderTemp, lang)}</div>
      <div style="text-align:center;margin-bottom:10px;" id="gameWaterBadge">
        ${getWaterStateBadgeHtml(state.sliderTemp)}
      </div>
      <div class="slider-control">
        <div class="slider-header">
          <span>❄️ -20°C</span>
          <span class="temp-readout" id="gameTempValue">${state.sliderTemp}°C</span>
          <span>🔥 120°C</span>
        </div>
        <input type="range" id="gameTempSlider" class="temp-slider" min="-20" max="120" value="${state.sliderTemp}" />
      </div>
    `;
  } else if (c.type === 'circuit_builder') {
    const mats = labMaterials.filter((m) => c.allowedMaterials.includes(m.id));
    const currentMat = labMaterials.find((m) => m.id === state.circuitMaterialId);
    const isLit = state.circuitBattery && state.circuitSwitch && Boolean(currentMat?.isConductor);
    interactiveHtml = `
      <div class="circuit-controls">
        <button class="btn-secondary ${state.circuitBattery ? 'toggle-pill-on' : ''}" id="gameBatteryBtn">
          ${state.circuitBattery ? t('batteryInstalled') : t('batteryMissing')}
        </button>
        <button class="btn-secondary ${state.circuitSwitch ? 'toggle-pill-on' : ''}" id="gameSwitchBtn">
          ${state.circuitSwitch ? t('switchClosed') : t('switchOpen')}
        </button>
      </div>
      <div class="material-pills" id="gameMaterialPills">
        ${mats
          .map(
            (m) => `
          <button class="mat-btn ${m.id === state.circuitMaterialId ? 'active' : ''}" data-mat="${m.id}">
            ${m.emoji} ${m.label}
          </button>
        `
          )
          .join('')}
      </div>
      <div class="sim-stage" id="gameCircuitVisual">
        ${renderCircuitSvg({
          hasBattery: state.circuitBattery,
          switchClosed: state.circuitSwitch,
          material: currentMat,
          isLit,
          lang
        })}
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    interactiveHtml = `
      <p style="font-size:0.9rem;color:#475569;text-align:center;margin-bottom:10px;">
        ${t('sortHint')}
      </p>
      <div class="sort-items" id="sortItems">
        ${c.items
          .map(
            (it) => `
          <button class="sort-chip" data-item="${it.id}">
            <span>${it.emoji}</span><span>${it.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="bins-grid" id="binsGrid">
        ${c.bins
          .map(
            (b) => `
          <div class="bin-box" data-bin="${b.id}">
            <div class="bin-title">${b.label}</div>
            <div class="bin-contents" id="bin-content-${b.id}"></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetSortBtn">${t('resetSortBtn')}</button>
      </div>
    `;
  } else if (c.type === 'order_sequence') {
    const slotsHtml = c.targetOrder
      .map(
        (_, i) =>
          `<div class="seq-slot" id="order-slot-${i}">${t('orderStep', i + 1)}</div>${
            i < c.targetOrder.length - 1 ? '<span class="seq-arrow">→</span>' : ''
          }`
      )
      .join('');
    interactiveHtml = `
      <div class="seq-slots" id="orderSlots">${slotsHtml}</div>
      <div class="order-choices" id="orderChoices">
        ${c.items
          .map(
            (it) => `
          <button class="order-card" data-id="${it.id}">${it.label}</button>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetOrderBtn">${t('resetOrderBtn')}</button>
      </div>
    `;
  }

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">${t('backToMap')}</button>
      <span style="font-weight:900;color:#047857">${stageLabel} · ${c.topic}</span>
      <span style="font-weight:800;color:#475569">${counterLabel}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${c.prompt}</div>
      <button class="tts-btn" id="ttsPromptBtn" title="${t('ttsTitle')}">${t('ttsBtn')}</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      <button class="btn-primary" id="submitBtn">${submitLabel}</button>
      <button class="btn-primary hidden" id="nextBtn">${nextLabel}</button>
    </div>

    <div id="feedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => speakText(c.prompt, getLang()));
  document.getElementById('submitBtn').addEventListener('click', () => handleSubmit(c));
  document.getElementById('nextBtn').addEventListener('click', () => {
    state.idx += 1;
    renderChallenge();
  });

  bindChallengeEvents(c);
}

function bindChallengeEvents(c) {
  if (c.type === 'choice') {
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        playSfx('click');
        state.selectedChoiceIdx = Number(btn.dataset.idx);
        document.querySelectorAll('.opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else if (c.type === 'temp_slider') {
    const slider = document.getElementById('gameTempSlider');
    const valEl = document.getElementById('gameTempValue');
    const visEl = document.getElementById('gameWaterVisual');
    const badgeEl = document.getElementById('gameWaterBadge');
    let lastZone = state.sliderTemp <= 0 ? 'ice' : state.sliderTemp >= 100 ? 'steam' : 'water';

    slider.addEventListener('input', () => {
      if (state.answered) {
        slider.value = state.sliderTemp;
        return;
      }
      const tVal = Number(slider.value);
      state.sliderTemp = tVal;
      valEl.textContent = `${tVal}°C`;
      visEl.innerHTML = renderWaterStateSvg(tVal, getLang());
      badgeEl.innerHTML = getWaterStateBadgeHtml(tVal);

      const zone = tVal <= 0 ? 'ice' : tVal >= 100 ? 'steam' : 'water';
      if (zone !== lastZone) {
        if (zone === 'ice') playSfx('freeze');
        else if (zone === 'steam') playSfx('bubble');
        else playSfx('click');
        lastZone = zone;
      }
    });
  } else if (c.type === 'circuit_builder') {
    const refreshCircuit = () => {
      const lang = getLang();
      const labMaterials = getLocalizedLabMaterials(lang);
      const mat = labMaterials.find((m) => m.id === state.circuitMaterialId);
      const isLit = state.circuitBattery && state.circuitSwitch && Boolean(mat?.isConductor);
      document.getElementById('gameCircuitVisual').innerHTML = renderCircuitSvg({
        hasBattery: state.circuitBattery,
        switchClosed: state.circuitSwitch,
        material: mat,
        isLit,
        lang
      });
      const batBtn = document.getElementById('gameBatteryBtn');
      batBtn.textContent = state.circuitBattery ? t('batteryInstalled') : t('batteryMissing');
      batBtn.classList.toggle('toggle-pill-on', state.circuitBattery);

      const swBtn = document.getElementById('gameSwitchBtn');
      swBtn.textContent = state.circuitSwitch ? t('switchClosed') : t('switchOpen');
      swBtn.classList.toggle('toggle-pill-on', state.circuitSwitch);

      document.querySelectorAll('#gameMaterialPills .mat-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.mat === state.circuitMaterialId);
      });
      playSfx(isLit ? 'bulb' : 'switch');
    };

    document.getElementById('gameBatteryBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.circuitBattery = !state.circuitBattery;
      refreshCircuit();
    });
    document.getElementById('gameSwitchBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.circuitSwitch = !state.circuitSwitch;
      refreshCircuit();
    });
    document.querySelectorAll('#gameMaterialPills .mat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        state.circuitMaterialId = btn.dataset.mat;
        refreshCircuit();
      });
    });
  } else if (c.type === 'sort_bins') {
    const renderBins = () => {
      c.bins.forEach((b) => {
        const box = document.getElementById(`bin-content-${b.id}`);
        const placed = c.items.filter((it) => state.sortPlacements[it.id] === b.id);
        box.innerHTML = placed.map((it) => `<span class="bin-pill">${it.emoji} ${it.label}</span>`).join('');
      });
      document.querySelectorAll('.sort-chip').forEach((ch) => {
        const id = ch.dataset.item;
        ch.classList.toggle('active', state.sortSelectedItem === id);
        ch.classList.toggle('placed', Boolean(state.sortPlacements[id]));
      });
    };
    document.querySelectorAll('.sort-chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        if (state.answered) return;
        playSfx('click');
        state.sortSelectedItem = ch.dataset.item;
        renderBins();
      });
    });
    document.querySelectorAll('.bin-box').forEach((bin) => {
      bin.addEventListener('click', () => {
        if (state.answered || !state.sortSelectedItem) return;
        state.sortPlacements[state.sortSelectedItem] = bin.dataset.bin;
        state.sortSelectedItem = null;
        playSfx('bubble');
        renderBins();
      });
    });
    document.getElementById('resetSortBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.sortPlacements = {};
      state.sortSelectedItem = null;
      renderBins();
    });
  } else if (c.type === 'order_sequence') {
    const refreshOrder = () => {
      c.targetOrder.forEach((_, i) => {
        const slot = document.getElementById(`order-slot-${i}`);
        const itemId = state.orderInput[i];
        const found = c.items.find((x) => x.id === itemId);
        if (found) {
          slot.textContent = found.label;
          slot.classList.add('filled');
        } else {
          slot.textContent = t('orderStep', i + 1);
          slot.classList.remove('filled');
        }
      });
      document.querySelectorAll('#orderChoices .order-card').forEach((btn) => {
        btn.disabled = state.orderInput.includes(btn.dataset.id);
      });
    };
    document.querySelectorAll('#orderChoices .order-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered || state.orderInput.length >= c.targetOrder.length) return;
        playSfx('click');
        state.orderInput.push(btn.dataset.id);
        refreshOrder();
      });
    });
    document.getElementById('resetOrderBtn').addEventListener('click', () => {
      if (state.answered) return;
      state.orderInput = [];
      refreshOrder();
    });
  }
}

function handleSubmit(c) {
  if (state.answered) return;
  let isCorrect = false;
  const labMaterials = getLocalizedLabMaterials();
  const dailyBank = getLocalizedDailyBank();

  if (c.type === 'choice') {
    if (state.selectedChoiceIdx === null) return alert(t('alertPickOption'));
    const chosenVal = c.options[state.selectedChoiceIdx];
    isCorrect = chosenVal === c.answer;
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.disabled = true;
      const val = c.options[Number(btn.dataset.idx)];
      if (val === c.answer) btn.classList.add('correct');
      else if (Number(btn.dataset.idx) === state.selectedChoiceIdx && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'temp_slider') {
    isCorrect = state.sliderTemp >= c.targetMin && state.sliderTemp <= c.targetMax;
  } else if (c.type === 'circuit_builder') {
    const mat = labMaterials.find((m) => m.id === state.circuitMaterialId);
    isCorrect = state.circuitBattery && state.circuitSwitch && Boolean(mat?.isConductor);
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortPlacements).length < c.items.length) {
      return alert(t('alertSortAll', c.items.length));
    }
    isCorrect = c.items.every((it) => state.sortPlacements[it.id] === it.bin);
  } else if (c.type === 'order_sequence') {
    if (state.orderInput.length < c.targetOrder.length) {
      return alert(t('alertOrderIncomplete', c.targetOrder.length));
    }
    isCorrect = c.targetOrder.every((id, i) => state.orderInput[i] === id);
  }

  state.answered = true;
  if (dailyBank.some((q) => q.id === c.id) && !state.seenIds.includes(c.id)) {
    state.seenIds.push(c.id);
  }
  if (isCorrect) {
    state.sessionCorrect += 1;
    state.stars += 1;
    state.streak += 1;
    if (!state.activeStage) {
      state.wrongIds = state.wrongIds.filter((id) => id !== c.id);
    }
    playSfx('correct');
  } else {
    state.streak = 0;
    if (!state.wrongIds.includes(c.id)) state.wrongIds.push(c.id);
    playSfx('wrong');
  }
  saveState();

  const fb = document.getElementById('feedbackBox');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  const okText = state.mode === 'daily' ? t('feedbackDailyOk') : t('feedbackStageOk');
  const noText = t('feedbackWrong');
  fb.innerHTML = `
    <div style="font-size:1.1rem;margin-bottom:6px;">
      ${isCorrect ? okText : noText}
    </div>
    <div>${c.explanation}</div>
  `;

  document.getElementById('submitBtn').classList.add('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');
}

function renderStageComplete(isLangRefresh = false) {
  const dailyBank = getLocalizedDailyBank();
  const total = state.list.length;
  const ok = state.sessionCorrect;
  const pct = total > 0 ? Math.round((ok / total) * 100) : 0;
  let newBadgeMsg = '';

  if (state.mode === 'daily') {
    const today = getTodayStr();
    if (!isLangRefresh) {
      if (!state.dailyDates.includes(today)) {
        state.dailyDates.push(today);
      }
      saveState();
      playSfx('win');
    }

    const totalDays = state.dailyDates.length;
    const seenCount = state.seenIds.filter((id) => dailyBank.some((q) => q.id === id)).length;
    const cheerMsg =
      pct >= 90
        ? t('dailyCheerHigh')
        : pct >= 70
          ? t('dailyCheerMid')
          : t('dailyCheerLow');

    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:24px 10px;">
        <div style="font-size:3.6rem">${pct >= 80 ? '🏆' : '🎉'}</div>
        <h2 style="font-size:1.65rem;margin:8px 0;color:#065f46;">${t('dailyCompleteTitle')}</h2>
        <div style="font-size:2.6rem;font-weight:900;color:#059669;margin:8px 0;">
          ${ok} / ${total} <span style="font-size:1.2rem;color:#0284c7;">(${pct}%)</span>
        </div>
        <div class="daily-checkin-badges">
          <span class="daily-pill checked">${t('dailyCheckedDate', today)}</span>
          <span class="daily-pill streak">${t('dailyStreakDays', totalDays)}</span>
          <span class="daily-pill">${t('dailyProgressCount', seenCount, dailyBank.length)}</span>
        </div>
        <p style="color:#475569;margin-bottom:20px;font-weight:700;">${cheerMsg}</p>
        <div class="action-row">
          <button class="btn-primary" id="doneMapBtn">${t('doneMapBtn')}</button>
          <button class="btn-secondary" id="replayDailyBtn">${t('replayDailyBtn')}</button>
          ${
            state.wrongIds.length > 0
              ? `<button class="btn-secondary" id="goWrongBtn">${t('goWrongBtn', state.wrongIds.length)}</button>`
              : ''
          }
        </div>
      </div>
    `;

    document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
    document.getElementById('replayDailyBtn').addEventListener('click', () => startDailyChallenge());
    const wrongBtn = document.getElementById('goWrongBtn');
    if (wrongBtn) wrongBtn.addEventListener('click', () => switchView('wrong'));
    return;
  }

  if (state.activeStage) {
    if (!isLangRefresh) {
      const prev = state.stageScores[state.activeStage.id] || 0;
      if (ok > prev) state.stageScores[state.activeStage.id] = ok;
      if (ok >= 5 && !state.badges.includes(state.activeStage.id)) {
        state.badges.push(state.activeStage.id);
        state.lastNewBadgeId = state.activeStage.id;
      }
      saveState();
      playSfx('win');
    }
    if (state.lastNewBadgeId === state.activeStage.id) {
      newBadgeMsg = `<div style="margin:12px 0;padding:12px;background:#fef3c7;border-radius:14px;font-weight:900;color:#92400e;">${t('newBadgeUnlocked', state.activeStage.badgeName)}</div>`;
    }
  } else if (!isLangRefresh) {
    playSfx('win');
  }

  const doneTitle = state.activeStage ? state.activeStage.title : t('wrongReviewTitle');

  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="font-size:3.5rem">${ok >= 5 ? '🏆' : '🌟'}</div>
      <h2 style="font-size:1.6rem;margin:8px 0;">${t('stageCompleteTitle', doneTitle)}</h2>
      <div style="font-size:2.6rem;font-weight:900;color:#059669;margin:8px 0;">${ok} / ${total}</div>
      ${newBadgeMsg}
      <p style="color:#475569;margin-bottom:20px;">
        ${ok >= 5 ? t('stageCompleteGreat') : t('stageCompleteTryAgain')}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="doneMapBtn">${t('doneMapBtn')}</button>
        <button class="btn-secondary" id="replayStageBtn">${t('replayStageBtn')}</button>
      </div>
    </div>
  `;

  document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('replayStageBtn').addEventListener('click', () => {
    if (state.activeStage) startStage(state.activeStage.id);
    else startWrongReview();
  });
}

// ================= 自由科學實驗室 =================
function initWaterLab() {
  const slider = document.getElementById('labTempSlider');
  const valEl = document.getElementById('labTempValue');
  const visEl = document.getElementById('labWaterVisual');
  const infoEl = document.getElementById('labWaterInfo');
  let currentTemp = 25;
  let lastZone = 'water';

  const updateWaterLab = (temp, silent = false) => {
    currentTemp = temp;
    slider.value = temp;
    valEl.textContent = `${temp}°C`;
    visEl.innerHTML = renderWaterStateSvg(temp, getLang());

    let zone = 'water';
    if (temp <= 0) {
      zone = 'ice';
      infoEl.innerHTML = `
        ${getWaterStateBadgeHtml(temp)}
        <p style="margin-top:8px;">${t('labWaterInfoIce')}</p>
      `;
    } else if (temp >= 100) {
      zone = 'steam';
      infoEl.innerHTML = `
        ${getWaterStateBadgeHtml(temp)}
        <p style="margin-top:8px;">${t('labWaterInfoSteam')}</p>
      `;
    } else {
      infoEl.innerHTML = `
        ${getWaterStateBadgeHtml(temp)}
        <p style="margin-top:8px;">${t('labWaterInfoLiquid')}</p>
      `;
    }

    if (!silent && zone !== lastZone) {
      if (zone === 'ice') playSfx('freeze');
      else if (zone === 'steam') playSfx('bubble');
      else playSfx('click');
    }
    lastZone = zone;
  };

  slider.addEventListener('input', () => updateWaterLab(Number(slider.value)));
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => updateWaterLab(Number(btn.dataset.temp)));
  });

  refreshWaterLabFn = (silent = true) => updateWaterLab(currentTemp, silent);
  updateWaterLab(25, true);
}

function initCircuitLab() {
  const labCircuit = {
    hasBattery: true,
    switchClosed: true,
    materialId: 'copper'
  };

  const batBtn = document.getElementById('labBatteryBtn');
  const swBtn = document.getElementById('labSwitchBtn');
  const pillsWrap = document.getElementById('labMaterialPills');
  const visEl = document.getElementById('labCircuitVisual');
  const infoEl = document.getElementById('labCircuitInfo');

  const renderMaterialPills = () => {
    const mats = getLocalizedLabMaterials();
    pillsWrap.innerHTML = mats
      .map(
        (m) =>
          `<button class="mat-btn ${m.id === labCircuit.materialId ? 'active' : ''}" data-mat="${m.id}">${m.emoji} ${m.label}</button>`
      )
      .join('');
    pillsWrap.querySelectorAll('.mat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        labCircuit.materialId = btn.dataset.mat;
        updateCircuitLab(false);
      });
    });
  };

  const updateCircuitLab = (silent = false) => {
    const lang = getLang();
    const mats = getLocalizedLabMaterials(lang);
    const mat = mats.find((m) => m.id === labCircuit.materialId);
    const isLit = labCircuit.hasBattery && labCircuit.switchClosed && Boolean(mat?.isConductor);

    batBtn.textContent = labCircuit.hasBattery ? t('batteryInstalled') : t('batteryRemoved');
    batBtn.classList.toggle('toggle-pill-on', labCircuit.hasBattery);
    swBtn.textContent = labCircuit.switchClosed ? t('switchClosed') : t('switchOpen');
    swBtn.classList.toggle('toggle-pill-on', labCircuit.switchClosed);

    renderMaterialPills();

    visEl.innerHTML = renderCircuitSvg({
      hasBattery: labCircuit.hasBattery,
      switchClosed: labCircuit.switchClosed,
      material: mat,
      isLit,
      lang
    });

    if (isLit) {
      infoEl.innerHTML = t('labCircuitLit', mat.label);
    } else if (!labCircuit.hasBattery) {
      infoEl.innerHTML = t('labCircuitNoBattery');
    } else if (!labCircuit.switchClosed) {
      infoEl.innerHTML = t('labCircuitSwitchOpen');
    } else {
      infoEl.innerHTML = t('labCircuitInsulator', mat.label);
    }

    if (!silent) playSfx(isLit ? 'bulb' : 'switch');
  };

  batBtn.addEventListener('click', () => {
    labCircuit.hasBattery = !labCircuit.hasBattery;
    updateCircuitLab(false);
  });
  swBtn.addEventListener('click', () => {
    labCircuit.switchClosed = !labCircuit.switchClosed;
    updateCircuitLab(false);
  });

  refreshCircuitLabFn = (silent = true) => updateCircuitLab(silent);
  updateCircuitLab(true);
}

// ================= 初始化 =================
document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

el.sfxToggleBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  el.sfxToggleBtn.textContent = next ? t('sfxOn') : t('sfxOff');
});

if (el.langToggle) {
  el.langToggle.querySelectorAll('.lang-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.lang;
      if (targetLang !== getLang()) {
        playSfx('click');
        applyLanguage(targetLang);
      }
    });
  });
}

// Apply initial language (honoring ?lang=en / ?lang=zh or localStorage)
setLang(getLang());
applyStaticI18n();
renderHUD();
renderMap();
initWaterLab();
initCircuitLab();
