/* ============================================================
 * 三个源站的解析器
 * 统一数据模型：
 * {
 *   id, title, vendor, desc, category, region, type, tags[],
 *   link, source, verified, expires, score, raw
 * }
 * ============================================================ */
const cheerio = require('cheerio');

function text($, el) { return $(el).text().replace(/\s+/g, ' ').trim(); }
function absUrl(base, href) {
  if (!href) return '';
  try { return new URL(href, base).href; } catch (e) { return href; }
}
function hash(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) { h = (h << 5) - h + s.charCodeAt(i); h |= 0; }
  return Math.abs(h).toString(36);
}

/* ---------- 通用字段归一化 ---------- */
function guessRegion(s) {
  if (!s) return '全球';
  if (/国内|中文|大陆|支付宝|微信|阿里云|腾讯云|智谱|通义|豆包|Kimi|混元|千问|夸克|百度|字节/.test(s)) return '国内';
  if (/海外|国际|美元|美元定价|discord|openai|google|gemini|claude|grok|global/i.test(s)) return '海外';
  return '全球';
}
function guessType(s) {
  if (!s) return '免费';
  if (/折|优惠|低价|订阅|付费|省|sale|discount/i.test(s)) return '折扣';
  if (/会员|pro|plus|premium|会员权益/i.test(s)) return '会员';
  if (/额度|积分|token|credit|次|条|gpu/i.test(s)) return '额度';
  return '免费';
}
function toDate(s) {
  if (!s) return '';
  const m = String(s).match(/20\d{2}-\d{2}-\d{2}|\d{4}\/\d{2}\/\d{2}/);
  return m ? m[0] : '';
}

/* ============================================================
 * 1) saibodan.com
 * ============================================================ */
