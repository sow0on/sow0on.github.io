/* deep.js — 结果页「深读」扩展模块（由 tools/apply_deep.py 注入到各测试页） v8 */
(function () {
  "use strict";
  if (window.__dx) return;
  window.__dx = 1;

  if (!window.__rp && !document.querySelector('script[src="/report.js"]')) {
    var _rs = document.createElement("script");
    _rs.src = "/report.js";
    _rs.defer = true;
    document.head.appendChild(_rs);
  }

  var ID = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();

  var CFG = {
    attachment: {
      dark: true, accent: "#d8b171", soft: "rgba(216,177,113,.16)",
      title: "四 个 新 指 标",
      dims: ["峰值强度", "均衡程度", "摇摆幅度", "领跑幅度"],
      note: "按上面这份分布算的，没另测。",
      tail: "越集中越固定，越平均越看对方是谁。"
    },
    patho: {
      dark: true, accent: "#d0453a", soft: "rgba(208,69,58,.14)",
      title: "四 个 新 指 标",
      dims: ["峰值强度", "混搭程度", "情绪摆幅", "领跑幅度"],
      note: "按结果里的关键词密度算的，原来的判定不变。",
      tail: "风格纯的人好认，混搭的人换个人就换一张脸。",
      lex: [
        ["情绪浓度", ["疯病", "病虐", "极端", "失控", "浓度", "炽烈", "偏执", "捆绑", "燃烧", "虐"]],
        ["控制成分", ["精控", "威权", "控制", "主导", "掌握", "掌控", "秩序", "上位", "驯", "调教"]],
        ["表达包装", ["文艺", "诗", "辞藻", "仪式", "修辞", "华丽", "审美"]],
        ["反差张力", ["无恋", "冷", "克制", "压到最低", "反差", "疏离", "不在乎", "抽离"]]
      ]
    },
    lovei: {
      dark: false, accent: "#e8446b", soft: "#fdeef2",
      scale: 12,
      title: "四 个 新 指 标",
      dims: ["峰值强度", "混合程度", "情绪摆幅", "领跑幅度"],
      note: "按你的系人格分布算的。",
      tail: "越纯越像同一个剧本，混搭的要看是谁先走的。"
    },
    loveage: {
      dark: false, accent: "#ee4a6b", soft: "#fdeceb",
      title: "四 个 新 指 标",
      dims: ["峰值强度", "分布均衡", "摆动幅度", "领跑幅度"],
      note: "按年龄差分布算的。",
      tail: "偏好明确的人挑年龄差，弹性大的人差几岁都行。"
    },
    dao: {
      dark: false, accent: "#9c3b2c", soft: "#f2e8d8",
      title: "四 个 新 指 标",
      dims: ["峰值强度", "兼修程度", "心性摆幅", "领跑幅度"],
      note: "按道途分布算的。",
      tail: "道途纯的人一条路走到底，兼修的人几条道一起跑。"
    },
    breakup: {
      dark: false, accent: "#e8456b", soft: "#eef3fb",
      title: "四 个 新 指 标",
      dims: ["峰值强度", "多因分散", "反复程度", "领跑幅度"],
      note: "按十个维度算的。",
      tail: "主因集中的一句话能说完，分散的说不清哪一步坏的。"
    },
    lovepersona: {
      dark: false, accent: "#d2506f", soft: "#fdf0f4",
      title: "四 个 新 指 标",
      dims: ["峰值强度", "双面均衡", "波动幅度", "领跑幅度"],
      note: "按滋养、消耗两侧的分布算的。",
      tail: "偏得厉害的人一边特别突出，均衡的人两边都不弱。"
    }
  };

  var cfg = CFG[ID];
  if (!cfg) return;

  var ACT = [".r-actions", ".actions", ".acts", ".r-acts"];
  var FOOT = [".disclaimer", ".foot", "#r-note", "#r-foot"];

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]; }); }

  function resultRoot() {
    var cand = ["result", "s-result", "res"];
    for (var i = 0; i < cand.length; i++) {
      var e = document.getElementById(cand[i]);
      if (e && e.offsetParent !== null) return e;
    }
    var on = document.querySelector(".screen.on, section.on");
    return on || null;
  }

  function pairs(txt) {
    txt = (txt || "").replace(/\u00a0/g, " ");
    var lines = txt.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean), out = [];
    var LAB = /^[\u4e00-\u9fa5A-Za-z·]{2,8}$/;
    var BAD = /^(分|题|分钟|秒|岁|个|项|共|结果|总分|得分|说明|提示|第|很突出|突出|很明显|明显|中等|不明显|一般|较强|较弱|偏高|偏低|较高|较低|很高|很低|高|中|低)$/;
    var TAG = /^(很突出|突出|很明显|明显|中等|不明显|一般|较强|较弱|偏高|偏低|较高|较低|很高|很低)$/;
    for (var i = 0; i < lines.length; i++) {
      var L = lines[i];
      var m1 = L.match(/^([\u4e00-\u9fa5A-Za-z·]{2,8})[\s:：·]+(\d{1,3}(?:\.\d)?)\s*%?$/);
      if (m1) {
        var v1 = parseFloat(m1[2]);
        if (v1 <= 100 && !BAD.test(m1[1])) out.push({ n: m1[1], v: v1 });
        continue;
      }
      var m2 = L.match(/^(\d{1,3}(?:\.\d)?)\s*%?$/);
      if (m2) {
        var v2 = parseFloat(m2[1]);
        if (v2 > 100) continue;
        for (var k = i - 1; k >= 0 && k >= i - 3; k--) {
          var cand = lines[k].replace(/[·:：]\s*$/, "");
          if (TAG.test(cand)) continue;
          if (LAB.test(cand) && !BAD.test(cand)) { out.push({ n: cand, v: v2 }); break; }
        }
      }
    }
    var seen = {}, res = [];
    for (var j = 0; j < out.length; j++) {
      var cut = out[j].n.replace(/^[^：:·]{1,4}[：:·]\s*/, "");
      if (cut.length >= 2 && cut !== out[j].n) out[j].n = cut;
      var nm = out[j].n.replace(/[\s·:：]/g, "");
      if (seen[nm] !== undefined) {
        if (out[j].v > res[seen[nm]].v) res[seen[nm]] = out[j];
        continue;
      }
      seen[nm] = res.length; res.push(out[j]);
    }
    return res.sort(function (a, b) { return b.v - a.v; }).slice(0, 10);
  }

  function box(html, theme) {
    var d = document.createElement("div");
    d.className = "dx-card";
    d.setAttribute("data-theme", theme);
    d.innerHTML = html;
    return d;
  }

  function lexScore(txt) {
    return (cfg.lex || []).map(function (g) {
      var c = 0;
      g[1].forEach(function (w) {
        var i = 0;
        while ((i = txt.indexOf(w, i)) !== -1) { c++; i += w.length; }
      });
      return { n: g[0], v: clamp(Math.round(Math.sqrt(c / 12) * 100), 0, 100) };
    });
  }

  var LEX = {
    hi: "这条最重，平时最先冒出来的就是它。",
    mid: "不算弱，平时收着，被碰到才出来。",
    lo: "存在感很低，多数时候用不上。"
  };

  function build(ps, mode) {
    var lex = mode === "lex";
    var vals = ps.map(function (p) { return p.v; });
    var n = vals.length;
    if (n < 2) return null;
    var max = Math.max.apply(null, vals);
    var min = Math.min.apply(null, vals);
    var sorted = vals.slice().sort(function (a, b) { return b - a; });
    var second = sorted[1] || 0;
    var mean = vals.reduce(function (a, b) { return a + b; }, 0) / n;
    var sd = Math.sqrt(vals.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / n);
    var top = ps.reduce(function (a, b) { return b.v > a.v ? b : a; });
    var matter = 100 - 100 / n;

    var d1 = clamp(max, 0, 100);
    var d2 = clamp(100 - (max - min), 0, 100);
    var d3 = clamp(sd * 2.2, 0, 100);
    var d4 = clamp((max - second) / matter * 100, 0, 100);

    var rows = lex
      ? ps.map(function (p) { return { k: p.n, v: p.v, hi: LEX.hi, mid: LEX.mid, lo: LEX.lo }; })
      : [
        { k: cfg.dims[0], v: d1, hi: "倾向很集中，别人容易猜到你是哪一类。", mid: "主倾向清楚，但还没到非它不可。", lo: "没有哪条特别强，你多半看场合。" },
        { k: cfg.dims[1], v: d2, hi: "几条线差不多平，换个人你可能表现得很不一样。", mid: "有一主一辅，剩下的是余量。", lo: "分量全压在一侧，其他只是陪衬。" },
        { k: cfg.dims[2], v: d3, hi: "高低差得远，你的反应很看对象。", mid: "有起伏，幅度还能控制。", lo: "各项贴得很近，状态比较稳。" },
        { k: cfg.dims[3], v: d4, hi: "第一名甩开第二名不少，这个结果比较像你。", mid: "第一名领先不多，还有一条在拉你。", lo: "前两名几乎一样高，两种状态你都有。" }
      ];

    var bars = rows.map(function (r) {
      var band = r.v >= 70 ? "hi" : (r.v >= 40 ? "mid" : "lo");
      return '<div class="dx-row"><div class="dx-k">' + esc(r.k) + '</div>' +
        '<div class="dx-t"><i style="width:' + r.v.toFixed(0) + '%"></i></div>' +
        '<div class="dx-v">' + Math.max(2, r.v).toFixed(0) + '</div></div>' +
        '<p class="dx-p">' + esc(r[band]) + '</p>';
    }).join("");

    var strong = lex ? (sd >= 26) : (d4 >= 60);

    var tip = strong
      ? ["按这个结果挑人就行，不用往中间凑。",
         "找个类型和你相反的人聊一次，最容易看出自己漏了什么。",
         "想想最近三次让你反应大的场景，看是不是同一个点。"]
      : ["当参考看，先不用对号入座。",
         "下次遇到类似的场面，试一次和平时不一样的反应。",
         "过阵子再测一次，分数会告诉你变没变。"];

    var li1, li2;
    if (lex) {
      li1 = "最重的是「" + esc(top.n) + "」，" +
        (top.v >= 70 ? "基本决定了你在这类关系里的反应。" : "但没压过其他几条。");
      li2 = "这几条同时起作用，只看一条会看偏。";
    } else {
      li1 = "最高的是「" + esc(top.n) + "」，" + (max >= 60 ? "基本就是你的默认反应。" : "但优势不大，你还有余地。");
      li2 = (d2 >= 60 ? "分数摊得比较平，同一个人在不同关系里可能是两副样子。" : "第二是「" + esc(ps.length > 1 ? ps[1].n : "") + "」，" + (d4 >= 55 ? "只是配角。" : "和你差得不多，两种都算你。"));
    }

    var html = '<div class="dx-h"><span>' + esc(cfg.title) + '</span><span class="dx-tag">' +
      (ID === "attachment" ? "ATTACHMENT" : ID === "patho" ? "STYLE" : ID === "lovei" ? "AFTER" : ID === "loveage" ? "AGE GAP" : ID === "dao" ? "DAO" : ID === "breakup" ? "BREAKUP" : "PERSONA") +
      '</span></div>' +
      '<p class="dx-note">' + esc(cfg.note) + '</p>' +
      '<div class="dx-bars">' + bars + '</div>' +
      '<div class="dx-read"><h4>另外三点</h4><ul>' +
      '<li>' + li1 + '</li>' +
      '<li>' + li2 + '</li>' +
      '<li>' + esc(cfg.tail) + '</li>' +
      '</ul></div>' +
      '<div class="dx-tips"><h4>日常怎么做</h4><ol>' +
      tip.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") +
      '</ol></div>';

    return box(html, cfg.dark ? "dark" : "light");
  }

  function style() {
    if (document.getElementById("dx-css")) return;
    var s = document.createElement("style");
    s.id = "dx-css";
    s.textContent =
      '.dx-card{--dxa:' + cfg.accent + ';--dxs:' + cfg.soft + ';margin:22px 0 0;padding:24px 22px 20px;border-radius:22px;' +
      'border:1px solid rgba(0,0,0,.07);background:#fff;color:#1d2027;font-size:14px;line-height:1.75}' +
      '.dx-card[data-theme="dark"]{border-color:rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#f2ece4}' +
      '.dx-h{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;letter-spacing:.16em;color:var(--dxa)}' +
      '.dx-tag{font-size:10px;letter-spacing:.2em;opacity:.7}' +
      '.dx-note{margin:8px 0 16px;font-size:12px;opacity:.62;line-height:1.7}' +
      '.dx-row{display:flex;align-items:center;gap:10px;margin-top:12px}' +
      '.dx-k{flex:none;width:76px;font-size:12.5px;font-weight:700;opacity:.85}' +
      '.dx-t{flex:1;height:9px;border-radius:99px;background:var(--dxs);overflow:hidden}' +
      '.dx-t i{display:block;height:100%;border-radius:99px;background:var(--dxa)}' +
      '.dx-v{flex:none;width:34px;text-align:right;font-size:12.5px;font-weight:800;font-variant-numeric:tabular-nums}' +
      '.dx-p{margin:5px 0 0 86px;font-size:12px;opacity:.6;line-height:1.65}' +
      '.dx-read,.dx-tips{margin-top:20px;padding-top:16px;border-top:1px dashed rgba(0,0,0,.1)}' +
      '.dx-card[data-theme="dark"] .dx-read,.dx-card[data-theme="dark"] .dx-tips{border-top-color:rgba(255,255,255,.14)}' +
      '.dx-read h4,.dx-tips h4{margin:0 0 8px;font-size:13px;font-weight:800;letter-spacing:.04em}' +
      '.dx-read ul,.dx-tips ol{margin:0;padding-left:18px}' +
      '.dx-read li,.dx-tips li{margin-bottom:7px;font-size:13px}' +
      '@media(max-width:430px){.dx-p{margin-left:0}.dx-k{width:70px}}';
    document.head.appendChild(s);
  }

  var lastKey = "";
  var CUR = null;

  function place(node, root) {
    var act = null, foot = null;
    for (var i = 0; i < ACT.length && !act; i++) {
      var el = root.querySelector(ACT[i]);
      if (el && el.parentNode) act = el;
    }
    for (var f = 0; f < FOOT.length && !foot; f++) {
      var e2 = root.querySelector(FOOT[f]);
      if (e2 && e2.parentNode) foot = e2;
    }
    var anchor = null;
    if (act && foot) anchor = (act.compareDocumentPosition(foot) & 4) ? act : foot;
    else anchor = act || foot;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(node, anchor);
    else root.appendChild(node);
  }

  function run() {
    var root = resultRoot();
    if (!root) return;

    var txt = root.innerText || "";
    if (CUR && CUR.innerText) txt = txt.replace(CUR.innerText, "");
    var ps = pairs(txt), mode = "score";
    if (ps.length < 2 && cfg.lex) { ps = lexScore(txt); mode = "lex"; }
    if (cfg.scale) ps = ps.map(function (p) { return { n: p.n, v: clamp(Math.round(p.v / cfg.scale * 100), 0, 100) }; });
    var key = ID + "|" + ps.map(function (p) { return p.n + p.v; }).join(",");

    if (CUR && CUR.parentNode && key === lastKey) return;
    if (!ps.length) return;

    var node = build(ps, mode);
    if (!node) return;
    if (CUR && CUR.parentNode) CUR.parentNode.removeChild(CUR);
    lastKey = key;
    CUR = node;
    style();
    place(node, root);
  }

  function boot() {
    var t = 0, iv = setInterval(function () { run(); if (++t > 40) clearInterval(iv); }, 400);
    try {
      new MutationObserver(function () { run(); }).observe(document.body, {
        subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style"]
      });
    } catch (e) { }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
