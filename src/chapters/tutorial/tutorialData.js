import {
  Terminal,
  Zap,
  FileText,
  Wrench,
  ShieldAlert,
  Activity,
  Truck,
  Monitor,
  Cpu,
  HardHat,
  Users,
  PhoneCall,
  MessageSquare,
} from 'lucide-react';

export const CHARACTERS = {
  '阿泰師': { icon: Cpu, color: 'text-emerald-400', border: 'border-emerald-500', bg: 'bg-emerald-900/20' },
  '阿野': { icon: Zap, color: 'text-orange-500', border: 'border-orange-500', bg: 'bg-orange-900/20' },
  '言少': { icon: FileText, color: 'text-blue-400', border: 'border-blue-500', bg: 'bg-blue-900/20' },
  '宇光': { icon: Wrench, color: 'text-yellow-500', border: 'border-yellow-500', bg: 'bg-yellow-900/20' },
  '重威': { icon: ShieldAlert, color: 'text-slate-300', border: 'border-slate-400', bg: 'bg-slate-800/50' },
  '小黎': { icon: Activity, color: 'text-purple-400', border: 'border-purple-500', bg: 'bg-purple-900/20' },
  '志明': { icon: Monitor, color: 'text-cyan-400', border: 'border-cyan-500', bg: 'bg-cyan-900/20' },
  '洪姊': { icon: PhoneCall, color: 'text-red-500', border: 'border-red-600', bg: 'bg-red-900/30' },
  '阿財伯': { icon: Users, color: 'text-amber-500', border: 'border-amber-600', bg: 'bg-amber-900/30' },
  '五金行': { icon: Truck, color: 'text-pink-400', border: 'border-pink-500', bg: 'bg-pink-900/20' },
  '系統': { icon: Terminal, color: 'text-green-500', border: 'border-green-500', bg: 'bg-green-900/10' },
};

export const STAGES = {
  TITLE: 'title',
  S1_STORY: 's1_story',
  S1_GAME: 's1_game',
  S1_PANEL: 's1_panel',
  S2_STORY: 's2_story',
  S2_GAME: 's2_game',
  S2_PANEL: 's2_panel',
  S3_STORY: 's3_story',
  S3_GAME: 's3_game',
  S3_FAIL_STORY: 's3_fail_story',
  S3_PANEL: 's3_panel',
  END: 'end',
};

export const LIVE_QUOTE_ICON = MessageSquare;
export const TITLE_ICON = HardHat;

export const S1_STORY = [
  { speaker: '阿野', text: '（拍桌）洪姊的單明天要交。現在原料在哪？誰他媽的給我答案？' },
  { speaker: '言少', text: '（頭也不抬，繼續看筆電）五金行說在路上了。' },
  { speaker: '阿野', text: '（轉頭瞪他）路你媽。上次她說在路上，三天後才到。你那 MRP 是跑假的？' },
  { speaker: '言少', text: '（終於抬頭，眼神冰冷）我的 MRP 跑的是最佳解，不是魔法。供應商說謊不在我的模型裡。' },
  { speaker: '宇光', text: '（從機台底下鑽出來，滿臉油污）欸，吵架等一下。三號機掛了。那個馬達我上個月就說要換，單子呢？' },
  { speaker: '言少', text: '（翻了一下報表）被老闆打槍了。他說太貴。' },
  { speaker: '宇光', text: '（冷笑）現在更貴。整顆馬達燒了，連修都沒得修。' },
  { speaker: '重威', text: '（抱著手臂站在門口，聲音很低）阿財伯說他不爽開了。' },
  { speaker: '阿野', text: '（轉向重威，語氣放軟）威哥，你能去跟他說一下嗎？你是他師弟。' },
  { speaker: '重威', text: '說了。他說老闆跑路，他幹嘛賣命。' },
  { speaker: '系統', text: '— 沉默了三秒 —' },
  { speaker: '小黎', text: '（指向窗外，不說話）' },
  { speaker: '宇光', text: '（跟著看窗外）颱風？' },
  { speaker: '小黎', text: '（點頭）' },
  { speaker: '阿野', text: '（把安全帽砸在桌上）好。所以我們沒料、沒機台、沒師傅，然後颱風要來。還有沒有好消息？' },
  { speaker: '言少', text: '（冷冷地）你還沒算違約金。三十萬。' },
  { speaker: '系統', text: '「歡迎來到鐵皮屋。你的第一天，是他們的倒數第二天。看清楚了嗎？這就是你的生產系統。輸入是一團亂，轉換是一群快崩潰的人。你覺得輸出會是什麼？」\n—— 阿泰師' },
];

