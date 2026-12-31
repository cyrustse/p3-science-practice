# 🔬 小三科學樂園（Hong Kong EDB P3 Science Practice）

🌐 **立即線上試玩**：https://cyrustse.github.io/p3-science-practice/

專為香港小學三年級學生設計的互動科學實驗與探險網站，緊貼香港教育局小學科學課程重點，將抽象科學概念化為動手操作小實驗，免登入即開即用。

## ✨ 核心特色

### 🗺️ 5 大科學探險島（30 關互動挑戰）
1. **💧 水的三態實驗室**：互動溫度滑桿實驗（0°C 結冰／25°C 液態水／100°C 沸騰水蒸氣）＋ 蒸發與凝結圖解題。
2. **⚡ 電路小專家**：互動簡單電路開關板（接通電池與開關點亮發光燈泡）＋ 導體與絕緣體分類及用電安全。
3. **🧲 磁鐵大探秘**：日常物品磁力分類實驗 ＋ 磁鐵 N/S 兩極同極相斥、異極相吸探究。
4. **🌱 生命與植物**：植物與蝴蝶生命週期排序遊戲 ＋ 胎生／卵生動物分類與光合作用。
5. **🌍 能源與地球**：可再生與不可再生能源分類、太陽系排序 ＋ 晝夜交替與環保節能。

### 🧪 自由科學實驗室 & 遊戲化
- **水三態溫度模擬器**：自由拖動 `-20°C` 至 `120°C`，即時觀察水的形態與分子狀態變化。
- **DIY 簡單電路模擬器**：自由開關電源並更換 6 種測試物料（銅線、鐵匙、膠尺、木棒等）觀察燈泡是否發亮。
- 星星 ⭐、連對 Combo 🔥、5 大科學徽章牆 🏅、錯題重溫、Web Audio 實驗音效及廣東話讀題。

## 📁 檔案結構

- `index.html` — 探險地圖、互動實驗關卡、自由科學實驗室與徽章牆
- `styles.css` — 科學實驗室主題與動畫樣式
- `app.js` — 互動實驗引擎、模擬器控制與本地進度儲存
- `stages-data.js` — 5 大科學島嶼（30 個互動實驗與 SVG 圖解挑戰）
- `audio-engine.js` — Web Audio 音效與廣東話語音讀題

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
