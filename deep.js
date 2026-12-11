/* deep.js — 结果页「深读」扩展模块（由 tools/apply_deep.py 注入到各测试页） v5 */
(function () {
  "use strict";
  if (window.__dx) return;
  window.__dx = 1;

  var ID = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();

  var CFG = {
    attachment: {
      dark: true, accent: "#d8b171", soft: "rgba(216,177,113,.16)",
      title: "深 读 · 四 个 新 维 度",
      dims: ["峰值强度", "均衡程度", "摇摆幅度", "领跑幅度"],
      note: "这四个指数不是新测一遍，是从你这份分布里换算出来的形状。",
      tail: "分布越集中，说明你的模式越固定；越均衡，说明你在不同关系里会换一副样子。"
    },
    patho: {
      dark: true, accent: "#d0453a", soft: "rgba(208,69,58,.14)",
      title: "深 读 · 四 个 新 维 度",
      dims: ["峰值强度", "混搭程度", "情绪摆幅", "领跑幅度"],
      note: "这几个指数由你结果里的线索密度换算，不改变原来的风格判定。",
      tail: "纯度高的风格更像「一眼认得出」，混搭型的人在不同人面前会切风格。",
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
      title: "深 读 · 四 个 新 维 度",
      dims: ["峰值强度", "混合程度", "情绪摆幅", "领跑幅度"],
      note: "这四个指数由你的系人格分布换算。",
      tail: "纯度越高，你在分手后的反应越像同一个剧本；混搭的人则要看是谁先走的。"
    },
    loveage: {
      dark: false, accent: "#ee4a6b", soft: "#fdeceb",
      title: "深 读 · 四 个 新 维 度",
      dims: ["峰值强度", "分布均衡", "摆动幅度", "领跑幅度"],
      note: "这四个指数由你的年龄差分布换算。",
      tail: "倾向强度高的人对年龄差有明确偏好；弹性大的人，差几岁都能处。"
    },
    dao: {
      dark: false, accent: "#9c3b2c", soft: "#f2e8d8",
      title: "深 读 · 四 个 新 维 度",
      dims: ["峰值强度", "兼修程度", "心性摆幅", "领跑幅度"],
      note: "这四个指数由你的道途分布换算。",
      tail: "道途纯的人一条路走到黑；兼修的人身上有几条道在同时作用。"
    },
    breakup: {
      dark: false, accent: "#e8456b", soft: "#eef3fb",
      title: "深 读 · 四 个 新 维 度",
      dims: ["峰值强度", "多因分散", "反复程度", "领跑幅度"],
      note: "这四个指数由你的十维分布换算。",
      tail: "主因集中的人分手理由通常一句话能说完；分散的人往往说不清是哪一步坏的。"
    },
    lovepersona: {
      dark: false, accent: "#d2506f", soft: "#fdf0f4",
      title: "深 读 · 四 个 新 维 度",
      dims: ["峰值强度", "双面均衡", "波动幅度", "领跑幅度"],
      note: "这四个指数由滋养侧与消耗侧的分布换算。",
      tail: "偏侧强的人「给」和「耗」有一边特别突出；均衡的人两面都在中等偏上。"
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
    hi: "很突出，几乎是你在关系里的主旋律。",
    mid: "中等偏上，平时不一定外露，被触发时才明显。",
    lo: "不占主导，更多是偶尔出现的余量。"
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
        { k: cfg.dims[0], v: d1, hi: "你很集中，一眼能认出你是哪一类，别人也容易预判你。", mid: "主倾向明显，但没到单选题的程度。", lo: "没有哪一类特别强，你是被情境推着走的。" },
        { k: cfg.dims[1], v: d2, hi: "几条线拉得差不多平，换个对象你可能就是另一种样子。", mid: "有一主一辅，剩下的是余量。", lo: "几乎全压在一侧，其他选项只是陪跑。" },
        { k: cfg.dims[2], v: d3, hi: "高低落差大，说明你的反应很看对象，也很看当下。", mid: "有起伏，但幅度在可控范围。", lo: "各项贴得很近，稳定性高。" },
        { k: cfg.dims[3], v: d4, hi: "第一名领先很多，这类结果最容易被你自己认可。", mid: "第一名领先有限，说明还有另一面在拉扯你。", lo: "前两名几乎并列，你身上同时住着两种人。" }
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
      ? ["把这份结果当结论用，别只当参考——你的方向很明确，不用硬往中间靠。",
         "找一个和你完全相反类型的人聊一次，你会很快看到自己的盲区在哪。",
         "记下最近三次让你有反应的情境，看看是不是同一种触发。"]
      : ["你的结果是被几条线同时拉着的，先别急着选一边，给「另一面」也留个位置。",
         "下次遇到同类情境，先试一次和你习惯相反的反应，再判断哪种更舒服。",
         "把这次结果截图存着，三个月后再测一次，看这个点往哪边挪。"];

    var li1, li2;
    if (lex) {
      li1 = "你身上浓度最高的一条是「" + esc(top.n) + "」，" +
        (top.v >= 70 ? "它几乎决定了你在这段关系里的默认姿态。" : "它没有压倒其他线索，所以你常常是几种状态轮着来。");
      li2 = "这几条线是同时成立的，不是四选一——它们合起来才构成你完整的风格，单看任何一条都会看偏。";
    } else {
      li1 = "你的最高一项是「" + esc(top.n) + "」，" + (max >= 60 ? "这条线已经稳定到可以被当成你的默认反应。" : "但它没有压倒性地强，说明你还有回旋的余地。");
      li2 = (d2 >= 60 ? "分布相当平均，这意味着换一个人、换一段关系，你可能会表现得很不一样——不是不一致，是你对环境敏感。" : "第二位是「" + esc(ps.length > 1 ? ps[1].n : "") + "」，" + (d4 >= 55 ? "它在你身上只是配角，别把它当成另一半自己。" : "它和你只差一点点，你身上同时住着两种人。"));
    }

    var html = '<div class="dx-h"><span>' + esc(cfg.title) + '</span><span class="dx-tag">' +
      (ID === "attachment" ? "ATTACHMENT" : ID === "patho" ? "STYLE" : ID === "lovei" ? "AFTER" : ID === "loveage" ? "AGE GAP" : ID === "dao" ? "DAO" : ID === "breakup" ? "BREAKUP" : "PERSONA") +
      '</span></div>' +
      '<p class="dx-note">' + esc(cfg.note) + '</p>' +
      '<div class="dx-bars">' + bars + '</div>' +
      '<div class="dx-read"><h4>这页没说完的三件事</h4><ul>' +
      '<li>' + li1 + '</li>' +
      '<li>' + li2 + '</li>' +
      '<li>' + esc(cfg.tail) + '</li>' +
      '</ul></div>' +
      '<div class="dx-tips"><h4>接下来可以试的三件小事</h4><ol>' +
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
