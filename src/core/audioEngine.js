let audioCtx = null; export const playTone = (freq = 440, type = 'square', duration = 0.1, vol = 0.05, slideFreq = null) => { try { if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
const osc = audioCtx.createOscillator();
const gain = audioCtx.createGain();
osc.type = type;
osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
if (slideFreq) osc.frequency.exponentialRampToValueAtTime(slideFreq, audioCtx.currentTime + duration);
osc.connect(gain);
gain.connect(audioCtx.destination);
gain.gain.setValueAtTime(vol, audioCtx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
osc.start();
osc.stop(audioCtx.currentTime + duration);
} catch (err) { console.warn("Audio Context Error", err); } };
export const sfx = { click: () => playTone(800, 'sine', 0.05, 0.03), hover: () => playTone(400, 'sine', 0.02, 0.01), success: () => { playTone(600, 'square', 0.1, 0.03); setTimeout(() => playTone(800, 'square', 0.2, 0.03), 100); }, error: () => playTone(150, 'sawtooth', 0.4, 0.05, 100), warning: () => { playTone(300, 'square', 0.2, 0.04); setTimeout(() => playTone(250, 'square', 0.4, 0.04), 200); }, cat: () => playTone(900, 'triangle', 0.3, 0.02, 1200), collect: () => { playTone(1200, 'sine', 0.1, 0.03); setTimeout(() => playTone(1500, 'sine', 0.2, 0.03), 100); setTimeout(() => playTone(2000, 'sine', 0.3, 0.03), 200); }, page: () => playTone(200, 'triangle', 0.1, 0.02, 150), swipeLeft: () => playTone(300, 'triangle', 0.15, 0.03, 200), swipeRight: () => playTone(500, 'triangle', 0.15, 0.03, 600), swipeUp: () => playTone(700, 'sine', 0.2, 0.03, 1000), radioTune: () => playTone(1200, 'sawtooth', 0.1, 0.01, 800), typewriter: () => playTone(600, 'square', 0.02, 0.01) };

