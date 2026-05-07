import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Terminal, AlertTriangle, Coffee, Cat, Activity, DollarSign, Package, Zap, ShieldAlert, Cpu, Moon, BarChart2, CheckSquare, Inbox, Radio, Users, Handshake, CornerUpLeft, CornerUpRight, ArrowUpCircle, Clock, Book, ChevronLeft, ChevronRight, X, Play, FastForward, Settings, ArrowRight, Monitor, Truck, TrendingUp, Sliders, Box, HardHat, FileText, Wrench } from 'lucide-react';
import { sfx } from '../core/audioEngine.js';
import { CharacterSprite, GalgameDialogBox } from '../components/GameComponents.js';

export const TutorialChapter = ({ onComplete }) => { const [stage, setStage] = useState(0);
// 文字打字機系統 (防 undefined 終極修復版) const [dialog, setDialog] = useState(""); const [fullText, setFullText] = useState(""); const [isTyping, setIsTyping] = useState(false); const typeIntvRef = useRef(null); const callbackRef = useRef(null); // 用來儲存打字完成後的動作，防止快轉時卡關
const [ipoClicked, setIpoClicked] = useState({ supplier: false, factory: false, customer: false }); const [ipoQuiz, setIpoQuiz] = useState({ active: false, input: null, output: null });
const [scChain, setScChain] = useState([]); const scOptions = ['原料供應商', '運輸', '製造工廠', '物流配送', '終端客戶'];
const [mfgSeq, setMfgSeq] = useState([]); const mfgOptions = ['加工(沖壓)', '組裝(焊接)', '包裝(測試)'];
const typeText = useCallback((text, callback) => { if (!text) return; if (typeIntvRef.current) clearInterval(typeIntvRef.current); setIsTyping(true); setFullText(text); setDialog(""); callbackRef.current = callback || null;
let i = 0;
typeIntvRef.current = setInterval(() => {
  i++;
  // 使用 substring 安全擷取，絕不會產出 undefined
  setDialog(text.substring(0, i));
  if(i % 3 === 0) sfx.typewriter();
  if (i >= text.length) {
    clearInterval(typeIntvRef.current); 
    setIsTyping(false); 
    if (callbackRef.current) {
      callbackRef.current();
      callbackRef.current = null;
    }
  }
}, 20);
}, []);
// 全域點擊快轉對話 (不再吃掉跳轉 callback) const handleDialogClick = () => { if (isTyping) { if (typeIntvRef.current) clearInterval(typeIntvRef.current); setDialog(fullText); setIsTyping(false);
  // 確保快轉後也能觸發下一階段的動作
  if (callbackRef.current) {
    callbackRef.current();
    callbackRef.current = null;
  }
}
};
useEffect(() => { if (stage === 0) { typeText("「喂！那個角落發抖的菜鳥，對，就是你。我是這間鐵皮屋的守護神，阿泰師。看你這弱不禁風的樣子，還沒開始排程就快崩潰了吧？別急著逃跑，你得先搞懂這座工廠是怎麼『呼吸』的。跟我來。」", () => setTimeout(() => setStage(1), 2000)); } else if (stage === 1) typeText("「這叫『生產系統』。別把它想太複雜，就三個字：進、轉、出。\n點看看畫面上這三個方塊，我會告訴你他們在幹嘛。」"); else if (stage === 2) typeText("「剛才的流程只不過是『一條線』，但真實世界裡我們叫它『供應鏈』。\n試著點擊畫面上的標籤，按正確順序把它們接起來，讓我看看你的邏輯。」"); else if (stage === 3) typeText("「很好。現在進到工廠心臟。原料進來後，要經過好幾個步驟，這叫『製造程序』。\n順序錯了，東西就毀了，阿財伯會拿扳手敲爆你的頭。試試排好順序。」"); else if (stage === 4) typeText("「好，看來你還不算太笨。你已經懂了工廠怎麼運作。」\n「但問題來了，客戶到底要多少？我們該準備多少料？這叫『供給與需求』。深呼吸，準備進入第一章吧。」"); }, [stage, typeText]);
const handleIpoClick = (type, e) => { e.stopPropagation(); if (isTyping) return; sfx.click(); setIpoClicked(p => { const next = { ...p, [type]: true }; if (type === 'supplier') typeText("「【供應商】：送來鋼板、螺絲。沒有他們，我們就等著『斷料』吃土。」"); else if (type === 'factory') typeText("「【工廠】：這裡有機器、有師傅。負責把原料轉換成產品，也就是我們現在站的地方。」"); else if (type === 'customer') typeText("「【客戶】：如果準時、品質好，信任上升；反之，就會打電話來罵人，甚至告我們違約。」");
  if (next.supplier && next.factory && next.customer && !ipoQuiz.active) {
    setTimeout(() => { 
      setIpoQuiz(prev => ({ ...prev, active: true })); 
      typeText("「好，現在來填空。生產系統是把什麼轉換成什麼？」"); 
    }, 1500);
  }
  return next;
});
};
const handleIpoQuiz = (word, e) => { e.stopPropagation(); sfx.hover(); if (!ipoQuiz.input) setIpoQuiz(p => ({ ...p, input: word })); else if (!ipoQuiz.output) { setIpoQuiz(p => ({ ...p, output: word })); if (ipoQuiz.input === '原料' && word === '成品') { sfx.success(); typeText("「沒錯！系統 = 原料 → 轉換 → 成品。你已經學會了。這就是最基本的 IPO 模型。」", () => setTimeout(() => setStage(2), 2000)); } else { sfx.error(); typeText("「亂填！重來一次。輸入是原料，輸出是成品！這麼簡單還錯？」"); setTimeout(() => setIpoQuiz({ active: true, input: null, output: null }), 2000); } } };
const handleScClick = (opt, e) => { e.stopPropagation(); sfx.hover(); if (scChain.includes(opt)) return; const newChain = [...scChain, opt]; setScChain(newChain); if (newChain.length === 5) { if (newChain.join(',') === scOptions.join(',')) { sfx.success(); typeText("「完全正確。這就是牽一髮動全身的『供應鏈』。」", () => setTimeout(() => setStage(3), 2000)); } else { sfx.error(); typeText("「順序錯了！原料商 -> 運輸 -> 工廠 -> 運輸 -> 客戶。重排！」"); setTimeout(() => setScChain([]), 2000); } } };
const handleMfgClick = (opt, e) => { e.stopPropagation(); sfx.hover(); if (mfgSeq.includes(opt)) return; const newSeq = [...mfgSeq, opt]; setMfgSeq(newSeq); if (newSeq.length === 3) { if (newSeq.join(',') === mfgOptions.join(',')) { sfx.success(); typeText("「很好！這就是基礎的『製造程序』。不准跨級打怪。」", () => setTimeout(() => setStage(4), 2000)); } else { sfx.error(); typeText("「你還沒加工就要包裝？你是要包裝空氣喔？重排！」"); setTimeout(() => setMfgSeq([]), 2000); } } };
return ( <div className="absolute inset-0 bg-[#050505] z-[60] flex flex-col overflow-hidden text-crt font-mono cursor-pointer" onClick={handleDialogClick}> {/* 背景裝飾 */} <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #ffb000 0%, transparent 70%)' }}></div> <div className="absolute top-4 left-4 text-xs opacity-50 tracking-widest border-l-2 border-crt pl-2 pointer-events-none">序章：走進系統<br/>[TUTORIAL_MODE]</div>
  {/* 互動演練區 */}
  <div className="flex-1 relative flex flex-col items-center justify-center p-4 pb-48 z-10 cursor-default" onClick={e=>e.stopPropagation()}>
      
      {stage === 1 && !ipoQuiz.active && (
        <div className="flex gap-4 md:gap-8 transform -translate-y-10">
          <div className={`tut-box w-24 h-24 md:w-32 md:h-32 flex flex-col justify-center items-center ${ipoClicked.supplier ? 'opacity-50' : ''}`} onClick={(e)=>handleIpoClick('supplier', e)}><Truck size={32} className="mb-2"/>供應商</div><div className="mt-10 md:mt-14 pointer-events-none">→</div>
          <div className={`tut-box w-24 h-24 md:w-32 md:h-32 flex flex-col justify-center items-center ${ipoClicked.factory ? 'opacity-50' : ''}`} onClick={(e)=>handleIpoClick('factory', e)}><Monitor size={32} className="mb-2"/>工廠</div><div className="mt-10 md:mt-14 pointer-events-none">→</div>
          <div className={`tut-box w-24 h-24 md:w-32 md:h-32 flex flex-col justify-center items-center ${ipoClicked.customer ? 'opacity-50' : ''}`} onClick={(e)=>handleIpoClick('customer', e)}><Users size={32} className="mb-2"/>客戶</div>
        </div>
      )}

      {stage === 1 && ipoQuiz.active && (
        <div className="text-center w-full max-w-2xl transform -translate-y-10 bg-black/80 p-8 border border-crt/50">
          <div className="text-lg md:text-xl mb-8 flex justify-center items-center gap-2 md:gap-4 flex-wrap pointer-events-none">系統 = <span className="inline-block w-20 md:w-24 border-b-2 border-crt text-center pb-1 text-cyan-400">{ipoQuiz.input || '?'}</span> → 轉換過程 → <span className="inline-block w-20 md:w-24 border-b-2 border-crt text-center pb-1 text-cyan-400">{ipoQuiz.output || '?'}</span></div>
          <div className="flex gap-4 justify-center flex-wrap">{['客戶', '原料', '工廠', '成品'].map(w => (<button key={w} onClick={(e)=>handleIpoQuiz(w, e)} className="border border-crt px-4 py-2 md:px-6 hover:bg-crt hover:text-black z-20 relative">{w}</button>))}</div>
        </div>
      )}

      {stage === 2 && (
        <div className="w-full text-center max-w-3xl transform -translate-y-10">
          <div className="flex justify-center items-center gap-2 mb-8 flex-wrap min-h-[60px] bg-black/50 p-4 border border-crt/30 pointer-events-none">
            {scChain.map((opt, i) => (<React.Fragment key={opt}><div className="border border-cyan-500 text-cyan-400 p-2 text-xs md:text-sm">{opt}</div>{i < scChain.length - 1 && <ArrowRight size={16} className="text-cyan-500"/>}</React.Fragment>))}
            {scChain.length === 0 && <span className="opacity-50 text-sm">點擊下方方塊開始串接...</span>}
          </div>
          <div className="flex justify-center gap-2 md:gap-4 flex-wrap">{scOptions.map(opt => (<button key={opt} onClick={(e)=>handleScClick(opt, e)} disabled={scChain.includes(opt)} className="border border-crt px-3 py-2 text-xs md:text-sm hover:bg-crt hover:text-black disabled:opacity-20 z-20 relative">{opt}</button>))}</div>
        </div>
      )}

      {stage === 3 && (
        <div className="w-full text-center max-w-2xl transform -translate-y-10">
          <div className="flex justify-center gap-2 md:gap-4 mb-8 pointer-events-none">
            <div className="border border-crt p-2 md:p-4 w-24 h-24 md:w-32 md:h-32 flex flex-col justify-center items-center"><div className="text-xl md:text-2xl font-bold mb-2 text-red-500">1</div><div className="text-cyan-400 text-xs md:text-sm">{mfgSeq[0] || '?'}</div></div><div className="mt-10 md:mt-12">→</div>
            <div className="border border-crt p-2 md:p-4 w-24 h-24 md:w-32 md:h-32 flex flex-col justify-center items-center"><div className="text-xl md:text-2xl font-bold mb-2 text-yellow-500">2</div><div className="text-cyan-400 text-xs md:text-sm">{mfgSeq[1] || '?'}</div></div><div className="mt-10 md:mt-12">→</div>
            <div className="border border-crt p-2 md:p-4 w-24 h-24 md:w-32 md:h-32 flex flex-col justify-center items-center"><div className="text-xl md:text-2xl font-bold mb-2 text-green-500">3</div><div className="text-cyan-400 text-xs md:text-sm">{mfgSeq[2] || '?'}</div></div>
          </div>
          <div className="flex justify-center gap-4">{mfgOptions.map(opt => (<button key={opt} onClick={(e)=>handleMfgClick(opt, e)} disabled={mfgSeq.includes(opt)} className="border border-crt px-4 py-2 md:px-6 hover:bg-crt hover:text-black disabled:opacity-20 z-20 relative">{opt}</button>))}</div>
        </div>
      )}

      {stage === 4 && !isTyping && (
        <button onClick={(e) => { e.stopPropagation(); sfx.success(); onComplete(); }} className="mt-8 bg-crt text-black px-8 py-4 text-lg md:text-xl font-bold hover:bg-white transition-all shadow-[0_0_30px_rgba(255,176,0,0.8)] animate-pulse z-40 relative">
          [ 進入第一章：供需的羅盤 ]
        </button>
      )}

  </div>

  <CharacterSprite isTalking={isTyping} name="阿泰師" />

  <GalgameDialogBox 
    name="阿泰師" 
    dialog={dialog} 
    isTyping={isTyping} 
  />

</div>
); };
/* ======================================================================= 6. 第一章：供需與抉擇的羅盤 (Chapter 1) - Galgame 版本 ======================================================================= */ 

