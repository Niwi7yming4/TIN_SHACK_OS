import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Terminal, AlertTriangle, Coffee, Cat, Activity, DollarSign, Package, Zap, ShieldAlert, Cpu, Moon, BarChart2, CheckSquare, Inbox, Radio, Users, Handshake, CornerUpLeft, CornerUpRight, ArrowUpCircle, Clock, Book, ChevronLeft, ChevronRight, X, Play, FastForward, Settings, ArrowRight, Monitor, Truck, TrendingUp, Sliders, Box, HardHat, FileText, Wrench } from 'lucide-react';
import { sfx } from '../core/audioEngine.js';
import { CharacterSprite, GalgameDialogBox } from '../components/GameComponents.js';

const SWOT_ASSETS = [ { name: '人力資源', msg: '「阿財伯這種老獅級的師傅，是你的王牌，但也是隨時會罷工的未爆彈。」' }, { name: '設施設備', msg: '「那些老爺機台就像老爺車，順的時候很好開，脾氣一來就死給你看。」' }, { name: '財務資本', msg: '「現金就是工廠的血液。沒有錢，你的理想連一毛都不值。」' }, { name: '顧客品牌', msg: '「信任是紙做的。建立需要十年，毀掉只需要一次遲交。」' }, { name: '產品技術', msg: '「我們沒有什麼黑科技，只有把鐵板折得比別人精準的硬功夫。」' }, { name: '數據系統', msg: '「你以為買了 ERP 就天下太平？輸入大便，跑出來的還是大便啦。」' } ];
export const ChapterTwo = ({ onComplete }) => { const [subStage, setSubStage] = useState(1);
// 文字打字機系統 (防 undefined 終極修復版) const [dialog, setDialog] = useState(""); const [fullText, setFullText] = useState(""); const [isTyping, setIsTyping] = useState(false); const typeIntvRef = useRef(null); const callbackRef = useRef(null);
const typeText = useCallback((text, callback) => { if (!text) return; if (typeIntvRef.current) clearInterval(typeIntvRef.current); setIsTyping(true); setFullText(text); setDialog(""); callbackRef.current = callback || null; let i = 0; typeIntvRef.current = setInterval(() => { i++; setDialog(text.substring(0, i)); if(i % 3 === 0) sfx.typewriter(); if (i >= text.length) { clearInterval(typeIntvRef.current); setIsTyping(false); if (callbackRef.current) { callbackRef.current(); callbackRef.current = null; } } }, 20); }, []);
// 全域點擊快轉對話 const handleDialogClick = () => { if (isTyping) { if (typeIntvRef.current) clearInterval(typeIntvRef.current); setDialog(fullText); setIsTyping(false); if (callbackRef.current) { callbackRef.current(); callbackRef.current = null; } } };
useEffect(() => { if (subStage === 1) typeText("「小子，你現在會看需求、會調產能了。但你知道為什麼我們能把東西做得又快又便宜嗎？這要從兩百年前的工業革命說起。」\n「很久以前，每個師傅做的零件都不一樣。螺絲A鎖不進螺帽B，機器壞了就得整台重做。直到有人說：『為什麼不讓所有零件長得一模一樣？』」"); else if (subStage === 2) typeText("「來，考考你。工廠裡有二十種問題每天都在發生，但你一天只有二十四小時。你要先處理哪一個？」\n「將畫面上這些問題，依照嚴重程度(發生次數)從上到下排好，讓我看看你的邏輯。」"); else if (subStage === 3) typeText("「你現在管的是鐵皮屋，但鐵皮屋不是孤島。外面的世界，每一分鐘都在改變你工廠的命運。這叫做外部環境分析(PEST)。」\n「法規一改，你的產品可能明天就不能出貨；競爭對手一降價，你的客戶就跑了。試著拉動滑桿，看看這些外部風暴怎麼影響你的脆弱性。」"); else if (subStage === 4) typeText("「外面的世界你看過了，現在回頭看看自己。你手上有什麼牌？哪些是王牌，哪些是破洞？」\n「點擊這些內部資產，讓我為你指點迷津。收集完所有底牌後，戰略的核心『SWOT 矩陣』才會現出原形。」"); else if (subStage === 5) typeText("「SWOT做完，不是貼在牆上就沒事了。它要變成一連串的選擇——這就是你的競爭策略。」\n「你不可能同時當低成本巨人又當精品工匠。選一條路，然後轉動輪盤，看看你的策略能不能接住市場的挑戰。」"); else if (subStage === 6) typeText("「我那個年代的工廠，拼的是誰的機器大、誰的人多。現在不一樣了。現在拼的是『精實生產』。」\n「精實的本質就是消除浪費。看看這張圖，點出三個最明顯的浪費環節，把不生錢的毒瘤拔掉。」"); else if (subStage === 7) typeText("「講了這麼多策略、分析、趨勢，最後全部要回到一個最原始的數字：生產力。」\n「生產力不是一個孤立的數字。拉動滑桿，看投入與產出如何決定這間工廠的生與死。」"); }, [subStage, typeText]);
// Substage 2 Logic (Pareto Sort) const [paretoItems, setParetoItems] = useState([ {id:1, name:'人員請假', v:15}, {id:2, name:'其他雜項', v:20}, {id:3, name:'機台當機', v:45}, {id:4, name:'圖面錯誤', v:8}, {id:5, name:'工具遺失', v:5}, {id:6, name:'物料遲到', v:38} ]); const moveItem = (index, dir, e) => { e.stopPropagation(); sfx.hover(); const newItems = [...paretoItems]; if(dir === -1 && index > 0) [newItems[index-1], newItems[index]] = [newItems[index], newItems[index-1]]; else if (dir === 1 && index < newItems.length - 1) [newItems[index+1], newItems[index]] = [newItems[index], newItems[index+1]]; setParetoItems(newItems); };
// Substage 3 Logic (PEST Radar) const [radarVals, setRadarVals] = useState({ econ:50, pol:50, tech:50, comp:50, cust:50, supRisk:50 }); const vul = Math.round((radarVals.econ + radarVals.pol + radarVals.tech + radarVals.comp + radarVals.cust + radarVals.supRisk)/6);
// Substage 4 Logic (SWOT) - 新增拖曳分配挑戰 const [swotClicked, setSwotClicked] = useState(new Set()); const [swotQuiz, setSwotQuiz] = useState({ active: false, matched: 0 }); const [tagsState, setTagsState] = useState([ { id: 'S', name: '優勢(S)', placed: null, color: 'cyan' }, { id: 'W', name: '劣勢(W)', placed: null, color: 'red' }, { id: 'O', name: '機會(O)', placed: null, color: 'green' }, { id: 'T', name: '威脅(T)', placed: null, color: 'orange' } ]); const [selectedTagId, setSelectedTagId] = useState(null);
const handleSwotClick = (i, e) => { e.stopPropagation(); if (swotClicked.has(i) || isTyping) return; sfx.hover(); const nextSet = new Set(swotClicked).add(i); setSwotClicked(nextSet); if (nextSet.size === 6) { typeText(SWOT_ASSETS[i].msg, () => { setTimeout(() => { typeText("「看見了嗎？外在的環境加上你的底牌。現在，把它們歸位，組成你的 SWOT 矩陣！」", () => { setSwotQuiz(prev => ({ ...prev, active: true })); }); }, 1500); }); } else { typeText(SWOT_ASSETS[i].msg); } };
const handleCellClick = (cellId, e) => { e.stopPropagation(); if (selectedTagId) { if (selectedTagId === cellId) { sfx.success(); setTagsState(prev => prev.map(t => t.id === selectedTagId ? {...t, placed: cellId} : t)); setSelectedTagId(null); setSwotQuiz(prev => { const nextMatched = prev.matched + 1; if (nextMatched === 4) { setTimeout(() => { typeText("「完全正確。把這四格印在腦袋裡，它能決定你在市場上的生死。」", () => { setTimeout(() => setSubStage(5), 2000); }); }, 1000); } return { ...prev, matched: nextMatched }; }); } else { sfx.error(); setSelectedTagId(null); } } };
// Substage 5 Logic (Strategy) const strats = ['低成本巨人', '精品工匠', '敏捷玩家']; const orders = ['大批量標準品', '小批量客製品', '急單特規品']; const [myStrat, setMyStrat] = useState(null); const [curOrder, setCurOrder] = useState(null); const [alignRes, setAlignRes] = useState(null); const spinOrder = (e) => { e.stopPropagation(); if (isTyping) return; sfx.radioTune(); const r = Math.floor(Math.random()*3); setCurOrder(r); let msg = ""; if (myStrat === r) { setAlignRes('perfect'); sfx.success(); if(r===0) msg = "「漂亮！產線全開，規模經濟發威，這單我們賺翻了！」"; if(r===1) msg = "「高毛利的客製單！師傅的手藝終於能轉換成白花花的銀子。」"; if(r===2) msg = "「急單就是我們的提款機！靈活調度讓客戶乖乖掏出溢價。」"; } else { setAlignRes('bad'); sfx.error(); if(myStrat===0 && r===1) msg = "「你的產線是為大量生產設計的，現在接小批量客製，光換線時間就吃掉你所有利潤！」"; if(myStrat===0 && r===2) msg = "「低成本配置根本沒有多餘產能應付急單，產線大亂，準備付違約金吧！」"; if(myStrat===1 && r===0) msg = "「拿高薪的工匠去做便宜的標準品？你這是在用和牛做漢堡肉，虧爆了！」"; if(myStrat===1 && r===2) msg = "「精品需要時間雕琢，急單只會逼出粗製濫造的瑕疵品，砸了招牌！」"; if(myStrat===2 && r===0) msg = "「敏捷配置的機台成本很高，拿來做低毛利的標準大單，你連折舊費都賺不回來！」"; if(myStrat===2 && r===1) msg = "「我們擅長搶時間，但不擅長精雕細琢。客製單的複雜度會把我們的排程卡死！」"; } typeText(msg); };
// Substage 6 Logic (Lean) const [wastes, setWastes] = useState({ trans: false, wait: false, over: false });
// Substage 7 Logic (Productivity) const [inp, setInp] = useState(100); const [out, setOut] = useState(50); const prod = (out / inp).toFixed(2);
return ( <div className="absolute inset-0 bg-[#050505] z-[60] flex flex-col overflow-hidden text-crt font-mono cursor-pointer" onClick={handleDialogClick}> <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #ff00ff 0%, transparent 80%)' }}></div> <div className="absolute top-4 left-4 text-xs opacity-50 tracking-widest border-l-2 border-[#ff00ff] pl-2 text-[#ff00ff] pointer-events-none">第二章：權衡的藝術<br/>[STAGE {subStage}/7]</div> <button onClick={(e)=>{e.stopPropagation(); sfx.click(); onComplete();}} className="absolute top-4 right-4 text-xs text-gray-500 hover:text-white z-50 border border-gray-700 p-1 px-2 relative">[跳過教學]</button>
  {/* 互動演練區 */}
  <div className="flex-1 relative flex flex-col items-center justify-center p-4 pb-48 z-10 w-full cursor-default" onClick={e=>e.stopPropagation()}>
    <div className="w-full max-w-2xl transform -translate-y-8">
        
      {subStage === 1 && (
        <div className="w-full text-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
          <div className="flex justify-center gap-8 mb-8 pointer-events-none">
            <div className="w-20 h-20 md:w-24 md:h-24 border-4 border-dashed border-[#ff00ff]/50 flex items-center justify-center text-gray-500">標準槽</div>
            <div className="w-20 h-20 md:w-24 md:h-24 border-4 border-dashed border-[#ff00ff]/50 flex items-center justify-center text-gray-500">標準槽</div>
            <div className="w-20 h-20 md:w-24 md:h-24 border-4 border-dashed border-[#ff00ff]/50 flex items-center justify-center text-gray-500">標準槽</div>
          </div>
          <div className="flex justify-center gap-4">
            <button onClick={(e)=>{ e.stopPropagation(); sfx.error(); typeText("「塞不進去！這就是手工藝品的悲哀。每個形狀都不同，壞了就只能整台報廢。」"); }} className="p-4 bg-red-900/30 border border-red-500 hover:bg-red-900/60 transition-colors flex gap-2">
              <div className="w-8 h-8 bg-red-500 rounded-full"></div>
              <div className="w-8 h-8 bg-red-500" style={{clipPath:'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div>
              <div className="w-8 h-8 bg-red-500" style={{clipPath:'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)'}}></div>
            </button>
            <button onClick={(e)=>{ e.stopPropagation(); sfx.success(); setSubStage(2); typeText("「看見了嗎？全部都是一樣的正方形。這就是標準化。它讓大量製造與維修成為可能。這是現代工廠的基石。」"); }} className="p-4 bg-[#ff00ff]/20 border border-[#ff00ff] hover:bg-[#ff00ff]/40 transition-colors flex gap-2">
              <div className="w-8 h-8 bg-[#ff00ff]"></div>
              <div className="w-8 h-8 bg-[#ff00ff]"></div>
              <div className="w-8 h-8 bg-[#ff00ff]"></div>
            </button>
          </div>
        </div>
      )}

      {subStage === 2 && (
        <div className="w-full max-w-lg mx-auto bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
          <div className="text-center mb-4 text-[#ff00ff] font-bold pointer-events-none">將問題依「發生次數」由高到低排序</div>
          <div className="flex flex-col gap-2">
            {paretoItems.map((item, idx) => (
              <div key={item.id} className="flex items-center justify-between bg-gray-900 border border-gray-700 p-2">
                <div className="flex gap-2">
                  <button disabled={idx===0} onClick={(e)=>moveItem(idx, -1, e)} className="px-2 py-1 bg-gray-800 hover:bg-[#ff00ff] hover:text-black disabled:opacity-20 transition-colors">▲</button>
                  <button disabled={idx===paretoItems.length-1} onClick={(e)=>moveItem(idx, 1, e)} className="px-2 py-1 bg-gray-800 hover:bg-[#ff00ff] hover:text-black disabled:opacity-20 transition-colors">▼</button>
                </div>
                <div className="flex-1 ml-4 text-[#ffccff] pointer-events-none">{item.name}</div>
                <div className="text-[#ff00ff] font-mono font-bold pointer-events-none">{item.v} 次/月</div>
              </div>
            ))}
          </div>
          {paretoItems[0].v === 45 && paretoItems[1].v === 38 && paretoItems[2].v === 20 && paretoItems[3].v === 15 && paretoItems[4].v === 8 && paretoItems[5].v === 5 ? (
             <button onClick={(e)=>{e.stopPropagation(); sfx.success(); setSubStage(3); typeText("「很好。你看，前面兩三項就佔了將近80%的麻煩。這就是柏拉圖法則。你的精力有限，一定要砸在這些『關鍵少數』上。」");}} className="mt-6 w-full py-3 bg-[#ff00ff] text-black font-bold animate-pulse text-lg">排列正確 (下一步)</button>
          ) : (
             <div className="mt-6 text-center text-red-500 text-sm pointer-events-none">排序尚未完成</div>
          )}
        </div>
      )}

      {subStage === 3 && (
        <div className="w-full flex flex-col md:flex-row gap-6 bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] items-center">
          <div className="flex-1 space-y-4 w-full">
            {['經濟波動', '法規壓力', '科技變遷', '市場競爭', '需求波動', '供應風險'].map((label, i) => {
              const keys = ['econ', 'pol', 'tech', 'comp', 'cust', 'supRisk'];
              const k = keys[i];
              return (
                <div key={k} className="flex items-center gap-4 text-xs md:text-sm bg-gray-900 p-2 border border-gray-700">
                  <span className="w-24 text-right text-gray-400 pointer-events-none">{label}</span>
                  <input type="range" min="0" max="100" value={radarVals[k]} onClick={e=>e.stopPropagation()} onChange={e=>{ sfx.hover(); setRadarVals(p=>({...p, [k]: parseInt(e.target.value)})); }} className="flex-1 accent-[#ff00ff] cursor-pointer z-20 relative" />
                </div>
              );
            })}
          </div>
          <div className="flex-1 flex flex-col items-center border-t md:border-t-0 md:border-l border-[#ff00ff]/30 pt-6 md:pt-0 md:pl-8 w-full">
            <div className="text-6xl font-bold mb-2 transition-colors duration-300 pointer-events-none" style={{color: vul > 70 ? '#ff4444' : vul > 40 ? '#ffb000' : '#33ff33'}}>{vul}</div>
            <div className="text-sm text-gray-400 mb-6 text-center pointer-events-none">綜合脆弱性指數<br/>(Vulnerability)</div>
            <button onClick={(e)=>{e.stopPropagation(); sfx.success(); setSubStage(4); typeText("「外面的機會和威脅看完了。現在，回頭看看我們自己手上有什麼牌。」");}} className="w-full py-3 bg-[#ff00ff] text-black font-bold hover:bg-white transition-colors text-lg z-20 relative">懂外部影響了 (下一步)</button>
          </div>
        </div>
      )}

      {subStage === 4 && (
        <div className="w-full flex flex-col items-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 w-full">
            {SWOT_ASSETS.map((item, i) => {
              const isClicked = swotClicked.has(i);
              return (
                <button key={i} onClick={(e)=>handleSwotClick(i, e)} className={`p-4 border ${isClicked ? 'border-[#ff00ff] bg-[#ff00ff]/20 text-white font-bold' : 'border-gray-600 bg-gray-900 text-gray-400 hover:border-[#ff00ff]/50'} transition-all`}>
                  {item.name} {isClicked && '✓'}
                </button>
              )
            })}
          </div>

          {/* 全新 SWOT 互動拖曳放置遊戲區 */}
          {swotQuiz.active && swotQuiz.matched < 4 && (
            <div className="w-full mt-2 border border-[#ff00ff] p-4 bg-[#110011] text-center shadow-[0_0_20px_rgba(255,0,255,0.2)]">
               <div className="mb-4 text-[#ff00ff] font-bold">點選標籤，然後點擊放入對應的屬性格子</div>
               <div className="flex justify-center gap-3 mb-6 flex-wrap">
                  {tagsState.map(t => !t.placed && (
                     <button key={t.id} onClick={(e)=>{e.stopPropagation(); sfx.click(); setSelectedTagId(t.id);}} className={`px-4 py-2 border font-bold shadow-md transition-all ${selectedTagId===t.id ? `border-${t.color}-400 bg-${t.color}-500 text-black scale-110`:`border-${t.color}-500 text-${t.color}-500 hover:bg-${t.color}-900/30`}`}>{t.name}</button>
                  ))}
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div onClick={(e)=>handleCellClick('S', e)} className="border border-dashed border-cyan-500/50 p-4 min-h-[80px] flex items-center justify-center cursor-pointer hover:bg-cyan-900/30 transition-colors">
                    {tagsState.find(t=>t.id==='S')?.placed ? <span className="text-cyan-400 font-bold text-lg">✓ {tagsState.find(t=>t.id==='S').name}</span> : <span className="text-gray-500 text-sm">內部 + 有利 (例如: 資金/技術)</span>}
                  </div>
                  <div onClick={(e)=>handleCellClick('W', e)} className="border border-dashed border-red-500/50 p-4 min-h-[80px] flex items-center justify-center cursor-pointer hover:bg-red-900/30 transition-colors">
                    {tagsState.find(t=>t.id==='W')?.placed ? <span className="text-red-400 font-bold text-lg">✓ {tagsState.find(t=>t.id==='W').name}</span> : <span className="text-gray-500 text-sm">內部 + 有害 (例如: 壓力/老化)</span>}
                  </div>
                  <div onClick={(e)=>handleCellClick('O', e)} className="border border-dashed border-green-500/50 p-4 min-h-[80px] flex items-center justify-center cursor-pointer hover:bg-green-900/30 transition-colors">
                    {tagsState.find(t=>t.id==='O')?.placed ? <span className="text-green-400 font-bold text-lg">✓ {tagsState.find(t=>t.id==='O').name}</span> : <span className="text-gray-500 text-sm">外部 + 有利 (例如: 市場機會)</span>}
                  </div>
                  <div onClick={(e)=>handleCellClick('T', e)} className="border border-dashed border-orange-500/50 p-4 min-h-[80px] flex items-center justify-center cursor-pointer hover:bg-orange-900/30 transition-colors">
                    {tagsState.find(t=>t.id==='T')?.placed ? <span className="text-orange-400 font-bold text-lg">✓ {tagsState.find(t=>t.id==='T').name}</span> : <span className="text-gray-500 text-sm">外部 + 有害 (例如: 政策打擊)</span>}
                  </div>
               </div>
            </div>
          )}

          {!swotQuiz.active && swotClicked.size < 6 && (
            <div className="text-gray-500 text-sm animate-pulse pointer-events-none mt-2">點擊收集所有內部資源牌，解鎖 SWOT 演練</div>
          )}
        </div>
      )}

      {subStage === 5 && (
        <div className="w-full flex flex-col items-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
          <div className="flex flex-col md:flex-row gap-4 mb-6 w-full">
            {strats.map((s,i) => (
              <button key={i} onClick={(e)=>{e.stopPropagation(); sfx.click(); setMyStrat(i); setCurOrder(null); setAlignRes(null);}} className={`flex-1 p-4 border ${myStrat===i ? 'border-[#ff00ff] bg-[#ff00ff]/20 text-[#ff00ff] scale-105 shadow-[0_0_15px_rgba(255,0,255,0.5)]' : 'border-gray-700 bg-gray-900 text-gray-400 hover:border-[#ff00ff]/50'} transition-all font-bold text-sm md:text-base`}>{s}</button>
            ))}
          </div>
          
          <div className="w-full p-6 border border-cyan-500/50 bg-cyan-900/10 text-center flex flex-col items-center justify-center min-h-[160px]">
            {myStrat === null ? <div className="text-gray-500 animate-pulse pointer-events-none">先在上方選擇你的競爭姿態</div> : (
              <>
                <button onClick={spinOrder} className="px-8 py-3 bg-cyan-600 text-white font-bold hover:bg-cyan-500 rounded-full mb-4 shadow-[0_0_15px_#00ffff] text-lg pointer-events-auto">接單業務輪盤</button>
                {curOrder !== null && (
                  <div className="text-lg mb-2 text-white pointer-events-none">接到訂單：<span className="text-yellow-400 font-bold">{orders[curOrder]}</span></div>
                )}
                {alignRes === 'perfect' && <div className="text-green-400 font-bold animate-pulse text-lg pointer-events-none">策略完美對齊！利潤最大化！</div>}
                {alignRes === 'bad' && <div className="text-red-400 font-bold animate-pulse text-lg pointer-events-none">策略違背！隱性成本暴增，準備虧錢。</div>}
              </>
            )}
          </div>
          {alignRes === 'perfect' && !isTyping && (
            <button onClick={(e)=>{e.stopPropagation(); sfx.success(); setSubStage(6); typeText("「很好。選定策略，就必須堅守底線。接下來看看現代工廠必須面對的三大趨勢。」");}} className="mt-6 w-full py-3 bg-[#ff00ff] text-black font-bold hover:bg-white transition-colors text-lg shadow-[0_0_15px_#ff00ff] pointer-events-auto">懂策略對齊了 (下一步)</button>
          )}
        </div>
      )}

      {subStage === 6 && (
        <div className="w-full flex flex-col items-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
          <div className="text-center text-cyan-400 mb-6 font-bold text-lg pointer-events-none">精實思維挑戰：點出圖中的三大浪費</div>
          <div className="flex flex-col md:flex-row items-center gap-2 text-sm bg-gray-900 p-4 border border-gray-700 w-full justify-between">
             <div className="p-3 border border-dashed border-gray-500 w-full md:w-auto text-center pointer-events-none">原料進廠</div>
             <span className="text-gray-600 rotate-90 md:rotate-0 pointer-events-none">→</span>
             <button onClick={(e)=>{e.stopPropagation(); sfx.success(); setWastes(p=>({...p,trans:true}))}} className={`p-3 border w-full md:w-auto font-bold ${wastes.trans?'bg-red-900/80 border-red-500 text-white':'border-gray-500 text-gray-400 hover:border-red-400 hover:text-red-400'} transition-colors`}>{wastes.trans?'搬運浪費':'廠區間長途搬運'}</button>
             <span className="text-gray-600 rotate-90 md:rotate-0 pointer-events-none">→</span>
             <div className="p-3 border border-dashed border-gray-500 w-full md:w-auto text-center pointer-events-none">加工區</div>
             <span className="text-gray-600 rotate-90 md:rotate-0 pointer-events-none">→</span>
             <button onClick={(e)=>{e.stopPropagation(); sfx.success(); setWastes(p=>({...p,wait:true}))}} className={`p-3 border w-full md:w-auto font-bold ${wastes.wait?'bg-red-900/80 border-red-500 text-white':'border-gray-500 text-gray-400 hover:border-red-400 hover:text-red-400'} transition-colors`}>{wastes.wait?'等待浪費':'半成品排隊等機台'}</button>
             <span className="text-gray-600 rotate-90 md:rotate-0 pointer-events-none">→</span>
             <button onClick={(e)=>{e.stopPropagation(); sfx.success(); setWastes(p=>({...p,over:true}))}} className={`p-3 border w-full md:w-auto font-bold ${wastes.over?'bg-red-900/80 border-red-500 text-white':'border-gray-500 text-gray-400 hover:border-red-400 hover:text-red-400'} transition-colors`}>{wastes.over?'過量生產':'狂做塞滿倉庫'}</button>
             <span className="text-gray-600 rotate-90 md:rotate-0 pointer-events-none">→</span>
             <div className="p-3 border border-dashed border-gray-500 w-full md:w-auto text-center pointer-events-none">出貨</div>
          </div>
          {wastes.trans && wastes.wait && wastes.over && (
            <button onClick={(e)=>{e.stopPropagation(); sfx.success(); setSubStage(7); typeText("「抓得好。消除浪費，就是精實的本質。最後，我們來談談決定這間工廠生死的指標：生產力。」");}} className="mt-8 w-full py-3 bg-[#ff00ff] text-black text-lg font-bold hover:bg-white transition-colors animate-pulse shadow-[0_0_15px_#ff00ff]">進入最終節 (下一步)</button>
          )}
        </div>
      )}

      {subStage === 7 && (
        <div className="w-full flex flex-col items-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
          <div className="text-lg md:text-2xl font-bold text-white mb-6 flex items-center justify-center gap-2 md:gap-4 w-full pointer-events-none">
            生產力 = <span className="text-cyan-400 border-b-2 border-cyan-400 px-2">產出價值</span> / <span className="text-yellow-500 border-b-2 border-yellow-500 px-2">投入資源</span>
          </div>
          
          <div className="w-full flex flex-col md:flex-row gap-8 items-center bg-gray-900 p-6 border border-gray-700">
             <div className="flex-1 space-y-6 w-full">
               <div className="flex items-center gap-4">
                 <span className="w-24 text-right text-yellow-500 font-bold pointer-events-none">投入 (In): {inp}</span>
                 <input type="range" min="50" max="200" value={inp} onClick={e=>e.stopPropagation()} onChange={e=>{sfx.hover(); setInp(parseInt(e.target.value))}} className="flex-1 accent-yellow-500 cursor-pointer" />
               </div>
               <div className="flex items-center gap-4">
                 <span className="w-24 text-right text-cyan-400 font-bold pointer-events-none">產出 (Out): {out}</span>
                 <input type="range" min="10" max="150" value={out} onClick={e=>e.stopPropagation()} onChange={e=>{sfx.hover(); setOut(parseInt(e.target.value))}} className="flex-1 accent-cyan-500 cursor-pointer" />
               </div>
             </div>
             
             <div className="flex-1 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-gray-600 pt-6 md:pt-0 md:pl-6 w-full pointer-events-none">
               <div className="text-sm text-gray-400 mb-2">當前生產力指數</div>
               <div className="text-6xl font-mono font-bold transition-colors" style={{color: prod > 1 ? '#33ff33' : prod < 0.5 ? '#ff4444' : '#ffb000'}}>{prod}</div>
             </div>
          </div>
          
          <button onClick={(e)=>{e.stopPropagation(); sfx.success(); onComplete();}} className="mt-8 w-full py-4 bg-[#ff00ff] text-black text-xl font-bold hover:bg-white transition-colors animate-pulse shadow-[0_0_30px_#ff00ff]">完成第二章，進入實戰！</button>
        </div>
      )}

    </div>
  </div>

  <CharacterSprite isTalking={isTyping} name="阿泰師" />

  <GalgameDialogBox 
    name="阿泰師" 
    dialog={dialog} 
    isTyping={isTyping} 
  />

</div>
); };
/* ======================================================================= 8. APP ROOT COMPONENT (狀態樞紐) ======================================================================= */ 

