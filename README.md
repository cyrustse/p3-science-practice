# 🔬 小三科學樂園（Hong Kong EDB P3 Science Practice）

🌐 **立即線上試玩（繁中版）**：https://cyrustse.github.io/p3-science-practice/
🌐 **Direct English Version (EMI)**：https://cyrustse.github.io/p3-science-practice/?lang=en

專為香港小學三年級學生設計的雙語互動科學實驗與探險網站，支援頁面右上角 **`繁中 | EN`** 一鍵即時切換（亦可透過 `?lang=en` 直接開啟英文版，適合中／英小學生使用），緊貼香港教育局小學科學課程重點，將抽象科學概念化為動手操作小實驗，免登入即開即用。

## ✨ 核心特色

### 🌐 雙語支援（`繁中 | EN` ＋ `?lang=en`）
- 支援繁體中文與英文完整雙語切換（涵蓋介面、5 大科學島嶼 30 關實驗與 SVG 圖解、150 題每日題庫及自由科學實驗室）。
- 支援廣東話／英語語音讀題（隨語言設定自動切換），並自動記住語言偏好。

### 🗺️ 5 大科學探險島（30 關互動挑戰）
1. **💧 水的三態實驗室**：互動溫度滑桿實驗（0°C 結冰／25°C 液態水／100°C 沸騰水蒸氣）＋ 蒸發與凝結圖解題。
2. **⚡ 電路小專家**：互動簡單電路開關板（接通電池與開關點亮發光燈泡）＋ 導體與絕緣體分類及用電安全。
3. **🧲 磁鐵大探秘**：日常物品磁力分類實驗 ＋ 磁鐵 N/S 兩極同極相斥、異極相吸探究。
4. **🌱 生命與植物**：植物與蝴蝶生命週期排序遊戲 ＋ 胎生／卵生動物分類與光合作用。
5. **🌍 能源與地球**：可再生與不可再生能源分類、太陽系排序 ＋ 晝夜交替與環保節能。

### 🧪 自由科學實驗室 & 遊戲化
- **水三態溫度模擬器**：自由拖動 `-20°C` 至 `120°C`，即時觀察水的形態與分子狀態變化。
- **DIY 簡單電路模擬器**：自由開關電源並更換 6 種測試物料（銅線、鐵匙、膠尺、木棒等）觀察燈泡是否發亮。
- 星星 ⭐、連對 Combo 🔥、5 大科學徽章牆 🏅、每日 30 題挑戰（150 題題庫）、錯題重溫、Web Audio 實驗音效及廣東話／英語讀題。

## 📁 檔案結構

- `index.html` — 探險地圖、互動實驗關卡、自由科學實驗室與徽章牆（含 `繁中 | EN` 切換）
- `styles.css` — 科學實驗室主題與動畫樣式
- `i18n.js` — 雙語介面字串與 `?lang=en` / `localStorage` 語言管理
- `app.js` — 互動實驗引擎、模擬器控制與本地進度儲存
- `stages-data.js` — 5 大科學島嶼（30 個雙語互動實驗與 SVG 圖解挑戰）
- `daily-bank.js` — 每日 30 題科學題庫（150 題繁中版）
- `daily-bank-en.js` — 每日 30 題科學題庫英文翻譯（150 題 EMI 版）
- `audio-engine.js` — Web Audio 音效與廣東話／英語語音讀題

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌐 複製到自己的 GitHub 並發佈專屬網站（GitHub Pages 教學）

如果你想擁有自己的專屬網址，或者想按小朋友的進度自行修改題目，可以免費把這個網站發佈到你自己的 GitHub Pages：

### 方法一：一鍵 Fork（最簡單，不需安裝任何軟件）
1. 登入你的 GitHub 帳號，點擊本頁右上角的 **「Fork」** 按鈕，把專案複製到你的帳號下。
2. 進入你帳號下的 `p3-science-practice` 專案頁面，點擊上方 **「Settings」** → 左側選單 **「Pages」**。
3. 在 **Build and deployment → Branch** 下拉選單選擇 `main` 及 `/ (root)`，然後按 **「Save」**。
4. 等待約 1–2 分鐘，你的專屬互動網站便會上線：
   `https://<你的GitHub用戶名>.github.io/p3-science-practice/`
5. 之後隨時可以直接在 GitHub 網頁編輯 `stages-data.js` 新增或修改題目，儲存後約 1 分鐘自動更新！

### 方法二：使用 Git Clone 複製到你的新 Repo
```bash
# 1. 下載本專案到電腦
git clone https://github.com/cyrustse/p3-science-practice.git
cd p3-science-practice

# 2. 先在你的 GitHub 帳號建立一個空白新 repo（名稱例如 p3-science-practice）
# 3. 將遠端位址改為你自己的 repo 並推送
git remote set-url origin https://github.com/<你的GitHub用戶名>/p3-science-practice.git
git push -u origin main
```
推送完成後，同樣前往該 repo 的 **Settings → Pages**，將 Branch 設為 `main`（`/ (root)`）並按 **Save**，等待 1–2 分鐘即可在線上遊玩！

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
