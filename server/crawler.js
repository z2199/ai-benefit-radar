/* ============================================================
 * 抓取编排：并行抓三个源站 → 解析 → 合并去重 → 写快照
 * ============================================================ */
const { fetchHtml } = require('./fetch');
const { parseSaibodan, parseFreeegg, parseCybereggs } = require('./parsers');
const store = require('./store');

const SOURCES = [
  { key: 'saibodan', name: '赛博鸡蛋 saibodan', url: 'https://saibodan.com/', parser: parseSaibodan },
  { key: 'freeegg', name: 'FreeEgg', url: 'https://freeegg.top/', parser: parseFreeegg },
  { key: 'cybereggs', name: 'CyberEggs', url: 'https://cybereggs.net/tokens/', parser: parseCybereggs }
];

function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) { h = (h << 5) - h + s.charCodeAt(i); h |= 0; }
  return Math.abs(h).toString(36);
}

function normalize(b, sourceKey) {
  return {
    id: b.id || sourceKey + '-' + hash(b.title || ''),
    title: (b.title || '').slice(0, 180),
    vendor: b.vendor || '',
    desc: (b.desc || '').slice(0, 300),
    category: b.category || '工具客户端',
    region: b.region || '全球',
    type: b.type || '免费',
    tags: Array.isArray(b.tags) ? b.tags.slice(0, 6) : [],
    link: b.link || '',
    source: sourceKey,
    verified: b.verified || '',
    expires: b.expires || '',
    score: b.score || 0,
    status: b.status || 'active',
    quota: b.quota || ''
  };
}

function dedupe(list) {
  const seen = new Set();
  return list.filter(item => {
    const key = (item.title || '').toLowerCase().replace(/[\s\p{P}]/gu, '').slice(0, 60);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function runCrawl() {
  const started = Date.now();
  const sourceReports = [];
  const merged = {
    flash: [],
    updates: { new: [], updated: [], ended: [] },
    rankings: [],
    deals: [],
    benefits: []
  };

  const results = await Promise.allSettled(SOURCES.map(async (src) => {
    const html = await fetchHtml(src.url);
    const parsed = src.parser(html, src.url);
    return { src, parsed };
  }));

  results.forEach((res, idx) => {
    const src = SOURCES[idx];
    if (res.status === 'rejected') {
      console.error(`[crawler] ${src.name} 抓取失败:`, res.reason && res.reason.message);
      sourceReports.push({ key: src.key, name: src.name, ok: false, error: String(res.reason && res.reason.message || res.reason) });
      return;
    }
    const p = res.value.parsed;
    sourceReports.push({
      key: src.key, name: src.name, ok: true,
      counts: {
        flash: (p.flash || []).length,
        benefits: (p.benefits || []).length,
        updates: (p.updates.new.length + p.updates.updated.length + p.updates.ended.length),
        rankings: (p.rankings || []).length,
        deals: (p.deals || []).length
      }
    });
    merged.flash.push(...(p.flash || []));
    merged.updates.new.push(...(p.updates.new || []));
    merged.updates.updated.push(...(p.updates.updated || []));
    merged.updates.ended.push(...(p.updates.ended || []));
    if (merged.rankings.length === 0 && (p.rankings || []).length) merged.rankings = p.rankings;
    if (merged.deals.length === 0 && (p.deals || []).length) merged.deals = p.deals;
    (p.benefits || []).forEach(b => merged.benefits.push(normalize(b, src.key)));
  });

  // 去重
  merged.benefits = dedupe(merged.benefits);
  merged.flash = dedupe(merged.flash);
  ['new', 'updated', 'ended'].forEach(k => { merged.updates[k] = dedupe(merged.updates[k]); });
  // 只保留可用福利
  merged.benefits = merged.benefits.filter(b => b.status !== 'ended');

  // 今日日期（北京时间）
  const now = new Date(Date.now() + 8 * 3600 * 1000);
  merged.today = now.toISOString().slice(0, 10);
  merged.sourceReports = sourceReports;

  const okCount = sourceReports.filter(s => s.ok).length;
  const snapshot = Object.assign({}, merged, {
    sources: sourceReports,
    lastError: okCount === 0 ? '所有源站抓取失败' : null
  });

  const written = store.write(snapshot);
  console.log(`[crawler] 完成：${okCount}/${SOURCES.length} 源站成功，` +
    `${merged.benefits.length} 条福利，${merged.updates.new.length + merged.updates.updated.length + merged.updates.ended.length} 条更新，` +
    `耗时 ${((Date.now() - started) / 1000).toFixed(1)}s`);
  return written;
}

module.exports = { runCrawl, SOURCES };
