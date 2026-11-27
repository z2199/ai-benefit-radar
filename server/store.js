/* ============================================================
 * 数据存储：把抓取结果写到 data/snapshot.json
 * 用原子写入（临时文件 + rename），避免写入中途被读到半截文件。
 * ============================================================ */
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const SNAPSHOT = path.join(DATA_DIR, 'snapshot.json');

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function defaultSnapshot() {
  return {
    updatedAt: null,
    sources: [],
    lastError: null,
    flash: [],
    updates: { new: [], updated: [], ended: [] },
    rankings: [],
    deals: [],
    guides: [],
    benefits: []
  };
}

function read() {
  ensureDir();
  if (!fs.existsSync(SNAPSHOT)) return defaultSnapshot();
  try {
    const raw = fs.readFileSync(SNAPSHOT, 'utf8');
    const parsed = JSON.parse(raw);
    return Object.assign(defaultSnapshot(), parsed);
  } catch (e) {
    console.error('[store] 读取快照失败，使用空数据:', e.message);
    return defaultSnapshot();
  }
}

function write(snapshot) {
  ensureDir();
  const payload = Object.assign({}, snapshot, { updatedAt: new Date().toISOString() });
  const tmp = SNAPSHOT + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), 'utf8');
  fs.renameSync(tmp, SNAPSHOT);
  return payload;
}

function status() {
  const s = read();
  return {
    updatedAt: s.updatedAt,
    lastError: s.lastError,
    sources: s.sources,
    counts: {
      flash: s.flash.length,
      benefits: s.benefits.length,
      rankings: s.rankings.length,
      deals: s.deals.length,
      guides: s.guides.length,
      updates: s.updates.new.length + s.updates.updated.length + s.updates.ended.length
    }
  };
}

module.exports = { read, write, status, defaultSnapshot, SNAPSHOT };
