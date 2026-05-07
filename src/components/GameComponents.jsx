import React, { useEffect, useState } from 'react';
import { Coffee, ShieldAlert, Cpu, BarChart2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { KNOWLEDGE_BASE } from '../data/gameData.jsx';
import { sfx } from '../core/audioEngine.js';

export const KeywordText = React.memo(({ text, onCollect, collectedTerms }) => {
	if (!text || typeof text !== 'string') return null;
	const terms = Object.keys(KNOWLEDGE_BASE);
	const regex = new RegExp(`(${terms.join('|')})`, 'g');
	const parts = text.split(regex);
	return (
		<span>
			{parts.map((part, i) => {
				if (terms.includes(part)) {
					const isCol = collectedTerms.includes(part);
					return (
						<span
							key={i}
							className={`keyword-hlt ${isCol ? 'keyword-collected' : 'animate-pulse'}`}
							onPointerDown={(e) => e.stopPropagation()}
							onMouseDown={(e) => e.stopPropagation()}
							onClick={(e) => { e.stopPropagation(); onCollect(part, e); }}
						>
							{part}{!isCol && <span className="text-[8px] absolute -top-2 -right-2 text-white drop-shadow-md">?</span>}
						</span>
					);
				}
				return part;
			})}
		</span>
	);
});

export const ReliabilityTool = ({ onClose, state }) => {
	const [beta, setBeta] = useState(1.5);
	const [eta, setEta] = useState(1500);
	useEffect(() => {
		document.body.classList.add('reduce-crt');
		document.body.classList.add('read-heavy');
		return () => {
			document.body.classList.remove('read-heavy');
			document.body.classList.remove('reduce-crt');
		};
	}, []);
	const prob = 1 - Math.exp(-Math.pow(1000 / eta, beta));
	const drawCurve = () => {
		let pts = [];
		for (let t = 0; t <= 3000; t += 50) {
			pts.push(`${(t / 3000) * 100},${100 - ((1 - Math.exp(-Math.pow(t / eta, beta))) * 100)}`);
		}
		return pts.join(' ');
	};
	return (
		<div className="fixed inset-0 z-[150] bg-black/90 flex items-center justify-center p-4">
			<div className="border-2 border-cyan-500 bg-[#001111] w-full max-w-lg shadow-[0_0_30px_rgba(0,255,255,0.3)] flex flex-col font-mono text-cyan-400">
				<div className="bg-cyan-900 text-white p-3 font-bold flex justify-between"><span className="flex items-center gap-2"><Cpu size={18} /> 阿泰師的可靠度模擬器 (ALT Simulator)</span><button onClick={() => { sfx.click(); onClose(); }} className="hover:text-red-400"><X /></button></div>
				<div className="p-6 space-y-6">
					<div className="h-32 border border-cyan-800 bg-black relative">
						<svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="33.3" y1="0" x2="33.3" y2="100" stroke="#004444" strokeDasharray="4" /><polyline points={drawCurve()} fill="none" stroke="#00ffff" strokeWidth="2" /><circle cx="33.3" cy={100 - (prob * 100)} r="3" fill="#ff0055" /></svg>
						<div className="absolute bottom-0 left-[34%] text-[10px] text-gray-500">t=1000h</div>
					</div>
					<div><div className="flex justify-between text-sm mb-1"><span>形狀參數 β (Beta) : {beta.toFixed(1)}</span><span className="text-gray-500">{beta < 1 ? '早夭期' : beta === 1 ? '隨機期' : '磨耗期'}</span></div><input type="range" min="0.5" max="3" step="0.1" value={beta} onChange={e => setBeta(parseFloat(e.target.value))} className="w-full accent-cyan-500" /></div>
					<div><div className="flex justify-between text-sm mb-1"><span>尺度參數 η (Eta) : {eta}</span></div><input type="range" min="500" max="3000" step="50" value={eta} onChange={e => setEta(parseFloat(e.target.value))} className="w-full accent-cyan-500" /></div>
					<div className="p-4 border border-cyan-700 bg-cyan-900/20 text-center"><div className="text-xs mb-1">1000 小時失效機率 F(1000)</div><div className="text-3xl font-bold">{(prob * 100).toFixed(2)}%</div></div>
				</div>
			</div>
		</div>
	);
};

export const SecretManual = ({ state, onClose, onPageChange }) => {
	const keys = Object.keys(KNOWLEDGE_BASE);
	const termKey = keys[state.bookPage];
	const data = KNOWLEDGE_BASE[termKey];
	const isCollected = state.collectedTerms.includes(termKey);
	useEffect(() => {
		document.body.classList.add('reduce-crt');
		document.body.classList.add('book-open');
		return () => {
			document.body.classList.remove('book-open');
			document.body.classList.remove('reduce-crt');
		};
	}, []);
	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
			<div className="w-full max-w-6xl h-[90vh] paper-bg rounded-[18px] shadow-[0_0_50px_#000] border-[10px] border-[#4e342e] flex flex-col relative overflow-hidden handwriting text-[#3e2723]">
				<button onClick={() => { sfx.click(); onClose(); }} className="absolute top-4 right-4 text-[#4e342e] hover:scale-110 z-10"><X size={32} /></button>
				<div className="flex-1 flex overflow-hidden">
					<div className="w-[31%] min-w-[280px] border-r-2 border-[#8d6e63]/30 p-7 bg-[#d7ccc8]/30 overflow-y-auto">
						<h2 className="text-3xl font-bold text-center mb-6 border-b-2 border-[#4e342e] pb-2">工寮秘笈目錄</h2>
						<div className="space-y-2.5 text-lg leading-relaxed">
							{keys.map((k, i) => (
								<div key={k} onClick={() => { sfx.page(); onPageChange(i); }} className={`cursor-pointer px-3 py-2.5 rounded transition-all ${state.bookPage === i ? 'bg-[#4e342e] text-[#f4ecd8] shadow-md' : 'hover:bg-[#8d6e63]/20'}`}>
									{state.collectedTerms.includes(k) ? `${i + 1}. ${k}` : `${i + 1}. ?????`}
								</div>
							))}
						</div>
					</div>
					<div className="flex-1 p-10 overflow-y-auto relative bg-[#f7f1df]/80">
						{isCollected ? (
							<div className="max-w-prose mx-auto">
								<div className="flex justify-between items-end mb-6 border-b-4 border-[#4e342e] pb-2"><h1 className="text-4xl font-bold">{data.title}</h1><span className="bg-[#4e342e] text-[#f4ecd8] px-3 py-1 text-sm rounded">{data.category}</span></div>
								<p className="text-2xl mb-8 leading-relaxed font-bold bg-[#fff8e1]/50 p-4 border-l-8 border-[#f57f17] shadow-sm">「{data.translate}」</p>
								<div className="mb-8"><h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Coffee size={20} /> 阿泰師白話解釋</h3><p className="text-lg leading-loose whitespace-pre-wrap bg-[#efebe9]/50 p-4 rounded shadow-inner">{data.story}</p></div>
								<div className="mb-8 p-6 bg-white shadow-md border-2 border-dashed border-[#8d6e63] relative transform -rotate-1">
									<h3 className="text-xl font-bold mb-4 flex items-center gap-2"><BarChart2 size={20} /> 現場代入解析</h3>
									<div className="font-mono bg-gray-100 p-3 mb-4 border border-gray-300 text-sm">{data.formula}<br /><span className="text-xs text-gray-500">{data.vars}</span></div>
									<p className="text-lg text-red-800 font-bold leading-relaxed">{data.calc(state)}</p>
								</div>
							</div>
						) : <div className="h-full flex flex-col items-center justify-center opacity-35 text-center px-10"><ShieldAlert size={72} className="mb-5" /><h2 className="text-3xl mb-2">尚未解鎖</h2><p className="mt-1 text-lg leading-relaxed max-w-md">在遊戲中點擊藍字詞條來蒐集這一頁知識</p></div>}
					</div>
				</div>
				<div className="h-16 bg-[#4e342e] text-[#f4ecd8] flex justify-between items-center px-8 font-bold text-base">
					<button onClick={() => { sfx.page(); onPageChange(Math.max(0, state.bookPage - 1)); }} className="flex items-center gap-2 hover:-translate-x-1 transition-transform"><ChevronLeft /> 上一頁</button>
					<div className="text-base opacity-75 tracking-wide text-center">阿泰師說：知識就是你熬過每一關的工具</div>
					<button onClick={() => { sfx.page(); onPageChange(Math.min(keys.length - 1, state.bookPage + 1)); }} className="flex items-center gap-2 hover:translate-x-1 transition-transform">下一頁 <ChevronRight /></button>
				</div>
			</div>
		</div>
	);
};