export const S2_STORY = [
  { speaker: '五金行', text: '「料來了啦！哎呀風雨好大，我跟你說，這次真的準時！」' },
  { speaker: '小黎', text: '「（蹲下檢查，聞了聞）這批料，切削油的味道不對。溼氣太重，可能鏽了。這些都用不了。」' },
  { speaker: '阿野', text: '「（把安全帽砸在地上）我就知道！每次五金行都這樣！」' },
  { speaker: '言少', text: '「質量檢驗不合格。這些都是瑕疵品。必須退貨。」' },
  { speaker: '阿野', text: '「退貨？退貨要兩天！來回！那明天拿什麼交給洪姊？拿空氣嗎？」' },
  { speaker: '言少', text: '「不退，偷偷用了呢？良率崩盤，還是交不出貨，機台也會損耗。雙重虧損。」' },
  { speaker: '重威', text: '「（默默拿起車鑰匙）……我去把貨車發動。真要退，現在就走。」' },
  { speaker: '志明', text: '「（連滾帶爬衝進來，手機還在通話中）別吵了！洪姊打來了！」' },
  { speaker: '志明', text: '「（喘氣）她說她已經聽到消息——我們缺料了！她原話是：『明天早上八點，我要看到貨。看不到，違約金 30 萬，以後都別聯絡。』」' },
  { speaker: '阿野', text: '「（抓著頭髮）幹！完全卡死！不退貨產線死，退貨沒時間交貨，洪姊也不等！」' },
  { speaker: '系統', text: '「歡迎來到真實的供應鏈危機。你以為的單一故障其實牽一髮動全身。料不來 → 產線停 → 客戶等 → 違約金 → 工廠死。這個循環叫做『蝴蝶效應』。現在，去那 S2 決策臺救亡圖存吧。」\n—— 阿泰師' },
];

export const S3_STORY = [
  { speaker: '阿野', text: '「現在有三張單卡在一起。洪姊的急單、上週延誤的庫存單、志明剛接的小單。產線只有一條，誰先誰後？」' },
  { speaker: '言少', text: '「照 EOQ（經濟訂購量）算，應該先跑庫存單，機台切換成本最低，產能利用率才好看。」' },
  { speaker: '阿野', text: '「好看個屁！洪姊的違約金三十萬！你拿什麼賠？拿你的最佳解去抵押嗎？」' },
  { speaker: '重威', text: '「（眉頭深鎖）我這邊沒差。但順序不對，產線絕對會卡死。」' },
  { speaker: '重威', text: '「上次就是有人不信邪，把小單夾在大單中間跑。換線換了三次，治具找不到，整條線塞成狗屎，大家陪著通宵。」' },
  { speaker: '小黎', text: '「（拿著游標卡尺，敲了敲桌面，眼神冷冷地掃過所有人）」' },
  { speaker: '阿野', text: '「（縮了一下）好啦，我知道啦。你的意思是，不管排什麼，良率沒顧好都是做白工對吧？」' },
  { speaker: '宇光', text: '「（從控制台探出頭）還有三號機！它現在只能跑七成速度。不要排太緊，它會死掉，我也會死掉。」' },
  { speaker: '系統', text: '「這叫製造程序。不是你說了算，是物理定律說了算。沖壓沒做完的東西不能組裝，誰想跨級打怪，誰就會被怪打。」\n—— 阿泰師' },
];

