import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, HardHat, Truck, Zap } from 'lucide-react';
import {
  INITIAL_S1_CARDS,
  INITIAL_S2_CARDS,
  INITIAL_S2_NODES,
  INITIAL_S3_INVENTORY,
  INITIAL_S3_STATIONS,
  S1_STORY,
  S2_QUOTES,
  S2_STORY,
  S3_FAIL_STORY,
  S3_STORY,
  STAGES,
} from './tutorial/tutorialData.js';
import { tutorialSfx } from './tutorial/tutorialAudio.js';
import { DialogBox, LiveQuote, TutorialLayout } from './tutorial/TutorialUI.jsx';
import {
  StageOneGame,
  StageOnePanel,
  StageThreeGame,
  StageThreePanel,
  StageTwoGame,
  StageTwoPanel,
  TutorialTitle,
} from './tutorial/TutorialStages.jsx';

const createInitialS1Zones = () => ({ INPUT: [], PROCESS: [], OUTPUT: [] });

const StoryScreen = ({ title, icon: Icon, dialogue, onNext, isGlitch = false, iconClassName = '' }) => (
  <TutorialLayout title={title} isGlitch={isGlitch}>
    <div className="flex-1 flex flex-col justify-end min-h-0">
      <div className={`flex-1 flex items-center justify-center ${iconClassName}`}>
        <Icon size={200} className={isGlitch ? 'animate-spin' : 'animate-pulse'} />
      </div>
      <DialogBox dialogue={dialogue} onNext={onNext} />
    </div>
  </TutorialLayout>
);

