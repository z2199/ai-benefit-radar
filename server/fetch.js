/* ============================================================
 * HTTP 抓取工具：带超时、重试和浏览器 UA
 * ============================================================ */
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

async function fetchHtml(url, options = {}) {
  const { timeout = 30000, retries = 2 } = options;

  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    // 每次重试都新建 controller 和 timer，否则第一次超时后重试会立刻失败
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          'User-Agent': UA,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
        },
        redirect: 'follow'
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      clearTimeout(timer);
      return html;
    } catch (e) {
      lastErr = e;
      clearTimeout(timer);
      if (attempt < retries) await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
    }
  }
  throw new Error(`抓取失败 ${url}: ${lastErr && lastErr.message}`);
}

module.exports = { fetchHtml };
