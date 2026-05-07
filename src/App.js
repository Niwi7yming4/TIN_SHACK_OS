import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Terminal, AlertTriangle, Coffee, Cat, Activity, DollarSign, Package, Zap, ShieldAlert, Cpu, Moon, BarChart2, CheckSquare, Inbox, Radio, Users, Handshake, CornerUpLeft, CornerUpRight, ArrowUpCircle, Clock, Book, ChevronLeft, ChevronRight, X, Play, FastForward, Settings, ArrowRight, Monitor, Truck, TrendingUp, Sliders, Box, HardHat, FileText, Wrench } from 'lucide-react';
import { sfx } from './core/audioEngine.js';
import { ENDINGS, TRAITS, KNOWLEDGE_BASE, CARD_LIBRARY, DLC_CARDS } from './data/gameData.js';
import { customStyles } from './styles/customStyles.js';
import { KeywordText, ReliabilityTool, SecretManual } from './components/GameComponents.js';
import { TutorialChapter } from './chapters/TutorialChapter.js';
import { ChapterOne } from './chapters/ChapterOne.js';
import { ChapterTwo } from './chapters/ChapterTwo.js';

const INITIAL_STATE = { screen: 'boot', day: 1, cash: 250000, energy: 100, maxEnergy: 100, stress: 10, fatigue: 0, trust: 50, morale: 50, oee: { a: 80, p: 85, q: 90 }, inv: { raw: 3000, fg: 0, safetyStock: 1000 }, cans: 0, trait: null, logs: [], radioMsg: "歡迎收聽 FM 88.8 鐵皮之聲。懂 EOQ 才能保住錢包喔。", cardQueue: [], uiEffects: { shake: false, flash: null, glitch: false }, collectedTerms: [], showBook: false, bookPage: 0, dlc: { unlocked: false }, showDLC: false };
export default function App() { const [state, setState] = useState(INITIAL_STATE); const [bootText, setBootText] = useState(''); const [flyingTerms, setFlyingTerms] = useState([]);
const timerRef = useRef(null); const logsRef = useRef(null); const bookIconRef = useRef(null); const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
const triggerEffect = useCallback((type) => { setState(s => ({ ...s, uiEffects: { ...s.uiEffects, [type]: true } })); setTimeout(() => setState(s => ({ ...s, uiEffects: { ...s.uiEffects, [type]: false } })), 300); }, []);
useEffect(() => { logsRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [state.logs]);
// Boot Sequence
useEffect(() => { if (state.screen === 'boot') { const lines = [ "TIN_SHACK_OS v7.0 [Ultimate Edition]", "Memory Test: 65536K OK", "Loading Interactive Modules... [OK]", "Radio Receiver FM88.8... [ONLINE]", "SYSTEM_READY." ]; let i = 0; const intv = setInterval(() => { if (i < lines.length) { setBootText(p => p + lines[i] + '\n'); sfx.click(); i++; } else { clearInterval(intv); setTimeout(() => setState(s => ({ ...s, screen: 'menu' })), 1000); } }, 150); return () => clearInterval(intv); } }, [state.screen]);
// Card Timer Logic
useEffect(() => { const activeCardId = state.cardQueue[0]?.id; if (activeCardId && state.screen === 'playing' && !state.showBook && !state.showDLC) { timerRef.current = setInterval(() => { setState(s => { if (!s.cardQueue.length || s.cardQueue[0].id !== activeCardId) return s; const currentCard = s.cardQueue[0]; const newTime = currentCard.timeLimit - 1; if (newTime <= 3 && newTime > 0) sfx.hover(); if (newTime <= 0) { sfx.error(); triggerEffect('glitch'); const res = currentCard.right ? currentCard.right.action(s) : {}; return { ...s, ...res, cardQueue: s.cardQueue.slice(1), radioMsg: "【超時強制執行】" + (res.radioMsg || "") }; } const updatedCard = { ...currentCard, timeLimit: newTime }; return { ...s, cardQueue: [updatedCard, ...s.cardQueue.slice(1)] }; }); }, 1000); return () => clearInterval(timerRef.current); } }, [state.cardQueue[0]?.id, state.screen, state.showBook, state.showDLC, triggerEffect]);
// Death Condition
useEffect(() => { if (state.screen !== 'playing') return; let endType = null; if (state.cash < 0) endType = 'E_BANKRUPT'; else if (state.stress >= 100) endType = 'E_STRESS'; else if (state.trust <= 0) endType = 'E_TRUST'; else if (state.morale <= 0) endType = 'E_MORALE'; else if (state.day > 60) endType = 'V_SURVIVOR';
if (endType) {
  sfx.error(); triggerEffect('glitch');
  setState(s => ({ ...s, screen: 'gameover', radioMsg: ENDINGS[endType].desc, activeEnd: endType }));
}
}, [state.cash, state.stress, state.trust, state.morale, state.day, state.screen, triggerEffect]);
// Routing Handlers
const startGame = (trait, skipTutorial = false) => { sfx.success(); triggerEffect('flash'); setState({ ...INITIAL_STATE, screen: skipTutorial ? 'playing' : 'tutorial', trait, energy: trait.stats.e, maxEnergy: trait.stats.maxE, stress: trait.stats.stress, cash: trait.stats.cash, trust: trait.stats.trust, morale: trait.stats.morale, cans: trait.stats.startCans || 0, oee: { a:80, p:85+(trait.stats.startP||0), q:90 }, dlc: { unlocked: trait.stats.dlc }, logs: [{ id: Date.now(), type: 'sys', text: `>> OS_START. TRAIT:[${trait.name}]` }] }); };
const handleTutorialComplete = () => { setState(s => ({ ...s, screen: 'chapter1', collectedTerms: [...new Set([...s.collectedTerms, '生產系統', '供應鏈', '製造程序'])], logs: [...s.logs, { id: Date.now(), text: '>> 序章完成。進入第一章。', type: 'sys' }] })); };
const handleChapter1Complete = () => { setState(s => ({ ...s, screen: 'chapter2', maxEnergy: s.maxEnergy + 5, energy: s.energy + 5, cans: s.cans + 1, collectedTerms: [...new Set([...s.collectedTerms, '需求型態', '移動平均', '產能策略', '模型限制', '服務水準', '存貨週轉率'])], logs: [...s.logs, { id: Date.now(), text: '>> 第一章完成。準備進入第二章。', type: 'sys' }] })); };
const handleChapter2Complete = () => { setState(s => ({ ...s, screen: 'playing', maxEnergy: s.maxEnergy + 10, energy: s.energy + 10, cans: s.cans + 2, collectedTerms: [...new Set([...s.collectedTerms, '標準化與互換性', '柏拉圖法則', '外部環境分析', 'SWOT分析', '競爭策略', '精實生產導論'])], trait: { ...s.trait, name: s.trait.name + ' [策略視野]' }, logs: [...s.logs, { id: Date.now(), text: '>> 第二章完成。獎勵：能量上限+10, 罐頭+2。獲得被動能力：策略視野。進入實戰。', type: 'success' }] })); };
// Keyword Collection
const handleCollect = useCallback((term, e) => { if (state.collectedTerms.includes(term)) { sfx.click(); setState(s => ({ ...s, showBook: true, bookPage: Object.keys(KNOWLEDGE_BASE).indexOf(term) })); return; } sfx.collect(); const rect = e.target.getBoundingClientRect(); const targetRect = bookIconRef.current?.getBoundingClientRect() || { left: window.innerWidth - 100, top: window.innerHeight - 100 }; const id = Date.now();
setFlyingTerms(p => [...p, { id, term, x: rect.left, y: rect.top, tx: targetRect.left, ty: targetRect.top }]);
setTimeout(() => {
  setState(s => ({ ...s, collectedTerms: [...s.collectedTerms, term], logs: [...s.logs.slice(-49), { id: Date.now(), text: `[SYSTEM] 秘笈解鎖：${term}`, type: 'success' }] }));
  setFlyingTerms(p => p.filter(t => t.id !== id));
}, 700);
}, [state.collectedTerms]);
// Reigns Swipe
const handlePointerDown = (e) => { if (!state.cardQueue.length) return; try { e.target.setPointerCapture(e.pointerId); } catch(err){} setDrag({ x: 0, y: 0, startX: e.clientX, startY: e.clientY, active: true }); }; const handlePointerMove = (e) => { if (drag.active) setDrag(p => ({ ...p, x: e.clientX - p.startX, y: e.clientY - p.startY })); }; const handlePointerUp = (e) => { if (!drag.active || !state.cardQueue.length) return; try { if(e.target.hasPointerCapture(e.pointerId)) e.target.releasePointerCapture(e.pointerId); } catch(err){}
let action = null; const card = state.cardQueue[0];
if (drag.x < -100 && card.left) { action = card.left.action; sfx.swipeLeft(); }
else if (drag.x > 100 && card.right) { action = card.right.action; sfx.swipeRight(); }
else if (drag.y < -100 && card.up) {
  if (state.energy >= (card.up.reqE || 0) && (!card.up.reqState || card.up.reqState(state))) { action = card.up.action; sfx.swipeUp(); }
  else { sfx.error(); triggerEffect('shake'); }
}

setDrag({ x: 0, y: 0, active: false });

if (action) {
  setTimeout(() => triggerEffect('flash'), 0);
  setState(s => {
    const res = action(s);
    if (res.radioMsg) sfx.radioTune();
    return { ...s, ...res, cardQueue: s.cardQueue.slice(1), logs: [...s.logs.slice(-49), { id: Date.now(), text: `[ACT] 卡片抉擇完畢。`, type: 'sys' }] };
  });
}
};
const storeCard = () => { if (!state.cardQueue.length) return; sfx.click(); setState(s => ({ ...s, stress: s.stress + 5, cardQueue: [...s.cardQueue.slice(1), s.cardQueue[0]] })); };
const nextTurn = () => { sfx.click(); setState(s => { const a = Math.max(0, Math.min(100, s.oee.a)); const p = Math.max(0, Math.min(100, s.oee.p)); const q = Math.max(0, Math.min(100, s.oee.q)); const maxProd = Math.floor((a/100) * (p/100) * 2000); const actualProd = Math.max(0, Math.min(maxProd, s.inv.raw)); const goodQty = Math.max(0, Math.floor(actualProd * (q/100)));
  const revenue = goodQty * 65 * (Math.max(0, s.trust)/50);
  const dailyCost = 35000 + (s.inv.safetyStock * 2);
  
  let newQ = [...s.cardQueue];
  if (Math.random() > 0.3 && newQ.length < 3) {
    let pool = [...CARD_LIBRARY];
    if (s.trait.stats.dlc && s.day > 10) pool.push(...DLC_CARDS);
    newQ.push({ ...pool[Math.floor(Math.random() * pool.length)], id: Date.now() });
    setTimeout(() => triggerEffect('flash'), 0);
    sfx.warning();
  }

  return {
    ...s, day: s.day + 1, cash: s.cash + revenue - dailyCost, stress: Math.max(0, s.stress - 5),
    inv: { ...s.inv, raw: s.inv.raw - actualProd, fg: s.inv.fg + goodQty },
    cardQueue: newQ,
    radioMsg: (s.day % 4 === 0) ? "氣象預報：颱風即將來襲。安全庫存不夠的工廠，準備吃土吧。" : s.radioMsg,
    logs: [...s.logs.slice(-49), { id: Date.now(), text: `--- DAY_${s.day+1} START ---`, type:'sys' }]
  };
});
};
const useSkill = (type) => { setState(s => { let nextS = { ...s }; if (type === 'cat' && nextS.cans > 0) { nextS.cans--; nextS.energy = nextS.maxEnergy; nextS.stress = 0; sfx.cat(); } else if (type === 'whisby' && nextS.cash >= 5000) { nextS.cash-=5000; nextS.oee.p += 30; nextS.fatigue += 20; sfx.success(); setTimeout(()=>triggerEffect('shake'),0); } else if (type === 'buy_raw' && nextS.cash >= 50000) { nextS.cash-=50000; nextS.inv.raw += 3000; sfx.success(); } else { sfx.error(); return s; } return nextS; }); };
const CRTBar = ({ label, val, max=100, color='var(--crt-ok)' }) => { const p = Math.max(0, Math.min(100, (val/max)*100)); const isWarn = p < 25 && color === 'var(--crt-ok)'; const bgColor = isWarn ? 'var(--crt-alert)' : color; return ( <div className="mb-2 text-[10px] md:text-xs"> <div className="flex justify-between mb-0.5"><span className={isWarn?'animate-pulse text-red-500':''}>{label}</span><span className="font-mono">{Math.round(val)}</span></div> <div className="w-full bg-[#111] border border-[#333] h-2 p-[1px]"> <div className="h-full transition-all duration-300" style={{ width: `${p}%`, background: bgColor, boxShadow: `0 0 5px ${bgColor}` }}></div> </div> </div> ); };
return ( <div className={`theme-amber bg-crt text-crt min-h-screen overflow-hidden select-none relative ${state.uiEffects.shake ? 'shake-effect' : ''} ${state.uiEffects.glitch ? 'glitch-effect' : ''}`}> <style>{customStyles}</style> <div className="crt-overlay"></div><div className="crt-scanline"></div>
  {flyingTerms.map(t => (
    <div key={t.id} className="fly-anim" style={{ left: t.x, top: t.y, transform: `translate(${t.tx - t.x}px, ${t.ty - t.y}px) scale(0.1)`, opacity: 0 }}>{t.term}</div>
  ))}

  {state.screen === 'boot' && <div className="p-8 whitespace-pre-wrap">{bootText}</div>}

  {state.screen === 'menu' && (
    <div className="h-screen flex flex-col items-center justify-center p-4 z-10 relative">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-bold tracking-widest text-crt drop-shadow-[0_0_15px_rgba(255,176,0,0.8)] mb-2">TIN_SHACK_OS</h1>
        <p className="tracking-widest opacity-80 text-sm bg-crt text-black inline-block px-2 font-bold mt-2">生管求生：終極教學完整版 v7.0</p>
      </div>
      <div className="w-full max-w-4xl border-2 border-crt bg-black/80 p-6 shadow-[0_0_30px_rgba(255,176,0,0.2)]">
        <h2 className="text-xl mb-4 border-b border-crt/50 pb-2 flex items-center justify-between">
          <span className="flex items-center gap-2"><Cpu/> 選擇生管天賦 [SELECT_TRAIT]</span>
          <span className="text-xs text-gray-500 font-normal">* 點擊天賦將自動進入完整教學流程</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRAITS.map(t => (
            <div key={t.id} className="flex flex-col h-full border border-crt/30 hover:border-crt transition-colors group bg-black/50">
              <div className="p-4 flex-1">
                <div className="font-bold text-lg text-crt group-hover:text-white transition-colors">{t.name}</div>
                <div className="text-xs mt-2 opacity-70 leading-relaxed">{t.desc}</div>
              </div>
              <div className="flex border-t border-crt/30">
                <button onMouseEnter={sfx.hover} onClick={() => startGame(t, false)} className="flex-1 py-2 text-xs font-bold hover:bg-crt hover:text-black border-r border-crt/30 transition-colors">完整模式</button>
                <button onMouseEnter={sfx.hover} onClick={() => startGame(t, true)} className="flex-1 py-2 text-xs text-gray-500 hover:bg-gray-800 hover:text-white transition-colors">跳過教學</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )}

  {/* 教學模組注入 (Galgame 風格) */}
  {state.screen === 'tutorial' && <TutorialChapter onComplete={handleTutorialComplete} />}
  {state.screen === 'chapter1' && <ChapterOne onComplete={handleChapter1Complete} />}
  {state.screen === 'chapter2' && <ChapterTwo onComplete={handleChapter2Complete} />}

  {/* 主實戰畫面 */}
  {state.screen === 'playing' && (
    <div className="h-screen p-2 md:p-4 flex flex-col gap-3 max-w-[1800px] mx-auto relative z-10">
      <header className="flex flex-col md:flex-row gap-3 h-auto md:h-24">
        <div className="flex-1 border-crt p-3 bg-black/60 flex justify-between items-center shadow-lg">
          <div>
            <div className="text-2xl font-bold flex items-center gap-2"><Terminal size={24}/> DAY_{String(state.day).padStart(3, '0')}</div>
            <div className="text-xs opacity-70 mt-1 flex gap-4"><span>CASH: <span className={state.cash<50000?'text-red-500 animate-pulse':'text-[#33ff33]'}>${state.cash.toLocaleString()}</span></span><span>TRAIT: {state.trait.name}</span></div>
          </div>
          <button onMouseEnter={sfx.hover} onClick={nextTurn} disabled={state.cardQueue.length > 0} className="bg-crt text-black px-6 py-2 font-bold border-2 border-crt hover:bg-white transition-colors disabled:opacity-30 flex items-center gap-2">
            NEXT <FastForward size={16}/>
          </button>
        </div>
        
        <div className="flex-[2] border-crt p-3 bg-black/60 flex items-center gap-4 relative overflow-hidden shadow-lg">
          <div className="flex flex-col items-center text-[#00d8ff] min-w-[70px]">
            <Radio size={28} className={state.cardQueue.length ? 'animate-pulse' : ''}/>
            <span className="text-[10px] font-bold mt-1">FM 88.8</span>
          </div>
          <div className="flex-1 border-l border-crt/30 pl-4 h-full flex flex-col justify-center">
            <div className="text-[9px] text-[#00d8ff] mb-1 flex items-center gap-2"><span>[LIVE] 鐵皮之聲廣播</span><div className="flex items-end h-3"><span className="eq-bar"/><span className="eq-bar"/><span className="eq-bar"/></div></div>
            <div className="text-sm md:text-base text-cyan-100 leading-tight">
              「<KeywordText text={state.radioMsg} onCollect={handleCollect} collectedTerms={state.collectedTerms}/>」
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row gap-3 min-h-0">
        <div className="flex-[2] flex flex-col gap-3 min-h-0">
          <div className="flex-1 border-crt p-4 bg-black/60 overflow-y-auto">
            <h3 className="text-xs font-bold mb-3 border-b border-crt/30 pb-1 flex justify-between"><span><Activity size={14} className="inline mr-1"/>OEE_METRICS</span><span className="text-[#33ff33]">{Math.max(0, Math.round((state.oee.a*state.oee.p*state.oee.q)/10000))}%</span></h3>
            <CRTBar label={<KeywordText text="可用率" onCollect={handleCollect} collectedTerms={state.collectedTerms}/>} val={state.oee.a} />
            <CRTBar label={<KeywordText text="表現" onCollect={handleCollect} collectedTerms={state.collectedTerms}/>} val={state.oee.p} />
            <CRTBar label={<KeywordText text="良率" onCollect={handleCollect} collectedTerms={state.collectedTerms}/>} val={state.oee.q} />
            
            <h3 className="text-xs font-bold mt-6 mb-3 border-b border-crt/30 pb-1 flex items-center"><Handshake size={14} className="inline mr-1"/>REPUTATION</h3>
            <CRTBar label="客戶信任 (TRT)" val={state.trust} color="#00d8ff" />
            <CRTBar label="員工士氣 (MRL)" val={state.morale} color="#ff00ff" />
          </div>
          
          <div className="flex-1 border-crt p-4 bg-black/60 flex flex-col">
            <h3 className="text-xs font-bold mb-3 border-b border-crt/30 pb-1"><Package size={14} className="inline mr-1"/>INVENTORY</h3>
            <div className="text-xs mb-2 flex justify-between"><span>RAW_MAT:</span> <span className="text-red-400">{state.inv.raw}</span></div>
            <div className="text-xs mb-4 flex justify-between"><span>FIN_GOOD (<KeywordText text="ATP" onCollect={handleCollect} collectedTerms={state.collectedTerms}/>):</span> <span className="text-[#33ff33]">{state.inv.fg}</span></div>
            <div className="mt-auto border border-crt/20 p-2 bg-black">
              <div className="flex justify-between text-[10px] text-gray-400 mb-1"><span><KeywordText text="安全庫存" onCollect={handleCollect} collectedTerms={state.collectedTerms}/>_LVL</span><span className="text-crt">{state.inv.safetyStock}</span></div>
              <input type="range" min="0" max="5000" step="500" value={state.inv.safetyStock} onChange={e=>{ sfx.hover(); setState(s=>({...s,inv:{...s.inv,safetyStock:parseInt(e.target.value)}})); }} className="w-full accent-crt h-1 bg-gray-800 outline-none" />
              <div className="text-[8px] text-right mt-1 opacity-50">HOLD_COST: ${state.inv.safetyStock*2}/D</div>
            </div>
          </div>
        </div>

        <div className="flex-[4] border-crt bg-black/60 relative flex items-center justify-center overflow-hidden">
          <div className="absolute top-2 right-2 flex gap-1 flex-col pointer-events-none">
            {state.cardQueue.slice(1).map((c, i) => (
              <div key={c.id} className="w-16 p-1 border border-crt/50 bg-[#111] opacity-50 text-[10px] text-center flex items-center justify-between">
                <span>PENDING</span><span className="text-red-500 font-bold">{c.timeLimit}s</span>
              </div>
            ))}
          </div>

          {state.cardQueue.length === 0 ? (
            <div className="text-center opacity-30 flex flex-col items-center">
              <CheckSquare size={48} className="mb-2"/>
              <div className="text-sm tracking-widest">ALL_CLEAR</div>
            </div>
          ) : (
            <div 
              onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerLeave={handlePointerUp}
              className="w-full max-w-sm aspect-[3/4] bg-[#0a0700] border-2 border-crt shadow-[0_0_40px_rgba(255,176,0,0.15)] flex flex-col items-center p-6 text-center cursor-grab active:cursor-grabbing relative z-20"
              style={{ transform: drag.active ? `translate(${drag.x}px, ${drag.y}px) rotate(${drag.x * 0.05}deg)` : 'translate(0,0) rotate(0)', transition: drag.active ? 'none' : 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1)' }}
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gray-800"><div className="h-full bg-red-500 transition-all duration-1000" style={{width:`${(state.cardQueue[0].timeLimit/30)*100}%`}}></div></div>
              <div className="absolute top-3 right-3 text-red-500 font-mono text-lg flex items-center gap-1 border border-red-500/50 px-2 bg-red-900/20"><Clock size={16}/> {state.cardQueue[0].timeLimit}</div>
              
              <div className="mt-8 mb-4 drop-shadow-[0_0_10px_rgba(255,176,0,0.8)]">{state.cardQueue[0].icon}</div>
              <h2 className="text-xl font-bold mb-6 text-white">{state.cardQueue[0].title}</h2>
              <p className="text-sm text-gray-300 leading-relaxed pointer-events-none">
                <KeywordText text={state.cardQueue[0].desc} onCollect={handleCollect} collectedTerms={state.collectedTerms}/>
              </p>
              
              <div className="absolute inset-x-0 bottom-12 flex justify-between px-4 pointer-events-none font-bold text-xs">
                <span className={`text-crt transition-opacity ${drag.x < -50 ? 'opacity-100 scale-110' : 'opacity-0'}`}><CornerUpLeft size={16} className="inline mr-1"/> {state.cardQueue[0].left.label}</span>
                {state.cardQueue[0].up && <span className={`text-[#00d8ff] absolute left-1/2 -translate-x-1/2 -top-16 flex flex-col items-center transition-opacity ${drag.y < -50 && Math.abs(drag.x) < 50 ? 'opacity-100 scale-110' : 'opacity-0'}`}><ArrowUpCircle size={16}/>{state.cardQueue[0].up.label}</span>}
                <span className={`text-crt transition-opacity ${drag.x > 50 ? 'opacity-100 scale-110' : 'opacity-0'}`}>{state.cardQueue[0].right.label} <CornerUpRight size={16} className="inline ml-1"/></span>
              </div>
              <div className="absolute bottom-2 text-[9px] opacity-40 hover:opacity-100 cursor-pointer pointer-events-auto border-b border-crt/50" onClick={storeCard}>先放旁邊 (長按裝死)</div>
            </div>
          )}
        </div>

        <div className="flex-[2] flex flex-col gap-3 min-h-0">
          <div className="border-crt p-3 bg-black/60">
            <CRTBar label="社交能量 (ENG)" val={state.energy} max={state.maxEnergy} color="#33ff33" />
            <CRTBar label="精神壓力 (STR)" val={state.stress} color="#ff4444" />
          </div>
          
          <div className="flex-1 border-crt p-3 bg-black/60 flex flex-col gap-2">
            <div className="text-[10px] opacity-70 border-b border-crt/30 pb-1 flex justify-between"><span>COMMANDS</span><span>CAN:{state.cans}</span></div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <button onMouseEnter={sfx.hover} onClick={()=>useSkill('whisby')} className="border border-[#ff8800] text-[#ff8800] p-2 hover:bg-[#ff8800] hover:text-black transition-colors">買維士比 (-$5k)</button>
              <button onMouseEnter={sfx.hover} onClick={()=>useSkill('buy_raw')} className="border border-[#00d8ff] text-[#00d8ff] p-2 hover:bg-[#00d8ff] hover:text-black transition-colors">叫料 (-$50k)</button>
              <button onMouseEnter={sfx.hover} onClick={()=>useSkill('cat')} className="col-span-2 border border-purple-400 text-purple-400 p-2 hover:bg-purple-400 hover:text-black flex justify-center items-center gap-2 transition-colors"><Cat size={14}/> 嚕貓 (滿血恢復)</button>
            </div>
            
            <div className="flex-1 mt-2 border border-crt/20 p-2 overflow-y-auto text-[9px] opacity-70 bg-[#000]">
              {state.logs.map(l => <div key={l.id} className="mb-0.5"><span className="opacity-50">[{new Date(l.id).toISOString().substring(14,19)}]</span> {l.text}</div>)}
              <div ref={logsRef}/>
            </div>

            {state.dlc.unlocked && (
              <button onClick={()=>{ sfx.click(); setState(s=>({...s, showDLC: true})); }} className="mt-2 border border-[#00ffff] bg-[#00ffff]/10 text-[#00ffff] p-2 font-bold hover:bg-[#00ffff]/30 flex items-center justify-center gap-2 transition-colors">
                <Cpu size={14}/> 啟動可靠度終端
              </button>
            )}
            
            <button ref={bookIconRef} onClick={()=>{ sfx.click(); setState(s=>({...s, showBook: true})); }} className="mt-2 border-crt bg-crt text-black p-2 font-bold hover:bg-white flex items-center justify-center gap-2 transition-colors">
              <Book size={14}/> 阿泰師的工寮秘笈 ({state.collectedTerms.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  )}

  {/* Overlays */}
  {state.showBook && <SecretManual state={state} onClose={()=>setState(s=>({...s, showBook: false}))} onPageChange={(p)=>setState(s=>({...s, bookPage: p}))} />}
  {state.showDLC && <ReliabilityTool state={state} onClose={()=>setState(s=>({...s, showDLC: false}))} />}

  {/* Game Over Screen */}
  {state.screen === 'gameover' && (
    <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center p-4">
      <div className="border-2 border-red-600 p-8 max-w-2xl w-full bg-[#110000] text-center shadow-[0_0_50px_rgba(255,0,0,0.4)]">
        <ShieldAlert size={64} className="text-red-500 mx-auto mb-6 animate-pulse"/>
        <h1 className="text-4xl font-bold text-red-500 mb-2">SYSTEM_TERMINATED</h1>
        <h2 className="text-xl text-white mb-6">結局：{ENDINGS[state.activeEnd]?.title}</h2>
        <p className="text-red-400 text-sm mb-8 leading-relaxed border-t border-b border-red-900/50 py-4">{ENDINGS[state.activeEnd]?.desc}</p>
        <div className="grid grid-cols-3 gap-4 text-xs text-gray-400 mb-8 bg-black p-4 border border-red-900/30">
          <div>生存天數<br/><span className="text-xl text-white">{state.day}</span></div>
          <div>最終現金<br/><span className="text-xl text-white">${state.cash.toLocaleString()}</span></div>
          <div>秘笈收集<br/><span className="text-xl text-[#ffb000]">{state.collectedTerms.length}</span></div>
        </div>
        <button onClick={() => { sfx.click(); setState(INITIAL_STATE); }} className="bg-red-600 text-white px-8 py-3 font-bold tracking-widest hover:bg-red-500 transition-colors shadow-[0_0_15px_rgba(255,0,0,0.5)]">REBOOT_OS</button>
      </div>
    </div>
  )}
</div>
); }