export default function TutorialChapter({ onComplete }) {
  const [stage, setStage] = useState(STAGES.TITLE);
  const [dialogIdx, setDialogIdx] = useState(0);

  const [activeQuote, setActiveQuote] = useState(null);
  const quoteTimerRef = useRef(null);

  const [s1Cards, setS1Cards] = useState(() => INITIAL_S1_CARDS.map(card => ({ ...card })));
  const [s1Zones, setS1Zones] = useState(createInitialS1Zones);
  const [selectedCard, setSelectedCard] = useState(null);

  const [s2Nodes, setS2Nodes] = useState({ ...INITIAL_S2_NODES });
  const [s2Cards, setS2Cards] = useState(() => INITIAL_S2_CARDS.map(card => ({ ...card, effect: { ...card.effect } })));
  const [s2Turn, setS2Turn] = useState(1);
  const [s2Logs, setS2Logs] = useState(['等待生管指令...']);

  const [s3Inventory, setS3Inventory] = useState({ ...INITIAL_S3_INVENTORY });
  const [s3Stations, setS3Stations] = useState({ ...INITIAL_S3_STATIONS });
  const [s3Turn, setS3Turn] = useState(1);
  const [s3Completed, setS3Completed] = useState(0);
  const [s3Logs, setS3Logs] = useState(['產線待命，請指派工作進入加工站。']);

  useEffect(() => {
    const denseStages = [STAGES.S2_GAME, STAGES.S2_PANEL, STAGES.S3_GAME, STAGES.S3_PANEL];
    const body = document.body;
    if (denseStages.includes(stage)) {
      body.classList.add('reduce-crt');
      body.classList.add('read-heavy');
    } else {
      body.classList.remove('read-heavy');
      body.classList.remove('reduce-crt');
    }

    return () => {
      body.classList.remove('read-heavy');
      body.classList.remove('reduce-crt');
    };
  }, [stage]);

  const showQuote = useCallback((speaker, text, duration = 3500) => {
    if (quoteTimerRef.current) clearTimeout(quoteTimerRef.current);
    if (!speaker || !text) {
      setActiveQuote(null);
      return;
    }
    tutorialSfx.voice();
    setActiveQuote({ speaker, text });
    quoteTimerRef.current = setTimeout(() => setActiveQuote(null), duration);
  }, []);

  useEffect(() => () => {
    if (quoteTimerRef.current) clearTimeout(quoteTimerRef.current);
  }, []);

  useEffect(() => {
    if (stage === STAGES.S3_FAIL_STORY && dialogIdx === 1) {
      tutorialSfx.glitch();
    }
  }, [stage, dialogIdx]);

  const advanceDialog = useCallback((storyArray, nextStage) => {
    if (dialogIdx < storyArray.length - 1) {
      setDialogIdx(prev => prev + 1);
      return;
    }
    setDialogIdx(0);
    setStage(nextStage);
  }, [dialogIdx]);

  const resetS3 = useCallback(() => {
    setS3Inventory({ ...INITIAL_S3_INVENTORY });
    setS3Stations({ ...INITIAL_S3_STATIONS });
    setS3Turn(1);
    setS3Completed(0);
    setS3Logs(['（時空倒流）產線已重置，請用腦袋重新排程！']);
    setDialogIdx(0);
    showQuote(null, null, 0);
    setStage(STAGES.S3_GAME);
  }, [showQuote]);

  const playS2Card = useCallback((card) => {
    tutorialSfx.click();
    let newNodes = { ...s2Nodes };

    if (card.effect.supplier) newNodes.supplier += card.effect.supplier;
    if (card.effect.factory) newNodes.factory += card.effect.factory;
    if (card.effect.transport) newNodes.transport += card.effect.transport;
    if (card.effect.customer) newNodes.customer += card.effect.customer;
    if (card.effect.logistics) newNodes.logistics += card.effect.logistics;

    newNodes.supplier -= Math.floor(Math.random() * 10);
    newNodes.customer -= 5;

    Object.keys(newNodes).forEach((key) => {
      if (newNodes[key] > 100) newNodes[key] = 100;
      if (newNodes[key] < 0) newNodes[key] = 0;
    });

    setS2Nodes(newNodes);
    setS2Cards(prev => prev.filter(c => c.id !== card.id));
    setS2Logs(prev => [`> 執行 [${card.name}]: ${card.desc}`, ...prev].slice(0, 5));
    setS2Turn(prev => prev + 1);

    const quote = S2_QUOTES[card.id];
    if (quote) showQuote(quote.speaker, quote.text, 3500);

    if (s2Turn >= 5 || s2Cards.length <= 1) {
      setTimeout(() => setStage(STAGES.S2_PANEL), 2000);
    }
  }, [s2Cards.length, s2Nodes, s2Turn, showQuote]);

  const handleDispatch = useCallback((type) => {
    if (s3Inventory[type] <= 0) return;
    tutorialSfx.click();
    setS3Inventory(prev => ({ ...prev, [type]: prev[type] - 1 }));
    setS3Stations(prev => ({ ...prev, process: prev.process + 1 }));
    setS3Logs(prev => [`> 派發 1 張 [${type}] 單進入加工站`, ...prev].slice(0, 6));
  }, [s3Inventory]);

  const executeTurn = useCallback(() => {
    tutorialSfx.type();
    setS3Turn(prev => prev + 1);

    const nextStations = { ...s3Stations };
    const logs = [`--- 回合 ${s3Turn} 結算 ---`];
    let eventQuote = null;

    const packed = Math.min(nextStations.pack, 2);
    nextStations.pack -= packed;
    if (packed > 0) logs.push(`✅ 包裝站出貨 ${packed} 單`);

    const newCompleted = s3Completed + packed;
    setS3Completed(newCompleted);

    let tested = Math.min(nextStations.test, 2);
    const failed = Math.random() > 0.8 ? 1 : 0;
    if (tested > 0 && failed > 0) {
      tested -= 1;
      logs.push('⚠️ 小黎抓出 1 筆不良品，退回報廢');
      eventQuote = { speaker: '小黎', text: '（指了指退回的工件）這個公差太大。重做。' };
    } else if (tested > 0) {
      logs.push(`🔎 測試站過關 ${tested} 單`);
    }
    nextStations.test -= (tested + failed);
    nextStations.pack += tested;

    const assembled = Math.min(nextStations.assemble, 3);
    nextStations.assemble -= assembled;
    nextStations.test += assembled;
    if (assembled > 0) logs.push(`🔧 組裝站完成 ${assembled} 單`);

    const processed = Math.min(nextStations.process, 2);
    if (nextStations.process > 2) {
      logs.push('🚨 加工站塞車！阿財伯開始罵人');
      eventQuote = { speaker: '阿財伯', text: '喂！少年仔！你東西堆成山了你沒看到喔？要壓死我啊！' };
    } else if (processed > 0 && !eventQuote && Math.random() > 0.6) {
      eventQuote = { speaker: '阿財伯', text: '機器熱了！料再拿來啊！' };
    }
    nextStations.process -= processed;
    nextStations.assemble += processed;
    if (processed > 0) logs.push(`⚙️ 加工站產出 ${processed} 單`);

    if (!eventQuote && packed > 0 && Math.random() > 0.5) {
      eventQuote = { speaker: '宇光', text: '呼...包完了。阿野，我要去抽菸，我不行了...' };
    } else if (!eventQuote && assembled > 0 && Math.random() > 0.5) {
      eventQuote = { speaker: '重威', text: '組裝暢通。下一個。' };
    }

    if (eventQuote) showQuote(eventQuote.speaker, eventQuote.text, 3500);

    setS3Stations(nextStations);
    setS3Logs(prev => [...logs, ...prev].slice(0, 8));

    const urgentDone = s3Inventory.urgent === 0 && nextStations.pack === 0 && nextStations.test === 0 && nextStations.assemble === 0 && nextStations.process === 0;
    if (s3Turn >= 8 || urgentDone) {
      if (newCompleted < 5) {
        setTimeout(() => setStage(STAGES.S3_FAIL_STORY), 2000);
      } else {
        setTimeout(() => setStage(STAGES.S3_PANEL), 2000);
      }
    }
  }, [s3Completed, s3Inventory.urgent, s3Stations, s3Turn, showQuote]);

  switch (stage) {
    case STAGES.TITLE:
      return <TutorialTitle onStart={() => setStage(STAGES.S1_STORY)} />;
    case STAGES.S1_STORY:
      return <StoryScreen title="STORY.LOG" icon={Zap} iconClassName="text-gray-800/20" dialogue={S1_STORY[dialogIdx]} onNext={() => advanceDialog(S1_STORY, STAGES.S1_GAME)} />;
    case STAGES.S1_GAME:
      return (
        <div className="relative">
          <StageOneGame
            s1Cards={s1Cards}
            s1Zones={s1Zones}
            selectedCard={selectedCard}
            setSelectedCard={setSelectedCard}
            setS1Cards={setS1Cards}
            setS1Zones={setS1Zones}
            showQuote={showQuote}
            onComplete={() => setStage(STAGES.S1_PANEL)}
          />
          <LiveQuote quote={activeQuote} />
        </div>
      );
    case STAGES.S1_PANEL:
      return <StageOnePanel onNext={() => setStage(STAGES.S2_STORY)} />;
    case STAGES.S2_STORY:
      return <StoryScreen title="STORY.LOG" icon={Truck} iconClassName="text-gray-800/20" dialogue={S2_STORY[dialogIdx]} onNext={() => advanceDialog(S2_STORY, STAGES.S2_GAME)} />;
    case STAGES.S2_GAME:
      return <StageTwoGame activeQuote={activeQuote} s2Nodes={s2Nodes} s2Cards={s2Cards} s2Turn={s2Turn} s2Logs={s2Logs} playCard={playS2Card} />;
    case STAGES.S2_PANEL:
      return <StageTwoPanel onNext={() => setStage(STAGES.S3_STORY)} />;
    case STAGES.S3_STORY:
      return <StoryScreen title="STORY.LOG" icon={HardHat} iconClassName="text-gray-800/20" dialogue={S3_STORY[dialogIdx]} onNext={() => advanceDialog(S3_STORY, STAGES.S3_GAME)} />;
    case STAGES.S3_FAIL_STORY:
      return (
        <StoryScreen
          title="SYSTEM.ERROR"
          icon={AlertTriangle}
          iconClassName="text-red-900/30"
          dialogue={S3_FAIL_STORY[dialogIdx]}
          isGlitch={dialogIdx >= 1}
          onNext={() => {
            if (dialogIdx < S3_FAIL_STORY.length - 1) {
              setDialogIdx(prev => prev + 1);
            } else {
              resetS3();
            }
          }}
        />
      );
    case STAGES.S3_GAME:
      return <StageThreeGame activeQuote={activeQuote} s3Inventory={s3Inventory} s3Stations={s3Stations} s3Turn={s3Turn} s3Logs={s3Logs} onDispatch={handleDispatch} onExecuteTurn={executeTurn} />;
    case STAGES.S3_PANEL:
      return <StageThreePanel onComplete={onComplete} />;
    default:
      return <TutorialTitle onStart={() => setStage(STAGES.S1_STORY)} />;
  }
}