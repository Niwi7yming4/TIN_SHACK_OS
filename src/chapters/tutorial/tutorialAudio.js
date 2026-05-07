import { sfx as baseSfx, playTone } from '../../core/audioEngine.js';

export const tutorialSfx = {
  ...baseSfx,
  type: () => playTone(800, 'square', 0.05, 0.01),
  confirm: () => playTone(1200, 'square', 0.15, 0.05, 1600),
  alert: () => playTone(800, 'square', 0.2, 0.1, 800),
  voice: () => playTone(800, 'triangle', 0.04, 0.02, 1200),
  glitch: () => {
    playTone(150, 'sawtooth', 0.4, 0.1, 50);
    setTimeout(() => playTone(1200, 'square', 0.1, 0.05, 100), 150);
    setTimeout(() => playTone(300, 'sawtooth', 0.3, 0.1, 900), 300);
  },
};