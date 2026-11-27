/* ============================================================
 * AI 福利雷达后端
 * - GET  /api/data     返回最新快照（前端读这个）
 * - GET  /api/status   抓取状态与统计
 * - POST /api/refresh  手动触发一次抓取
 * - GET  /health       健康检查
 * - 静态托管 ../ 目录（前端站点）
 * - node-cron 每天定时自动抓取
 * ============================================================ */
const express = require('express');
const path = require('path');
const cron = require('node-cron');
const store = require('./store');
const { runCrawl } = require('./crawler');

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);
const BIND = process.env.HOST || '0.0.0.0';
let crawling = false;

app.use(express.json());

/* ---------- API ---------- */
app.get('/api/data', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json(store.read());
});

app.get('/api/status', (req, res) => {
  res.json(store.status());
});

app.get('/health', (req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.post('/api/refresh', async (req, res) => {
  if (crawling) {
    return res.status(429).json({ ok: false, message: '正在抓取中，请稍后' });
  }
  crawling = true;
  try {
    const data = await runCrawl();
    res.json({ ok: true, updatedAt: data.updatedAt, counts: store.status().counts });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  } finally {
    crawling = false;
  }
});

/* ---------- 静态托管前端 ---------- */
const FRONTEND_DIR = path.resolve(__dirname, '..');
app.use(express.static(FRONTEND_DIR, { index: 'index.html' }));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/') || req.path === '/health') {
    return res.status(404).json({ error: 'not found' });
  }
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

/* ---------- 定时任务 ---------- */
// 每天北京时间 07:00 抓取（Asia/Shanghai = UTC+8）
const CRON_EXPR = process.env.CRAWL_CRON || '0 7 * * *';
cron.schedule(CRON_EXPR, async () => {
  if (crawling) return console.log('[cron] 上次抓取尚未结束，跳过');
  crawling = true;
  try { await runCrawl(); }
  catch (e) { console.error('[cron] 抓取失败:', e.message); }
  finally { crawling = false; }
}, { timezone: 'Asia/Shanghai' });
console.log(`[cron] 已注册定时任务：${CRON_EXPR}（Asia/Shanghai）`);

/* ---------- 启动 ---------- */
app.listen(PORT, BIND, () => {
  console.log(`[server] AI 福利雷达后端已启动 http://${BIND}:${PORT}`);
  // 首次启动若没有快照，立即抓一次
  const s = store.status();
  if (!s.updatedAt) {
    console.log('[server] 尚无快照，执行首次抓取...');
    crawling = true;
    runCrawl()
      .catch(e => console.error('[server] 首次抓取失败:', e.message))
      .finally(() => { crawling = false; });
  }
});
