import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Terminal, AlertTriangle, Coffee, Cat, Activity, DollarSign, Package, Zap, ShieldAlert, Cpu, Moon, BarChart2, CheckSquare, Inbox, Radio, Users, Handshake, CornerUpLeft, CornerUpRight, ArrowUpCircle, Clock, Book, ChevronLeft, ChevronRight, X, Play, FastForward, Settings, ArrowRight, Monitor, Truck, TrendingUp, Sliders, Box, HardHat, FileText, Wrench } from 'lucide-react';
import { sfx } from '../core/audioEngine.js';
import { CharacterSprite, GalgameDialogBox } from '../components/GameComponents.js';

export const ChapterOne = ({ onComplete }) => { const [subStage, setSubStage] = useState(1);
// 文字打字機系統 (防 undefined 終極修復版) const [dialog, setDialog] = useState(""); const [fullText, setFullText] = useState(""); const [isTyping, setIsTyping] = useState(false); const typeIntvRef = useRef(null); const callbackRef = useRef(null);
// Raw Demand Data for Stage 1 & 2 const rawDemand = [400, 450, 420, 600, 800, 750, 400, 350, 500, 520, 550, 600];
// Stages State const [cursorX, setCursorX] = useState(0); const [maWindow, setMaWindow] = useState(3); const [capPlan, setCapPlan] = useState([500, 500, 500]); const st3Demand = [500, 1200, 800]; const [flipCards, setFlipCards] = useState([ { id: 1, front: "假設：前置時間恆定為 5 天", back: "現實：颱風來了，物流卡 8 天。全線停工。", flipped: false }, { id: 2, front: "假設：需求呈常態分佈", back: "現實：一個網紅推薦，需求暴增 10 倍，黑天鵝降臨。", flipped: false }, { id: 3, front: "假設：成本參數不變", back: "現實：銅價一夜暴漲三倍，算好的 EOQ 讓你賠到脫褲。", flipped: false } ]); const [st5Prod, setSt5Prod] = useState(1000); const [st5SS, setSt5SS] = useState(200); const [st6Choice, setSt6Choice] = useState(null); const [st7Plan, setSt7Plan] = useState([800, 800, 800]); const st7Demand = [1000, 600, 1200]; const [st7Result, setSt7Result] = useState(null);
const typeText = useCallback((text, callback) => { if (!text) return; if (typeIntvRef.current) clearInterval(typeIntvRef.current); setIsTyping(true); setFullText(text); setDialog(""); callbackRef.current = callback || null; let i = 0; typeIntvRef.current = setInterval(() => { i++; setDialog(text.substring(0, i)); if(i % 3 === 0) sfx.typewriter(); if (i >= text.length) { clearInterval(typeIntvRef.current); setIsTyping(false); if (callbackRef.current) { callbackRef.current(); callbackRef.current = null; } } }, 20); }, []);
// 全域點擊快轉對話 const handleDialogClick = () => { if (isTyping) { if (typeIntvRef.current) clearInterval(typeIntvRef.current); setDialog(fullText); setIsTyping(false); if (callbackRef.current) { callbackRef.current(); callbackRef.current = null; } } };
useEffect(() => { if (subStage === 1) typeText("「風浪要來了。昨天業務志明拿回來的數字，明天可能就變成廢紙。這就是所謂的『需求』。」\n「看著螢幕，拖動滑桿，親身感受這 12 個月的銷售波動吧。」"); else if (subStage === 2) typeText("「預測就像開車只看後照鏡。我們只能用過去算『移動平均』來猜未來。」\n「期數設太小，線跟著抖；期數大，反應就像樹懶。拉動下方滑桿試試，看你要當神經病還是樹懶。」"); else if (subStage === 3) typeText("「志明說未來三個月需求是 500, 1200, 800。你要怎麼排產能？」\n「天天跟著單子跑會累死人，固定產能會堆出一座死庫存山。上下拖動長條圖排排看。」"); else if (subStage === 4) typeText("「你剛才滑得很開心？但我告訴你，所有模型都有『假設』，而現實專門打打臉假設。」\n「點擊翻開畫面上這些卡片，看看現實是怎麼把你算好的公式撕碎的。」"); else if (subStage === 5) typeText("「生管就是把直覺變成刻度的怪物。動動滑桿，看『服務水準』和『存貨週轉率』怎麼互相撕咬。」\n「完美的 100% 服務水準是毒藥，除非你老闆的銀彈無限。」"); else if (subStage === 6) typeText("「客戶下個月要 1500，但也可能變 1000 或 2000。你要備多少料？」\n「點擊畫面的矩陣，選擇你要承擔哪種痛苦。這就是決策。」"); else if (subStage === 7) typeText("「終局試煉。未來三個月需求波動很大。拖動產量，讓總成本最低且不要嚴重缺貨。」\n「完成這個沙盤演練後，你就準備好接管工廠了。」"); }, [subStage, typeText]);
// --- SVG 輔助繪圖函數 --- const renderLineChart = (data, color, isDashed = false) => { const max = 1000; const pts = data.map((d, i) => `${(i / (data.length - 1)) * 400},${150 - (d / max) * 150}`).join(' '); return <polyline points={pts} fill="none" stroke={color} strokeWidth="3" strokeDasharray={isDashed ? "5,5" : "0"} pointerEvents="none" />; };
const renderGauge = (val, max, title, color) => { const p = Math.max(0, Math.min(1, val/max)); const angle = p * Math.PI; const cx = 50, cy = 50, r = 40; const x = cx - r * Math.cos(angle); const y = cy - r * Math.sin(angle); return ( <div className="flex flex-col items-center pointer-events-none"> <svg width="100" height="60" viewBox="0 0 100 60"> <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${cx+r} ${cy}`} fill="none" stroke="#333" strokeWidth="8" /> <path d={`M ${cx-r} ${cy} A ${r} ${r} 0 0 1 ${x} ${y}`} fill="none" stroke={color} strokeWidth="8" /> <circle cx={x} cy={y} r="4" fill="#fff" /> </svg> <div className="text-[10px] text-gray-400 mt-1">{title}</div> <div className="text-sm font-bold" style={{color}}>{val.toFixed(1)}</div> </div> ); };
// --- Handlers --- const st4Flip = (id, e) => { e.stopPropagation(); sfx.click(); setFlipCards(p => p.map(c => c.id === id ? { ...c, flipped: true } : c)); if (flipCards.filter(c => c.flipped).length === 2) { setTimeout(() => setSubStage(5), 3000); } };
const st6Select = (val, e) => { e.stopPropagation(); sfx.click(); setSt6Choice(val); setTimeout(() => { if(val === 1500) typeText("「中庸之道。不會賺最多，但死得最慢。」", () => setTimeout(()=>setSubStage(7), 3000)); else typeText("「你選了極端。記住，不確定性是生管一輩子的宿命。」", () => setTimeout(()=>setSubStage(7), 3000)); }, 1000); };
const st7Eval = (e) => { e.stopPropagation(); sfx.click(); let inv = 0; let cost = 0; let short = 0; for(let i=0; i<3; i++){ inv += st7Plan[i] - st7Demand[i]; if (inv < 0) { short += Math.abs(inv); cost += Math.abs(inv) * 50; inv = 0; } else { cost += inv * 5; } if (i > 0) cost += Math.abs(st7Plan[i] - st7Plan[i-1]) * 10; } setSt7Result({ cost, short }); if (short < 500 && cost < 15000) { sfx.success(); typeText("「漂亮。你的總成本控制得很低，也沒有嚴重缺貨。你畢業了。\n點擊畫面中央的按鈕，準備進入下一階段的試煉。」"); } else { sfx.warning(); typeText("「搞什麼鬼！你看這成本跟缺貨量！這要是真錢，你已經破產了。\n再給我調整一下產能，重新演練一次。」"); } };
return ( <div className="absolute inset-0 bg-[#050505] z-[60] flex flex-col overflow-hidden text-crt font-mono cursor-pointer" onClick={handleDialogClick}> <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #00d8ff 0%, transparent 80%)' }}></div> <div className="absolute top-4 left-4 text-xs opacity-50 tracking-widest border-l-2 border-[#00d8ff] pl-2 text-[#00d8ff] pointer-events-none">第一章：供需與抉擇的羅盤<br/>[STAGE {subStage}/7]</div> <button onClick={(e)=>{e.stopPropagation(); sfx.click(); onComplete();}} className="absolute top-4 right-4 text-xs text-gray-500 hover:text-white z-50 border border-gray-700 p-1 px-2 relative">[跳過教學]</button>
  {/* 互動演練區 */}
  <div className="flex-1 relative flex flex-col items-center justify-center p-4 pb-48 z-10 w-full cursor-default" onClick={e=>e.stopPropagation()}>
    <div className="w-full max-w-2xl transform -translate-y-8">
        
      {subStage === 1 && (
        <div className="w-full bg-black/80 p-6 border border-crt/30 shadow-lg">
          <div className="relative border border-crt/50 bg-black h-[150px] mb-4 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 400 150" preserveAspectRatio="none">
              <line x1="0" y1="150" x2="400" y2="150" stroke="#333" strokeWidth="2" />
              {renderLineChart(rawDemand, '#00d8ff')}
              <line x1={(cursorX/11)*400} y1="0" x2={(cursorX/11)*400} y2="150" stroke="#ffb000" strokeWidth="2" strokeDasharray="4"/>
              <circle cx={(cursorX/11)*400} cy={150-(rawDemand[cursorX]/1000)*150} r="5" fill="#ffb000" />
            </svg>
          </div>
          <input type="range" min="0" max="11" value={cursorX} onChange={e=>{sfx.hover(); setCursorX(e.target.value)}} onClick={e=>e.stopPropagation()} className="w-full accent-crt cursor-pointer z-20 relative" />
          <div className="flex justify-between text-xs mt-2 text-cyan-400 pointer-events-none"><span>第 1 月</span><span className="text-crt font-bold bg-black px-2 py-1 border border-crt">當月需求量: {rawDemand[cursorX]}</span><span>第 12 月</span></div>
          <button onClick={(e)=>{e.stopPropagation(); sfx.click(); setSubStage(2);}} className="mt-8 mx-auto block border border-crt px-8 py-2 hover:bg-crt hover:text-black transition-colors font-bold z-20 relative">我懂趨勢了 (下一步)</button>
        </div>
      )}

      {subStage === 2 && (() => {
        const maData = rawDemand.map((d, i) => {
          if (i < maWindow - 1) return null;
          let sum = 0; for(let j=0; j<maWindow; j++) sum += rawDemand[i-j];
          return sum / maWindow;
        });
        return (
          <div className="w-full bg-black/80 p-6 border border-crt/30 shadow-lg">
            <div className="flex gap-4 mb-2 text-xs font-bold pointer-events-none"><span className="text-[#00d8ff]">── 實際需求</span><span className="text-[#ffb000]">-- 預測線 (MA)</span></div>
            <div className="relative border border-crt/50 bg-black h-[150px] mb-4 pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 400 150" preserveAspectRatio="none">
                {renderLineChart(rawDemand, '#00d8ff')}
                {renderLineChart(maData.map(d=>d||0), '#ffb000', true)}
              </svg>
            </div>
            <div className="flex items-center gap-4 bg-gray-900 p-4 border border-gray-700">
              <span className="text-sm font-bold min-w-[100px] pointer-events-none">期數 (N) = {maWindow}</span>
              <input type="range" min="1" max="6" value={maWindow} onChange={e=>{sfx.hover(); setMaWindow(parseInt(e.target.value))}} onClick={e=>e.stopPropagation()} className="flex-1 accent-crt cursor-pointer z-20 relative" />
            </div>
            <div className="text-xs opacity-70 mt-4 text-center text-yellow-500 pointer-events-none">N越小越貼近(神經質)，N越大越平滑(遲鈍)。</div>
            <button onClick={(e)=>{e.stopPropagation(); sfx.click(); setSubStage(3);}} className="mt-6 mx-auto block border border-crt px-8 py-2 hover:bg-crt hover:text-black font-bold z-20 relative">學會預測了 (下一步)</button>
          </div>
        );
      })()}

      {subStage === 3 && (() => {
        let inv = 0; let short = 0; let hireCost = 0;
        st3Demand.forEach((d, i) => {
          inv += capPlan[i] - d;
          if (inv < 0) { short += Math.abs(inv); inv = 0; }
          if (i > 0) hireCost += Math.abs(capPlan[i] - capPlan[i-1]);
        });
        return (
          <div className="w-full flex flex-col items-center bg-black/80 p-6 border border-crt/30 shadow-lg">
            <div className="flex gap-8 items-end h-[200px] border-b border-crt/50 pb-2 w-full justify-center">
              {[0,1,2].map(i => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="text-xs text-[#00d8ff] font-bold pointer-events-none">需求:{st3Demand[i]}</div>
                  <div className="relative w-12 md:w-16 h-32 bg-gray-900 border border-gray-700 flex items-end overflow-hidden">
                    <div className="w-full bg-crt/40 border-t-2 border-crt absolute bottom-0 transition-all pointer-events-none" style={{height: `${(capPlan[i]/1500)*100}%`}}></div>
                    <input type="range" min="0" max="1500" step="100" value={capPlan[i]} onChange={e=>{sfx.hover(); const n=[...capPlan]; n[i]=parseInt(e.target.value); setCapPlan(n);}} onClick={e=>e.stopPropagation()} className="absolute inset-0 opacity-0 cursor-ns-resize z-20" style={{writingMode: 'bt-lr', appearance: 'slider-vertical'}} />
                  </div>
                  <div className="text-xs font-bold text-crt bg-black px-1 border border-crt/50 pointer-events-none">產量:{capPlan[i]}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-4 md:gap-8 mt-6 w-full justify-center bg-[#0a0a0a] p-4 border border-crt/30 pointer-events-none">
              <div className="text-center flex-1"><div className="text-[10px] text-gray-500">變 ক্যামের變動成本</div><div className="text-lg font-bold text-red-400">{hireCost}</div></div>
              <div className="text-center flex-1"><div className="text-[10px] text-gray-500">期末剩餘庫存</div><div className="text-lg font-bold text-yellow-400">{inv}</div></div>
              <div className="text-center flex-1"><div className="text-[10px] text-gray-500">總缺貨量</div><div className="text-lg font-bold text-[#00d8ff]">{short}</div></div>
            </div>
            <button onClick={(e)=>{e.stopPropagation(); sfx.click(); setSubStage(4);}} className="mt-6 border border-crt px-8 py-2 hover:bg-crt hover:text-black font-bold z-20 relative">懂產能權衡了 (下一步)</button>
          </div>
        );
      })()}

      {subStage === 4 && (
        <div className="w-full flex justify-center gap-4 md:gap-6 perspective-1000">
          {flipCards.map(c => (
            <div key={c.id} className={`flip-card z-20 relative ${c.flipped ? 'flipped' : ''}`} onClick={(e)=>st4Flip(c.id, e)}>
              <div className="flip-card-inner pointer-events-none">
                <div className="flip-card-front text-base md:text-lg font-bold shadow-[0_0_15px_rgba(255,176,0,0.3)] bg-black/90 p-4">{c.front}<br/><br/><span className="text-xs text-crt/50 font-normal animate-pulse">(點擊驗證)</span></div>
                <div className="flip-card-back text-sm shadow-[0_0_15px_rgba(255,0,0,0.4)] bg-red-950 p-4">{c.back}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {subStage === 5 && (() => {
        const sl = 100 - (Math.max(0, 1500 - (st5Prod + st5SS)) / 1500) * 100;
        const turnover = (st5Prod) / (st5SS + 1); 
        const util = (st5Prod / 2000) * 100; 
        return (
          <div className="w-full flex flex-col items-center bg-black/80 p-6 border border-crt/30 shadow-lg">
            <div className="flex justify-around w-full bg-[#050505] p-6 border border-crt/30 mb-8 shadow-inner">
              {renderGauge(sl, 100, "服務水準 (%)", sl > 95 ? "#33ff33" : sl > 80 ? "#ffb000" : "#ff4444")}
              {renderGauge(turnover, 10, "存貨週轉率 (次)", turnover > 5 ? "#33ff33" : "#ffb000")}
              {renderGauge(util, 100, "產能利用率 (%)", util > 80 ? "#33ff33" : "#ffb000")}
            </div>
            <div className="space-y-6 px-4 md:px-10 w-full">
              <div className="flex items-center gap-4 bg-gray-900 p-3 border border-gray-700"><span className="w-32 text-sm text-right font-bold text-cyan-400 pointer-events-none">計畫生產量: {st5Prod}</span><input type="range" min="500" max="2000" value={st5Prod} onChange={e=>{sfx.hover(); setSt5Prod(parseInt(e.target.value))}} onClick={e=>e.stopPropagation()} className="flex-1 accent-cyan-500 cursor-pointer z-20 relative" /></div>
              <div className="flex items-center gap-4 bg-gray-900 p-3 border border-gray-700"><span className="w-32 text-sm text-right font-bold text-yellow-500 pointer-events-none">安全庫存: {st5SS}</span><input type="range" min="0" max="1000" value={st5SS} onChange={e=>{sfx.hover(); setSt5SS(parseInt(e.target.value))}} onClick={e=>e.stopPropagation()} className="flex-1 accent-yellow-500 cursor-pointer z-20 relative" /></div>
            </div>
            <button onClick={(e)=>{e.stopPropagation(); sfx.click(); setSubStage(6);}} className="mt-8 mx-auto block border border-crt px-8 py-2 hover:bg-crt hover:text-black font-bold z-20 relative">學會看指標了 (下一步)</button>
          </div>
        );
      })()}

      {subStage === 6 && (
        <div className="w-full text-center bg-black/80 p-6 border border-crt/30 shadow-lg z-20 relative">
          <div className="grid grid-cols-4 gap-2 text-xs md:text-sm mb-4">
            <div className="p-2 opacity-50 flex items-center justify-center font-bold text-[10px] md:text-xs bg-gray-900 pointer-events-none">備料 \ 實際需求</div>
            <div className="p-2 border border-cyan-500 text-cyan-400 bg-cyan-900/20 pointer-events-none">低 (1000)</div><div className="p-2 border border-cyan-500 text-cyan-400 bg-cyan-900/20 pointer-events-none">中 (1500)</div><div className="p-2 border border-cyan-500 text-cyan-400 bg-cyan-900/20 pointer-events-none">高 (2000)</div>
            
            <div className="p-2 border border-yellow-500 text-yellow-500 flex items-center justify-center bg-yellow-900/20 pointer-events-none">保守 (1200)</div>
            <button onClick={(e)=>st6Select(1200, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1200?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>小賺<br/><span className="text-[10px] text-gray-500 mt-1 block pointer-events-none">無庫存</span></button>
            <button onClick={(e)=>st6Select(1200, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1200?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>缺貨<br/><span className="text-[10px] text-red-500 mt-1 block pointer-events-none">違約金</span></button>
            <button onClick={(e)=>st6Select(1200, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1200?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>大缺貨<br/><span className="text-[10px] text-red-500 mt-1 block pointer-events-none">信任崩盤</span></button>

            <div className="p-2 border border-yellow-500 text-yellow-500 flex items-center justify-center bg-yellow-900/20 pointer-events-none">中庸 (1500)</div>
            <button onClick={(e)=>st6Select(1500, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1500?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>積壓<br/><span className="text-[10px] text-gray-500 mt-1 block pointer-events-none">庫存成本</span></button>
            <button onClick={(e)=>st6Select(1500, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1500?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>完美<br/><span className="text-[10px] text-green-500 mt-1 block pointer-events-none">大賺</span></button>
            <button onClick={(e)=>st6Select(1500, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1500?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>缺貨<br/><span className="text-[10px] text-red-500 mt-1 block pointer-events-none">小違約</span></button>

            <div className="p-2 border border-yellow-500 text-yellow-500 flex items-center justify-center bg-yellow-900/20 pointer-events-none">積極 (1800)</div>
            <button onClick={(e)=>st6Select(1800, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1800?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>大滯銷<br/><span className="text-[10px] text-red-500 mt-1 block pointer-events-none">死錢</span></button>
            <button onClick={(e)=>st6Select(1800, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1800?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>小滯銷<br/><span className="text-[10px] text-gray-500 mt-1 block pointer-events-none">庫存成本</span></button>
            <button onClick={(e)=>st6Select(1800, e)} className={`p-4 border border-crt/30 hover:bg-crt/20 transition-all ${st6Choice===1800?'bg-crt/30 border-crt shadow-[0_0_10px_#ffb000] scale-105':''}`}>發大財<br/><span className="text-[10px] text-green-500 mt-1 block pointer-events-none">包辦全場</span></button>
          </div>
        </div>
      )}

      {subStage === 7 && (
        <div className="w-full flex flex-col items-center">
          <div className="w-full flex gap-2 md:gap-4 mb-6">
            {[0,1,2].map(i => (
              <div key={i} className="flex-1 bg-black/90 border border-crt/40 p-3 md:p-4 flex flex-col items-center shadow-lg">
                <div className="text-xs md:text-sm font-bold text-cyan-400 mb-1 bg-cyan-900/30 px-2 py-1 w-full text-center pointer-events-none">月 {i+1} 需求</div>
                <div className="text-[10px] md:text-xs text-gray-500 mb-4 blur-[1px] pointer-events-none">{st7Demand[i]-200} ~ {st7Demand[i]+200}</div>
                <input type="range" min="0" max="2000" step="100" value={st7Plan[i]} onChange={e=>{sfx.hover(); const n=[...st7Plan]; n[i]=parseInt(e.target.value); setSt7Plan(n);}} onClick={e=>e.stopPropagation()} className="w-full accent-crt mb-3 cursor-pointer z-20 relative" />
                <div className="text-crt font-bold text-sm bg-[#110c00] border border-crt w-full text-center py-1 pointer-events-none">產量: {st7Plan[i]}</div>
              </div>
            ))}
          </div>
          
          {!st7Result ? (
            <button onClick={st7Eval} className="bg-crt text-black px-10 py-3 font-bold hover:bg-white transition-colors shadow-[0_0_20px_#ffb000] text-lg z-20 relative">送出沙盤演練 (RUN)</button>
          ) : (
            <div className="w-full bg-[#110c00]/90 border-2 border-crt p-6 text-center animate-pulse z-40 relative shadow-[0_0_30px_rgba(255,176,0,0.5)] backdrop-blur-sm">
              <div className="text-xl font-bold mb-4 border-b border-crt/50 pb-2 pointer-events-none">沙盤結果分析</div>
              <div className="flex justify-center gap-8 mb-6 pointer-events-none">
                <div className="bg-black p-4 border border-gray-800"><span className="text-gray-500 text-xs block mb-1">總衍生費用</span><span className={`text-3xl font-bold ${st7Result.cost > 15000 ? 'text-red-500':'text-green-500'}`}>${st7Result.cost.toLocaleString()}</span></div>
                <div className="bg-black p-4 border border-gray-800"><span className="text-gray-500 text-xs block mb-1">總缺貨件數</span><span className={`text-3xl font-bold ${st7Result.short > 500 ? 'text-red-500':'text-green-500'}`}>{st7Result.short}</span></div>
              </div>
              {st7Result.cost < 15000 && st7Result.short < 500 ? (
                  <button onClick={(e)=>{e.stopPropagation(); sfx.success(); onComplete();}} className="bg-green-600 text-white px-10 py-3 font-bold hover:bg-green-500 shadow-[0_0_20px_#00ff00] text-lg z-20 relative">進入第二章</button>
              ) : (
                  <button onClick={(e)=>{e.stopPropagation(); sfx.click(); setSt7Result(null);}} className="bg-red-900 text-white px-8 py-2 font-bold border border-red-500 hover:bg-red-800 transition-colors z-20 relative">費用/缺貨過高，重新調整</button>
              )}
            </div>
          )}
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
/* ======================================================================= 7. 第二章：權衡的藝術 (Chapter 2) - 全新 Galgame 戰略篇 ======================================================================= */


