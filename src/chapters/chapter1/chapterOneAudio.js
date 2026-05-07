let audioCtx = null;

const playTone = (freq = 440, type = 'square', duration = 0.1, vol = 0.05, slideFreq = null) => {
  try {
    if (typeof window !== 'undefined' && !audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (slideFreq) osc.frequency.exponentialRampToValueAtTime(slideFreq, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Ignore audio errors in unsupported browsers.
  }
};

export const sfx = {
  click: () => playTone(600, 'sine', 0.05, 0.02),
  confirm: () => playTone(1200, 'square', 0.1, 0.02, 1600),
  error: () => playTone(150, 'sawtooth', 0.2, 0.05, 100),
  voice: () => playTone(800, 'triangle', 0.04, 0.01, 1200),
  event: () => playTone(400, 'square', 0.1, 0.03, 800),
  crisis: () => {
    playTone(200, 'sawtooth', 0.3, 0.05, 50);
    setTimeout(() => playTone(150, 'sawtooth', 0.4, 0.05, 30), 200);
  },
};
