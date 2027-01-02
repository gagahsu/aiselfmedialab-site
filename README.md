# AI 自媒體實驗室資源站（aiselfmedialab）

YouTube 頻道「AI 自媒體實驗室」的免費資源站：把影片裡實測過的 AI 工具做法整理成可照做的步驟頁與可下載 skill，之後的數位商品也會放在這裡。

## 資源列表

- **AI Salon**（`ai-salon/`）：把 Muse、Claude、ChatGPT、Gemini 四家訂閱版 AI 接進同一間自架辦公室聊天室的完整步驟，含可下載的建置 skill（`downloads/ai-salon-skill.md`）。
- **職場 AI 工作包**（`ai-work-kit/`）：介紹頁與三句免費試用提示詞，購買連到 Gumroad。

教學頁（`tutorials/`）回答搜尋得到的問題，文末連到相關資源：

- `tutorials/gemini-custom-mcp/`：Gemini 怎麼接自訂 MCP
- `tutorials/cloudflare-kv-free-limit/`：Cloudflare KV 免費額度用完怎麼辦
- `tutorials/install-claude-skills/`：Claude Skills 怎麼安裝（網頁版）

## 結構

- `index.html` — 首頁，資源列表
- `style.css` — 全站樣式，顏色變數在最上面
- `404.html` — 找不到頁面時顯示。**不要刪**：沒有它，Cloudflare Pages 會把所有錯誤網址都回成首頁
- `robots.txt`、`sitemap.xml` — 給搜尋引擎看的檔案
- `ai-salon/index.html` — AI Salon 商品頁＋步驟
- `tutorials/` — 教學頁。新增時複製其中一篇，並加進首頁「教學」區塊與 `sitemap.xml`；沒實測過的步驟要寫明
- `downloads/` — 可下載的 skill 檔案
- `functions/downloads/` — 下載計數（Pages Function）
- `test/` — 計數的測試，`node --test test/*.test.mjs`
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

## SEO

- 新頁面要加 `<link rel="canonical">`，並把網址加進 `sitemap.xml`；內容真的有改才更新 `lastmod`。
- 首頁的 `google-site-verification` 是 Search Console 的驗證標記，拿掉會失去驗證。

## 部署

merge 到 `main` 後由 GitHub Actions（`.github/workflows/deploy.yml`）上傳到 Cloudflare Pages 專案 `aiselfmedialab`，再確認正式站已更新。無建置步驟，純 HTML/CSS。也可以在 Actions 頁手動執行 Deploy。

需要兩個 repository secrets（Settings → Secrets and variables → Actions）：

| 名稱 | 內容 |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | 只給「Account → Cloudflare Pages → Edit」權限的 token |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 帳號 ID |

## 人流統計

用 Cloudflare Web Analytics（免費、不用 cookie）。在 Workers & Pages → `aiselfmedialab` → Metrics 啟用，追蹤碼會在下一次部署時自動加進每一頁，**不要再手動貼 beacon script**。

數據在 Cloudflare 的 Web Analytics 頁：瀏覽量、訪客、來源網站、熱門頁面、國家與裝置。下載次數另外計算，見下一節。用廣告阻擋器的訪客也不會被算到。

## 下載計數

`/downloads/` 底下每個檔案的每日下載次數（台灣時間）存在 D1，新檔案放進去就會自動計數。只記日期、檔名、次數，不記訪客資料；同一人下載兩次算兩次，已知爬蟲不算。計數壞掉不影響下載。

設定（一次）：在 Cloudflare 建 D1 資料庫 `aiselfmedialab`，再到 Pages 專案 → Settings → Bindings 新增 D1 binding，變數名 `DB`，重新部署。資料表會在第一次下載時自動建立。

看數字：Cloudflare → D1 → `aiselfmedialab` → `downloads` 資料表。看總數在 Console 執行：

```sql
SELECT file, SUM(count) AS total FROM downloads GROUP BY file ORDER BY total DESC;
```
