// Master Chapters Module Index
export { default as TutorialChapter } from './TutorialChapter.jsx';
export { default as ChapterOne } from './ChapterOne.jsx';
export { ChapterTwo } from './ChapterTwo.jsx';

// Modular Chapter Configurations
export { CHAPTER_CONFIG as CHAPTER_ONE_CONFIG } from './chapter1/index.js';
export { TUTORIAL_CONFIG } from './tutorial/index.js';

// Chapter Registry - for chapter progression and UI
export const CHAPTER_REGISTRY = [
  {
    order: 0,
    id: 'tutorial_chapter',
    name: '教學章：那天，廠長跑路了',
    description: '學習生產管理的基礎概念',
    unlocksOnComplete: ['chapter_one'],
  },
  {
    order: 1,
    id: 'chapter_one',
    name: '第一章：洪姊的賭注',
    description: '跨越6個月的大型合約考驗',
    prerequisite: 'tutorial_chapter',
    unlocksOnComplete: ['chapter_two'],
  },
];

// Reusable Module Scaffolding Template for New Chapters
export const ChapterModuleTemplate = {
  createModularChapter: (chapterId, chapterName) => ({
    id: chapterId,
    name: chapterName,
    moduleType: 'modular',
    modules: {
      audio: `./${chapterId}/audio.js`,
      data: `./${chapterId}/data.js`,
      ui: `./${chapterId}/UI.jsx`,
      board: `./${chapterId}/Board.jsx`,
      matrix: `./${chapterId}/Matrix.jsx`,
    },
    stages: [],
    keyLessons: [],
  }),
};