function parseSaibodan(html, url) {
  const $ = cheerio.load(html);
  const result = { flash: [], updates: { new: [], updated: [], ended: [] }, rankings: [], deals: [], benefits: [] };
  const base = url;

  // 今日更新：.pick（含 .pick-head 里的 name / gain）
  const parsePick = (pick) => {
    const name = text($, $(pick).find('.pick-name').first());
    const gain = text($, $(pick).find('.pick-gain').first());
    const badge = text($, $(pick).find('.pick-badge').first());
    const href = absUrl(base, $(pick).find('a.pick-go').first().attr('href'));
    const official = $(pick).find('.pick-btn.ghost').first().attr('href') || '';
    // 标题优先取「能拿到」字段（完整福利名），没有则用 badge 或厂商名
    const gainValue = text($, $(pick).find('.pick-detail dd').first());
    const title = gainValue || badge || name;
    return {
      id: 'sbd-' + hash(title + gain.slice(0, 40)),
      title,
      vendor: name.split(/\s+|\/|（|\(/)[0],
      desc: gain.slice(0, 220),
      badge: badge.slice(0, 40),
      link: official || href,
      detailLink: href,
      source: 'saibodan',
      region: guessRegion(gain),
      type: guessType(badge + ' ' + gain),
      tags: [badge].filter(Boolean),
      verified: '',
      expires: ''
    };
  };

  // 顶部新增：.picks > .pick
  $('.today-card .picks .pick').each((i, el) => {
    const item = parsePick(el);
    if (item.title) result.updates.new.push(item);
    result.benefits.push(Object.assign({}, item));
  });

  // 折叠区：变动 / 结束（.chg-group）
  $('.today-changes .chg-group').each((i, group) => {
    const label = text($, $(group).find('.chg-label').first());
    const bucket = /新增/.test(label) ? 'new' : (/结束|失效|过期/.test(label) ? 'ended' : 'updated');
    $(group).find('.pick').each((j, el) => {
      const item = parsePick(el);
      if (item.title) result.updates[bucket].push(item);
    });
  });

  // 榜单：.re-board
  $('.re-board').each((i, el) => {
    const name = text($, $(el).find('.rb-name').first());
    const cnt = text($, $(el).find('.rb-cnt').first());
    const hint = text($, $(el).find('.rb-hint').first());
    const top = text($, $(el).find('.rb-top1-name').first());
    if (!name) return;
    result.rankings.push({
      id: 'rank-' + i,
      name,
      count: parseInt(cnt, 10) || 0,
      blurb: hint,
      lead: top,
      items: top ? [top] : [],
      link: absUrl(base, $(el).attr('href'))
    });
  });

  // 低价订阅：.pc-card
  $('.pc-card').each((i, el) => {
    const name = text($, $(el).find('.pc-nm').first());
    const desc = text($, $(el).find('.pc-ds').first());
    const price = text($, $(el).find('.pc-pr').first());
    const tag = text($, $(el).find('.pc-tg').first());
    if (!name) return;
    result.deals.push({
      id: 'deal-' + i,
      name,
      price: price.replace(/\s+/g, ''),
      unit: '',
      desc,
      note: tag,
      warn: /谨慎|封号|风控/.test(tag + desc),
      link: absUrl(base, $(el).attr('href'))
    });
  });

  // 快讯：.flash-row
  $('.flash-row').each((i, el) => {
    const k = text($, $(el).find('.flash-k').first());
    const t = text($, $(el).find('.flash-title').first());
    if (!t) return;
    const desc = text($, $(el).find('.flash-desc').first());
    const href = absUrl(base, $(el).find('.flash-title a').first().attr('href'));
    const badges = [];
    if (/随时|限时|下架/.test(k)) badges.push('time');
    if (/折|优惠/.test(k)) badges.push('hot');
    if (/免费/.test(k)) badges.push('free');
    result.flash.push({
      id: 'flash-' + i,
      title: t.slice(0, 140),
      desc: desc.slice(0, 200),
      badges: badges.length ? badges : ['time'],
      link: href,
      source: 'saibodan'
    });
  });

  return result;
}

/* ============================================================
 * 2) freeegg.top
 * ============================================================ */
function parseFreeegg(html, url) {
  const $ = cheerio.load(html);
  const base = url;
  const benefits = [];

  $('.egg-card').each((i, el) => {
    const card = $(el);
    const title = text($, card.find('.egg-card-title').first());
    const vendor = text($, card.find('.egg-card-vendor').first());
    const summary = text($, card.find('.egg-card-summary').first());
    const tags = card.find('.tag').map((j, t) => text($, t)).get().filter(Boolean);
    const tier = text($, card.find('.tier-badge').first());
    const score = text($, card.find('.score-badge').first());
    const countdown = text($, card.find('.countdown').first());
    const href = absUrl(base, card.attr('href'));
    const rotten = card.hasClass('is-rotten') || $('.rotten-stamp', card).length > 0;
    if (!title) return;
    benefits.push({
      id: 'egg-' + hash(title + vendor),
      title,
      vendor,
      desc: summary,
      category: /api|模型|token|额度/i.test(title + summary) ? '免费 API' : '工具客户端',
      region: guessRegion(vendor + ' ' + summary),
      type: rotten ? '结束' : guessType(tags.join(' ') + ' ' + summary),
      tags: [tier, ...tags].filter(Boolean).slice(0, 5),
      link: href,
      source: 'freeegg',
      verified: '',
      expires: /长期/.test(countdown) ? '' : countdown,
      score: parseInt(score, 10) || 0,
      status: rotten ? 'ended' : 'active',
      raw: { countdown }
    });
  });

  return { flash: [], updates: { new: [], updated: [], ended: [] }, rankings: [], deals: [], benefits };
}

/* ============================================================
 * 3) cybereggs.net/tokens/  (Astro, station-card)
 * ============================================================ */
function parseCybereggs(html, url) {
  const $ = cheerio.load(html);
  const base = url;
  const benefits = [];

  $('article.station-card').each((i, el) => {
    const card = $(el);
    const name = card.attr('data-name') || text($, card.find('.card-head h3').first());
    const href = absUrl(base, card.find('.card-head h3 a').first().attr('href'));
    const status = card.attr('data-status') || '';
    const type = card.attr('data-type') || '';
    const usd = card.attr('data-usd') || '';
    const added = card.attr('data-added') || '';
    const quotaRaw = text($, card.find('.quota-raw').first());
    const quotaAmount = text($, card.find('.quota-amount').first());
    const chips = card.find('.chips li').map((j, c) => text($, c)).get().filter(Boolean);
    const footText = text($, card.find('.card-foot').first());
    const verified = (footText.match(/核验\s*([\d-]+)/) || [])[1] || '';
    if (!name) return;
    benefits.push({
      id: 'cyber-' + hash(name),
      title: name,
      vendor: (chips[0] || name).split(' ')[0],
      desc: quotaRaw || quotaAmount,
      category: /api|token|模型|key/i.test(name + quotaRaw) ? '免费 API' : '工具客户端',
      region: guessRegion(name + quotaRaw),
      type: status === 'ended' ? '结束' : guessType(type + ' ' + quotaRaw),
      tags: chips.slice(0, 5),
      link: href,
      source: 'cybereggs',
      verified: verified || toDate(added),
      expires: '',
      quota: quotaAmount,
      status: status === 'ended' ? 'ended' : 'active',
      raw: { type, usd, added, status }
    });
  });

  return { flash: [], updates: { new: [], updated: [], ended: [] }, rankings: [], deals: [], benefits };
}

module.exports = { parseSaibodan, parseFreeegg, parseCybereggs };
