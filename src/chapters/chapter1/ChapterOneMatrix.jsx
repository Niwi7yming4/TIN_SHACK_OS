import React, { useState } from 'react';
import { AlertTriangle, Box, Crosshair } from 'lucide-react';
import { sfx } from './chapterOneAudio';
const MatrixDecision = ({ stats, setStats, onComplete }) => {
  const [selected, setSelected] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);

  const handleSpin = () => {
    if (selected === null) return;
    sfx.confirm();
    setSpinning(true);
    setTimeout(() => {
      sfx.event();
      setSpinning(false);
      const outcomes = ['low', 'mid', 'high'];
      let idx = Math.floor(Math.random() * 3);
      if (stats.intel >= 3) {
        if (selected === 2) idx = Math.random() > 0.4 ? 2 : 1;
        if (selected === 0) idx = Math.random() > 0.4 ? 0 : 1;
      }
      setResult(outcomes[idx]);
    }, 2500);
  };

  const executeResult = () => {
    sfx.confirm();
    if (selected === 0 && result === 'high') setStats((s) => ({ ...s, satisfaction: s.satisfaction - 30, cash: s.cash - 50000 }));
    if (selected === 2 && result === 'low') setStats((s) => ({ ...s, cash: s.cash - 100000, turnover: s.turnover - 2 }));
    if (selected === 1 && result === 'mid') setStats((s) => ({ ...s, cash: s.cash + 80000, satisfaction: s.satisfaction + 15 }));
    if (selected === 0 && result === 'low') setStats((s) => ({ ...s, cash: s.cash + 30000, satisfaction: s.satisfaction + 5 }));
    if (selected === 2 && result === 'high') setStats((s) => ({ ...s, cash: s.cash + 120000, satisfaction: s.satisfaction + 10 }));
    onComplete();
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4">
      <h2 className="text-2xl text-blue-400 font-bold mb-2">不確定性決策矩陣</h2>
      <p className="text-sm text-gray-400 mb-8 max-w-xl text-center">言少將模型攤在桌上：「選擇備料方案。前五個月蒐集的情報將影響轉盤機率。沒有正確答案，只有你願意承擔的風險。」</p>

      {!spinning && !result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 w-full max-w-3xl">
          {['保守方案 (備料 600)', '中庸方案 (備料 1000)', '積極方案 (備料 1500)'].map((opt, i) => (
            <button
              key={i}
              onClick={() => {
                sfx.click();
                setSelected(i);
              }}
              className={`p-6 border-2 flex flex-col items-center justify-center text-center
                 ${selected === i ? 'border-yellow-500 bg-yellow-900/20 scale-105 shadow-[0_0_20px_rgba(234,179,8,0.3)]' : 'border-gray-700 hover:border-gray-500 bg-black/50'}
                 transition-all`}
            >
              <Box size={32} className={`mb-3 ${selected === i ? 'text-yellow-500' : 'text-gray-500'}`} />
              <div className="font-bold text-white mb-2">{opt}</div>
              <div className="text-xs text-gray-400">
                {i === 0 && '缺貨風險高，現金流安全'}
                {i === 1 && '風險平衡，利潤中等'}
                {i === 2 && '高庫存壓力，暴利機會'}
              </div>
            </button>
          ))}
        </div>
      )}

      {spinning && (
        <div className="flex flex-col items-center">
          <Crosshair size={80} className="text-emerald-500 animate-spin mb-6 drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]" />
          <div className="text-2xl font-bold text-white mb-2 tracking-widest">命運轉盤啟動中...</div>
          <div className="text-sm text-blue-400 bg-blue-900/20 px-4 py-2 border border-blue-800">套用情報加成... ({stats.intel} 份情報生效中)</div>
        </div>
      )}

      {result && (
        <div className="text-center bg-gray-950 border-2 border-gray-700 p-8 w-full max-w-lg shadow-[0_0_30px_rgba(0,0,0,0.8)]">
          <div className="text-sm text-gray-400 mb-2">真實需求開出：</div>
          <div className={`text-5xl font-black mb-6 ${result === 'high' ? 'text-red-500' : result === 'low' ? 'text-blue-500' : 'text-green-500'}`}>{result === 'low' ? '低 (500顆)' : result === 'mid' ? '中 (1000顆)' : '高 (1800顆)'}</div>

          <div className="bg-black p-4 mb-8 border border-gray-800">
            <div className="text-sm text-white font-bold mb-2">結算結果：</div>
            <div className="text-sm text-gray-300">
              {selected === 0 && result === 'high' && <span className="text-red-400">嚴重缺貨！違約金扣除，洪姊暴怒。</span>}
              {selected === 2 && result === 'low' && <span className="text-red-400">庫存爆炸！現金卡死在倉庫，週轉率崩盤。</span>}
              {selected === 1 && result === 'mid' && <span className="text-green-400">完美平衡！需求與備料吻合，大賺一筆。</span>}
              {selected === 0 && result === 'low' && <span className="text-yellow-400">小賺。庫存可消化，安全下莊。</span>}
              {selected === 2 && result === 'high' && <span className="text-yellow-400">發大財！產能全開吃下大單，工廠翻身。</span>}
              {selected === 1 && result !== 'mid' && <span className="text-yellow-400">勉強過關。小幅缺貨或庫存，還能承受。</span>}
            </div>
          </div>

          <button className="bg-white text-black px-8 py-3 font-bold hover:bg-gray-300 w-full transition-colors" onClick={executeResult}>
            進入終章結算
          </button>
        </div>
      )}

      {!spinning && !result && (
        <button className={`px-10 py-4 font-bold mt-4 transition-colors ${selected !== null ? 'bg-blue-600 text-white hover:bg-blue-500 cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.6)]' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`} onClick={handleSpin} disabled={selected === null}>
          啟動命運轉盤
        </button>
      )}
    </div>
  );
};

export { MatrixDecision };

