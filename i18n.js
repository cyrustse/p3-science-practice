// Bilingual i18n module for HK EDB P3 Science Practice (繁中 | EN)

export const LANG_STORAGE_KEY = 'p3_science_lang';

function detectInitialLang() {
  if (typeof window !== 'undefined' && window.location && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    if (qLang === 'en' || qLang === 'zh') {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(LANG_STORAGE_KEY, qLang);
        }
      } catch (_) {}
      return qLang;
    }
  }
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    }
  } catch (_) {}
  return 'zh';
}

let currentLang = detectInitialLang();

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'zh';
  currentLang = next;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    }
  } catch (_) {}
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'en' ? 'en' : 'zh-Hant';
    document.title = UI_TEXT[next].pageTitle;
  }
  return next;
}

export const UI_TEXT = {
  zh: {
    pageTitle: '🔬 小三科學樂園 | 科學探索與互動實驗室',
    brandTitle: '🔬 小三科學樂園',
    brandSub: '香港教育局小三科學課程・邊玩邊做實驗探險島',
    starTitle: '累積星星',
    streakTitle: '連續答對',
    streakLabel: '連對',
    badgeTitle: '已解鎖徽章',
    sfxOn: '🔊 音效：開',
    sfxOff: '🔇 音效：關',
    navAria: '主要功能',
    navMap: '🗺️ 科學探險地圖',
    navDaily: '📅 每日 30 題',
    navLab: '🧪 自由科學實驗室',
    navBadges: '🏅 我的徽章牆',
    navWrong: '📕 錯題重溫',

    mapHeroTitle: '🌟 選擇科學島嶼開始實驗冒險！',
    mapHeroDesc: '每個關卡結合「動手互動實驗」＋「圖解科學挑戰」，每關答對 5 題以上即解鎖專屬徽章！',

    dailyBannerTitle: (totalBank) => `📅 每日 30 題科學挑戰（共 ${totalBank} 題大題庫）`,
    dailyBannerDesc: '智能優先重溫錯題＋每日不重複新題（150 題每日題庫可連刷 5 天不重複），完成即打卡！',
    dailyDone: '✅ 今日已打卡',
    dailyPending: '📅 今日未打卡',
    dailyStreak: (n) => `🔥 累積打卡 ${n} 天`,
    dailyBankProgress: (seen, total) => `📚 每日題庫進度 ${seen} / ${total} 題`,
    dailyCtaStart: '📅 開始今日 30 題挑戰 →',

    stageNum: (n, hasBadge) => `第 ${n} 島${hasBadge ? '・🏅已獲徽章' : ''}`,
    stageBestTitle: (best, total) => `最高紀錄 ${best}/${total}`,
    stageStartBtn: '開始實驗 →',

    badgesHeroTitle: '🏅 我的科學成就徽章牆',
    badgesHeroDesc: '完成 5 大科學島嶼，收集晒全部 5 個主題徽章成為「小三科學小博士」！',
    badgeUnlocked: '✅ 已解鎖！科學小博士！',
    badgeLocked: (title) => `於「${title}」答對 5 題解鎖`,

    wrongEmptyTitle: '錯題本暫時清空！',
    wrongEmptyDesc: '表現非常好，快去其他科學島嶼或每日 30 題繼續挑戰啦！',
    wrongEmptyBack: '返回探險地圖',

    backToMap: '← 返回地圖',
    stageDailyLabel: '📅 每日 30 題挑戰',
    stageWrongLabel: '📕 錯題重溫',
    levelCounterStage: (cur, total) => `第 ${cur} / ${total} 關`,
    levelCounterQuestion: (cur, total) => `第 ${cur} / ${total} 題`,
    ttsBtn: '🔊 讀題',
    ttsTitle: '廣東話讀題',
    submitDaily: '提交答案 ✨',
    submitStage: '檢查實驗結果 ✨',
    nextStage: '下一關 →',
    nextQuestion: '下一題 →',
    finishDaily: '完成今日打卡 🏆',
    viewReward: '查看過關獎勵 🏆',

    waterBadgeIce: '🧊 固態：冰塊',
    waterBadgeSteam: '💨 氣態：水蒸氣',
    waterBadgeLiquid: '💧 液態：液態水',

    batteryInstalled: '🔋 電池：已安裝',
    batteryMissing: '🔋 電池：未安裝',
    batteryRemoved: '🔋 電池：已移除',
    switchClosed: '🔘 開關：閉合（開）',
    switchOpen: '🔘 開關：斷開（關）',

    sortHint: '玩法：先撳上面一個項目，再撳下面要放入嘅分類箱！',
    resetSortBtn: '🔄 重新分類',
    orderStep: (n) => `第 ${n} 步`,
    resetOrderBtn: '🔄 重新排列',

    alertPickOption: '請先揀一個答案呀！',
    alertSortAll: (n) => `請將全部 ${n} 個項目都分類放入分類箱先！`,
    alertOrderIncomplete: (n) => `仲未排完 ${n} 個步驟呀！`,

    feedbackDailyOk: '🎉 答對了！獲得 1 粒星！',
    feedbackStageOk: '🎉 實驗成功！過關加 1 粒星！',
    feedbackWrong: '💡 差少少呀！唔緊要，睇下科學原理再加油！',

    dailyCompleteTitle: '📅 每日 30 題打卡成功！',
    dailyCheckedDate: (today) => `✅ 今日已打卡（${today}）`,
    dailyStreakDays: (days) => `🔥 累積打卡 ${days} 天`,
    dailyProgressCount: (seen, total) => `📚 題庫進度 ${seen} / ${total} 題`,
    dailyCheerHigh: '太厲害喇！你簡直係小三科學小天才！繼續保持每日打卡！',
    dailyCheerMid: '表現非常出色！睇多幾次錯題解說就可以衝滿分！',
    dailyCheerLow: '完成 30 題好有毅力！快去「錯題重溫」鞏固一下科學概念啦！',
    doneMapBtn: '🗺️ 返回探險地圖',
    replayDailyBtn: '📅 再挑戰 30 題',
    goWrongBtn: (n) => `📕 重溫錯題 (${n})`,

    wrongReviewTitle: '錯題重溫',
    stageCompleteTitle: (title) => `${title} 完成！`,
    newBadgeUnlocked: (name) => `🏅 恭喜解鎖新徽章：【${name}】！`,
    stageCompleteGreat: '你已經掌握晒呢個科學島嶼嘅實驗秘訣！',
    stageCompleteTryAgain: '多玩一次或去錯題本重溫，答對 5 題就可以拎徽章！',
    replayStageBtn: '🔄 再做一次實驗',

    labWaterTitle: '🌡️ 水三態溫度模擬器',
    labWaterDesc: '拖動溫度滑桿由 -20°C 到 120°C，即時觀察冰塊熔化成液態水、再沸騰變成水蒸氣的狀態同分子變化！',
    labPresetIce: '❄️ -10°C 結冰',
    labPresetRoom: '💧 25°C 室溫水',
    labPresetSteam: '💨 105°C 沸騰水蒸氣',
    labWaterInfoIce: '在 <strong>0°C 或以下</strong>，液態水會<strong>結冰（凝固）</strong>變成固態冰塊。水分子緊密整齊排列，有固定形狀！',
    labWaterInfoSteam: '在 <strong>100°C 或以上</strong>，水會<strong>沸騰</strong>變成氣態水蒸氣。水分子四處高速飛散，沒有固定形狀或體積！',
    labWaterInfoLiquid: '在 <strong>1°C 至 99°C</strong> 之間，水保持<strong>液態</strong>。水分子可以自由滑動，會隨容器改變形狀！',

    labCircuitTitle: '⚡ DIY 簡單電路模擬器',
    labCircuitDesc: '試下開關電掣，再更換不同測試物料（銅線、鐵匙、膠尺、木棒等），觀察邊啲係「導體」可以令燈泡發亮！',
    labCircuitLit: (label) => `💡 <strong style="color:#b45309">燈泡發亮！</strong>「${label}」是<strong>導體</strong>，加上電池和閉合開關，形成完整閉合電路！`,
    labCircuitNoBattery: '🔋 <strong>燈泡沒有發亮：</strong>電路缺少電池，沒有電力推動電流。',
    labCircuitSwitchOpen: '🔘 <strong>燈泡沒有發亮：</strong>開關目前是斷開的，電流無法流通。',
    labCircuitInsulator: (label) => `🛡️ <strong>燈泡沒有發亮：</strong>「${label}」是<strong>絕緣體</strong>，電流無法通過！試下換銅線或鐵匙！`
  },

  en: {
    pageTitle: '🔬 P3 Science Adventure | Interactive Lab & HK EMI Practice',
    brandTitle: '🔬 P3 Science Adventure',
    brandSub: 'HK EDB Primary 3 Science · Interactive Experiment Islands & Free Lab',
    starTitle: 'Total Stars',
    streakTitle: 'Current Streak',
    streakLabel: 'Streak',
    badgeTitle: 'Unlocked Badges',
    sfxOn: '🔊 SFX: ON',
    sfxOff: '🔇 SFX: OFF',
    navAria: 'Main navigation',
    navMap: '🗺️ Science Islands',
    navDaily: '📅 Daily 30',
    navLab: '🧪 Free Science Lab',
    navBadges: '🏅 My Badges',
    navWrong: '📕 Mistake Review',

    mapHeroTitle: '🌟 Choose a Science Island to Start Experimenting!',
    mapHeroDesc: 'Each island combines hands-on interactive experiments with visual science challenges. Score 5+ to unlock its exclusive badge!',

    dailyBannerTitle: (totalBank) => `📅 Daily 30 Science Challenge (${totalBank}-Question Bank)`,
    dailyBannerDesc: 'Smartly prioritises past mistakes plus fresh non-repeating questions every day (150 daily questions = 5 unique days). Complete to check in!',
    dailyDone: '✅ Checked In Today',
    dailyPending: '📅 Not Checked In Yet',
    dailyStreak: (n) => `🔥 ${n} Check-in Day${n === 1 ? '' : 's'}`,
    dailyBankProgress: (seen, total) => `📚 Bank Progress: ${seen} / ${total}`,
    dailyCtaStart: '📅 Start Today’s 30 Questions →',

    stageNum: (n, hasBadge) => `Island ${n}${hasBadge ? ' · 🏅 Badge Earned' : ''}`,
    stageBestTitle: (best, total) => `Best Score: ${best}/${total}`,
    stageStartBtn: 'Start Lab →',

    badgesHeroTitle: '🏅 My Science Achievement Badges',
    badgesHeroDesc: 'Complete all 5 Science Islands (score 5+ on each) to collect every badge and become a Junior P3 Scientist!',
    badgeUnlocked: '✅ Unlocked! Junior Scientist!',
    badgeLocked: (title) => `Score 5+ on "${title}" to unlock`,

    wrongEmptyTitle: 'Mistake Book Cleared!',
    wrongEmptyDesc: 'Awesome job! No mistakes left to review — head to another Science Island or try the Daily 30 Challenge!',
    wrongEmptyBack: 'Back to Science Map',

    backToMap: '← Back to Map',
    stageDailyLabel: '📅 Daily 30 Challenge',
    stageWrongLabel: '📕 Mistake Review',
    levelCounterStage: (cur, total) => `Level ${cur} / ${total}`,
    levelCounterQuestion: (cur, total) => `Q ${cur} / ${total}`,
    ttsBtn: '🔊 Read Aloud',
    ttsTitle: 'Read aloud in English',
    submitDaily: 'Submit Answer ✨',
    submitStage: 'Check Experiment ✨',
    nextStage: 'Next Level →',
    nextQuestion: 'Next Question →',
    finishDaily: 'Finish & Check In 🏆',
    viewReward: 'View Reward 🏆',

    waterBadgeIce: '🧊 Solid: Ice',
    waterBadgeSteam: '💨 Gas: Water Vapour / Steam',
    waterBadgeLiquid: '💧 Liquid: Water',

    batteryInstalled: '🔋 Battery: Installed',
    batteryMissing: '🔋 Battery: Not Installed',
    batteryRemoved: '🔋 Battery: Removed',
    switchClosed: '🔘 Switch: Closed (ON)',
    switchOpen: '🔘 Switch: Open (OFF)',

    sortHint: 'How to play: Tap an item above, then tap the matching category box below!',
    resetSortBtn: '🔄 Reset Sorting',
    orderStep: (n) => `Step ${n}`,
    resetOrderBtn: '🔄 Reset Order',

    alertPickOption: 'Please choose an answer first!',
    alertSortAll: (n) => `Please sort all ${n} items into the category boxes first!`,
    alertOrderIncomplete: (n) => `Please arrange all ${n} steps first!`,

    feedbackDailyOk: '🎉 Correct! +1 Star earned!',
    feedbackStageOk: '🎉 Experiment succeeded! +1 Star earned!',
    feedbackWrong: '💡 Almost there! Check the science explanation and try again!',

    dailyCompleteTitle: '📅 Daily 30 Check-in Complete!',
    dailyCheckedDate: (today) => `✅ Checked in today (${today})`,
    dailyStreakDays: (days) => `🔥 ${days} Check-in Day${days === 1 ? '' : 's'}`,
    dailyProgressCount: (seen, total) => `📚 Bank Progress: ${seen} / ${total}`,
    dailyCheerHigh: 'Amazing work! You are a true P3 Science whiz! Keep up your daily streak!',
    dailyCheerMid: 'Great performance! Review the explanations for any missed questions to reach 100%!',
    dailyCheerLow: 'Great perseverance finishing all 30 questions! Visit Mistake Review to strengthen these science concepts!',
    doneMapBtn: '🗺️ Back to Science Map',
    replayDailyBtn: '📅 Try Another 30 Questions',
    goWrongBtn: (n) => `📕 Review Mistakes (${n})`,

    wrongReviewTitle: 'Mistake Review',
    stageCompleteTitle: (title) => `${title} Complete!`,
    newBadgeUnlocked: (name) => `🏅 New Badge Unlocked: [${name}]!`,
    stageCompleteGreat: 'You have mastered all the experiments on this Science Island!',
    stageCompleteTryAgain: 'Play again or visit Mistake Review — score 5+ to earn the island badge!',
    replayStageBtn: '🔄 Repeat Experiment',

    labWaterTitle: '🌡️ States of Water Simulator',
    labWaterDesc: 'Drag the temperature slider from -20°C to 120°C to observe ice melting into liquid water and boiling into steam, along with particle changes!',
    labPresetIce: '❄️ -10°C Freezing',
    labPresetRoom: '💧 25°C Room Temp',
    labPresetSteam: '💨 105°C Boiling Steam',
    labWaterInfoIce: 'At <strong>0°C or below</strong>, liquid water <strong>freezes (solidifies)</strong> into solid ice. Water particles are packed tightly in a regular pattern with a fixed shape!',
    labWaterInfoSteam: 'At <strong>100°C or above</strong>, water <strong>boils</strong> into gaseous steam / water vapour. Particles move rapidly far apart with no fixed shape or volume!',
    labWaterInfoLiquid: 'Between <strong>1°C and 99°C</strong>, water stays a <strong>liquid</strong>. Particles can slide past one another freely, taking the shape of its container!',

    labCircuitTitle: '⚡ DIY Simple Circuit Simulator',
    labCircuitDesc: 'Toggle the battery and switch, then test different materials (copper wire, iron spoon, plastic ruler, wooden stick, etc.) to see which conductors light up the bulb!',
    labCircuitLit: (label) => `💡 <strong style="color:#b45309">The bulb lights up!</strong> "${label}" is an <strong>electrical conductor</strong>. Together with the battery and closed switch, it forms a complete closed circuit!`,
    labCircuitNoBattery: '🔋 <strong>Bulb is off:</strong> There is no battery in the circuit to supply electrical energy.',
    labCircuitSwitchOpen: '🔘 <strong>Bulb is off:</strong> The switch is open, so electric current cannot flow around the circuit.',
    labCircuitInsulator: (label) => `🛡️ <strong>Bulb is off:</strong> "${label}" is an <strong>electrical insulator</strong>, so current cannot pass through! Try copper wire or an iron spoon!`
  }
};

export function t(key, ...args) {
  const dict = UI_TEXT[currentLang] || UI_TEXT.zh;
  const val = dict[key];
  return typeof val === 'function' ? val(...args) : val;
}
