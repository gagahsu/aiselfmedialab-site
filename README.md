# AI 自媒體實驗室資源站（aiselfmedialab）

YouTube 頻道「AI 自媒體實驗室」的免費資源站：把影片裡實測過的 AI 工具做法整理成可照做的步驟頁與可下載 skill，之後的數位商品也會放在這裡。

## 資源列表

- **AI Salon**（`ai-salon/`）：把 Muse、Claude、ChatGPT、Gemini 四家訂閱版 AI 接進同一間自架辦公室聊天室的完整步驟，含可下載的建置 skill（`downloads/ai-salon-skill.md`）。

## 結構

- `index.html` — 首頁，資源列表
- `style.css` — 全站樣式，顏色變數在最上面
- `ai-salon/index.html` — AI Salon 商品頁＋步驟
- `downloads/` — 可下載的 skill 檔案
- `assets/` — logo、字型（Figtree，OFL 授權）、截圖

## 視覺原則

- 淺色底。深藍、青綠、橘取自頻道 logo；面板的粉藍 `--sky` 取自 AI Salon 截圖的牆面色，截圖放上去不會突兀。
- 截圖是主角，頁面本身少用裝飾。新商品的截圖若是深色介面，外層面板改用深藍 `--ink`。
- 截圖用示範對話，不要拍正式聊天室。

## 上架新資源

1. 複製 `ai-salon/` 成新資料夾，改商品頁的截圖、說明、價格、規格與內文。
2. 在 `index.html` 把對應的「準備中」卡片換成下面的寫法（全寬主打用 `item featured`，半寬用 `item`）：

```html
<article class="item">
  <div class="item-text">
    <div class="item-head"><h3>商品名稱</h3><span class="price">NT$ 價格</span></div>
    <p>一句話說明</p>
    <div class="actions"><a class="btn" href="/商品資料夾/">看內容</a></div>
  </div>
  <img class="item-art" src="/assets/商品/截圖.webp" width="1200" height="750" alt="截圖說明">
</article>
```

付費商品的購買按鈕連到金流平台的結帳頁。**付費檔案不要放進這個 repo 或 `downloads/`**，這裡的檔案任何人都能直接下載。

## 部署

靜態站，部署在 Cloudflare Pages：把本 repo 連到 Pages 專案即可自動部署，或直接上傳本目錄檔案。無建置步驟，純 HTML/CSS。
