// Chapter 1 Module Exports
// 統一入口，方便後續擴充新章節

// Audio modules
export { sfx } from './chapterOneAudio';

// Data modules
export {
  CHARACTERS,
  STAGES,
  STORIES,
  MOVEMENT_CARDS,
  SPECIAL_CARDS,
  EVENTS_DB,
  S1_FUTURE_DEMAND,
  S1_HISTORY_DEMAND,
  S5_LIVE_QUOTES,
  CHAPTER_ONE_UNLOCK_TERMS,
} from './chapterOneData';

// UI modules
export { Layout, DialogBox, ResourcePanel } from './ChapterOneUI';

// Game logic modules
export { BoardGame } from './ChapterOneBoard';
export { MatrixDecision } from './ChapterOneMatrix';

// Module metadata for reusable scaffolding
export const CHAPTER_CONFIG = {
  id: 'chapter_one',
  name: '第一章：洪姊的賭注',
  moduleType: 'modular',
  modules: {
    audio: './chapterOneAudio',
    data: './chapterOneData',
    ui: './ChapterOneUI',
    board: './ChapterOneBoard',
    matrix: './ChapterOneMatrix',
  },
  structure: {
    data: ['CHARACTERS', 'STAGES', 'STORIES', 'EVENTS_DB', 'CONSTANTS'],
    audio: ['sfx', 'playTone'],
    ui: ['Layout', 'DialogBox', 'ResourcePanel'],
    game: ['BoardGame', 'MatrixDecision'],
  },
};
