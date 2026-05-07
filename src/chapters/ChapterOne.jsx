import React, { useEffect, useState } from 'react';
import { HardHat, Map, Play, ShieldAlert, TrendingUp } from 'lucide-react';
import { KNOWLEDGE_BASE } from '../data/gameData.jsx';
import { BoardGame } from './chapter1/ChapterOneBoard';
import { MatrixDecision } from './chapter1/ChapterOneMatrix';
import { DialogBox, Layout } from './chapter1/ChapterOneUI';
import { sfx } from './chapter1/chapterOneAudio';
import { CHAPTER_ONE_UNLOCK_TERMS, STAGES, STORIES } from './chapter1/chapterOneData';

const INITIAL_STATS = {
  cash: 300000,
  satisfaction: 80,
  morale: 80,
  turnover: 5.0,
  inventory: 200,
  production: 0,
  intel: 0,
  shield: false,
};

export default function ChapterOne({ onComplete }) {
  const [stage, setStage] = useState(STAGES.TITLE);
  const [dialogIdx, setDialogIdx] = useState(0);
  const [stats, setStats] = useState(INITIAL_STATS);

  useEffect(() => {
    const inPlayableStage = [STAGES.S1_BOARD, STAGES.S2_BOARD, STAGES.S3_BOARD, STAGES.S4_BOARD, STAGES.S5_BOARD, STAGES.S6_MATRIX].includes(stage);
    if (!inPlayableStage) return;
    if (stats.satisfaction <= 0 || stats.cash <= 0 || stats.morale <= 0) {
      setStage(STAGES.GAME_OVER);
    }
  }, [stage, stats]);

  const finishChapter = () => {
    const unlockedTerms = CHAPTER_ONE_UNLOCK_TERMS.filter((term) => Object.prototype.hasOwnProperty.call(KNOWLEDGE_BASE, term));
    onComplete?.({ unlockedTerms });
  };

  const advanceDialog = (storyArray, nextStage) => {
    if (dialogIdx < storyArray.length - 1) setDialogIdx((p) => p + 1);
    else {
      setDialogIdx(0);
      setStage(nextStage);
    }
  };

  const renderTitle = () => (
    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 p-4">
      <HardHat size={80} className="text-emerald-500 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
      <div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-widest mb-2">生管求生</h1>
        <h2 className="text-lg sm:text-xl text-emerald-400 font-bold border-b-2 border-emerald-500/50 pb-2">第一章：洪姊的賭注</h2>
      </div>
      <p className="max-w-lg text-gray-400 text-sm leading-relaxed border border-green-900/50 bg-green-950/20 p-6 text-left">
        如果你在教學章學的是「在廢墟中不要死掉」，那麼這章學的就是「你敢不敢坐上賭桌，跟命運對賭」。
        <br />
        <br />
        這是一張橫跨六個月的大型合約，需求起伏不定，違約金是總額的三倍。每個月底，洪姊的電話會準時響起，結算你這 30 天的豪賭成果。
      </p>
      <button onClick={() => { sfx.confirm(); setStage(STAGES.S1_STORY); }} className="px-10 py-4 bg-emerald-900/40 border border-emerald-500 text-emerald-300 font-bold hover:bg-emerald-500 hover:text-black transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)]">
        <span className="flex items-center gap-2">
          <Play size={18} /> 坐上賭桌 (START)
        </span>
      </button>
    </div>
  );

  const renderStory = (key, nextStage) => (
    <div className="flex-1 flex flex-col justify-end p-2 sm:p-4">
      <div className="flex-1 flex items-center justify-center text-gray-800/20">
        <Map size={200} />
      </div>
      <DialogBox dialogue={STORIES[key][dialogIdx]} onNext={() => advanceDialog(STORIES[key], nextStage)} />
    </div>
  );

  const renderGameOver = () => (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
      <ShieldAlert size={80} className="text-red-500 animate-pulse mb-6" />
      <h1 className="text-4xl font-black text-white mb-2">破產 / 違約 / 罷工</h1>
      <p className="text-red-400 mb-8">因為核心指標歸零，鐵皮屋被貼上了封條，你的生管生涯提早結束。</p>
      <button
        onClick={() => {
          sfx.click();
          setStage(STAGES.TITLE);
          setDialogIdx(0);
          setStats(INITIAL_STATS);
        }}
        className="px-8 py-3 border border-red-500 text-red-400 hover:bg-red-900/50"
      >
        重新挑戰
      </button>
    </div>
  );

  const renderEval = () => {
    const netProfit = stats.cash - 300000;
    const profitScore = Math.max(0, Math.min(100, 60 + (netProfit / 150000) * 40));
    const score = profitScore * 0.3 + stats.satisfaction * 0.25 + stats.morale * 0.15 + Math.min(100, stats.turnover * 10) * 0.15 + stats.intel * 5 * 0.15;
    const rank = score >= 90 ? 'S' : score >= 70 ? 'A' : score >= 50 ? 'B' : score >= 30 ? 'C' : 'D';

    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <TrendingUp size={64} className="text-emerald-500 mb-6 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
        <h1 className="text-3xl font-black text-white mb-2 tracking-widest">最終結算</h1>
        <p className="text-gray-400 mb-6 text-sm">六個月的豪賭結束了。這是你的成績單。</p>

        <div className="bg-black border border-gray-800 p-8 w-full max-w-md text-left mb-8 shadow-2xl">
          <div className="mb-3 text-gray-400 flex justify-between items-center text-sm">
            <span>最終現金</span> <span className="text-white font-bold text-lg">${stats.cash.toLocaleString()}</span>
          </div>
          <div className="mb-3 text-gray-400 flex justify-between items-center text-sm">
            <span>客戶滿意度</span> <span className="text-white font-bold text-lg">{stats.satisfaction}/100</span>
          </div>
          <div className="mb-3 text-gray-400 flex justify-between items-center text-sm">
            <span>團隊士氣</span> <span className="text-white font-bold text-lg">{stats.morale}/100</span>
          </div>
          <div className="mb-3 text-gray-400 flex justify-between items-center text-sm">
            <span>情報收集數</span> <span className="text-blue-400 font-bold text-lg">{stats.intel}</span>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-800 flex justify-between items-end">
            <div>
              <span className="text-emerald-500 font-bold block mb-1">綜合評價</span>
              <span className="text-xs text-gray-500">{rank === 'S' ? '洪姊的合夥人' : rank === 'A' ? '鐵皮屋翻身' : rank === 'B' ? '勉強過關' : rank === 'C' ? '苟延殘喘' : '失敗破產'}</span>
            </div>
            <span className={`text-6xl font-black ${rank === 'S' ? 'text-yellow-400' : rank === 'A' ? 'text-emerald-400' : rank === 'B' ? 'text-blue-400' : 'text-red-500'} drop-shadow-[0_0_10px_currentColor]`}>{rank}</span>
          </div>
        </div>

        <button className="bg-white text-black font-bold px-10 py-3 hover:bg-gray-300 transition-colors" onClick={finishChapter}>
          進入第二章
        </button>
      </div>
    );
  };

  return (
    <Layout title={stage.toUpperCase()}>
      {stage === STAGES.TITLE && renderTitle()}
      {stage === STAGES.GAME_OVER && renderGameOver()}

      {stage === STAGES.S1_STORY && renderStory('S1', STAGES.S1_BOARD)}
      {stage === STAGES.S1_BOARD && <BoardGame mode="S1_PREDICT" stats={stats} setStats={setStats} onComplete={() => setStage(STAGES.S2_STORY)} />}

      {stage === STAGES.S2_STORY && renderStory('S2', STAGES.S2_BOARD)}
      {stage === STAGES.S2_BOARD && <BoardGame mode="S2_FORK" stats={stats} setStats={setStats} onComplete={() => setStage(STAGES.S2_SETTLE)} />}
      {stage === STAGES.S2_SETTLE && renderStory('S2_SETTLE', STAGES.S3_STORY)}

      {stage === STAGES.S3_STORY && renderStory('S3', STAGES.S3_BOARD)}
      {stage === STAGES.S3_BOARD && <BoardGame mode="S3_BOARD" stats={stats} setStats={setStats} onComplete={() => setStage(STAGES.S3_SETTLE)} />}
      {stage === STAGES.S3_SETTLE && renderStory('S3_SETTLE', STAGES.S4_STORY)}

      {stage === STAGES.S4_STORY && renderStory('S4', STAGES.S4_BOARD)}
      {stage === STAGES.S4_BOARD && <BoardGame mode="S4_SCALE" stats={stats} setStats={setStats} onComplete={() => setStage(STAGES.S4_SETTLE)} />}
      {stage === STAGES.S4_SETTLE && renderStory('S4_SETTLE', STAGES.S5_STORY)}

      {stage === STAGES.S5_STORY && renderStory('S5', STAGES.S5_BOARD)}
      {stage === STAGES.S5_BOARD && <BoardGame mode="S5_SURVIVAL" stats={stats} setStats={setStats} onComplete={() => setStage(STAGES.S5_SETTLE)} />}
      {stage === STAGES.S5_SETTLE && renderStory('S5_SETTLE', STAGES.S6_STORY)}

      {stage === STAGES.S6_STORY && renderStory('S6', STAGES.S6_MATRIX)}
      {stage === STAGES.S6_MATRIX && <MatrixDecision stats={stats} setStats={setStats} onComplete={() => setStage(STAGES.S7_STORY)} />}

      {stage === STAGES.S7_STORY && renderStory('S7', STAGES.S7_EVAL)}
      {stage === STAGES.S7_EVAL && renderEval()}
    </Layout>
  );
}
