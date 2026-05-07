// Tutorial Chapter Module Exports
// 統一入口，方便與第一章對齐的架構

// Audio modules
export { tutorialSfx } from './tutorialAudio';

// Data modules
export {
  CHARACTERS,
  STAGES,
  S1_STORY,
  S2_STORY,
  S3_STORY,
  S3_FAIL_STORY,
  S2_QUOTES,
  INITIAL_S1_CARDS,
  INITIAL_S2_NODES,
  INITIAL_S2_CARDS,
  INITIAL_S3_INVENTORY,
  INITIAL_S3_STATIONS,
  S2_RISKS,
} from './tutorialData';

// UI modules
export { DialogBox, LiveQuote, TutorialLayout } from './TutorialUI';

// Game stages/components
export {
  StageOneGame,
  StageOnePanel,
  StageTwoGame,
  StageTwoPanel,
  StageThreeGame,
  StageThreePanel,
  TutorialTitle,
} from './TutorialStages';

// Module metadata for consistent architecture
export const TUTORIAL_CONFIG = {
  id: 'tutorial_chapter',
  name: '教學章：那天，廠長跑路了',
  moduleType: 'modular',
  modules: {
    audio: './tutorialAudio',
    data: './tutorialData',
    ui: './TutorialUI',
    stages: './TutorialStages',
  },
  stages: ['S1_STORY', 'S1_GAME', 'S1_PANEL', 'S2_STORY', 'S2_GAME', 'S2_PANEL', 'S3_STORY', 'S3_GAME', 'S3_FAIL_STORY', 'S3_PANEL'],
  keyLessons: ['缺料危機', '供應鏈管理', '生產排程', '品質控制'],
};
