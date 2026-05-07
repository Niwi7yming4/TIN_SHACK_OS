import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  DollarSign,
  FastForward,
  PhoneCall,
  Shield,
  Terminal,
  TrendingUp,
  Users,
} from 'lucide-react';
import { sfx } from './chapterOneAudio';
import { CHARACTERS } from './chapterOneData';

export const Layout = ({ children, title }) => (
  <div className="min-h-screen bg-[#050905] text-green-500 font-mono p-2 flex flex-col relative overflow-hidden select-none">
    <div
      className="pointer-events-none fixed inset-0 z-50 opacity-15"
      style={{
        backgroundImage:
          'linear-gradient(rgba(18,16,16,0) 50%, rgba(0,0,0,0.25) 50%), linear-gradient(90deg, rgba(255,0,0,0.06), rgba(0,255,0,0.02), rgba(0,0,255,0.06))',
        backgroundSize: '100% 4px, 3px 100%',
      }}
    ></div>
    <header className="border-b border-green-500/30 pb-2 mb-2 flex justify-between items-end shrink-0 z-10">
      <div>
        <h1 className="text-xl font-bold tracking-widest text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]">《生管求生》</h1>
        <p className="text-xs text-green-600">第一章：洪姊的賭注</p>
      </div>
      <div className="text-right text-[10px] opacity-50 uppercase flex flex-col items-end">
        <span>{title}</span>
        <span className="flex items-center gap-1">
          <Activity size={10} className="animate-pulse" /> SYS.ONLINE
        </span>
      </div>
    </header>
    <main className="flex-1 flex flex-col relative overflow-hidden z-10">{children}</main>
  </div>
);

export const DialogBox = ({ dialogue, onNext }) => {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const textRef = useRef(dialogue.text);

  useEffect(() => {
    sfx.click();
    textRef.current = dialogue.text;
    setText('');
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      if (i < textRef.current.length) {
        setText((prev) => prev + textRef.current.charAt(i));
        i += 1;
      } else {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [dialogue]);

  const handleClick = () => {
    if (isTyping) {
      setText(textRef.current);
      setIsTyping(false);
    } else {
      sfx.click();
      onNext();
    }
  };

  const charDef = CHARACTERS[dialogue.speaker] || CHARACTERS.系統;
  const Icon = charDef.icon;

  return (
    <div className={`mt-auto border ${charDef.border} bg-black/90 p-4 cursor-pointer hover:bg-green-950/30 shadow-lg`} onClick={handleClick}>
      <div className="flex gap-4 items-start">
        <div className={`w-12 h-12 shrink-0 border ${charDef.border} flex items-center justify-center ${charDef.bg}`}>
          <Icon size={24} className={charDef.color} />
        </div>
        <div className="flex-1">
          <div className={`text-sm font-bold mb-1 ${charDef.color} flex items-center gap-2`}>
            {dialogue.speaker}
            {dialogue.speaker === '系統' && <Terminal size={12} className="animate-pulse" />}
          </div>
          <div className="min-h-[4.5rem] text-sm leading-relaxed text-gray-200">{text}</div>
        </div>
      </div>
      <div className="h-6 mt-2 text-right text-xs text-gray-500">
        {!isTyping && (
          <span className="animate-bounce inline-block">
            點擊繼續 <FastForward size={12} className="inline" />
          </span>
        )}
      </div>
    </div>
  );
};

export const ResourcePanel = ({ stats }) => (
  <div className="w-full sm:w-64 bg-gray-900/80 border-l border-green-900 p-4 flex flex-col gap-4 overflow-y-auto shrink-0 z-20">
    <h3 className="text-sm font-bold text-gray-400 border-b border-gray-700 pb-2 mb-2 flex items-center justify-between">
      營運監控面板
      {stats.shield && <Shield size={14} className="text-indigo-400 animate-pulse" title="絕對迴避生效中" />}
    </h3>

    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-emerald-400 flex items-center gap-1">
          <DollarSign size={14} /> 現金水位
        </span>
        <span className="font-bold text-white">${stats.cash.toLocaleString()}</span>
      </div>
      <div className="w-full bg-black h-2 border border-gray-800">
        <div className="bg-emerald-500 h-full transition-all" style={{ width: `${Math.min(100, stats.cash / 5000)}%` }}></div>
      </div>
      {stats.cash < 50000 && <div className="text-[10px] text-red-500 animate-pulse mt-1">警告：現金流斷裂風險</div>}
    </div>

    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-red-400 flex items-center gap-1">
          <PhoneCall size={14} /> 洪姊滿意度
        </span>
        <span className="font-bold text-white">{stats.satisfaction}/100</span>
      </div>
      <div className="w-full bg-black h-2 border border-gray-800">
        <div
          className={`h-full transition-all ${stats.satisfaction < 40 ? 'bg-red-500 animate-pulse' : 'bg-red-400'}`}
          style={{ width: `${Math.max(0, stats.satisfaction)}%` }}
        ></div>
      </div>
      {stats.satisfaction < 40 && <div className="text-[10px] text-red-500 animate-pulse mt-1">警告：違約風險</div>}
    </div>

    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-amber-400 flex items-center gap-1">
          <Users size={14} /> 團隊士氣
        </span>
        <span className="font-bold text-white">{stats.morale}/100</span>
      </div>
      <div className="w-full bg-black h-2 border border-gray-800">
        <div className="bg-amber-400 h-full transition-all" style={{ width: `${Math.max(0, stats.morale)}%` }}></div>
      </div>
    </div>

    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-blue-400 flex items-center gap-1">
          <TrendingUp size={14} /> 存貨週轉率
        </span>
        <span className="font-bold text-white">{stats.turnover.toFixed(1)}</span>
      </div>
      <div className="w-full bg-black h-2 border border-gray-800">
        <div className="bg-blue-400 h-full transition-all" style={{ width: `${Math.min(100, stats.turnover * 10)}%` }}></div>
      </div>
    </div>

    <div className="mt-auto border border-gray-800 bg-black p-3 text-[10px] text-gray-500 space-y-1">
      <div className="flex justify-between">
        <span>當前庫存:</span> <span className="text-white">{stats.inventory} 件</span>
      </div>
      <div className="flex justify-between">
        <span>本月產出:</span> <span className="text-white">{stats.production} 件</span>
      </div>
      <div className="flex justify-between">
        <span>蒐集情報:</span> <span className="text-blue-400 font-bold">{stats.intel} 份</span>
      </div>
    </div>
  </div>
);
