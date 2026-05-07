# 生管遊戲架構拆分說明

目前你的主檔是單一超大檔 `index.html`。為了後續擴充，先建立可逐步遷移的分層架構，避免一次重構造成不可控風險。

## 已建立的目錄

- `src/core`：核心功能（音效、狀態工具、共用邏輯）
- `src/data`：資料字典（結局、天賦、知識庫、卡片池）
- `src/components`：可重用 UI 元件
- `src/chapters`：各章節流程
- `src/styles`：樣式與主題
- `docs`：文件
- `scripts`：腳本

## 與現有 index 對應建議

- `AUDIO ENGINE` -> `src/core/audioEngine.js`
- `DATA DICTIONARIES` -> `src/data/gameData.js`
- `CSS IN JS` -> `src/styles/customStyles.js`
- `SUB-COMPONENTS` -> `src/components/*`
- `Tutorial/Chapter1/Chapter2` -> `src/chapters/*`
- `APP ROOT` 保留在 `index.html`，最後再抽出

## 建議遷移順序

1. 先搬純資料常數（不影響流程）。
2. 再搬共用函式（音效、工具函式）。
3. 再搬可重用元件。
4. 最後搬章節流程與 App Root。

## 為什麼這樣拆

- 低風險：每次只改一類，容易除錯。
- 好擴充：新增章節或事件不會再擠進單檔。
- 好維護：資料、邏輯、視圖可分工。
