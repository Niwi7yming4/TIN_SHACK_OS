import React, { useState, useEffect, useRef, useCallback } from 'react';
import { sfx, CharacterSprite, GalgameDialogBox } from '../components/GameComponents';

const SWOT_ASSETS = [
  { name: '人力資源', msg: '「阿財伯這種老獅級的師傅，是你的王牌，但也是隨時會罷工的未爆彈。」' },
  { name: '設施設備', msg: '「那些老爺機台就像老爺車，順的時候很好開，脾氣一來就死給你看。」' },
  { name: '財務資本', msg: '「現金就是工廠的血液。沒有錢，你的理想連一毛都不值。」' },
  { name: '顧客品牌', msg: '「信任是紙做的。建立需要十年，毀掉只需要一次遲交。」' },
  { name: '產品技術', msg: '「我們沒有什麼黑科技，只有把鐵板折得比別人精準的硬功夫。」' },
  { name: '數據系統', msg: '「你以為買了 ERP 就天下太平？輸入大便，跑出來的還是大便啦。」' }
];

const ChapterTwo = ({ onComplete }) => {
  const [subStage, setSubStage] = useState(1);
  const [dialog, setDialog] = useState("");
  const [fullText, setFullText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const typeIntvRef = useRef(null);
  const callbackRef = useRef(null);

  const typeText = useCallback((text, callback) => {
    if (!text) return;
    if (typeIntvRef.current) clearInterval(typeIntvRef.current);
    setIsTyping(true); setFullText(text); setDialog(""); callbackRef.current = callback || null;
    let i = 0;
    typeIntvRef.current = setInterval(() => {
      i++; setDialog(text.substring(0, i)); if(i % 3 === 0) sfx.typewriter();
      if (i >= text.length) {
        clearInterval(typeIntvRef.current); setIsTyping(false); 
        if (callbackRef.current) { const cb = callbackRef.current; callbackRef.current = null; cb(); }
      }
    }, 20);
  }, []);

  const handleDialogClick = () => {
    if (isTyping) {
      if (typeIntvRef.current) clearInterval(typeIntvRef.current);
      setDialog(fullText); setIsTyping(false);
      if (callbackRef.current) { const cb = callbackRef.current; callbackRef.current = null; cb(); }
    }
  };

  useEffect(() => {
    if (subStage === 1) typeText("「小子，你現在會看需求、會調產能了。但你知道為什麼我們能把東西做得又快又便宜嗎？這要從兩百年前的工業革命說起。」\n"+ "「很久以前，每個師傅做的零件都不一樣。螺絲A鎖不進螺帽B，機器壞了就得整台重做。直到有人說：『為什麼不讓所有零件長得一模一樣？』」");
    else if (subStage === 2) typeText("「來，考考你。工廠裡有二十種問題每天都在發生，但你一天只有二十四小時。你要先處理哪一個？」\n"+ "「將畫面上這些問題，依照嚴重程度(發生次數)從上到下排好，讓我看看你的邏輯。」");
    else if (subStage === 3) typeText("「你現在管的是鐵皮屋，但鐵皮屋不是孤島。外面的世界，每一分鐘都在改變你工廠的命運。這叫做外部環境分析(PEST)。」\n"+ "「法規一改，你的產品可能明天就不能出貨；競爭對手一降價，你的客戶就跑了。試著拉動滑桿，看看這些外部風暴怎麼影響你的脆弱性。」");
    else if (subStage === 4) typeText("「外面的世界你看過了，現在回頭看看自己。你手上有什麼牌？哪些是王牌，哪些是破洞？」\n"+ "「點擊這些內部資產，讓我為你指點迷津。收集完所有底牌後，戰略的核心『SWOT 矩陣』才會現出原形。」");
    else if (subStage === 5) typeText("「SWOT做完，不是貼在牆上就沒事了。它要變成一連串的選擇——這就是你的競爭策略。」\n"+ "「你不可能同時當低成本巨人又當精品工匠。選一條路，然後轉動輪盤，看看你的策略能不能接住市場的挑戰。」");
    else if (subStage === 6) typeText("「我那個年代的工廠，拼的是誰的機器大、誰的人多。現在不一樣了。現在拼的是『精實生產』。」\n"+ "「精實的本質就是消除浪費。看看這張圖，點出三個最明顯的浪費環節，把不生錢的毒瘤拔掉。」");
    else if (subStage === 7) typeText("「講了這麼多策略、分析、趨勢，最後全部要回到一個最原始的數字：生產力。」\n"+ "「生產力不是一個孤立的數字。拉動滑桿，看投入與產出如何決定這間工廠的生與死。」");
  }, [subStage, typeText]);

  const [input, setInput] = useState(100);
  const [output, setOutput] = useState(50);
  const prod = (output / input).toFixed(2);

  return (
    <div className="absolute inset-0 bg-[#050505] z-[60] flex flex-col overflow-hidden text-crt font-mono cursor-pointer" onClick={handleDialogClick}>
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #ff00ff 0%, transparent 80%)' }}></div>
      <div className="absolute top-4 left-4 text-xs opacity-50 tracking-widest border-l-2 border-[#ff00ff] pl-2 text-[#ff00ff] pointer-events-none">第二章：權衡的藝術<br/>[STAGE {subStage}/7]</div>
      <button onClick={(e)=>{e.stopPropagation(); sfx.click(); onComplete();}} className="absolute top-4 right-4 text-xs text-gray-500 hover:text-white z-50 border border-gray-700 p-1 px-2 relative">[跳過教學]</button>

      <div className="flex-1 relative flex flex-col items-center justify-center p-4 pb-48 z-10 w-full cursor-default" onClick={e=>e.stopPropagation()}>
        <div className="w-full max-w-2xl transform -translate-y-8">
          
          {subStage === 1 && (
            <div className="w-full text-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
              <div className="text-sm leading-relaxed text-gray-300 pointer-events-none">標準化與互換性是現代製造的基礎。點擊「完全標準化」按鈕繼續學習。</div>
              <button onClick={(e)=>{ e.stopPropagation(); sfx.success(); setSubStage(2); typeText("「看見了嗎？全部都是一樣的正方形。這就是標準化。它讓大量製造與維修成為可能。這是現代工廠的基石。」");}} className="mt-4 px-6 py-3 bg-[#ff00ff]/20 border border-[#ff00ff] hover:bg-[#ff00ff]/40 transition-colors font-bold">
                完全標準化 (下一步)
              </button>
            </div>
          )}

          {subStage === 2 && (
            <div className="w-full text-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
              <div className="text-sm leading-relaxed text-gray-300 pointer-events-none mb-4">柏拉圖法則：優先解決關鍵問題。點擊「優先順序已排序」繼續。</div>
              <button onClick={(e)=>{ e.stopPropagation(); sfx.success(); setSubStage(3); typeText("「很好。你看，前面兩三項就佔了將近80%的麻煩。這就是柏拉圖法則。你的精力有限，一定要砸在這些『關鍵少數』上。");}} className="mt-4 px-6 py-3 bg-[#ff00ff]/20 border border-[#ff00ff] hover:bg-[#ff00ff]/40 transition-colors font-bold">
                優先順序已排序 (下一步)
              </button>
            </div>
          )}

          {subStage === 3 && (
            <div className="w-full text-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
              <div className="text-sm leading-relaxed text-gray-300 pointer-events-none mb-4">外部環境分析（PEST）：評估外部風險因素。</div>
              <div className="flex items-center gap-4 bg-gray-900 p-4 border border-gray-700 mb-4">
                <span className="text-sm font-bold pointer-events-none">脆弱性: 50</span>
                <input type="range" min="0" max="100" defaultValue="50" onClick={e=>e.stopPropagation()} className="flex-1 accent-[#ff00ff]" />
              </div>
              <button onClick={(e)=>{ e.stopPropagation(); sfx.success(); setSubStage(4); typeText("「外面的機會和威脅看完了。現在，回頭看看我們自己手上有什麼牌。");}} className="mt-4 px-6 py-3 bg-[#ff00ff]/20 border border-[#ff00ff] hover:bg-[#ff00ff]/40 transition-colors font-bold">
                已調整環境 (下一步)
              </button>
            </div>
          )}

          {subStage === 4 && (
            <div className="w-full text-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
              <div className="text-sm leading-relaxed text-gray-300 pointer-events-none mb-4">點擊收集內部資源資產，完成 SWOT 分析。</div>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {SWOT_ASSETS.map((asset, i) => (
                  <button key={i} onClick={(e)=>{ e.stopPropagation(); sfx.click(); if(i === SWOT_ASSETS.length - 1) { setSubStage(5); typeText("「很好。你看懂了工廠的內部優劣勢。現在來學競爭策略。");} }} className="px-3 py-2 border border-[#ff00ff]/50 text-[#ff00ff] hover:bg-[#ff00ff]/20 text-xs">
                    {asset.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {subStage === 5 && (
            <div className="w-full text-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
              <div className="text-sm leading-relaxed text-gray-300 pointer-events-none mb-4">選擇競爭策略。點擊「策略已選定」繼續。</div>
              <button onClick={(e)=>{ e.stopPropagation(); sfx.success(); setSubStage(6); typeText("「很好。選定策略，就必須堅守底線。接下來看看現代工廠必須面對的三大趨勢。");}} className="mt-4 px-6 py-3 bg-[#ff00ff]/20 border border-[#ff00ff] hover:bg-[#ff00ff]/40 transition-colors font-bold">
                策略已選定 (下一步)
              </button>
            </div>
          )}

          {subStage === 6 && (
            <div className="w-full text-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
              <div className="text-sm leading-relaxed text-gray-300 pointer-events-none mb-4">精實思維：消除浪費。點擊「浪費已清除」繼續。</div>
              <button onClick={(e)=>{ e.stopPropagation(); sfx.success(); setSubStage(7); typeText("「抓得好。消除浪費，就是精實的本質。最後，我們來談談決定這間工廠生死的指標：生產力。");}} className="mt-4 px-6 py-3 bg-[#ff00ff]/20 border border-[#ff00ff] hover:bg-[#ff00ff]/40 transition-colors font-bold">
                浪費已清除 (下一步)
              </button>
            </div>
          )}

          {subStage === 7 && (
            <div className="w-full flex flex-col items-center bg-black/80 p-6 border border-[#ff00ff]/30 shadow-[0_0_20px_rgba(255,0,255,0.1)] z-20 relative">
              <div className="text-lg font-bold text-white mb-6 flex items-center justify-center gap-2 pointer-events-none">
                生產力 = <span className="text-cyan-400 border-b-2 border-cyan-400 px-2">產出</span> / <span className="text-yellow-500 border-b-2 border-yellow-500 px-2">投入</span>
              </div>
              <div className="w-full flex flex-col gap-6 bg-gray-900 p-6 border border-gray-700">
                <div className="flex items-center gap-4"><span className="w-32 text-right font-bold text-yellow-500 pointer-events-none">投入: {input}</span><input type="range" min="50" max="200" value={input} onClick={e=>e.stopPropagation()} onChange={e=>{sfx.hover(); setInput(parseInt(e.target.value))}} className="flex-1 accent-yellow-500 cursor-pointer" /></div>
                <div className="flex items-center gap-4"><span className="w-32 text-right font-bold text-cyan-400 pointer-events-none">產出: {output}</span><input type="range" min="10" max="150" value={output} onClick={e=>e.stopPropagation()} onChange={e=>{sfx.hover(); setOutput(parseInt(e.target.value))}} className="flex-1 accent-cyan-500 cursor-pointer" /></div>
                <div className="text-center text-lg font-mono font-bold" style={{color: prod > 1 ? '#33ff33' : prod < 0.5 ? '#ff4444' : '#ffb000'}}>
                  生產力指數: {prod}
                </div>
              </div>
              <button onClick={(e)=>{e.stopPropagation(); sfx.success(); onComplete();}} className="mt-8 w-full py-3 bg-[#ff00ff] text-black font-bold text-lg animate-pulse shadow-[0_0_30px_#ff00ff]">完成第二章，進入實戰！</button>
            </div>
          )}

        </div>
      </div>
      <CharacterSprite isTalking={isTyping} name="阿泰師" />
      <GalgameDialogBox name="阿泰師" dialog={dialog} isTyping={isTyping} />
    </div>
  );
};

export default ChapterTwo;
