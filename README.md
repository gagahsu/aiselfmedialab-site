# AI 自媒體實驗室資源站（aiselfmedialab）

YouTube 頻道「AI 自媒體實驗室」的免費資源站：把影片裡實測過的 AI 工具做法整理成可照做的步驟頁與可下載 skill，之後的數位商品也會放在這裡。

## 資源列表

- **AI Salon**（`ai-salon/`）：把 Muse、Claude、ChatGPT、Gemini 四家訂閱版 AI 接進同一間自架辦公室聊天室的完整步驟，含可下載的建置 skill（`downloads/ai-salon-skill.md`）。

## 結構

- `index.html` — 首頁，資源列表
- `style.css` — 全站樣式
- `ai-salon/index.html` — AI Salon 步驟頁
- `downloads/` — 可下載的 skill 檔案

## 部署

靜態站，部署在 Cloudflare Pages：把本 repo 連到 Pages 專案即可自動部署，或直接上傳本目錄檔案。無建置步驟，純 HTML/CSS。
