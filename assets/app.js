(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var cache = {};
  function getJSON(url) {
    if (!cache[url]) {
      cache[url] = fetch(url, { cache: "no-cache" }).then(function (r) {
        if (!r.ok) throw new Error(url + " " + r.status);
        return r.json();
      });
    }
    return cache[url];
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Wrap each marked phrase of plain text in a highlighter span.
  function marked(text, phrases, cls) {
    var out = esc(text);
    (phrases || []).forEach(function (p) {
      if (!p) return;
      var e = esc(p);
      out = out.split(e).join('<span class="hl ' + cls + '">' + e + "</span>");
    });
    return out;
  }

  function doodle(id, label) {
    return '<svg aria-hidden="true" focusable="false"' + (label ? "" : "") + '><use href="assets/doodles.svg#' + esc(id) + '"></use></svg>';
  }

  function fmtDate(iso) {
    var p = iso.split("-");
    return p[0] + " 年 " + Number(p[1]) + " 月 " + Number(p[2]) + " 日";
  }

  function themeMap(themes) {
    var m = {};
    themes.forEach(function (t) { m[t.id] = t; });
    return m;
  }

  function cardRow(c, tm) {
    var names = c.themes.map(function (id) { return tm[id] ? tm[id].zh : id; }).join(" ／ ");
    return '<li><a href="card.html?id=' + encodeURIComponent(c.id) + '">' +
      '<span class="t" lang="zh-Hans">' + esc(c.title.zh) + "</span>" +
      '<span class="e" lang="en">' + esc(c.title.en) + "</span>" +
      '<span class="m">' + esc(names) + "<br>" + esc(c.use.join("、")) + "，" + esc(fmtDate(c.published)) + "</span>" +
      "</a></li>";
  }

  // ---------- Search ----------
  // Chinese has no spaces, so it is indexed as overlapping pairs of characters;
  // English is indexed word by word.
  function tokenize(text) {
    var out = [];
    var parts = String(text).toLowerCase().match(/[㐀-鿿豈-﫿]+|[a-z0-9%.]+/g) || [];
    parts.forEach(function (p) {
      if (/^[㐀-鿿豈-﫿]/.test(p)) {
        if (p.length === 1) out.push(p);
        for (var i = 0; i < p.length - 1; i++) out.push(p.slice(i, i + 2));
      } else {
        out.push(p.replace(/\.$/, ""));
      }
    });
    return out;
  }

  function buildIndex(cards) {
    var ms = new MiniSearch({
      fields: ["zh", "en", "text"],
      storeFields: ["id"],
      tokenize: tokenize,
      searchOptions: { boost: { zh: 3, en: 2 }, tokenize: tokenize }
    });
    ms.addAll(cards.map(function (c) {
      return { id: c.id, zh: c.title.zh, en: c.title.en, text: c.text };
    }));
    return ms;
  }

  function initSearch(cards, tm) {
    var input = document.getElementById("q");
    var out = document.getElementById("results");
    var status = document.getElementById("results-status");
    if (!input || !out) return;
    var ms = buildIndex(cards);
    var byId = {};
    cards.forEach(function (c) { byId[c.id] = c; });

    function run() {
      var q = input.value.trim();
      if (!q) { out.innerHTML = ""; status.textContent = ""; out.hidden = true; return; }
      var hits = ms.search(q, { combineWith: "AND", prefix: function (t) { return /^[a-z]/.test(t) && t.length > 2; } });
      if (!hits.length) hits = ms.search(q, { combineWith: "OR" });
      out.hidden = false;
      if (!hits.length) {
        out.innerHTML = "";
        status.textContent = "没有找到“" + q + "”的论据卡。换个说法，或按主题浏览。No cards match; try other words or browse by theme.";
        return;
      }
      status.textContent = "找到 " + hits.length + " 张论据卡 · " + hits.length + " card" + (hits.length > 1 ? "s" : "");
      out.innerHTML = hits.map(function (h) { return cardRow(byId[h.id], tm); }).join("");
    }
    var t;
    input.addEventListener("input", function () { clearTimeout(t); t = setTimeout(run, 120); });
    var params = new URLSearchParams(location.search);
    if (params.get("q")) { input.value = params.get("q"); run(); }
  }

  // ---------- Pages ----------
  function home() {
    Promise.all([getJSON("data/index.json"), getJSON("data/themes.json")]).then(function (r) {
      var idx = r[0], themes = r[1], tm = themeMap(themes);
      var counts = {};
      idx.cards.forEach(function (c) { c.themes.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
      document.getElementById("themes").innerHTML = themes.map(function (t) {
        return '<li><a href="theme.html?t=' + t.id + '">' + doodle(t.id) +
          '<span><span class="zh" lang="zh-Hans">' + esc(t.zh) + '</span><span class="en" lang="en">' + esc(t.en) + (counts[t.id] ? "，" + counts[t.id] + " 张" : "，即将推出") + "</span></span>" +
          '</a></li>';
      }).join("");
      var newest = idx.cards.slice(0, 12);
      document.getElementById("latest").innerHTML = newest.length ? newest.map(function (c) { return cardRow(c, tm); }).join("") :
        '<li class="empty">第一批论据卡正在整理中。The first cards are on their way.</li>';
      initSearch(idx.cards, tm);
    }).catch(failed);
  }

  function theme() {
    var id = new URLSearchParams(location.search).get("t");
    Promise.all([getJSON("data/index.json"), getJSON("data/themes.json")]).then(function (r) {
      var idx = r[0], tm = themeMap(r[1]), t = tm[id];
      if (!t) { notFound("这个主题不存在。", "That theme doesn't exist."); return; }
      document.title = t.zh + " · 旁征博引 Case in Point";
      document.getElementById("theme-head").innerHTML = doodle(t.id) +
        '<h1 lang="zh-Hans">' + esc(t.zh) + '</h1><p class="en-title marker" lang="en">' + esc(t.en) + "</p>" +
        '<p class="lede">' + esc(t.blurb_zh) + '<span class="en-line" lang="en">' + esc(t.blurb_en) + "</span></p>";
      var list = idx.cards.filter(function (c) { return c.themes.indexOf(id) > -1; });
      var filter = "all";
      var ul = document.getElementById("theme-cards");
      function draw() {
        var shown = list.filter(function (c) { return filter === "all" || c.use.indexOf(filter) > -1; });
        ul.innerHTML = shown.length ? shown.map(function (c) { return cardRow(c, tm); }).join("") :
          '<li class="empty">这个主题暂时没有' + (filter === "all" ? "" : filter + " ") + "论据卡；每月都会新增。No cards here yet; new ones arrive every month.</li>";
      }
      document.querySelectorAll(".filters button").forEach(function (b) {
        b.addEventListener("click", function () {
          filter = b.dataset.f;
          document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          draw();
        });
      });
      draw();
    }).catch(failed);
  }

  function card() {
    var id = new URLSearchParams(location.search).get("id");
    Promise.all([getJSON("data/index.json"), getJSON("data/themes.json")]).then(function (r) {
      var entry = r[0].cards.filter(function (c) { return c.id === id; })[0];
      if (!entry) { notFound("找不到这张论据卡，它可能已被移除。", "This card can't be found; it may have been retired."); return; }
      return getJSON(entry.path).then(function (c) { renderCard(c, entry, themeMap(r[1])); });
    }).catch(failed);
  }

  function renderCard(c, entry, tm) {
    document.title = c.title.zh + " · 旁征博引 Case in Point";
    var themeLinks = c.themes.map(function (id) {
      return '<a href="theme.html?t=' + id + '"><span class="hl hl-theme">' + esc(tm[id].zh) + "</span></a>";
    }).join(" ／ ");
    var cite = c.sentences.filter(function (s) { return s.kind === "cite"; })[0];
    var link = c.sentences.filter(function (s) { return s.kind === "link"; })[0];
    var counter = c.sentences.filter(function (s) { return s.kind === "counter"; })[0];
    var labels = {
      cite: ["概括引用", "Cite the evidence"],
      link: ["衔接论点", "Link it to your point"],
      counter: ["反方衔接", "Turn to the other side"]
    };
    var src = function (nums) {
      return nums.map(function (n) { return '<a href="#src-' + (n + 1) + '" aria-label="来源 Source ' + (n + 1) + '">[' + (n + 1) + "]</a>"; }).join("");
    };
    var report = (window.CIP_CONFIG && window.CIP_CONFIG.reportFormTemplate) ?
      window.CIP_CONFIG.reportFormTemplate.replace("{id}", encodeURIComponent(c.id)) : "about.html#report";

    function factItem(f) {
      return '<li><div><span lang="zh-Hans">' + marked(f.zh, f.mark, "hl-fact") + "</span><sup>" + src(f.source) + "</sup>" +
        '<span class="en-line" lang="en">' + esc(f.en) + "</span></div></li>";
    }
    var OUTLINE = '<svg class="outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M2.2 3.6C24 1.4 52 2.4 97.4 1.8c1.2 22 .6 58-.8 95.4C64 98.6 30 98.2 2.8 97.2 1.4 66 1.2 34 2.2 3.6z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/></svg>';
    var TICK = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12.5c2.4 2 4.2 4 5.6 6.2C12 12.6 16 7.4 21 3.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function sentence2(s) {
      if (!s) return "";
      var body = s.claim ? marked(s.zh, [s.claim], "hl-claim") : esc(s.zh);
      return '<div class="sentence"><span class="label"><span>' + labels[s.kind][0] + '<span class="en" lang="en">' + labels[s.kind][1] + "</span></span>" +
        '<button class="copy" type="button" data-copy="s-' + s.kind + '">' + TICK + '<span>复制 Copy</span></button></span>' +
        '<p lang="zh-Hans" id="s-' + s.kind + '">' + body + "</p>" +
        '<p class="en-line" lang="en">' + esc(s.en) + "</p></div>";
    }
    var rest = c.facts.slice(1);
    var html = "" +
      '<header class="card-head">' +
      '<h1 lang="zh-Hans"><span class="ul">' + esc(c.title.zh) + "</span></h1>" +
      '<p class="en-title" lang="en">' + esc(c.title.en) + "</p>" +
      '<dl class="meta"><dt>主题 Themes</dt><dd>' + themeLinks + "</dd>" +
      "<dt>适用 Use for</dt><dd>" + esc(c.use.join("、")) + "</dd>" +
      "<dt>数据 Data</dt><dd>" + c.dataYear + " 年 Figures from " + c.dataYear + "</dd>" +
      "<dt>更新 Updated</dt><dd>" + esc(fmtDate(c.updated)) + "</dd></dl>" +
      (entry.stale && entry.inForce ? '<p class="stale"><strong>政策至今仍然有效</strong>：部分数字较早，但截至 ' + esc(fmtDate(c.updated)) + '，政策仍在实施。<span class="en-line" lang="en">Still in force: some figures are older, but the policy still applied as of ' + esc(new Date(c.updated + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })) + '.</span></p>' :
       entry.stale ? '<p class="stale"><strong>数据可能已过时</strong>：用之前先查看有没有更新的数字。<span class="en-line" lang="en">This data may be out of date; check for newer figures first.</span></p>' : "") +
      "</header>" +
      '<h2>关键论据<span class="en" lang="en">Key evidence</span></h2>' +
      '<div class="keypair">' +
      '<ol class="facts">' + factItem(c.facts[0]) + "</ol>" +
      '<svg class="arrow arrow-down pending" viewBox="0 0 110 70" aria-hidden="true"><path d="M10 2c-5 20 3 40 30 50 18 7 38 8 58 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M84 46l14 9-13 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<svg class="arrow arrow-right pending" viewBox="0 0 96 80" aria-hidden="true"><path d="M4 14c22-8 44-6 58 10 10 12 16 26 26 34" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M76 60l13 0 1-13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<section class="note" aria-label="衔接论点 Link it to your point">' + OUTLINE + sentence2(link) + "</section>" +
      "</div>" +
      '<div class="col">' +
      '<h2>背景<span class="en" lang="en">Background</span></h2>' +
      '<p lang="zh-Hans">' + esc(c.background.zh) + '</p><p class="en-line" lang="en">' + esc(c.background.en) + "</p>" +
      (rest.length ? '<h2>更多事实与数据<span class="en" lang="en">More facts</span></h2><ol class="facts" start="2" style="counter-reset:f 1">' + rest.map(factItem).join("") + "</ol>" : "") +
      '<h2>更多示范句<span class="en" lang="en">More model sentences</span></h2>' +
      sentence2(cite) + sentence2(counter) +
      '<h2>可支持的论点<span class="en" lang="en">Points it supports</span></h2>' +
      '<div class="points"><div><h3>正方 For</h3><ul>' + c.points.for.map(function (p) {
        return '<li><span lang="zh-Hans">' + esc(p.zh) + '</span><span class="en-line" lang="en">' + esc(p.en) + "</span></li>";
      }).join("") + "</ul></div>" +
      (c.points.against && c.points.against.length ? '<div><h3>反方或局限 Against or limits</h3><ul>' + c.points.against.map(function (p) {
        return '<li><span lang="zh-Hans">' + esc(p.zh) + '</span><span class="en-line" lang="en">' + esc(p.en) + "</span></li>";
      }).join("") + "</ul></div>" : "") + "</div>" +
      '<h2>关键词汇<span class="en" lang="en">Key vocabulary</span></h2>' +
      '<dl class="vocab">' + c.vocab.map(function (v) {
        return '<dt lang="zh-Hans">' + esc(v.zh) + '</dt><dd lang="en">' + esc(v.en) + "</dd>";
      }).join("") + "</dl>" +
      '<h2>适用于／慎用于<span class="en" lang="en">Use for / careful with</span></h2>' +
      '<p><strong>适用于</strong> ' + esc(c.useFor.zh) + '<span class="en-line" lang="en">' + esc(c.useFor.en) + "</span></p>" +
      '<p><strong>慎用</strong> ' + esc(c.careful.zh) + '<span class="en-line" lang="en">' + esc(c.careful.en) + "</span></p>" +
      '<h2>出处<span class="en" lang="en">Sources</span></h2>' +
      '<ol class="sources">' + c.sources.map(function (s, i) {
        return '<li id="src-' + (i + 1) + '">' + esc(s.publisher) + '，<a href="' + esc(s.url) + '" rel="noopener">' + esc(s.title) + "</a>" +
          '<span class="d">，' + esc(fmtDate(s.date)) + "；查阅于 accessed " + esc(s.accessed) + "，更新于 " + esc(fmtDate(c.updated)) + "</span></li>";
      }).join("") + "</ol>" +
      '<p class="report">发现错误或过时的资料？<a href="' + esc(report) + '">提供反馈</a>（卡号 ' + esc(c.id) + '）<span class="en-line" lang="en">Spotted something wrong or out of date? <a href="' + esc(report) + '">Give feedback</a>.</span></p>' +
      "</div>";
    var main = document.getElementById("main");
    main.innerHTML = html;
    main.removeAttribute("aria-busy");

    main.querySelectorAll(".copy").forEach(function (b) {
      b.addEventListener("click", function () {
        var text = document.getElementById(b.dataset.copy).textContent;
        var done = function () {
          var label = b.querySelector("span");
          label.textContent = "已复制 Copied"; b.setAttribute("data-done", "");
          setTimeout(function () { label.textContent = "复制 Copy"; b.removeAttribute("data-done"); }, 1800);
        };
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { selectText(b.dataset.copy); });
        else selectText(b.dataset.copy);
      });
    });

    // The page's one authored moment: the arrow draws itself once, shortly after load.
    setTimeout(function () {
      main.querySelectorAll(".arrow").forEach(function (a) { a.classList.add("drawn"); a.classList.remove("pending"); });
    }, 350);
  }

  function selectText(id) {
    var r = document.createRange(); r.selectNodeContents(document.getElementById(id));
    var s = getSelection(); s.removeAllRanges(); s.addRange(r);
  }

  function log() {
    Promise.all([getJSON("data/log.json"), getJSON("data/index.json")]).then(function (r) {
      var titles = {};
      r[1].cards.forEach(function (c) { titles[c.id] = c.title.zh; });
      function ids(list) {
        return list.map(function (id) {
          return titles[id] ? '<li><a href="card.html?id=' + encodeURIComponent(id) + '">' + esc(titles[id]) + "</a></li>" : "<li>" + esc(id) + "</li>";
        }).join("");
      }
      var entries = r[0].slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
      document.getElementById("log").innerHTML = entries.map(function (e) {
        return "<li><h2>" + esc(fmtDate(e.date)) + "</h2>" +
          "<p>" + esc(e.summary_zh) + '<span class="en-line" lang="en">' + esc(e.summary_en) + "</span></p>" +
          (e.added.length ? "<h3>新增 Added (" + e.added.length + ")</h3><ul>" + ids(e.added) + "</ul>" : "") +
          (e.updated.length ? "<h3>更新 Updated (" + e.updated.length + ")</h3><ul>" + ids(e.updated) + "</ul>" : "") +
          (e.retired.length ? "<h3>移除 Retired (" + e.retired.length + ")</h3><ul>" + ids(e.retired) + "</ul>" : "") +
          (e.skipped.length ? "<h3>未采用的资料 Sources skipped (" + e.skipped.length + ")</h3><ul>" + e.skipped.map(function (s) {
            return "<li>" + esc(s.source) + "：" + esc(s.reason) + "</li>";
          }).join("") + "</ul>" : "") +
          (e.notes.length ? "<h3>待核实 To check</h3><ul>" + e.notes.map(function (n) {
            return "<li>" + esc(n.zh) + '<span class="en-line" lang="en">' + esc(n.en) + "</span></li>";
          }).join("") + "</ul>" : "") + "</li>";
      }).join("");
    }).catch(failed);
  }

  function notFound(zh, en) {
    var main = document.getElementById("main");
    main.removeAttribute("aria-busy");
    main.innerHTML = '<div class="card-head"><h1>' + esc(zh) + '</h1><p class="en-title" lang="en">' + esc(en) + '</p></div><p><a href="index.html">回到首页搜索 Search from the home page</a></p>';
  }

  function failed() {
    notFound("页面没能载入资料。", "This page couldn't load its data. Check your connection and reload.");
  }

  var page = document.body.dataset.page;
  if (page === "home") home();
  if (page === "theme") theme();
  if (page === "card") card();
  if (page === "log") log();
})();
