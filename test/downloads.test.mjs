import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { count, onRequestGet } from "../functions/downloads/[[path]].js";

// 只實作 count() 用到的 D1 介面
function fakeD1() {
  const sql = new DatabaseSync(":memory:");
  const statement = (text, args = []) => ({
    bind: (...values) => statement(text, values),
    run: async () => sql.prepare(text).run(...args),
  });
  return { prepare: (text) => statement(text), rows: () => sql.prepare("SELECT * FROM downloads ORDER BY day").all().map((r) => ({ ...r })), sql };
}

async function download(env, { headers = {}, status = 200, type = "text/markdown" } = {}) {
  const pending = [];
  const response = await onRequestGet({
    request: new Request("https://site.test/downloads/a.md?x=1", { headers }),
    env,
    next: async () => new Response("file", { status, headers: { "content-type": type } }),
    waitUntil: (p) => pending.push(p),
  });
  await Promise.all(pending);
  return response.text();
}

test("creates the table on first use and adds up downloads", async () => {
  const DB = fakeD1();
  await download({ DB });
  await download({ DB });
  assert.deepEqual(DB.rows().map((r) => [r.file, r.count]), [["a.md", 2]]);
});

test("days follow Taipei time", async () => {
  const DB = fakeD1();
  await count(DB, "a.md", new Date("2026-12-22T15:59:00Z"));
  await count(DB, "a.md", new Date("2026-12-22T16:00:00Z"));
  assert.deepEqual(DB.rows().map((r) => r.day), ["2026-12-22", "2026-12-23"]);
});

test("ignores bots, prefetches, missing files and errors", async () => {
  const DB = fakeD1();
  await download({ DB });
  await download({ DB }, { headers: { "user-agent": "Googlebot/2.1" } });
  await download({ DB }, { headers: { "sec-purpose": "prefetch" } });
  await download({ DB }, { type: "text/html; charset=utf-8" });
  await download({ DB }, { status: 404 });
  assert.equal(DB.rows()[0].count, 1);
});

test("stops writing at the daily cap", async () => {
  const DB = fakeD1();
  await download({ DB });
  DB.sql.exec("UPDATE downloads SET count = 10000");
  await download({ DB });
  assert.equal(DB.rows()[0].count, 10000);
});

test("the download works without D1 or when D1 fails", async () => {
  const broken = { prepare() { throw new Error("quota exceeded"); } };
  assert.equal(await download({}), "file");
  assert.equal(await download({ DB: broken }), "file");
});
