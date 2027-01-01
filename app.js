import {
  playSfx,
  setSfxEnabled,
  isSfxEnabled,
  speakCantonese
} from './audio-engine.js';
import {
  STAGES,
  CHALLENGES,
  LAB_MATERIALS,
  renderWaterStateSvg,
  renderCircuitSvg
} from './stages-data.js';
import { DAILY_BANK } from './daily-bank.js';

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
  // per-challenge interactive states
  selectedChoice: null,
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
  viewMap: document.getElementById('view-map'),
  viewPlay: document.getElementById('view-play'),
  viewLab: document.getElementById('view-lab'),
  viewBadges: document.getElementById('view-badges'),
  dailyBanner: document.getElementById('dailyBanner'),
  stagesGrid: document.getElementById('stagesGrid'),
  arenaCard: document.getElementById('arenaCard'),
  badgesGrid: document.getElementById('badgesGrid')
};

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
  const today = getTodayStr();
  const checkedToday = state.dailyDates.includes(today);
  const totalDays = state.dailyDates.length;
  const seenCount = state.seenIds.filter((id) => DAILY_BANK.some((q) => q.id === id)).length;
  const totalBank = CHALLENGES.length + DAILY_BANK.length;

  el.dailyBanner.innerHTML = `
    <div class="daily-banner-card">
      <div class="daily-banner-info">
        <div class="daily-banner-title">📅 每日 30 題科學挑戰（共 ${totalBank} 題大題庫）</div>
        <div class="daily-banner-desc">
          智能優先重溫錯題＋每日不重複新題（150 題每日題庫可連刷 5 天不重複），完成即打卡！
        </div>
        <div class="daily-status-row">
          <span class="daily-pill ${checkedToday ? 'checked' : 'pending'}">
            ${checkedToday ? '✅ 今日已打卡' : '📅 今日未打卡'}
          </span>
          <span class="daily-pill streak">🔥 累積打卡 ${totalDays} 天</span>
          <span class="daily-pill">📚 每日題庫進度 ${seenCount} / ${DAILY_BANK.length} 題</span>
        </div>
      </div>
      <button class="daily-cta-btn" id="startDailyBannerBtn">📅 開始今日 30 題挑戰 →</button>
    </div>
  `;

  document.getElementById('startDailyBannerBtn').addEventListener('click', () => {
    switchView('daily');
  });
}

function renderMap() {
  renderDailyBanner();

  el.stagesGrid.innerHTML = STAGES.map((st) => {
    const best = state.stageScores[st.id] || 0;
    const total = CHALLENGES.filter((c) => c.stageId === st.id).length;
    const starsEarned = best >= total ? 3 : best >= 5 ? 2 : best >= 3 ? 1 : 0;
    const starStr = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    const hasBadge = state.badges.includes(st.id);

    return `
      <div class="stage-card" style="background:${st.bg}" data-stage="${st.id}">
        <div class="stage-top">
          <div class="stage-icon">${st.icon}</div>
          <div>
            <div class="stage-num" style="color:${st.color}">第 ${st.num} 島 ${hasBadge ? '・🏅已獲徽章' : ''}</div>
            <div class="stage-title">${st.title}</div>
            <div class="stage-sub">${st.subtitle}</div>
          </div>
        </div>
        <div class="stage-footer">
          <div class="stage-stars" title="最高紀錄 ${best}/${total}">${starStr}</div>
          <span class="play-pill">開始實驗 →</span>
        </div>
      </div>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => startStage(card.dataset.stage));
  });
}

function renderBadges() {
  el.badgesGrid.innerHTML = STAGES.map((st) => {
    const unlocked = state.badges.includes(st.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${st.icon}</div>
        <div style="font-weight:900;font-size:1.05rem;">${st.badgeName}</div>
        <div style="font-size:0.84rem;color:#475569;margin-top:4px;">
          ${unlocked ? '✅ 已解鎖！科學小博士！' : `於「${st.title}」答對 5 題解鎖`}
        </div>
      </div>
    `;
  }).join('');
}

function startStage(stageId) {
  state.mode = 'stage';
  state.activeStage = STAGES.find((s) => s.id === stageId);
  state.list = CHALLENGES.filter((c) => c.stageId === stageId);
  state.idx = 0;
  state.sessionCorrect = 0;
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewLab.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
  renderChallenge();
}

