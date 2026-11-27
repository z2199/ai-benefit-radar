/* ============================================================
 * AI 福利雷达 · 渲染与交互
 * ============================================================ */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  if (!D) { console.error("站点数据未加载"); return; }
  var USING_API = false;

  /* ---------- 工具函数 ---------- */
  function $(sel) { return document.querySelector(sel); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function extLink(url, text) {
    return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(text) + "</a>";
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    var usable = D.BENEFITS.length;
    $("#heroStats").innerHTML =
      '<div><div class="stat-num">' + usable + '</div><div class="stat-label">条福利在库</div></div>' +
      '<div><div class="stat-num">' + D.RANKINGS.length + '</div><div class="stat-label">个价值榜单</div></div>' +
      '<div><div class="stat-num">' + D.GUIDES.length + '</div><div class="stat-label">篇实操攻略</div></div>';

    $("#panelDate").textContent = D.TODAY;
    var rows = [];
    D.UPDATES.new.slice(0, 1).forEach(function (i) { rows.push(["new", "新增", i.title]); });
    D.UPDATES.updated.slice(0, 1).forEach(function (i) { rows.push(["upd", "变动", i.title]); });
    D.UPDATES.ended.slice(0, 1).forEach(function (i) { rows.push(["end", "结束", i.title]); });
    $("#heroPanel").innerHTML = rows.map(function (r) {
      return '<div class="panel-row"><span class="panel-tag tag-' + r[0] + '">' + r[1] + '</span><span class="panel-text">' + esc(r[2]) + "</span></div>";
    }).join("");
  }

  /* ---------- 快讯 ---------- */
  function renderFlash() {
    $("#flashCount").textContent = D.FLASH.length + " 条";
    $("#flashGrid").innerHTML = D.FLASH.map(function (f) {
      var badges = f.badges.map(function (b) {
        var map = { hot: ["badge-hot", "突发"], time: ["badge-time", "限时"], free: ["badge-free", "免费"] };
        var m = map[b] || ["badge-free", b];
        return '<span class="badge ' + m[0] + '">' + m[1] + "</span>";
      }).join("");
      return '<article class="flash-card">' +
        '<div class="flash-badges">' + badges + "</div>" +
        "<h3>" + esc(f.title) + "</h3>" +
        "<p>" + esc(f.desc) + "</p>" +
        '<span class="flash-link">' + extLink(f.link, "查看官方原文") + " <span aria-hidden=\"true\">→</span></span>" +
        "</article>";
    }).join("");
  }

  /* ---------- 今日更新 ---------- */
  function renderUpdates() {
    $("#updateDate").textContent = D.TODAY;
    $("#statusSummary").innerHTML =
      "状态变动：<b>新增 " + D.UPDATES.new.length +
      " · 更新 " + D.UPDATES.updated.length +
      " · 结束 " + D.UPDATES.ended.length + "</b>";

    var cols = [
      { key: "new", label: "新增", cls: "dot-new" },
      { key: "updated", label: "变动", cls: "dot-upd" },
      { key: "ended", label: "结束", cls: "dot-end" }
    ];
    $("#updateGrid").innerHTML = cols.map(function (c) {
      var items = D.UPDATES[c.key].map(function (i) {
        return '<div class="update-item">' + extLink(i.link, i.title) +
          '<span class="meta">' + esc(i.meta) + "</span></div>";
      }).join("");
      return '<div class="update-col"><div class="update-col-head">' +
        '<span class="dot ' + c.cls + '"></span>' + c.label +
        '<span class="num">' + D.UPDATES[c.key].length + " 条</span></div>" + items + "</div>";
    }).join("");
  }

  /* ---------- 排行榜 ---------- */
  function renderRankings() {
    var total = D.RANKINGS.reduce(function (s, r) { return s + r.count; }, 0);
    $("#rankingCount").textContent = total + " 条在售";

    var tabs = D.RANKINGS.map(function (r, idx) {
      return '<button class="tab' + (idx === 0 ? " active" : "") + '" role="tab" data-id="' + r.id + '" aria-selected="' + (idx === 0) + '">' +
        esc(r.name) + '<span class="tab-num">' + r.count + "</span></button>";
    }).join("");
    $("#rankingTabs").innerHTML = tabs;

    function draw(id) {
      var r = D.RANKINGS.filter(function (x) { return x.id === id; })[0];
      if (!r) return;
      $("#rankGrid").innerHTML = '<article class="rank-card">' +
        '<div class="rank-top">' +
          '<div class="rank-icon" style="background:' + r.color + ';color:' + r.ink + '">' + esc(r.icon) + "</div>" +
          "<div><div class=\"rank-title\">" + esc(r.name) + '</div><div class="rank-sub">' + esc(r.blurb) + " · " + r.count + " 条</div></div>" +
        "</div>" +
        '<ul class="rank-list">' + r.items.map(function (n, i) {
          return '<li><span class="idx' + (i === 0 ? " first" : "") + '">' + (i + 1) + '</span><span class="name">' + esc(n) + "</span></li>";
        }).join("") + "</ul>" +
        '<div class="rank-card-foot"><span class="lead">当前领跑：' + esc(r.lead) + '</span><a class="btn-small" href="#library">去福利库 →</a></div>' +
        "</article>";
    }

    $("#rankingTabs").addEventListener("click", function (e) {
      var btn = e.target.closest(".tab");
      if (!btn) return;
      Array.prototype.forEach.call($("#rankingTabs").children, function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      draw(btn.dataset.id);
    });

    draw(D.RANKINGS[0].id);
  }

  /* ---------- 低价订阅 ---------- */
  function renderDeals() {
    $("#dealsCount").textContent = D.DEALS.length + " 条方案";
    $("#dealGrid").innerHTML = D.DEALS.map(function (d) {
      return '<article class="deal-card">' +
        '<div class="deal-name">' + esc(d.name) + "</div>" +
        '<div class="deal-price">' + esc(d.price) + " <small>" + esc(d.unit) + "</small></div>" +
        '<div class="deal-desc">' + esc(d.desc) + "</div>" +
        '<div class="deal-note' + (d.warn ? " warn" : "") + '">' + esc(d.note) + "</div>" +
        "</article>";
    }).join("");
  }

  /* ---------- 实操攻略 ---------- */
  function renderGuides() {
    $("#guidesCount").textContent = D.GUIDES.length + " 篇";
    $("#guideGrid").innerHTML = D.GUIDES.map(function (g) {
      return '<article class="guide-card">' +
        '<div class="guide-ico">' + esc(g.icon) + "</div>" +
        '<div class="guide-text"><div class="guide-title">' + esc(g.title) + '</div><div class="guide-desc">' + esc(g.desc) + "</div></div>" +
        "</article>";
    }).join("");
  }

  /* ---------- 福利库 ---------- */
  var state = { keyword: "", region: "全部", type: "全部", shown: 12 };
  var PAGE = 12;

  function typeClass(t) {
    return { "免费": "green", "额度": "purple", "折扣": "orange", "会员": "" }[t] || "";
  }

  function renderFilterChips() {
    var regions = ["全部", "国内", "海外", "全球"];
    var types = ["全部", "免费", "额度", "折扣", "会员"];
    $("#regionFilters").innerHTML = '<span class="filter-label">地区</span>' + regions.map(function (r) {
      return '<button class="chip' + (r === state.region ? " active" : "") + '" data-group="region" data-value="' + r + '">' + r + "</button>";
    }).join("");
    $("#typeFilters").innerHTML = '<span class="filter-label">类型</span>' + types.map(function (t) {
      return '<button class="chip' + (t === state.type ? " active" : "") + '" data-group="type" data-value="' + t + '">' + t + "</button>";
    }).join("");
  }

  function filtered() {
    var kw = state.keyword.trim().toLowerCase();
    return D.BENEFITS.filter(function (b) {
      if (state.region !== "全部" && b.region !== state.region && b.region !== "全球") return false;
      if (state.type !== "全部" && b.type !== state.type) return false;
      if (!kw) return true;
      return (b.title + " " + b.desc + " " + b.category + " " + b.tags.join(" ")).toLowerCase().indexOf(kw) !== -1;
    });
  }

  function drawLibrary() {
    var list = filtered();
    $("#libraryCount").textContent = "共 " + D.BENEFITS.length + " 条 · 可用 " + list.length + " 条";

    var slice = list.slice(0, state.shown);
    $("#libraryList").innerHTML = slice.map(function (b) {
      return '<article class="lib-item">' +
        '<div class="lib-main">' +
          '<div class="lib-title">' + extLink(b.link, b.title) + "</div>" +
          '<div class="lib-desc">' + esc(b.desc) + "</div>" +
          '<div class="lib-meta">' +
            '<span class="meta-chip purple">' + esc(b.category) + "</span>" +
            '<span class="meta-chip ' + typeClass(b.type) + '">' + esc(b.type) + "</span>" +
            '<span class="meta-chip">' + esc(b.region) + "</span>" +
            b.tags.map(function (t) { return '<span class="meta-chip">' + esc(t) + "</span>"; }).join("") +
          "</div>" +
        "</div>" +
        '<div class="lib-verified"><span class="check">✓</span> 核验 ' + D.TODAY + "</div>" +
        '<a class="lib-go" href="' + esc(b.link) + '" target="_blank" rel="noopener noreferrer" aria-label="打开 ' + esc(b.title) + '">↗</a>' +
        "</article>";
    }).join("");

    $("#emptyState").hidden = list.length !== 0;
    $("#loadMore").parentNode.hidden = list.length <= state.shown;
    $("#loadMore").textContent = "加载更多（还有 " + (list.length - state.shown) + " 条）";
  }

  function bindLibrary() {
    $("#searchInput").addEventListener("input", function (e) {
      state.keyword = e.target.value;
      state.shown = PAGE;
      drawLibrary();
    });
    document.querySelector(".filters").addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      state[chip.dataset.group] = chip.dataset.value;
      state.shown = PAGE;
      renderFilterChips();
      drawLibrary();
    });
    $("#loadMore").addEventListener("click", function () {
      state.shown += PAGE;
      drawLibrary();
    });
  }

  /* ---------- 移动端导航 ---------- */
  function bindNav() {
    var btn = $("#navToggle");
    var links = $(".nav-links");
    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ============================================================
   * 启动：优先从后端 API 读数据，失败则回退本地 data.js
   * ============================================================ */

  // 把后端快照映射成前端期望的 SITE_DATA 结构
  function adaptApiSnapshot(snap) {
    var SOURCE_BASE = {
      saibodan: "https://saibodan.com",
      freeegg: "https://freeegg.top",
      cybereggs: "https://cybereggs.net"
    };
    function abs(link, source) {
      if (!link) return "#";
      if (/^https?:\/\//.test(link)) return link;
      var base = SOURCE_BASE[source] || "";
      return base + (link.charAt(0) === "/" ? link : "/" + link);
    }
    var benefits = (snap.benefits || [])
      .filter(function (b) { return b.status !== "ended" && b.type !== "结束"; })
      .map(function (b) {
        return {
          title: b.title || "",
          desc: b.desc || "",
          category: b.category || "工具客户端",
          region: b.region || "全球",
          type: b.type || "免费",
          tags: (b.tags || []).slice(0, 6),
          link: abs(b.link, b.source),
          verified: b.verified || ""
        };
      });
    var deals = (snap.deals || []).map(function (d) {
      return {
        name: d.name || "",
        price: d.price || "询价",
        unit: d.unit || "",
        desc: d.desc || "",
        note: d.note || "以官方页面为准",
        warn: !!d.warn
      };
    });
    var flash = (snap.flash || []).map(function (f) {
      return {
        badges: f.badges || ["time"],
        title: f.title || "",
        desc: f.desc || "",
        link: abs(f.link, f.source)
      };
    });
    return {
      TODAY: snap.today || new Date().toISOString().slice(0, 10),
      FLASH: flash,
      UPDATES: {
        new: (snap.updates && snap.updates.new || []).map(function (i) {
          return { title: i.title || "", meta: i.badge || i.vendor || "", link: abs(i.link || i.detailLink, i.source) };
        }),
        updated: (snap.updates && snap.updates.updated || []).map(function (i) {
          return { title: i.title || "", meta: i.badge || i.vendor || "", link: abs(i.link || i.detailLink, i.source) };
        }),
        ended: (snap.updates && snap.updates.ended || []).map(function (i) {
          return { title: i.title || "", meta: i.badge || i.vendor || "", link: abs(i.link || i.detailLink, i.source) };
        })
      },
      RANKINGS: (snap.rankings || []).map(function (r) {
        return {
          id: r.id || ("rank-" + Math.random()),
          name: r.name || "",
          icon: (r.name || "").replace(/榜$/, "").slice(0, 4) || "榜",
          count: r.count || 0,
          blurb: r.blurb || "",
          color: "#eef0ff",
          ink: "#4f46e5",
          items: r.items && r.items.length ? r.items : (r.lead ? [r.lead] : []),
          lead: r.lead || (r.items && r.items[0]) || ""
        };
      }),
      DEALS: deals,
      GUIDES: D.GUIDES, // 攻略保留本地内容
      BENEFITS: benefits,
      SOURCE_REPORTS: snap.sources || []
    };
  }

  function applyData(next) {
    D = next;
    // 重新渲染所有区块
    renderHero();
    renderFlash();
    renderUpdates();
    renderRankings();
    renderDeals();
    renderGuides();
    state.shown = 12;
    renderFilterChips();
    drawLibrary();
  }

  function boot() {
    // 绑定一次性事件
    bindLibrary();
    bindNav();

    // 顶部加数据来源提示
    var badge = document.querySelector(".hero-badge");
    fetch("/api/data", { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("API 返回 " + r.status);
        return r.json();
      })
      .then(function (snap) {
        if (!snap || !snap.benefits || !snap.benefits.length) throw new Error("API 数据为空");
        D = adaptApiSnapshot(snap);
        USING_API = true;
        applyData(D);
        if (badge) {
          badge.innerHTML = '<span class="pulse"></span> 实时抓取 · ' + esc(D.TODAY) +
            ' · ' + D.BENEFITS.length + ' 条';
        }
        console.log("[AI福利雷达] 已加载后端实时数据，来源：" +
          (snap.sources || []).map(function (s) { return s.name; }).join("、"));
      })
      .catch(function (e) {
        // 回退到本地 data.js
        console.warn("[AI福利雷达] API 不可用，使用本地数据：", e.message);
        applyData(D);
        if (badge) badge.innerHTML = '<span class="pulse"></span> 本地数据 · ' + esc(D.TODAY);
      });
  }

  boot();
})();
