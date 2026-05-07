import React, { useState } from 'react';
import { Activity, AlertTriangle, ArrowRight, Box, Check, HardHat, Play, TrendingUp, Truck, Wrench } from 'lucide-react';
import { TutorialLayout, LiveQuote } from './TutorialUI.jsx';
import { S2_RISKS, TITLE_ICON } from './tutorialData.js';
import { tutorialSfx } from './tutorialAudio.js';

export const TutorialTitle = ({ onStart }) => {
  const Icon = TITLE_ICON;

  return (
    <TutorialLayout title="LOGIN.EXE">
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8 px-4 max-w-3xl mx-auto w-full">
        <div className="relative">
          <Icon size={88} className="text-emerald-500 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-widest mb-2">生管求生</h1>
          <h2 className="text-xl sm:text-2xl text-emerald-400 font-bold border-b-2 border-emerald-500/50 pb-2">那天，廠長跑路了</h2>
        </div>
        <p className="max-w-xl text-gray-300 text-base leading-relaxed border border-green-900/50 bg-green-950/20 p-5 text-left rounded-sm">
          「這不是教學，這是一場災難。<br /><br />
          身為剛報到的生管菜鳥，你必須在老闆跑路的24小時內，穩定產線、安撫客戶、讓工廠活下去。」
        </p>
        <button
          onClick={() => { tutorialSfx.confirm(); onStart(); }}
          className="group relative px-8 py-3 bg-emerald-900/40 border border-emerald-500 text-emerald-300 font-bold hover:bg-emerald-500 hover:text-black transition-all"
        >
          <span className="flex items-center gap-2">
            <Play size={18} /> 開始值班 (START)
          </span>
          <div className="absolute inset-0 border border-emerald-400 scale-105 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </button>
      </div>
    </TutorialLayout>
  );
};

