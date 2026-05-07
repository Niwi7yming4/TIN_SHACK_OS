import React, { useEffect, useRef, useState } from 'react';
import { Activity, FastForward, Terminal } from 'lucide-react';
import { CHARACTERS, LIVE_QUOTE_ICON } from './tutorialData.js';
import { tutorialSfx } from './tutorialAudio.js';

export const TutorialLayout = ({ children, title, isGlitch = false }) => {
  return (
    <div className="min-h-screen bg-[#050905] text-green-500 font-mono px-3 py-2 sm:px-4 sm:py-4 flex flex-col relative overflow-hidden select-none">
      {isGlitch && (
        <style>{`
          @keyframes vhs-glitch {
            0% { transform: skewX(-5deg); filter: hue-rotate(90deg) contrast(150%); }
            5% { transform: skewX(5deg); filter: hue-rotate(-90deg) contrast(150%); }
            10% { transform: skewX(-5deg); filter: invert(20%); }
            15% { transform: skewX(5deg); }
            20% { transform: skewX(0deg); filter: none; }
            100% { transform: skewX(0deg); filter: none; }
          }
          .glitch-wrapper { animation: vhs-glitch 2s infinite; }
        `}</style>
      )}

      <div
        className="pointer-events-none fixed inset-0 z-50 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.25) 50%), linear-gradient(90deg, rgba(255,0,0,0.06), rgba(0,255,0,0.02), rgba(0,0,255,0.06))',
          backgroundSize: '100% 4px, 3px 100%'
        }}
      ></div>

      <div className={`flex-1 flex flex-col relative z-10 w-full h-full max-w-[1400px] mx-auto ${isGlitch ? 'glitch-wrapper' : ''}`}>
        <header className="border-b border-green-500/30 pb-3 mb-4 sm:mb-6 flex justify-between items-end shrink-0 gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-widest text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]">《生管求生》</h1>
            <p className="text-sm sm:text-base text-green-600">教學章：那天，廠長跑路了</p>
          </div>
          <div className="text-right text-[11px] sm:text-sm opacity-50 uppercase flex flex-col items-end shrink-0 leading-tight">
            <span>{title}</span>
            <span className="flex items-center gap-1"><Activity size={12} className="animate-pulse" /> SYS.ONLINE</span>
          </div>
        </header>

        <main className="flex-1 flex flex-col relative overflow-hidden min-h-0 rounded-md border border-green-500/10 bg-black/15 px-2 py-3 sm:px-4 sm:py-5">
          {children}
        </main>
      </div>
    </div>
  );
};

export const DialogBox = ({ dialogue, onNext }) => {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const textRef = useRef(dialogue.text);

  useEffect(() => {
    tutorialSfx.alert();
    textRef.current = dialogue.text;
    setText('');
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < textRef.current.length) {
        setText(prev => prev + textRef.current.charAt(i));
        if (i % 4 === 0) tutorialSfx.type();
        i += 1;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 25);
    return () => clearInterval(interval);
  }, [dialogue]);

  const handleClick = () => {
    tutorialSfx.click();
    if (isTyping) {
      setText(textRef.current);
      setIsTyping(false);
      return;
    }
    onNext();
  };

  const charDef = CHARACTERS[dialogue.speaker] || CHARACTERS['系統'];
  const Icon = charDef.icon;

  return (
    <div
      className={`mt-auto border ${charDef.border} bg-black/90 p-4 sm:p-5 cursor-pointer hover:bg-green-950/30 transition-colors shadow-[0_0_20px_rgba(0,0,0,0.9)] relative z-20 rounded-sm max-w-[1180px] w-full mx-auto`}
      onClick={handleClick}
    >
      <div className="flex gap-3 sm:gap-4 items-start">
        <div className={`w-12 h-12 sm:w-14 sm:h-14 shrink-0 border ${charDef.border} flex items-center justify-center ${charDef.bg} relative overflow-hidden`}>
          <Icon size={26} className={charDef.color} />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 opacity-50"></div>
        </div>
        <div className="flex-1 min-w-0">
          <div className={`text-base sm:text-lg font-bold mb-1 ${charDef.color} flex items-center gap-2`}>
            {dialogue.speaker}
            {dialogue.speaker === '系統' && <Terminal size={14} className="animate-pulse" />}
          </div>
          <div className="text-base sm:text-lg leading-relaxed text-gray-200 whitespace-pre-wrap break-words min-h-[76px] sm:min-h-[96px]">
            {text}
            {isTyping && <span className="inline-block w-2 h-4 bg-green-500 animate-pulse ml-1 align-middle"></span>}
          </div>
        </div>
      </div>
      {!isTyping && (
        <div className="text-right text-xs text-gray-500 mt-2 animate-bounce">
          點擊繼續 <FastForward size={12} className="inline" />
        </div>
      )}
    </div>
  );
};

export const LiveQuote = ({ quote }) => {
  if (!quote) return null;
  const charDef = CHARACTERS[quote.speaker] || CHARACTERS['系統'];
  const Icon = charDef.icon;
  const MessageIcon = LIVE_QUOTE_ICON;

  return (
    <div
      className={`absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-80 z-50 border ${charDef.border} bg-black/95 p-3 shadow-[0_0_15px_rgba(0,0,0,0.8)] flex gap-3 items-start transition-all duration-300 transform translate-y-0 opacity-100`}
      style={{ animation: 'slide-up 0.3s ease-out' }}
    >
      <style>{`@keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`}</style>
      <div className={`w-10 h-10 shrink-0 border ${charDef.border} flex items-center justify-center ${charDef.bg}`}>
        <Icon size={20} className={charDef.color} />
      </div>
      <div className="flex-1 min-w-0">
        <div className={`text-xs font-bold mb-1 ${charDef.color} flex items-center justify-between`}>
          <span>{quote.speaker}</span>
          <MessageIcon size={10} className="opacity-50" />
        </div>
        <div className="text-sm text-white leading-snug break-words">{quote.text}</div>
      </div>
    </div>
  );
};