function startDailyChallenge() {
  state.mode = 'daily';
  state.activeStage = null;

  // 1. Prioritize wrong IDs in DAILY_BANK
  const wrongPool = shuffleArray(DAILY_BANK.filter((q) => state.wrongIds.includes(q.id)));
  const wrongIdSet = new Set(wrongPool.map((q) => q.id));

  // 2. Prioritize unseen IDs in DAILY_BANK (auto-reset cycle when all 150 seen)
  let unseenPool = DAILY_BANK.filter((q) => !wrongIdSet.has(q.id) && !state.seenIds.includes(q.id));
  if (unseenPool.length === 0) {
    state.seenIds = [];
    saveState();
    unseenPool = DAILY_BANK.filter((q) => !wrongIdSet.has(q.id));
  }
  unseenPool = shuffleArray(unseenPool);

  // 3. Fallback to already-seen items if wrong + unseen < 30
  const picked = [...wrongPool, ...unseenPool].slice(0, DAILY_COUNT);
  if (picked.length < DAILY_COUNT) {
    const pickedIds = new Set(picked.map((q) => q.id));
    const restPool = shuffleArray(DAILY_BANK.filter((q) => !pickedIds.has(q.id)));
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

function startWrongReview() {
  state.mode = 'wrong';
  state.activeStage = null;
  const allQuestions = [...CHALLENGES, ...DAILY_BANK];
  state.list = allQuestions.filter((c) => state.wrongIds.includes(c.id));
  state.idx = 0;
  state.sessionCorrect = 0;
  el.viewMap.classList.add('hidden');
  el.viewLab.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');

  if (state.list.length === 0) {
    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:30px 10px;">
        <div style="font-size:3.2rem">🎉</div>
        <h2 style="margin:10px 0">錯題本暫時清空！</h2>
        <p style="color:#475569;margin-bottom:18px;">表現非常好，快去其他科學島嶼或每日 30 題繼續挑戰啦！</p>
        <button class="btn-primary" id="emptyBackBtn">返回探險地圖</button>
      </div>
    `;
    document.getElementById('emptyBackBtn').addEventListener('click', () => switchView('map'));
    return;
  }
  renderChallenge();
}

function resetPerChallengeState(c) {
  state.answered = false;
  state.selectedChoice = null;
  state.sliderTemp = c.initialTemp !== undefined ? c.initialTemp : 25;
  state.circuitBattery = Boolean(c.initialBattery);
  state.circuitSwitch = Boolean(c.initialSwitch);
  state.circuitMaterialId = c.initialMaterialId || 'copper';
  state.sortSelectedItem = null;
  state.sortPlacements = {};
  state.orderInput = [];
}

function getWaterStateBadgeHtml(temp) {
  if (temp <= 0) return '<span class="state-badge state-ice">🧊 固態：冰塊</span>';
  if (temp >= 100) return '<span class="state-badge state-steam">💨 氣態：水蒸氣</span>';
  return '<span class="state-badge state-water">💧 液態：液態水</span>';
}

function renderChallenge() {
  if (state.idx >= state.list.length) {
    renderStageComplete();
    return;
  }

  const c = state.list[state.idx];
  resetPerChallengeState(c);
  const total = state.list.length;
  const pct = Math.round((state.idx / total) * 100);
  const stageLabel =
    state.mode === 'daily'
      ? '📅 每日 30 題挑戰'
      : state.activeStage
        ? `${state.activeStage.icon} ${state.activeStage.title}`
        : '📕 錯題重溫';
  const unitLabel = state.mode === 'stage' ? '關' : '題';
  const nextLabel =
    state.idx + 1 < total
      ? state.mode === 'stage'
        ? '下一關 →'
        : '下一題 →'
      : state.mode === 'daily'
        ? '完成今日打卡 🏆'
        : '查看過關獎勵 🏆';
  const submitLabel = state.mode === 'daily' ? '提交答案 ✨' : '檢查實驗結果 ✨';

  let interactiveHtml = '';
  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${c.options
          .map(
            (opt, i) => `
          <button class="opt-btn" data-val="${opt}">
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
      <div class="sim-stage" id="gameWaterVisual">${renderWaterStateSvg(state.sliderTemp)}</div>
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
    const mats = LAB_MATERIALS.filter((m) => c.allowedMaterials.includes(m.id));
    const currentMat = LAB_MATERIALS.find((m) => m.id === state.circuitMaterialId);
    const isLit = state.circuitBattery && state.circuitSwitch && Boolean(currentMat?.isConductor);
    interactiveHtml = `
      <div class="circuit-controls">
        <button class="btn-secondary ${state.circuitBattery ? 'toggle-pill-on' : ''}" id="gameBatteryBtn">
          🔋 電池：${state.circuitBattery ? '已安裝' : '未安裝'}
        </button>
        <button class="btn-secondary ${state.circuitSwitch ? 'toggle-pill-on' : ''}" id="gameSwitchBtn">
          🔘 開關：${state.circuitSwitch ? '閉合（開）' : '斷開（關）'}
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
          isLit
        })}
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    interactiveHtml = `
      <p style="font-size:0.9rem;color:#475569;text-align:center;margin-bottom:10px;">
        玩法：先撳上面一個項目，再撳下面要放入嘅分類箱！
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
        <button class="btn-secondary" id="resetSortBtn">🔄 重新分類</button>
      </div>
    `;
  } else if (c.type === 'order_sequence') {
    const slotsHtml = c.targetOrder
      .map(
        (_, i) =>
          `<div class="seq-slot" id="order-slot-${i}">第 ${i + 1} 步</div>${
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
        <button class="btn-secondary" id="resetOrderBtn">🔄 重新排列</button>
      </div>
    `;
  }

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">← 返回地圖</button>
      <span style="font-weight:900;color:#047857">${stageLabel} ・ ${c.topic}</span>
      <span style="font-weight:800;color:#475569">第 ${state.idx + 1} / ${total} ${unitLabel}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${c.prompt}</div>
      <button class="tts-btn" id="ttsPromptBtn">🔊 讀題</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      <button class="btn-primary" id="submitBtn">${submitLabel}</button>
      <button class="btn-primary hidden" id="nextBtn">${nextLabel}</button>
    </div>

    <div id="feedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => speakCantonese(c.prompt));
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
        state.selectedChoice = btn.dataset.val;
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
      const t = Number(slider.value);
      state.sliderTemp = t;
      valEl.textContent = `${t}°C`;
      visEl.innerHTML = renderWaterStateSvg(t);
      badgeEl.innerHTML = getWaterStateBadgeHtml(t);

      const zone = t <= 0 ? 'ice' : t >= 100 ? 'steam' : 'water';
      if (zone !== lastZone) {
        if (zone === 'ice') playSfx('freeze');
        else if (zone === 'steam') playSfx('bubble');
        else playSfx('click');
        lastZone = zone;
      }
    });
  } else if (c.type === 'circuit_builder') {
    const refreshCircuit = () => {
      const mat = LAB_MATERIALS.find((m) => m.id === state.circuitMaterialId);
      const isLit = state.circuitBattery && state.circuitSwitch && Boolean(mat?.isConductor);
      document.getElementById('gameCircuitVisual').innerHTML = renderCircuitSvg({
        hasBattery: state.circuitBattery,
        switchClosed: state.circuitSwitch,
        material: mat,
        isLit
      });
      const batBtn = document.getElementById('gameBatteryBtn');
      batBtn.textContent = `🔋 電池：${state.circuitBattery ? '已安裝' : '未安裝'}`;
      batBtn.classList.toggle('toggle-pill-on', state.circuitBattery);

      const swBtn = document.getElementById('gameSwitchBtn');
      swBtn.textContent = `🔘 開關：${state.circuitSwitch ? '閉合（開）' : '斷開（關）'}`;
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
          slot.textContent = `第 ${i + 1} 步`;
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

  if (c.type === 'choice') {
    if (!state.selectedChoice) return alert('請先揀一個答案呀！');
    isCorrect = state.selectedChoice === c.answer;
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === c.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'temp_slider') {
    isCorrect = state.sliderTemp >= c.targetMin && state.sliderTemp <= c.targetMax;
  } else if (c.type === 'circuit_builder') {
    const mat = LAB_MATERIALS.find((m) => m.id === state.circuitMaterialId);
    isCorrect = state.circuitBattery && state.circuitSwitch && Boolean(mat?.isConductor);
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortPlacements).length < c.items.length) {
      return alert('請將全部 4 個項目都分類放入分類箱先！');
    }
    isCorrect = c.items.every((it) => state.sortPlacements[it.id] === it.bin);
  } else if (c.type === 'order_sequence') {
    if (state.orderInput.length < c.targetOrder.length) {
      return alert('仲未排完 4 個步驟呀！');
    }
    isCorrect = c.targetOrder.every((id, i) => state.orderInput[i] === id);
  }

  state.answered = true;
  if (DAILY_BANK.some((q) => q.id === c.id) && !state.seenIds.includes(c.id)) {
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
  const okText =
    state.mode === 'daily' ? '🎉 答對了！獲得 1 粒星！' : '🎉 實驗成功！過關加 1 粒星！';
  const noText = '💡 差少少呀！唔緊要，睇下科學原理再加油！';
  fb.innerHTML = `
    <div style="font-size:1.1rem;margin-bottom:6px;">
      ${isCorrect ? okText : noText}
    </div>
    <div>${c.explanation}</div>
  `;

  document.getElementById('submitBtn').classList.add('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');
}

function renderStageComplete() {
  const total = state.list.length;
  const ok = state.sessionCorrect;
  const pct = total > 0 ? Math.round((ok / total) * 100) : 0;
  let newBadgeMsg = '';

  if (state.mode === 'daily') {
    const today = getTodayStr();
    if (!state.dailyDates.includes(today)) {
      state.dailyDates.push(today);
    }
    saveState();
    playSfx('win');

    const totalDays = state.dailyDates.length;
    const seenCount = state.seenIds.filter((id) => DAILY_BANK.some((q) => q.id === id)).length;
    const cheerMsg =
      pct >= 90
        ? '太厲害喇！你簡直係小三科學小天才！繼續保持每日打卡！'
        : pct >= 70
          ? '表現非常出色！睇多幾次錯題解說就可以衝滿分！'
          : '完成 30 題好有毅力！快去「錯題重溫」鞏固一下科學概念啦！';

    el.arenaCard.innerHTML = `
      <div style="text-align:center;padding:24px 10px;">
        <div style="font-size:3.6rem">${pct >= 80 ? '🏆' : '🎉'}</div>
        <h2 style="font-size:1.65rem;margin:8px 0;color:#065f46;">📅 每日 30 題打卡成功！</h2>
        <div style="font-size:2.6rem;font-weight:900;color:#059669;margin:8px 0;">
          ${ok} / ${total} <span style="font-size:1.2rem;color:#0284c7;">(${pct}%)</span>
        </div>
        <div class="daily-checkin-badges">
          <span class="daily-pill checked">✅ 今日已打卡（${today}）</span>
          <span class="daily-pill streak">🔥 累積打卡 ${totalDays} 天</span>
          <span class="daily-pill">📚 題庫進度 ${seenCount} / ${DAILY_BANK.length} 題</span>
        </div>
        <p style="color:#475569;margin-bottom:20px;font-weight:700;">${cheerMsg}</p>
        <div class="action-row">
          <button class="btn-primary" id="doneMapBtn">🗺️ 返回探險地圖</button>
          <button class="btn-secondary" id="replayDailyBtn">📅 再挑戰 30 題</button>
          ${
            state.wrongIds.length > 0
              ? `<button class="btn-secondary" id="goWrongBtn">📕 重溫錯題 (${state.wrongIds.length})</button>`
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
    const prev = state.stageScores[state.activeStage.id] || 0;
    if (ok > prev) state.stageScores[state.activeStage.id] = ok;
    if (ok >= 5 && !state.badges.includes(state.activeStage.id)) {
      state.badges.push(state.activeStage.id);
      newBadgeMsg = `<div style="margin:12px 0;padding:12px;background:#fef3c7;border-radius:14px;font-weight:900;color:#92400e;">🏅 恭喜解鎖新徽章：【${state.activeStage.badgeName}】！</div>`;
    }
    saveState();
  }
  playSfx('win');

  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="font-size:3.5rem">${ok >= 5 ? '🏆' : '🌟'}</div>
      <h2 style="font-size:1.6rem;margin:8px 0;">${state.activeStage ? state.activeStage.title : '錯題重溫'} 完成！</h2>
      <div style="font-size:2.6rem;font-weight:900;color:#059669;margin:8px 0;">${ok} / ${total}</div>
      ${newBadgeMsg}
      <p style="color:#475569;margin-bottom:20px;">
        ${ok >= 5 ? '你已經掌握晒呢個科學島嶼嘅實驗秘訣！' : '多玩一次或去錯題本重溫，答對 5 題就可以拎徽章！'}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="doneMapBtn">🗺️ 返回探險地圖</button>
        <button class="btn-secondary" id="replayStageBtn">🔄 再做一次實驗</button>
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
  let lastZone = 'water';

  const updateWaterLab = (temp, silent = false) => {
    slider.value = temp;
    valEl.textContent = `${temp}°C`;
    visEl.innerHTML = renderWaterStateSvg(temp);

    let zone = 'water';
    if (temp <= 0) {
      zone = 'ice';
      infoEl.innerHTML = `
        ${getWaterStateBadgeHtml(temp)}
        <p style="margin-top:8px;">在 <strong>0°C 或以下</strong>，液態水會<strong>結冰（凝固）</strong>變成固態冰塊。水分子緊密整齊排列，有固定形狀！</p>
      `;
    } else if (temp >= 100) {
      zone = 'steam';
      infoEl.innerHTML = `
        ${getWaterStateBadgeHtml(temp)}
        <p style="margin-top:8px;">在 <strong>100°C 或以上</strong>，水會<strong>沸騰</strong>變成氣態水蒸氣。水分子四處高速飛散，沒有固定形狀或體積！</p>
      `;
    } else {
      infoEl.innerHTML = `
        ${getWaterStateBadgeHtml(temp)}
        <p style="margin-top:8px;">在 <strong>1°C 至 99°C</strong> 之間，水保持<strong>液態</strong>。水分子可以自由滑動，會隨容器改變形狀！</p>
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

  pillsWrap.innerHTML = LAB_MATERIALS.map(
    (m) => `<button class="mat-btn" data-mat="${m.id}">${m.emoji} ${m.label}</button>`
  ).join('');

  const updateCircuitLab = (silent = false) => {
    const mat = LAB_MATERIALS.find((m) => m.id === labCircuit.materialId);
    const isLit = labCircuit.hasBattery && labCircuit.switchClosed && Boolean(mat?.isConductor);

    batBtn.textContent = `🔋 電池：${labCircuit.hasBattery ? '已安裝' : '已移除'}`;
    batBtn.classList.toggle('toggle-pill-on', labCircuit.hasBattery);
    swBtn.textContent = `🔘 開關：${labCircuit.switchClosed ? '閉合（開）' : '斷開（關）'}`;
    swBtn.classList.toggle('toggle-pill-on', labCircuit.switchClosed);

    pillsWrap.querySelectorAll('.mat-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.mat === labCircuit.materialId);
    });

    visEl.innerHTML = renderCircuitSvg({
      hasBattery: labCircuit.hasBattery,
      switchClosed: labCircuit.switchClosed,
      material: mat,
      isLit
    });

    if (isLit) {
      infoEl.innerHTML = `💡 <strong style="color:#b45309">燈泡發亮！</strong>「${mat.label}」是<strong>導體</strong>，加上電池和閉合開關，形成完整閉合電路！`;
    } else if (!labCircuit.hasBattery) {
      infoEl.innerHTML = `🔋 <strong>燈泡沒有發亮：</strong>電路缺少電池，沒有電力推動電流。`;
    } else if (!labCircuit.switchClosed) {
      infoEl.innerHTML = `🔘 <strong>燈泡沒有發亮：</strong>開關目前是斷開的，電流無法流通。`;
    } else {
      infoEl.innerHTML = `🛡️ <strong>燈泡沒有發亮：</strong>「${mat.label}」是<strong>絕緣體</strong>，電流無法通過！試下換銅線或鐵匙！`;
    }

    if (!silent) playSfx(isLit ? 'bulb' : 'switch');
  };

  batBtn.addEventListener('click', () => {
    labCircuit.hasBattery = !labCircuit.hasBattery;
    updateCircuitLab();
  });
  swBtn.addEventListener('click', () => {
    labCircuit.switchClosed = !labCircuit.switchClosed;
    updateCircuitLab();
  });
  pillsWrap.querySelectorAll('.mat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      labCircuit.materialId = btn.dataset.mat;
      updateCircuitLab();
    });
  });

  updateCircuitLab(true);
}

// ================= 初始化 =================
document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => switchView(btn.dataset.view));
});

el.sfxToggleBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  el.sfxToggleBtn.textContent = next ? '🔊 音效：開' : '🔇 音效：關';
});

renderHUD();
renderMap();
initWaterLab();
initCircuitLab();