export const StageOneGame = ({ s1Cards, s1Zones, selectedCard, setSelectedCard, setS1Cards, setS1Zones, showQuote, onComplete }) => {
  const handleZoneClick = (zoneType) => {
    if (!selectedCard) return;
    if (selectedCard.type === zoneType) {
      tutorialSfx.confirm();
      setS1Zones(prev => ({ ...prev, [zoneType]: [...prev[zoneType], selectedCard] }));
      setS1Cards(prev => prev.filter(c => c.id !== selectedCard.id));
      setSelectedCard(null);
      showQuote(null, null, 0);
      if (s1Cards.length === 1) {
        setTimeout(onComplete, 1500);
      }
      return;
    }

    tutorialSfx.error();
    let taunt = '你在亂分什麼？再想想！';
    if (selectedCard.id === 'c1' && zoneType === 'OUTPUT') taunt = '你把阿財伯的脾氣當成品賣？誰會買？人是輸入資源！';
    else if (selectedCard.id === 'c6' && zoneType === 'INPUT') taunt = '訂單是你要想辦法生出來的結果！把它當輸入原料，你是想做夢嗎？';
    else if (selectedCard.id === 'c2' && zoneType === 'OUTPUT') taunt = '你把壞掉的機台當成品出貨給客戶看看，保證你死得很難看。';
    else if (zoneType === 'PROCESS') taunt = '這東西能幫你把原料變成成品嗎？不能！那它就不是轉換程序！';

    showQuote('阿泰師', taunt, 4000);
    setSelectedCard(null);
  };

  return (
    <TutorialLayout title="SYS.MODULE.IPO">
      <LiveQuote quote={null} />
      <div className="flex-1 flex flex-col min-h-0 max-w-6xl mx-auto w-full">
        <div className="text-center mb-5 px-2">
          <h2 className="text-xl sm:text-2xl font-bold text-blue-400">任務一：資源盤點 (IPO 模型)</h2>
          <p className="text-sm sm:text-base text-gray-400">點選下方卡牌，再點選對應的分類區域。分錯會遭到阿泰師嘲諷。</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 mb-6 flex-1 min-h-0 px-1">
          {['INPUT', 'PROCESS', 'OUTPUT'].map((zone, i) => {
            const colors = ['border-blue-500 text-blue-400', 'border-orange-500 text-orange-400', 'border-green-500 text-green-400'];
            const titles = ['輸入 (Input)', '轉換 (Process)', '輸出 (Output)'];
            return (
              <div
                key={zone}
                onClick={() => handleZoneClick(zone)}
                className={`border-2 border-dashed ${colors[i]} p-3 sm:p-5 rounded-sm flex flex-col bg-black/40 cursor-pointer hover:bg-white/5 transition-colors min-h-[190px] md:min-h-[280px]`}
              >
                <h3 className="font-bold text-sm sm:text-base text-center border-b border-current pb-2 mb-3">{titles[i]}</h3>
                <div className="flex-1 flex flex-col gap-2 overflow-auto">
                  {s1Zones[zone].map(c => (
                    <div key={c.id} className="bg-gray-800 text-gray-200 text-sm p-2 border border-gray-600 rounded-sm">
                      {c.name}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-40 md:h-36 border-t-2 border-green-900 pt-4 relative overflow-hidden">
          <div className="absolute -top-3 left-4 bg-[#050905] px-2 text-xs text-green-600">待分類資源</div>
          <div className="flex gap-3 overflow-x-auto pb-2 px-1">
            {s1Cards.map(c => (
              <button
                key={c.id}
                onClick={() => { tutorialSfx.click(); setSelectedCard(c); }}
                className={`shrink-0 w-40 min-h-[104px] p-3 text-left border rounded-sm ${selectedCard?.id === c.id ? 'border-white bg-white/10 ring-2 ring-white/50' : 'border-gray-600 bg-gray-900'} hover:border-gray-400 transition-all`}
              >
                <div className="font-bold text-base text-white truncate">{c.name}</div>
                <div className="text-xs text-gray-400 mt-2 leading-relaxed line-clamp-3">{c.desc}</div>
              </button>
            ))}
            {s1Cards.length === 0 && <div className="text-center w-full text-green-500 self-center animate-pulse">盤點完成，生成報告中...</div>}
          </div>
        </div>
      </div>
    </TutorialLayout>
  );
};

export const StageOnePanel = ({ onNext }) => (
  <TutorialLayout title="DASHBOARD.IPO">
    <div className="flex-1 flex flex-col items-center justify-center max-w-3xl mx-auto w-full px-4">
      <h2 className="text-2xl font-bold text-white mb-6 border-b border-green-500 pb-2 w-full text-center">
        <Activity className="inline mr-2 text-green-500" /> 輸入盤點儀表板
      </h2>

      <div className="w-full overflow-x-auto mb-8">
      <table className="w-full min-w-[680px] text-left border-collapse text-sm sm:text-base">
        <thead>
          <tr className="border-b-2 border-green-700 text-green-400">
            <th className="p-2">資源項目</th>
            <th className="p-2">當前狀態</th>
            <th className="p-2">影響預估</th>
          </tr>
        </thead>
        <tbody className="text-gray-300">
          <tr className="border-b border-gray-800"><td className="p-2">人力</td><td className="p-2 text-red-400">阿財伯罷工 (-30%)</td><td className="p-2">產能上限下降</td></tr>
          <tr className="border-b border-gray-800"><td className="p-2">機台</td><td className="p-2 text-red-400">三號機待修 (-25%)</td><td className="p-2">加工速度減緩</td></tr>
          <tr className="border-b border-gray-800"><td className="p-2">原料</td><td className="p-2 text-yellow-400">在路上 (庫存0)</td><td className="p-2">隨時面臨斷料</td></tr>
          <tr className="border-b border-gray-800"><td className="p-2">法(管理)</td><td className="p-2 text-red-500 animate-pulse">廠長跑路</td><td className="p-2">群龍無首</td></tr>
          <tr><td className="p-2">環境</td><td className="p-2 text-blue-400">颱風接近</td><td className="p-2">物流中斷高風險</td></tr>
        </tbody>
      </table>
      </div>

      <div className="bg-gray-900 border border-gray-600 p-4 sm:p-5 w-full mb-6 relative rounded-sm">
        <div className="absolute top-0 right-0 p-2 text-emerald-500"><Activity size={40} className="opacity-20" /></div>
        <div className="text-xs text-emerald-500 mb-2 font-bold">阿泰師的決策要求：</div>
        <p className="text-white mb-4">「三個破洞，你只有一塊補丁。身為生管，你第一步要救哪裡？」</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button onClick={() => { tutorialSfx.confirm(); onNext(); }} className="p-3 border border-yellow-600 text-yellow-500 hover:bg-yellow-900/30 text-sm sm:text-base">🔧 優先修機台</button>
          <button onClick={() => { tutorialSfx.confirm(); onNext(); }} className="p-3 border border-blue-600 text-blue-500 hover:bg-blue-900/30 text-sm sm:text-base">📞 狂打催料電話</button>
          <button onClick={() => { tutorialSfx.confirm(); onNext(); }} className="p-3 border border-orange-600 text-orange-500 hover:bg-orange-900/30 text-sm sm:text-base">🍺 買涼的安撫阿財伯</button>
        </div>
      </div>
    </div>
  </TutorialLayout>
);

export const StageTwoGame = ({ activeQuote, s2Nodes, s2Cards, s2Turn, s2Logs, playCard }) => {
  const NodeUI = ({ label, val }) => (
    <div className="flex flex-col items-center gap-2 min-w-[74px] sm:min-w-[102px]">
      <div className={`w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 flex items-center justify-center text-base sm:text-lg font-bold shadow-[0_0_14px_rgba(0,0,0,0.35)] ${val < 30 ? 'border-red-500 text-red-500 animate-pulse bg-red-900/20' : val < 60 ? 'border-yellow-500 text-yellow-500 bg-yellow-900/20' : 'border-green-500 text-green-500 bg-green-900/20'} bg-black`}>
        {val}%
      </div>
      <div className="text-[11px] sm:text-sm text-gray-300 text-center leading-snug max-w-[88px] sm:max-w-[120px]">{label}</div>
    </div>
  );

  return (
    <TutorialLayout title="SYS.MODULE.SUPPLY_CHAIN">
      <LiveQuote quote={activeQuote} />
      <div className="flex-1 flex flex-col min-h-0 max-w-6xl mx-auto w-full">
        <div className="text-center mb-5 px-2">
          <h2 className="text-xl sm:text-2xl font-bold text-orange-400">任務二：供應鏈維穩</h2>
          <p className="text-sm sm:text-base text-gray-400">打出手牌，說服各節點配合。任何節點歸零，供應鏈就會斷裂。</p>
          <div className="text-base mt-2 text-white font-semibold">回合: {s2Turn}/5</div>
        </div>

        <div className="w-full border border-orange-900/40 rounded-sm bg-[linear-gradient(180deg,rgba(10,10,10,0.82),rgba(16,8,4,0.76))] shadow-[0_0_20px_rgba(255,140,0,0.08)] px-3 py-6 sm:px-8 sm:py-9 mb-5">
        <div className="flex justify-between items-start gap-5 sm:gap-8 px-1 sm:px-2 py-0 relative overflow-x-auto">
          <div className="absolute top-8 sm:top-12 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-orange-500/30 to-transparent -z-10 -translate-y-1/2 hidden sm:block"></div>
          <NodeUI label="供應商 (言少)" val={s2Nodes.supplier} />
          <NodeUI label="進貨 (重威)" val={s2Nodes.transport} />
          <NodeUI label="工廠 (阿野)" val={s2Nodes.factory} />
          <NodeUI label="出貨 (志明)" val={s2Nodes.logistics} />
          <NodeUI label="客戶 (洪姊)" val={s2Nodes.customer} />
        </div>
        </div>

        <div className="bg-black/80 border border-gray-800 p-3 h-32 sm:h-28 overflow-hidden text-sm text-green-600 mb-5 font-mono rounded-sm">
          {s2Logs.map((l, i) => <div key={i} className={i === 0 ? 'text-green-400' : ''}>{l}</div>)}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3 mt-auto">
          {s2Cards.map(c => (
            <button
              key={c.id}
              onClick={() => playCard(c)}
              className="border border-orange-700 bg-orange-950/30 p-3 sm:p-4 hover:bg-orange-900/55 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(255,120,0,0.16)] text-left transition-all min-h-[126px] sm:min-h-[138px] rounded-sm"
            >
              <div className="font-bold text-base sm:text-lg text-orange-400 mb-2">{c.name}</div>
              <div className="text-xs sm:text-sm text-gray-300 leading-relaxed">{c.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </TutorialLayout>
  );
};

export const StageTwoPanel = ({ onNext }) => {
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    tutorialSfx.click();
    if (selected.includes(id)) {
      setSelected(selected.filter(x => x !== id));
      return;
    }
    if (selected.length < 3) {
      setSelected([...selected, id]);
      return;
    }
    tutorialSfx.error();
  };

  return (
    <TutorialLayout title="DASHBOARD.RISK_MAP">
      <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full px-4">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-orange-500 pb-2 w-full text-center">
          <AlertTriangle className="inline mr-2 text-orange-500" /> 供應鏈風險地圖
        </h2>

        <p className="text-gray-400 mb-4 text-sm text-center">請勾選「最優先處理的三個風險」，資源有限，無法全救。</p>

        <div className="w-full space-y-3 mb-8">
          {S2_RISKS.map(r => (
            <div
              key={r.id}
              onClick={() => toggle(r.id)}
              className={`p-4 border flex justify-between items-center gap-3 cursor-pointer transition-all rounded-sm ${selected.includes(r.id) ? 'border-orange-500 bg-orange-900/20' : 'border-gray-800 hover:border-gray-600 bg-black/40'}`}
            >
              <div>
                <div className={`font-bold text-sm sm:text-base ${selected.includes(r.id) ? 'text-orange-400' : 'text-gray-300'}`}>{r.name}</div>
                <div className="text-xs sm:text-sm text-gray-500">{r.desc} → 對策: {r.fix}</div>
              </div>
              <div className={`w-6 h-6 border flex items-center justify-center ${selected.includes(r.id) ? 'border-orange-500 text-orange-500' : 'border-gray-600'}`}>
                {selected.includes(r.id) && <Check size={16} />}
              </div>
            </div>
          ))}
        </div>

        <button
          disabled={selected.length !== 3}
          onClick={() => { tutorialSfx.confirm(); onNext(); }}
          className={`px-8 py-3 font-bold border transition-all ${selected.length === 3 ? 'border-green-500 text-green-400 bg-green-900/30 hover:bg-green-500 hover:text-black cursor-pointer' : 'border-gray-700 text-gray-600 cursor-not-allowed'}`}
        >
          確認風險應對計畫 ({selected.length}/3)
        </button>
      </div>
    </TutorialLayout>
  );
};

export const StageThreeGame = ({ activeQuote, s3Inventory, s3Stations, s3Turn, s3Logs, onDispatch, onExecuteTurn }) => {
  return (
    <TutorialLayout title="SYS.MODULE.ROUTING">
      <LiveQuote quote={activeQuote} />
      <div className="flex-1 flex flex-col h-full min-h-0 max-w-6xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-400">任務三：產線排程 (Routing)</h2>
            <p className="text-sm sm:text-base text-gray-400">按照順序將單據推入產線。急單有5張，你只有8回合完成它。</p>
          </div>
          <div className="text-right self-end sm:self-auto">
            <div className="text-sm text-white font-bold mb-2">回合 {s3Turn} / 8</div>
            <button onClick={onExecuteTurn} className="bg-emerald-700 text-white px-4 py-2 rounded hover:bg-emerald-500 hover:text-black flex items-center gap-1 font-bold shadow-[0_0_10px_rgba(16,185,129,0.5)] transition-colors">
              <Play size={14} /> 運轉產線
            </button>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-4 flex-1 overflow-hidden min-h-0">
          <div className="w-full xl:w-[30%] border border-gray-700 bg-[linear-gradient(180deg,rgba(26,26,26,0.8),rgba(14,14,14,0.72))] p-3 sm:p-4 flex flex-col min-h-[240px] xl:min-h-0 rounded-sm shadow-[0_0_24px_rgba(0,0,0,0.22)]">
            <h3 className="text-sm font-bold text-gray-300 border-b border-gray-700 pb-1 mb-2">待排程工單</h3>
            <div className="space-y-2 flex-1 overflow-auto">
              <button onClick={() => onDispatch('urgent')} disabled={s3Inventory.urgent <= 0} className="w-full text-left p-3 sm:p-4 bg-red-950/40 border border-red-800 hover:bg-red-900/60 disabled:opacity-30 transition-colors rounded-sm min-h-[86px]">
                <div className="text-red-400 font-bold text-sm sm:text-base">洪姊急單 (剩 {s3Inventory.urgent})</div>
                <div className="text-[11px] sm:text-xs text-gray-400 mt-1">最高優先，違約金極高</div>
              </button>
              <button onClick={() => onDispatch('normal')} disabled={s3Inventory.normal <= 0} className="w-full text-left p-3 sm:p-4 bg-blue-950/40 border border-blue-800 hover:bg-blue-900/60 disabled:opacity-30 transition-colors rounded-sm min-h-[86px]">
                <div className="text-blue-400 font-bold text-sm sm:text-base">庫存單 (剩 {s3Inventory.normal})</div>
                <div className="text-[11px] sm:text-xs text-gray-400 mt-1">填補產能用</div>
              </button>
              <button onClick={() => onDispatch('small')} disabled={s3Inventory.small <= 0} className="w-full text-left p-3 sm:p-4 bg-gray-800/40 border border-gray-600 hover:bg-gray-700/60 disabled:opacity-30 transition-colors rounded-sm min-h-[86px]">
                <div className="text-gray-300 font-bold text-sm sm:text-base">志明小單 (剩 {s3Inventory.small})</div>
                <div className="text-[11px] sm:text-xs text-gray-400 mt-1">量小麻煩</div>
              </button>
            </div>
          </div>

          <div className="w-full xl:w-[70%] flex flex-col justify-center min-h-0">
            <div className="flex justify-between items-center gap-3 sm:gap-4 bg-[linear-gradient(180deg,rgba(6,16,12,0.9),rgba(8,10,8,0.76))] p-4 sm:p-5 border border-emerald-900/50 rounded-lg relative overflow-x-auto min-h-[164px] sm:min-h-[176px] shadow-[0_0_26px_rgba(16,185,129,0.08)]">
              <div className="absolute top-1/2 left-14 right-14 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/25 to-transparent -z-10 hidden xl:block"></div>

              {[
                { id: 'process', name: '加工站', cap: 2, icon: HardHat, color: 'text-orange-500' },
                { id: 'assemble', name: '組裝站', cap: 3, icon: Wrench, color: 'text-blue-500' },
                { id: 'test', name: '測試站', cap: 2, icon: Activity, color: 'text-purple-500' },
                { id: 'pack', name: '包裝站', cap: 2, icon: Box, color: 'text-green-500' },
              ].map((s, idx) => (
                <React.Fragment key={s.id}>
                  <div className="flex flex-col items-center bg-[#0a0a0a] p-3 sm:p-4 border border-gray-700 rounded z-10 w-28 sm:w-32 shadow-[0_10px_20px_rgba(0,0,0,0.25)] shrink-0">
                    <s.icon size={28} className={`${s.color} mb-2`} />
                    <div className="text-xs sm:text-sm font-bold text-gray-300 mb-2">{s.name}</div>
                    <div className="w-full bg-gray-900 h-16 flex flex-wrap gap-1 p-1 overflow-hidden content-start border-t border-gray-800">
                      {Array.from({ length: s3Stations[s.id] }).map((_, i) => (
                        <div key={`${s.id}-${i}`} className="w-2 h-4 bg-emerald-500"></div>
                      ))}
                    </div>
                    <div className="text-[10px] sm:text-xs text-gray-500 mt-2">產能: {s.cap}</div>
                  </div>
                  {idx < 3 && <ArrowRight className="text-gray-700 z-10 hidden sm:block shrink-0" />}
                </React.Fragment>
              ))}
            </div>

            <div className="mt-4 h-40 sm:h-44 bg-black/90 border border-gray-800 p-3 sm:p-4 overflow-y-auto font-mono text-xs sm:text-sm leading-relaxed rounded-sm shadow-inner">
              {s3Logs.map((l, i) => (
                <div key={`${l}-${i}`} className={i === 0 ? 'text-white' : 'text-gray-500'}>{l}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </TutorialLayout>
  );
};

export const StageThreePanel = ({ onComplete }) => (
  <TutorialLayout title="SYSTEM.REPORT">
    <div className="flex-1 flex flex-col items-center justify-center max-w-2xl mx-auto w-full text-center px-4">
      <TrendingUp size={48} className="text-emerald-500 mb-6 mx-auto animate-pulse" />
      <h1 className="text-3xl font-black text-white tracking-widest mb-2">排程模擬結束</h1>
      <p className="text-gray-400 mb-8 border-b border-gray-800 pb-4 w-full">第一天的災難終於告一段落。</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8 text-left">
        <div className="bg-black border border-gray-800 p-4">
          <div className="text-xs text-gray-500">可用率 (A)</div>
          <div className="text-xl font-bold text-yellow-500">75% <span className="text-xs font-normal">⚠️ 三號機影響</span></div>
        </div>
        <div className="bg-black border border-gray-800 p-4">
          <div className="text-xs text-gray-500">表現指數 (P)</div>
          <div className="text-xl font-bold text-yellow-500">82% <span className="text-xs font-normal">⚠️ 排程塞車</span></div>
        </div>
        <div className="bg-black border border-gray-800 p-4">
          <div className="text-xs text-gray-500">良率 (Q)</div>
          <div className="text-xl font-bold text-green-500">96% <span className="text-xs font-normal">✅ 正常</span></div>
        </div>
        <div className="bg-emerald-950/30 border border-emerald-500 p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-emerald-500"><TrendingUp size={64} className="opacity-10" /></div>
          <div className="text-xs text-emerald-500">綜合 OEE</div>
          <div className="text-3xl font-black text-white">59% <span className="text-sm font-normal text-red-400">🔴 急需改善</span></div>
        </div>
      </div>

      <div className="bg-gray-900 border-l-4 border-emerald-500 p-4 text-left w-full mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={16} className="text-emerald-500" />
          <span className="font-bold text-emerald-400">阿泰師的結語</span>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">
          「59% 的 OEE 不會讓你活到下個月。但今天是你的第一天，第一天就看到自己有多爛，比第十天才發現還要幸運。<br /><br />
          明天開始，想辦法把這三個數字往上拉。從哪裡開始？你自己決定。」
        </p>
      </div>

      <button
        onClick={() => { tutorialSfx.confirm(); onComplete(); }}
        className="px-8 py-3 bg-white text-black font-bold hover:bg-gray-200 transition-colors w-full sm:w-auto"
      >
        完成教學，進入第一章
      </button>
    </div>
  </TutorialLayout>
);