export const UserIcon = () => <pre className="text-[10px] md:text-xs leading-none text-amber-500">{"_,-=\"\"-._\n/   _  _   \\\n|  (o)(o)  |\n\\   \\__/   /\n `-....-'"}</pre>;

export const CharacterSprite = ({ isTalking, name = '阿泰師', role = 'TIN_SHACK_MASTER' }) => (
	<div className={`absolute bottom-40 left-4 md:left-12 w-32 md:w-48 aspect-[3/4] border-t-2 border-l-2 border-r-2 border-crt bg-black/90 flex flex-col items-center justify-start pt-6 shadow-[0_0_30px_rgba(255,176,0,0.3)] transition-transform duration-200 z-20 pointer-events-none ${isTalking ? 'translate-y-0 scale-105' : 'translate-y-4 scale-100 opacity-80'}`}>
		<div className="w-20 h-20 md:w-28 md:h-28 bg-gray-900 rounded-full flex items-center justify-center border-2 border-crt mb-4 relative overflow-hidden"><UserIcon /></div>
		<div className="text-lg md:text-xl font-bold bg-crt text-black px-4 py-1 w-[110%] text-center uppercase tracking-widest -rotate-2">{name}</div>
		<div className="mt-2 text-[10px] opacity-60 text-center uppercase">{role}</div>
	</div>
);

export const GalgameDialogBox = ({ name, dialog, isTyping }) => (
	<div className="galgame-dialog absolute bottom-4 inset-x-4 md:inset-x-12 min-h-[140px] bg-black/90 border-2 border-crt shadow-[0_0_20px_rgba(255,176,0,0.5)] flex flex-col p-4 md:p-6 z-30 pointer-events-none">
		<div className="absolute -top-6 left-6 name-badge bg-crt text-black px-4 py-1 font-bold text-lg border-2 border-black">{name}</div>
		<div className="dialog-text text-base md:text-xl leading-relaxed whitespace-pre-wrap text-white flex-1 overflow-y-auto">{dialog}{isTyping && <span className="animate-pulse">_</span>}</div>
		{!isTyping && <span className="absolute bottom-4 right-6 animate-bounce text-2xl text-crt pointer-events-none">△</span>}
		{isTyping && <span className="absolute bottom-2 right-2 text-[10px] text-gray-500">↓按任意鍵跳過</span>}
	</div>
);
export { sfx };

