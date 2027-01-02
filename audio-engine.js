// Web Audio 科學實驗室音效引擎 + 雙語語音朗讀 (Cantonese zh-HK / English en-GB)
import { getLang } from './i18n.js';

let audioCtx = null;
let sfxEnabled = true;

function getCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = Boolean(enabled);
}

export function isSfxEnabled() {
  return sfxEnabled;
}

function playTone(freq, duration = 0.25, type = 'triangle', volume = 0.22) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.04);
}

export function playSfx(type) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  if (type === 'correct') {
    playTone(523.25, 0.14, 'triangle', 0.24);
    setTimeout(() => playTone(659.25, 0.14, 'triangle', 0.24), 70);
    setTimeout(() => playTone(783.99, 0.26, 'triangle', 0.26), 140);
  } else if (type === 'wrong') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.22);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } else if (type === 'win') {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.3, 'triangle', 0.24), i * 110);
    });
  } else if (type === 'click') {
    playTone(580, 0.07, 'sine', 0.14);
  } else if (type === 'switch') {
    playTone(440, 0.06, 'square', 0.1);
    setTimeout(() => playTone(660, 0.08, 'sine', 0.14), 45);
  } else if (type === 'bulb') {
    playTone(659.25, 0.15, 'sine', 0.2);
    setTimeout(() => playTone(987.77, 0.28, 'sine', 0.2), 75);
  } else if (type === 'bubble') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  } else if (type === 'freeze') {
    playTone(1046.5, 0.12, 'sine', 0.15);
    setTimeout(() => playTone(1318.5, 0.18, 'sine', 0.14), 60);
  }
}

export function speakText(text, lang = getLang()) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const stripped = String(text).replace(
    /[🔬💧⚡🧲🌱🌍🌡️🔋🔘🧪⭐🔥🏅❄️💨☀️🌿⚠️♻️⛽🥚🐛🫛🦋🌰🌻🔑🪙📏🧽🔩📎🥄📌🥤📄🐱🐕🐦🐢💡🛍️🚰☿️🔴🔵🔌🧭🐾🚀🌬️🪨🛢️🍼❌🛡️]/g,
    ''
  );

  if (lang === 'en') {
    const clean = stripped
      .replace(/°C/g, ' degrees Celsius')
      .replace(/→/g, ' to ')
      .replace(/↔/g, ' and ')
      .replace(/\s+/g, ' ')
      .trim();
    const utter = new SpeechSynthesisUtterance(clean);
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const enVoice =
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-gb')) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-us')) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    utter.lang = enVoice ? enVoice.lang : 'en-GB';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
    return;
  }

  const utter = new SpeechSynthesisUtterance(stripped);
  utter.lang = 'zh-HK';
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

export function speakCantonese(text) {
  return speakText(text, getLang());
}
