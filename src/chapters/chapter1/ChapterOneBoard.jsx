import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Box,
  Cpu,
  Crosshair,
  DollarSign,
  FileText,
  HardHat,
  Map,
  Monitor,
  PhoneCall,
  Play,
  Scale,
  ShieldAlert,
  Terminal,
  TrendingUp,
  Truck,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { sfx } from './chapterOneAudio';
import {
  CHARACTERS,
  EVENTS_DB,
  MOVEMENT_CARDS,
  S1_FUTURE_DEMAND,
  S1_HISTORY_DEMAND,
  S5_LIVE_QUOTES,
  SPECIAL_CARDS,
} from './chapterOneData';
import { ResourcePanel } from './ChapterOneUI';

let chapterOneCardInstanceSeq = 1;
const makeCardInstance = (card) => ({ ...card, instance_id: `c1_${chapterOneCardInstanceSeq++}` });
const BoardGame = ({ mode, stats, setStats, onComplete }) => {
  const [board, setBoard] = useState([]);
  const [pos, setPos] = useState(0);
  const [hand, setHand] = useState([
    ...MOVEMENT_CARDS.slice(0, 3).map(makeCardInstance),
    makeCardInstance(SPECIAL_CARDS[1]),
    makeCardInstance(SPECIAL_CARDS[2]),
  ]);
  const [activeEvent, setActiveEvent] = useState(null);
  const [logs, setLogs] = useState([`系統初始化完成。模式: ${mode}`]);
  const [turn, setTurn] = useState(1);
  const [prediction, setPrediction] = useState(1000);
  const [predLocked, setPredLocked] = useState(false);
  const [scaleBal, setScaleBal] = useState(50);
  const [pendingMove, setPendingMove] = useState(null);
  const [forkModal, setForkModal] = useState(null);
  const [s2Path, setS2Path] = useState(null);
  const [s2PathProgress, setS2PathProgress] = useState(0);
  const [liveQuote, setLiveQuote] = useState(null);
  const [s5FailStreak, setS5FailStreak] = useState(0);
  const [s1Forecast, setS1Forecast] = useState(
    Array.from({ length: 6 }, () => ({ min: 900, max: 1300 })),
  );

  useEffect(() => {
    let newBoard = [];
    const length = mode === 'S1_PREDICT' ? 36 : mode === 'S5_SURVIVAL' ? 12 : 30;
    for (let i = 0; i < length; i += 1) {
      let type = 'green';
      if (i === 0 || i === length - 1) type = 'white';
      else if (mode === 'S5_SURVIVAL') type = 'red';
      else {
        const r = Math.random();
        if (mode === 'S1_PREDICT') type = 'blue';
        else if (mode === 'S2_FORK' && i > 10 && i < 20) type = 'green';
        else if (mode === 'S4_SCALE') type = r > 0.5 ? 'yellow' : r > 0.2 ? 'red' : 'green';
        else {
          if (r < 0.25) type = 'red';
          else if (r < 0.5) type = 'yellow';
          else if (r < 0.75) type = 'blue';
          else type = 'black';
        }
      }
      newBoard.push({
        id: i,
        type,
        demand: mode === 'S1_PREDICT' ? S1_HISTORY_DEMAND[i] : null,
        revealed: i <= (mode === 'S1_PREDICT' ? 5 : 3) || mode === 'S5_SURVIVAL',
      });
    }
    setBoard(newBoard);
  }, [mode]);

  const handleS1ForecastChange = (idx, field, value) => {
    const num = Number(value);
    setS1Forecast((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: Number.isFinite(num) ? num : 0 } : r)));
  };

  const handleS1Submit = () => {
    if (mode !== 'S1_PREDICT') return;
    const normalized = s1Forecast.map((r) => ({ min: Math.min(r.min, r.max), max: Math.max(r.min, r.max) }));
    const hits = S1_FUTURE_DEMAND.reduce((acc, actual, i) => (actual >= normalized[i].min && actual <= normalized[i].max ? acc + 1 : acc), 0);
    const nextSat = Math.max(35, Math.min(100, 35 + hits * 10 + Math.max(0, 10 - turn)));
    setStats((s) => ({ ...s, satisfaction: nextSat }));
    addLog(`📊 預測提交完成：命中 ${hits}/6，洪姊起始滿意度設為 ${nextSat}`);
    setTimeout(() => onComplete(), 800);
  };

  useEffect(() => {
    if (mode === 'S5_SURVIVAL' && S5_LIVE_QUOTES[pos]) {
      setLiveQuote(S5_LIVE_QUOTES[pos]);
      sfx.voice();
      const timer = setTimeout(() => setLiveQuote(null), 4000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [pos, mode]);

  const addLog = (msg) => {
    setLogs((p) => [msg, ...p].slice(0, 6));
  };

  const drawCard = (currentHand) => {
    if (currentHand.length >= 5) return currentHand;
    const deck = [...MOVEMENT_CARDS, ...MOVEMENT_CARDS, ...SPECIAL_CARDS];
    const newCard = deck[Math.floor(Math.random() * deck.length)];
    return [...currentHand, makeCardInstance(newCard)];
  };

  const executeMove = (moveSteps, cardName, currentHand, nextPosOverride = null) => {
    const nextPos = nextPosOverride !== null
      ? nextPosOverride
      : mode === 'S1_PREDICT'
        ? (pos + moveSteps) % board.length
        : Math.min(pos + moveSteps, board.length - 1);

    if (mode === 'S2_FORK' && pos < 10 && nextPos >= 10 && !s2Path) {
      setForkModal({ nextPos, cardName, currentHand });
      return;
    }

    if (mode === 'S2_FORK' && s2Path && moveSteps > 0) {
      const prevProgress = s2PathProgress;
      const nextProgress = prevProgress + moveSteps;
      if (s2Path === 'chase') {
        const prevPenaltyTicks = Math.floor(prevProgress / 3);
        const nextPenaltyTicks = Math.floor(nextProgress / 3);
        const deltaTicks = Math.max(0, nextPenaltyTicks - prevPenaltyTicks);
        if (deltaTicks > 0) {
          const moraleLoss = deltaTicks * 5;
          setStats((s) => ({ ...s, morale: s.morale - moraleLoss }));
          addLog(`⚠️ 追逐產能線趕工壓力，士氣 -${moraleLoss}`);
        }
      } else if (s2Path === 'level') {
        const prevPenaltyTicks = Math.floor(prevProgress / 5);
        const nextPenaltyTicks = Math.floor(nextProgress / 5);
        const deltaTicks = Math.max(0, nextPenaltyTicks - prevPenaltyTicks);
        if (deltaTicks > 0) {
          const invGain = deltaTicks * 200;
          setStats((s) => ({ ...s, inventory: s.inventory + invGain }));
          addLog(`📦 平滑產能線庫存堆積，庫存 +${invGain}`);
        }
      }
      setS2PathProgress(nextProgress);
    }

    setPos(nextPos);
    setTurn((t) => t + 1);
    addLog(`> 打出 [${cardName}]，前進 ${moveSteps} 步.`);

    const node = board[nextPos];
    if (mode !== 'S1_PREDICT' && node.type === 'white' && nextPos === board.length - 1) {
      handleMonthEnd();
    } else if (node.type === 'red') {
      if (stats.shield) {
        sfx.confirm();
        addLog('🛡️ 絕對迴避發動！抵銷紅色危機！');
        setStats((s) => ({ ...s, shield: false }));
      } else {
        sfx.crisis();
        setActiveEvent({ type: 'red', data: EVENTS_DB.red[Math.floor(Math.random() * EVENTS_DB.red.length)] });
      }
    } else if (node.type === 'yellow') {
      sfx.event();
      setActiveEvent({ type: 'yellow', data: EVENTS_DB.yellow[Math.floor(Math.random() * EVENTS_DB.yellow.length)] });
    } else if (node.type === 'blue') {
      sfx.event();
      setActiveEvent({ type: 'blue', data: EVENTS_DB.blue[Math.floor(Math.random() * EVENTS_DB.blue.length)] });
    } else if (node.type === 'black') {
      sfx.event();
      const fate = EVENTS_DB.black[Math.floor(Math.random() * EVENTS_DB.black.length)];
      addLog(`⬛ 命運: ${fate.name} - ${fate.log}`);
      setStats(fate.effect);
    } else {
      addLog('🟢 產線安全運轉一天。');
    }

    setBoard((b) => b.map((n, i) => (i > nextPos && i <= nextPos + 3 ? { ...n, revealed: true } : n)));
    setHand(drawCard(currentHand));
  };

  const handleCardPlay = (card) => {
    if (mode === 'S1_PREDICT' && turn > 10) {
      sfx.error();
      addLog('⏳ 第一節為限時情報蒐集：已超過 10 回合，請提交 6 個月需求區間預測。');
      return;
    }

    if (stats.cash < (card.cost || 0)) {
      sfx.error();
      addLog('❌ 現金不足，無法打出此牌！');
      return;
    }

    setStats((s) => ({
      ...s,
      cash: s.cash - (card.cost || 0),
      morale: s.morale + (card.morale || 0),
      production: s.production + (card.out || 0),
    }));

    const newHand = hand.filter((c) => c.instance_id !== card.instance_id);

    if (card.type === 'special') {
      sfx.confirm();
      if (card.effect === 'reveal_5') {
        setBoard((b) => b.map((node, i) => (i > pos && i <= pos + 5 ? { ...node, revealed: true } : node)));
        addLog('👁️ 言少展開模型，前方 5 格情報揭露');
      } else if (card.effect === 'cancel_red') {
        addLog('🛡️ 小黎發動絕對迴避，下次紅格無效');
        setStats((s) => ({ ...s, shield: true }));
      } else if (card.effect === 'morale_up') {
        addLog('🍺 阿野江湖救急，士氣大幅回升');
        setStats((s) => ({ ...s, morale: s.morale + 20 }));
      } else if (card.effect === 'delay_board') {
        addLog('🙇 志明土下座！滿意度下降，但爭取到時間');
        setBoard((b) => {
          const nb = [...b];
          nb.splice(
            nb.length - 1,
            0,
            { id: 991, type: 'green', revealed: true },
            { id: 992, type: 'green', revealed: true },
            { id: 993, type: 'green', revealed: true },
          );
          return nb;
        });
        setStats((s) => ({ ...s, satisfaction: s.satisfaction - 5 }));
      } else if (card.effect === 'turnover_prod') {
        addLog('🔧 宇光廢料魔改！犧牲週轉率換產出');
        setStats((s) => ({ ...s, turnover: s.turnover - 0.5, production: s.production + 50 }));
      } else if (card.effect === 'skip_crisis') {
        addLog('💪 重威一人扛！強行推進，士氣重創');
        setStats((s) => ({ ...s, morale: s.morale - 15 }));
        executeMove(3, card.name, newHand);
        return;
      }
      setHand(drawCard(newHand));
      return;
    }

    if (card.id === 'm4') {
      if (mode === 'S2_FORK' && s2Path) {
        const nextPath = s2Path === 'chase' ? 'level' : 'chase';
        setS2Path(nextPath);
        addLog(`🔀 外包急件啟用路線切換：${nextPath === 'chase' ? '追逐產能線' : '平滑產能線'}`);
      }
      setPendingMove({ card, newHand });
      return;
    }

    const move = card.steps[0] === card.steps[1] ? card.steps[0] : Math.floor(Math.random() * (card.steps[1] - card.steps[0] + 1)) + card.steps[0];
    executeMove(move, card.name, newHand);
  };

  const handlePendingMove = (steps) => {
    sfx.click();
    executeMove(steps, pendingMove.card.name, pendingMove.newHand);
    setPendingMove(null);
  };

  const handleForkDecision = (path) => {
    sfx.confirm();
    setS2Path(path);
    if (path === 'chase') {
      addLog('🔄 選擇了【追逐產能線】！前方紅格機率大增。');
      setBoard((b) => b.map((n, i) => (i >= 10 && i < board.length - 1 ? { ...n, type: Math.random() > 0.3 ? 'red' : 'yellow', revealed: false } : n)));
    } else {
      addLog('🔄 選擇了【平滑產能線】！前方綠格增多，注意庫存壓力。');
      setBoard((b) => b.map((n, i) => (i >= 10 && i < board.length - 1 ? { ...n, type: Math.random() > 0.3 ? 'green' : 'blue', revealed: false } : n)));
    }
    const { nextPos, cardName, currentHand } = forkModal;
    setForkModal(null);
    executeMove(nextPos - pos, cardName, currentHand, nextPos);
  };

  const handleEventChoice = (choiceData, eventObj, cardToConsume = null) => {
    sfx.confirm();

    if (cardToConsume) {
      setHand((h) => removeFirstByCardId(h, cardToConsume));
    }

    if (choiceData.cash) setStats((s) => ({ ...s, cash: s.cash + choiceData.cash }));
    if (choiceData.sat) setStats((s) => ({ ...s, satisfaction: s.satisfaction + choiceData.sat }));
    if (choiceData.turn) setStats((s) => ({ ...s, turnover: s.turnover + choiceData.turn }));
    if (choiceData.morale) setStats((s) => ({ ...s, morale: s.morale + choiceData.morale }));
    if (choiceData.prod) setStats((s) => ({ ...s, production: s.production + choiceData.prod }));
    if (choiceData.inv) setStats((s) => ({ ...s, inventory: s.inventory + choiceData.inv }));
    if (choiceData.intel) setStats((s) => ({ ...s, intel: s.intel + choiceData.intel }));

    if (mode === 'S4_SCALE') {
      if (choiceData.sat && choiceData.sat < 0) setScaleBal((b) => Math.max(0, b - 15));
      if (choiceData.turn && choiceData.turn < 0) setScaleBal((b) => Math.min(100, b + 15));
    }

    const eventMsg = choiceData.msg || choiceData.name || eventObj.name || '確認';
    addLog(`事件判定：${eventMsg}`);

    if (mode === 'S5_SURVIVAL' && activeEvent?.type === 'red') {
      const isFail = choiceData === activeEvent.data.fail;
      if (!isFail) {
        setS5FailStreak(0);
        setStats((s) => ({ ...s, morale: s.morale + 3 }));
        addLog('✅ 危機處置成功，團隊士氣 +3');
      } else {
        setS5FailStreak((p) => {
          const next = p + 1;
          if (next >= 2) {
            setStats((s) => ({ ...s, satisfaction: s.satisfaction - 8, cash: s.cash - 15000, morale: s.morale - 8 }));
            addLog('💥 連續失敗連鎖：洪姊不滿、現金失血、士氣崩盤');
            return 0;
          }
          return next;
        });
      }
    }

    setActiveEvent(null);
  };

  const handleMonthEnd = () => {
    sfx.confirm();
    addLog('🏁 本月排程結束，進行月底結算...');

    let penaltyMsg = '';
    if (mode === 'S3_BOARD') {
      const error = Math.abs(prediction - 1200);
      if (error > 300) {
        setStats((s) => ({ ...s, satisfaction: s.satisfaction - 15 }));
        penaltyMsg = '預測誤差過大，滿意度-15';
      } else {
        setStats((s) => ({ ...s, satisfaction: s.satisfaction + 10 }));
        penaltyMsg = '預測精準，滿意度+10';
      }
    }
    if (mode === 'S2_FORK' && s2Path === 'level') {
      const holdingCost = Math.max(0, Math.floor(stats.inventory / 100) * 600);
      if (holdingCost > 0) {
        setStats((s) => ({ ...s, cash: s.cash - holdingCost }));
        addLog(`月末持有成本扣除：-$${holdingCost.toLocaleString()}`);
      }
    }

    if (mode === 'S4_SCALE') {
      const tilt = Math.abs(scaleBal - 50);
      if (tilt > 20) {
        if (scaleBal < 50) {
          setStats((s) => ({ ...s, satisfaction: s.satisfaction - 30 }));
          penaltyMsg = '天秤失衡（服務水準端崩盤），滿意度-30';
        } else {
          setStats((s) => ({ ...s, cash: s.cash - 80000 }));
          penaltyMsg = '天秤失衡（庫存週轉端崩盤），現金流-8萬';
        }
      } else {
        setStats((s) => ({ ...s, turnover: s.turnover + 1 }));
        penaltyMsg = '天秤維持平衡，週轉率健康提升';
      }
    }

    if (penaltyMsg) addLog(`結算報告：${penaltyMsg}`);

    setTimeout(() => {
      onComplete();
    }, 2500);
  };

  const NodeColor = { red: 'bg-red-500', blue: 'bg-blue-500', yellow: 'bg-yellow-500', green: 'bg-green-500', black: 'bg-gray-800', white: 'bg-white' };

  return (
    <div className="flex-1 flex flex-col sm:flex-row h-full">
      <div className="flex-1 flex flex-col p-2 sm:p-4 relative">
        {mode === 'S3_BOARD' && (
          <div className="mb-4 bg-blue-900/20 border border-blue-500 p-3 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="text-sm text-blue-400">移動平均預測線 (受情報影響)</div>
            <div className="flex items-center gap-4">
              <div className="text-xl font-bold text-white">{prediction} 顆</div>
              <button
                className="bg-blue-600 px-4 py-1 text-white text-sm hover:bg-blue-500 disabled:opacity-50"
                disabled={predLocked}
                onClick={() => {
                  sfx.click();
                  setPredLocked(true);
                  addLog(`🔒 預測已鎖定！月底將以 ${prediction} 結算。`);
                }}
              >
                {predLocked ? '已鎖定' : '鎖定預測'}
              </button>
            </div>
          </div>
        )}

        {mode === 'S1_PREDICT' && (
          <div className="mb-4 bg-cyan-900/20 border border-cyan-500 p-3">
            <div className="text-sm text-cyan-300 font-bold mb-2">第一節：簽約前的賭局（限時 10 回合情報蒐集）</div>
            <div className="text-xs text-cyan-100 mb-3">規則：36 格歷史數據棋盤，初始 6 格可見。請在第 10 回合內提交未來 6 個月需求區間預測。</div>
            <div className="text-xs text-gray-300 mb-2">目前回合：{turn}/10</div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2 mb-3">
              {s1Forecast.map((r, i) => (
                <div key={`f_${i}`} className="border border-cyan-700/60 p-2 bg-black/30">
                  <div className="text-[11px] text-cyan-300 mb-1">未來第 {i + 1} 月區間</div>
                  <div className="flex items-center gap-1 text-xs">
                    <input
                      type="number"
                      value={r.min}
                      onChange={(e) => handleS1ForecastChange(i, 'min', e.target.value)}
                      className="w-full bg-black border border-cyan-700 px-1 py-1 text-cyan-100"
                    />
                    <span className="text-cyan-500">~</span>
                    <input
                      type="number"
                      value={r.max}
                      onChange={(e) => handleS1ForecastChange(i, 'max', e.target.value)}
                      className="w-full bg-black border border-cyan-700 px-1 py-1 text-cyan-100"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button onClick={handleS1Submit} className="bg-cyan-600 hover:bg-cyan-500 text-black font-bold px-4 py-2 text-sm">
              提交未來 6 個月需求區間預測
            </button>
          </div>
        )}

        {mode === 'S4_SCALE' && (
          <div className="mb-8 bg-gray-900/50 border border-gray-700 p-4 flex flex-col items-center relative overflow-hidden">
            <div className="text-sm text-gray-400 mb-4 font-bold flex items-center gap-2">
              <Scale size={16} /> 服務水準 vs 存貨週轉率 天秤
            </div>
            <div className="w-full max-w-md h-2 bg-gray-600 relative rounded-full">
              <div
                className="absolute top-1/2 -mt-4 w-8 h-8 bg-yellow-500 rounded-full transition-all duration-500 shadow-[0_0_15px_yellow] flex items-center justify-center border-2 border-white"
                style={{ left: `${scaleBal}%`, transform: 'translateX(-50%)' }}
              >
                ⚖️
              </div>
              <div className="absolute -top-6 left-0 text-xs font-bold text-red-400">← 服務危機</div>
              <div className="absolute -top-6 right-0 text-xs font-bold text-blue-400">週轉危機 →</div>
            </div>
          </div>
        )}

        {mode === 'S5_SURVIVAL' && (
          <div className="mb-4 text-center border border-red-500 bg-red-900/20 py-2 animate-pulse text-red-400 font-bold tracking-widest relative">!!! BLACK SWAN EVENT DETECTED !!!</div>
        )}

        {mode === 'S5_SURVIVAL' && liveQuote && (
          <div className="absolute top-[80px] left-1/2 transform -translate-x-1/2 z-20 w-11/12 max-w-sm animate-bounce">
            <div className={`bg-black/95 border-2 ${CHARACTERS[liveQuote.speaker].border} p-3 shadow-[0_0_20px_rgba(255,0,0,0.5)] flex gap-3`}>
              <div className={`w-12 h-12 shrink-0 border ${CHARACTERS[liveQuote.speaker].border} flex items-center justify-center ${CHARACTERS[liveQuote.speaker].bg}`}>
                {React.createElement(CHARACTERS[liveQuote.speaker].icon, { size: 24, className: CHARACTERS[liveQuote.speaker].color })}
              </div>
              <div>
                <div className={`${CHARACTERS[liveQuote.speaker].color} font-bold text-xs flex items-center gap-1`}>
                  <Activity size={12} className="animate-pulse" /> {liveQuote.speaker} (現場頻道)
                </div>
                <div className="text-white text-sm mt-1">{liveQuote.text}</div>
              </div>
            </div>
          </div>
        )}

        <div className={`bg-black/80 border p-4 rounded-lg mb-4 flex-1 overflow-y-auto ${mode === 'S5_SURVIVAL' ? 'border-red-900 shadow-[0_0_15px_rgba(255,0,0,0.3)]' : 'border-green-900'}`}>
          <div className="text-xs text-gray-500 mb-4">排程時間軸 (Month Progress)</div>
          <div className="flex flex-wrap gap-2 relative">
            {board.map((node, i) => (
              <div
                key={i}
                className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center border text-xs sm:text-sm font-bold relative transition-all duration-300
                 ${pos === i ? 'border-white shadow-[0_0_15px_white] scale-125 z-10' : 'border-gray-800'}
                 ${node.revealed ? NodeColor[node.type] : 'bg-gray-900 text-gray-700'}
               `}
              >
                {pos === i && <Zap size={16} className="text-black absolute -top-4 animate-bounce drop-shadow-[0_0_5px_white]" />}
                {node.revealed ? (mode === 'S1_PREDICT' ? node.demand : i) : '?'}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-black border border-gray-800 h-28 p-3 text-xs font-mono overflow-y-auto mb-4 leading-relaxed">
          {logs.map((l, i) => (
            <div key={i} className={i === 0 ? 'text-green-400 font-bold' : 'text-gray-500'}>
              {l}
            </div>
          ))}
        </div>

        <div className="mt-auto relative">
          <div className="text-xs text-gray-400 mb-2 font-bold">手牌區 (回合 {turn})</div>

          {pendingMove && (
            <div className="absolute inset-0 z-10 bg-black/90 flex flex-col items-center justify-center border border-emerald-500 p-2">
              <div className="text-sm text-emerald-400 mb-2">請選擇外包急件的推進步數：</div>
              <div className="flex gap-4">
                {[1, 2, 3, 4].map((s) => (
                  <button key={s} onClick={() => handlePendingMove(s)} className="w-10 h-10 border border-emerald-500 hover:bg-emerald-900 text-white font-bold">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {hand.map((c) => (
              <button
                key={c.instance_id}
                onClick={() => handleCardPlay(c)}
                disabled={!!activeEvent || !!pendingMove || !!forkModal}
                className={`shrink-0 w-32 sm:w-36 p-3 text-left border ${c.type === 'special' ? 'bg-indigo-950/40 border-indigo-500 hover:bg-indigo-900' : 'bg-gray-900 border-gray-700 hover:bg-gray-800'} transition-all disabled:opacity-30 disabled:cursor-not-allowed`}
              >
                <div className={`font-bold text-sm mb-1 ${c.type === 'special' ? 'text-indigo-400' : 'text-white'} truncate`}>{c.name}</div>
                <div className="text-[10px] text-gray-400 h-8 line-clamp-2 leading-tight">{c.desc}</div>
                {c.cost > 0 && <div className="text-[10px] text-red-400 mt-2 font-bold">-${c.cost.toLocaleString()}</div>}
              </button>
            ))}
          </div>
        </div>

        {forkModal && (
          <div className="absolute inset-0 z-40 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md">
            <div className="w-full max-w-lg border-2 border-emerald-600 bg-gray-950 p-6 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
              <h3 className="text-2xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
                <ArrowRight /> 產能岔路
              </h3>
              <p className="text-gray-300 text-sm mb-6">阿泰師：產線不能說開就開、說關就關。前方是岔路，選一條你願意承擔後果的路。</p>
              <div className="space-y-4">
                <button className="w-full p-4 border border-red-500 bg-red-950/30 hover:bg-red-900/50 text-left transition-colors" onClick={() => handleForkDecision('chase')}>
                  <div className="text-red-400 font-bold mb-1 text-lg">追逐產能線 (Chase)</div>
                  <div className="text-xs text-gray-400">前方危機四伏。優點：庫存壓力極低。缺點：持續趕工將大幅消耗團隊士氣。</div>
                </button>
                <button className="w-full p-4 border border-blue-500 bg-blue-950/30 hover:bg-blue-900/50 text-left transition-colors" onClick={() => handleForkDecision('level')}>
                  <div className="text-blue-400 font-bold mb-1 text-lg">平滑產能線 (Level)</div>
                  <div className="text-xs text-gray-400">前方相對平穩。優點：士氣安全。缺點：月底結算時，庫存將堆積如山。</div>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeEvent && (
          <div className="absolute inset-0 z-30 bg-black/85 flex items-center justify-center p-4 backdrop-blur-sm">
            <div
              className={`w-full max-w-md border-2 bg-gray-950 p-5 flex flex-col max-h-[90vh] overflow-y-auto
              ${activeEvent.type === 'red' ? 'border-red-600 shadow-[0_0_30px_rgba(255,0,0,0.4)]' : activeEvent.type === 'yellow' ? 'border-yellow-600 shadow-[0_0_30px_rgba(255,255,0,0.4)]' : 'border-blue-600 shadow-[0_0_30px_rgba(0,0,255,0.4)]'}`}
            >
              <h3
                className={`text-xl font-bold mb-3 flex items-center gap-2 border-b pb-2
                ${activeEvent.type === 'red' ? 'text-red-500 border-red-900' : activeEvent.type === 'yellow' ? 'text-yellow-500 border-yellow-900' : 'text-blue-500 border-blue-900'}`}
              >
                {activeEvent.type === 'red' && <AlertTriangle className="animate-pulse" />}
                {activeEvent.type === 'yellow' && <Scale />}
                {activeEvent.type === 'blue' && <Activity />}
                {activeEvent.data.name}
              </h3>

              <p className="text-gray-300 text-sm mb-4 leading-relaxed">{activeEvent.data.desc}</p>

              {activeEvent.type === 'red' && (
                <div className="space-y-3 mt-auto">
                  <div className="text-xs text-gray-400 mb-2 border-b border-gray-800 pb-1">請選擇應對方案：</div>

                  {activeEvent.data.solutions.map((sol, idx) => {
                    const canUse = sol.check(stats, hand);
                    return (
                      <div key={idx} className={`p-3 border text-sm ${canUse ? 'border-green-500 bg-green-900/20' : 'border-gray-800 bg-gray-900/50 opacity-60'}`}>
                        <div className="flex justify-between items-center mb-2">
                          <span className={`${canUse ? 'text-green-400 font-bold' : 'text-gray-500'} flex items-center gap-2`}>
                            {sol.type === 'card' ? <Zap size={14} /> : <Box size={14} />} {sol.name}
                          </span>
                          <span className="text-[10px] text-gray-400 border border-gray-700 px-1">{sol.checkDesc}</span>
                        </div>
                        {canUse ? (
                          <button className="w-full py-2 bg-green-800/40 hover:bg-green-700 text-white font-bold transition-colors text-xs" onClick={() => handleEventChoice(sol.pass, activeEvent.data, sol.consumeCard)}>
                            執行此方案
                          </button>
                        ) : (
                          <div className="text-[10px] text-red-500 text-center py-1">條件不符</div>
                        )}
                      </div>
                    );
                  })}

                  <div className="mt-4 pt-4 border-t border-red-900/50">
                    <div className="text-red-400 text-xs mb-2">無法處理危機時的代價：{activeEvent.data.fail.msg}</div>
                    <button className="w-full py-3 bg-red-900/30 hover:bg-red-800 border border-red-500 text-white font-bold transition-colors text-sm" onClick={() => handleEventChoice(activeEvent.data.fail, activeEvent.data)}>
                      承受損失
                    </button>
                  </div>
                </div>
              )}

              {activeEvent.type === 'yellow' && (
                <div className="flex flex-col gap-3 mt-auto">
                  <button className="p-3 bg-yellow-900/20 border border-yellow-700 text-yellow-500 hover:bg-yellow-800 transition-colors text-left text-sm" onClick={() => handleEventChoice(activeEvent.data.optA, activeEvent.data)}>
                    <span className="font-bold">方案 A:</span> {activeEvent.data.optA.name}
                  </button>
                  <button className="p-3 bg-gray-900 border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors text-left text-sm" onClick={() => handleEventChoice(activeEvent.data.optB, activeEvent.data)}>
                    <span className="font-bold">方案 B:</span> {activeEvent.data.optB.name}
                  </button>
                </div>
              )}

              {activeEvent.type === 'blue' && (
                <button
                  className="w-full p-3 bg-blue-900/20 border border-blue-500 text-blue-400 hover:bg-blue-800 font-bold transition-colors mt-auto"
                  onClick={() => {
                    if (mode === 'S3_BOARD') setPrediction((p) => p + (Math.random() > 0.5 ? 150 : -150));
                    handleEventChoice({ intel: 1, msg: activeEvent.data.buffDesc }, activeEvent.data);
                  }}
                >
                  收下情報 (+1 情報點)
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <ResourcePanel stats={stats} />
    </div>
  );
};

export { BoardGame };

