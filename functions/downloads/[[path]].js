// 計算 /downloads/ 底下檔案每天的下載次數，存進 D1（binding 名稱 DB）。
// 只記日期、檔名、次數，不記訪客資料。計數失敗或沒綁 D1 時，下載照常。

const BOTS = /bot\b|crawler|spider|facebookexternalhit|preview/i;
const DAILY_CAP = 10000; // 單一檔案一天最多寫入次數，避免有人狂刷吃光整個帳號共用的 D1 額度

export async function onRequestGet({ request, env, next, waitUntil }) {
  const response = await next();
  if (env.DB && isDownload(request, response)) {
    const file = new URL(request.url).pathname.slice("/downloads/".length);
    waitUntil(count(env.DB, file).catch((error) => console.error("download count failed", error)));
  }
  return response;
}

export function isDownload(request, response) {
  if (response.status !== 200) return false;
  // Pages 對不存在的路徑會回首頁（200、HTML），不能算成下載
  if ((response.headers.get("content-type") || "").includes("text/html")) return false;
  if (/prefetch|prerender/i.test(request.headers.get("sec-purpose") || "")) return false;
  return !BOTS.test(request.headers.get("user-agent") || "");
}

export async function count(db, file, now = new Date()) {
  const day = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei" }).format(now);
  const add = () =>
    db.prepare(
      `INSERT INTO downloads (day, file, count) VALUES (?1, ?2, 1)
       ON CONFLICT (day, file) DO UPDATE SET count = count + 1 WHERE count < ?3`,
    ).bind(day, file, DAILY_CAP).run();
  try {
    await add();
  } catch (error) {
    if (!/no such table/i.test(String(error))) throw error;
    await db.prepare(
      `CREATE TABLE IF NOT EXISTS downloads (
         day TEXT NOT NULL, file TEXT NOT NULL, count INTEGER NOT NULL,
         PRIMARY KEY (day, file)
       ) WITHOUT ROWID`,
    ).run();
    await add();
  }
}