export const S3_FAIL_STORY = [
  { speaker: '洪姊', text: '現在幾點了？！我的貨呢？！阿野，你跟我保證過今天一定交的！違約金 30 萬，我明天就叫律師發存證信函！' },
  { speaker: '系統', text: '（畫面開始扭曲，發出刺耳的雜訊聲）\n\n「看見了嗎？這就是排錯順序的下場。違約金 30 萬，鐵皮屋明天就貼封條。不過，今天是你的幸運日，這只是一場沙盤推演。現在，給我重排一次，用你的腦子！」\n—— 阿泰師' },
];

export const INITIAL_S1_CARDS = [
  { id: 'c1', name: '阿財伯的脾氣', type: 'INPUT', desc: '資深師傅，但今天不爽開機' },
  { id: 'c2', name: '三號機殘骸', type: 'INPUT', desc: '主軸馬達燒了，還能修' },
  { id: 'c3', name: '五金行的承諾', type: 'INPUT', desc: '原料「在路上了」' },
  { id: 'c4', name: '阿野的排程表', type: 'PROCESS', desc: '破爛但堪用的排程' },
  { id: 'c5', name: '言少的 MRP', type: 'PROCESS', desc: '精準計算的物料需求' },
  { id: 'c6', name: '洪姊的訂單', type: 'OUTPUT', desc: '明天要交的貨，違約金30萬' },
];

export const INITIAL_S2_NODES = { supplier: 40, transport: 100, factory: 50, logistics: 80, customer: 30 };

export const INITIAL_S2_CARDS = [
  { id: 'sc1', name: '言少的退貨單', desc: '果斷退瑕疵料。供應商滿意，但工廠停擺。', effect: { supplier: 20, factory: -20 } },
  { id: 'sc2', name: '小黎的檢驗報告', desc: '挑出可用良品。工廠稍微推進。', effect: { supplier: 10, factory: 10 } },
  { id: 'sc3', name: '重威的加班', desc: '跑去開貨車。運輸順暢，但工廠缺人。', effect: { transport: 30, factory: -10 } },
  { id: 'sc4', name: '阿野的擔保', desc: '跟客戶拍胸脯。客戶安心，工廠壓力大增。', effect: { customer: 20, factory: -10 } },
  { id: 'sc5', name: '志明的拜託', desc: '求貨運司機降價。物流滿意，客戶稍安。', effect: { logistics: 20, customer: 10 } },
];

export const S2_QUOTES = {
  sc1: { speaker: '言少', text: '我說了，垃圾就該退回去。這叫及時止損。' },
  sc2: { speaker: '小黎', text: '挑出能用的了... 但下不為例。' },
  sc3: { speaker: '重威', text: '我跑這趟沒差。但產線誰顧？阿野，你自己去站瓶頸。' },
  sc4: { speaker: '阿野', text: '洪姊拜託啦！我拿我人頭擔保明天一定到！' },
  sc5: { speaker: '志明', text: '大哥算便宜點啦！下次叫貨一定指名你！' },
};

export const INITIAL_S3_INVENTORY = { urgent: 5, normal: 4, small: 3 };
export const INITIAL_S3_STATIONS = { process: 0, assemble: 0, test: 0, pack: 0 };

export const S2_RISKS = [
  { id: 'r1', name: '供應商誠信破產', desc: '五金行無法信任', fix: '尋找備用供應商' },
  { id: 'r2', name: '颱風物流延遲', desc: '進出貨可能中斷2天', fix: '提前備貨/叫車' },
  { id: 'r3', name: '產能嚴重受限', desc: '機台壞+人員罷工', fix: '外包或重新排程' },
  { id: 'r4', name: '出貨車班取消', desc: '今天不發車就等三天', fix: '加價搶明天車班' },
  { id: 'r5', name: '客戶耐性歸零', desc: '洪姊隨時取消訂單', fix: '誠實溝通換寬限期' },
];