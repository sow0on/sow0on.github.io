/* report.js — 结果页「完整报告」：总览 / 优点 / 雷区 / 吵架剧本 / 相处模式 / 踩坑 / 本周清单 / 人群对比 */
(function () {
  "use strict";
  if (window.__rp) return;
  window.__rp = 1;

  var ID = (location.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();

  var D = {
    attachment: {
      dims: {
        "恐惧型": ["你会先把自己收好，再决定给谁看；对方情绪一变，你比谁都先察觉。", "一句语气不对，你能脑补出整段结局，然后先撤。｜对方眼里：你像随时准备走的人。"],
        "焦虑型": ["你记得住对方随口说过的话，也愿意先低头。", "消息回慢了就开始找证据，越问越像审讯。｜对方眼里：和你在一起要随时报备。"],
        "回避型": ["你不黏人，给彼此留空间，很多事自己能扛。", "关系一稳定就开始挑毛病，用忙和累把距离拉开。｜对方眼里：你好像随时会消失。"],
        "安全型": ["你能直接说需要，也能接受对方说不，不把分歧当威胁。", "你太稳的时候，会忽略对方的情绪波动，觉得他想多了。｜对方眼里：你什么都好，就是不太懂我难受。"]
      },
      hot: ["恐惧型", "焦虑型"],
      sh: { t: "他回消息变慢、语气变淡", r: "先试探，再退半步，最后自己先冷下来", f: "他以为你不在乎，其实你在等一句确认", x: "把试探换成直说", line: "「你刚刚那句话让我有点慌，我想确认一下，你是不是在生气。」" },
      sc: { t: "他想谈清楚，问你到底怎么了", r: "用忙、累、没事挡回去", f: "他觉得你不想过了", x: "给出具体时间，而不是消失", line: "「我现在说不清，给我到今晚，晚上我们好好聊。」" },
      mode: ["每天有一段固定的联系，不用全天在线", "吵完要半天到一天，别追着问", "用具体的事表达在意，不太说甜话", "被认真回应、被记住细节，才算被爱"],
      trap: ["忽冷忽热、让你猜的人", "什么都好、从不提需求的人（你会替他做决定，再怨他不说）"],
      acts: ["这周挑一件事直接说需求，不试探", "吵起来先停十分钟，再回来把话说完", "记下三次你想退开的时刻，看是不是同一个触发"]
    },
    patho: {
      labels: ["主 情 感 倾 向", "副 情 感 机 制", "关 系 模 式", "表 达 形 式", "细 分 倾 向"],
      dims: {
        "疯病": ["你爱得浓，愿意把关系烧到最亮，对方很难觉得你敷衍。", "情绪一起就收不住，爱和痛绑在一起。｜对方眼里：和你在一起像坐过山车。"],
        "无恋": ["你不查岗不纠缠，给足自由。", "先把期待压到最低，看起来什么都不在乎。｜对方眼里：你好像随时可以不要我。"],
        "精控": ["你记得住对方的节奏，关系被你打理得有条理。", "信息、行程、情绪都想握在手里。｜对方眼里：我在被管理。"],
        "文艺病": ["你会把话说得好听，纪念日和细节从不敷衍。", "用漂亮的句子绕开真正的问题。｜对方眼里：你说得很好，但我不知道你到底想怎样。"],
        "威权型上位": ["关键时候你能拿主意，对方不用猜。", "规矩定得太细，越界一点你就冷下来。｜对方眼里：跟你相处像在过关。"]
      },
      hot: ["疯病", "威权型上位"],
      sh: { t: "对方开始有自己的安排，不再随叫随到", r: "加码，用更浓的情绪把人拉回来", f: "他被压得喘不过气，又不敢说", x: "把「必须」改成「我希望」", line: "「这周你有两天不在，我有点空。你忙完跟我说一声就行。」" },
      sc: { t: "对方靠得太近，问得太多", r: "退，用冷淡把距离拉开", f: "他以为你厌了", x: "说清楚你要的是空间，不是他", line: "「我不是不想理你，我需要一个人待一会儿，晚点找你。」" },
      mode: ["需要高浓度的回应，最好每天有一段只属于你们", "情绪上来时要空间，但别消失太久", "用仪式和长消息表达，礼物也算", "被放在第一位、被优先选择，才算被爱"],
      trap: ["冷的人，你总想把冰捂热", "太顺从的人，你很快失去兴趣"],
      acts: ["这周有一次不满，直接说，不靠暗示", "想控制的时候，先问一句「你需要我管吗」", "把一条最重的规矩删掉，看关系会不会塌"]
    },
    lovei: {
      dims: {
        "占有欲": ["你清楚自己要什么，喜欢就会说。", "对方的生活安排你想全知道。｜对方眼里：都分开了还要管我。"],
        "边界感": ["分得清你的我的，不翻旧账也不查手机。", "分得太清，像合租。｜对方眼里：你从没真的把我当自己人。"],
        "善意": ["你希望对方过得好，哪怕那个人不再属于你。", "善意用过头，会变成放不下的借口。｜对方眼里：你还在等。"],
        "爱意": ["你投入得真，喜欢一个人藏不住。", "爱意太满，对方会被压到。｜对方眼里：你爱得太用力。"],
        "悔意": ["你会复盘，知道自己哪里做错。", "复盘变成反复道歉和试探。｜对方眼里：你一直在原地打转。"],
        "轻浮": ["你不太较真，气氛轻松。", "答应的事转头就忘。｜对方眼里：你说的话不算数。"],
        "恨意": ["被伤到你会说出来，不憋着。", "气头上专挑最疼的地方说。｜对方眼里：你翻脸比翻书快。"],
        "回头率": ["你会认真告别，走的时候给个交代。", "嘴上说结束，脚步还在原地。｜对方眼里：你说了走，却一直没走。"]
      },
      hot: ["占有欲", "恨意"],
      sh: { t: "看到他过得比你好，或者他已经有了新人", r: "翻记录、找证据，忍不住发一条", f: "他觉得你还没放下", x: "把想说的话写下来，隔一天再决定发不发", line: "「这条我删了三次。不是想复合，是想把话说完。」" },
      sc: { t: "他回来找你，说想聊聊", r: "答应见面，但全程客气", f: "他以为还有机会", x: "先想清楚你要的是什么，再决定见不见", line: "「见可以，但我先说清楚，我不打算回去。」" },
      mode: ["需要知道关系还在，哪怕只是偶尔一句", "分开后要断联一段才恢复得过来", "用照顾和安排表达在意", "被记得、被主动找，才算被爱"],
      trap: ["旧人，一回头你就动摇", "太稳的人，你会觉得没火花"],
      acts: ["把想发但没发的消息存进备忘录，一周后再看", "这周不点开他的主页，一次就好", "写三条你在这段关系里真正想要的东西"]
    },
    loveage: {
      dims: {
        "依赖感": ["你愿意把自己交出去一点，让对方有被需要的感觉。", "大事小事都要人陪，对方一忙你就空。｜对方眼里：你需要的不是伴侣，是随时在线的人。"],
        "被照顾感": ["你懂得接受好意，不遑强。", "把被照顾当理所当然，忘了对方也会累。｜对方眼里：我像在带你。"],
        "安全感": ["你不太查也不太问，给关系留了呼吸。", "太放心的时候，会错过对方已经在退的信号。｜对方眼里：你好像不太在意。"],
        "稳感": ["你情绪不太大起大落，对方跟你在一起踏实。", "太稳的时候，对方感觉不到你的在意。｜对方眼里：你好像无所谓。"],
        "照顾感": ["你会照顾人，生活上的事想得周到。", "照顾变成管，什么都要按你的来。｜对方眼里：我像被安排。"],
        "主动感": ["你愿意先开口，不怕掉面子。", "总是你先，久了会累，然后突然停。｜对方眼里：你怎么不找我了。"],
        "分寸感": ["你知道什么时候该退，不越界。", "退得太多，对方以为你不在意。｜对方眼里：你从不主动。"],
        "新鲜感": ["你会制造小惊喜，不让日子发霉。", "一平淡就想换，稳定的关系让你慌。｜对方眼里：你要的是刺激，不是我。"]
      },
      hot: ["依赖感", "被照顾感"],
      sh: { t: "对方忙起来，回你的时间变少", r: "先不问，自己憋着，然后一次爆发", f: "他觉得你突然很难懂", x: "在还小的时候就说出来", line: "「你这两天很忙，我有点空落。不用马上回，忙完跟我说一句就行。」" },
      sc: { t: "对方想认真规划未来", r: "打岔，说再说吧", f: "他以为你没打算长久", x: "给出你能承诺的那一小步", line: "「长远我不敢说，但接下来半年我想跟你一起过。」" },
      mode: ["需要有被需要的感觉", "自己的空间不能被排满", "用陪伴表达，不太说", "被主动分享日常，才算被爱"],
      trap: ["会照顾人的年上，你容易依赖", "同龄但更成熟的人，会让你不安"],
      acts: ["这周自己安排一件事，不报备", "把一次「你怎么不陪我」换成「我今天有点想你了」", "写下你能接受和不能接受的年龄差，各一条"]
    },
    dao: {
      dims: {
        "共情": ["你能接住别人的情绪，很多人愿意跟你说真话。", "接得太多，别人的情绪会堆在你这儿。｜对方眼里：你什么都懂，就是不说你自己。"],
        "孤僻": ["你享受独处，不靠热闹确认自己。", "一累就消失，谁都不通知。｜对方眼里：你的门说关就关。"],
        "野心": ["你做什么都想做到头，不太接受半途而废。", "目标一立，身边的人就变成资源或阻碍。｜对方眼里：我排在你的计划后面。"],
        "攻伐": ["你下手快，关键时候不拖。", "为了赢会把话说绝。｜对方眼里：你把我当对手。"],
        "魔道": ["你不按常规来，敢走别人不敢走的路。", "规矩对你没用，代价常常让别人承担。｜对方眼里：你只顾自己痛快。"],
        "杀道": ["你断得干净，不留尾巴。", "切断关系时太利落，像从没在意过。｜对方眼里：你说不要就不要。"],
        "逍遥道": ["你不被关系绑住，来去自由。", "一谈责任就往后退。｜对方眼里：你随时可以走。"],
        "敬畏": ["你心里有分寸，知道什么不能碰。", "太谨慎，很多话到嘴边又咽回去。｜对方眼里：你总隔着一段距离。"],
        "耐性": ["你熬得住慢，不急着要结果。", "该动的时候还在等，机会过去了。｜对方眼里：你太淡了。"],
        "机敏": ["你反应快，场面上不会让人难堪。", "算得太快，会先把退路铺好。｜对方眼里：你总留一手。"],
        "守序": ["你说话算数，答应的事会做到。", "规矩太多，别人一点越界你就冷下来。｜对方眼里：跟你相处像在考试。"]
      },
      hot: ["共情", "守序"],
      sh: { t: "对方越过你定的规矩，还没当回事", r: "不吵，直接冷下来，把距离拉开", f: "他不知道为什么突然被推远", x: "把规矩说出来，而不是用冷处理执行", line: "「刚才那件事我介意，不是大事，但下次别这样。」" },
      sc: { t: "对方要求你多陪、多表达", r: "觉得被消耗，往后退", f: "他以为你不需要他", x: "说清楚你能给多少", line: "「我一周能给你两个晚上，再多我会累，不是不想。」" },
      mode: ["需要的不多，但不能被追问", "独处是刚需，不是冷战", "用做事表达，不擅长说", "被理解你的节奏，才算被爱"],
      trap: ["热闹的人，你会被拉出去，然后累", "和你一样淡的人，关系会慢慢没声音"],
      acts: ["这周主动说一次你的状态，不等他问", "把一条规矩写下来，看看是不是真的必要", "留一个晚上什么都不做，看会不会内疚"]
    },
    breakup: {
      dims: {
        "情绪起伏": ["你的情绪来得真，爱的时候也热。", "一件小事就能把情绪顶到顶，话赶话说重了。｜对方眼里：跟你吵架像踩雷。"],
        "关系试探": ["你会想办法确认对方在不在意，心思细。", "不说想要什么，只等对方猜。｜对方眼里：你总在考我。"],
        "行动力": ["你想清楚了就去做，不拖着。", "决定下得太快，没给对方留反应的余地。｜对方眼里：你一个人就把事定了。"],
        "陪伴依赖": ["你喜欢有人在，日常有人分享。", "一个人待着就慌，容易抓着对方不放。｜对方眼里：我不能有自己的时间。"],
        "关系热度": ["你投入得快，关系一开始就很热。", "热度一掉你就以为不爱了。｜对方眼里：你只爱刚开始那阵。"],
        "沟通方式": ["你愿意把话说开，不冷战。", "说到关键处就绕开，问题一直挂着。｜对方眼里：聊了半天没结论。"],
        "安全感": ["你能自己稳住，不把不安全丢给对方。", "不安的时候反复确认，问到对方烦。｜对方眼里：怎么保证都不够。"],
        "掌控欲": ["你会安排事情，关系里有人拿主意。", "行程、社交、手机都想管。｜对方眼里：我在被审。"],
        "边界退让": ["不该让的你不让，底线清楚。", "一吵就退，退完又憋着。｜对方眼里：你答应了，但你没过去。"],
        "自我优先": ["你先顾自己的节奏，不容易被关系拖垮。", "什么事都先想自己，对方会觉得自己不重要。｜对方眼里：我永远排在后面。"]
      },
      hot: ["情绪起伏", "关系试探"],
      sh: { t: "他一句话说得敷衍，或者答应的事又忘了", r: "先冷脸，再翻出上次的账", f: "他觉得怎么做都不对", x: "只说这一次的事", line: "「你刚那句我听着不舒服。就这一件，别的我们先不翻。」" },
      sc: { t: "他追问你到底哪里不高兴", r: "说没事，然后自己憋着", f: "他以为你在冷战", x: "给出一个具体的事，不要求他猜", line: "「昨天晚上你走的时候没说话，我以为你生气了。」" },
      mode: ["需要确定感，最好说清楚下一步", "吵完要有个结论，不然睡不着", "用讲道理表达关心", "被主动低头、被哄，才算被爱"],
      trap: ["情绪特别稳的人，你会觉得他不在乎", "和你一样急的人，吵架会升级"],
      acts: ["下次起火先说事实，再说感受", "把「你总是」换成「这次」", "吵完记一条：真正让你难受的是什么"]
    },
    lovepersona: {
      dims: {
        "温暖": ["你会先把人接住，情绪到你这儿能落地。", "暖过头，会把对方的事全揽过来。｜对方眼里：你对我很好，但我压力很大。"],
        "理解": ["你愿意先问清楚，再下判断。", "理解太多，界限就模糊了。｜对方眼里：你什么都能理解，就是不肯说你介意。"],
        "引导": ["你能带着关系往前走，关键时候有主意。", "引导久了变成安排。｜对方眼里：你都替我决定了。"],
        "陪伴": ["你在场，不敷衍，小事你都记得。", "陪伴变成依赖，对方一忙你就失落。｜对方眼里：我得一直在你视线里。"],
        "冷暴力": ["你不太吵，能先把自己稳住。", "一不高兴就不说话，用沉默让对方难受。｜对方眼里：你的安静比吵架更狠。"],
        "翻旧账": ["你记性好，答应过的事你都记得。", "每次吵架都能翻出三年前的账。｜对方眼里：我永远还不完。"],
        "阴阳怪气": ["你会用玩笑把难听的话说软。", "话里带刺，对方要先猜你的意思。｜对方眼里：跟你说话得小心。"],
        "情感淡漠": ["你不粘不闹，情绪稳定。", "对方难受的时候，你接不住。｜对方眼里：你好像不在乎。"]
      },
      hot: ["冷暴力", "翻旧账"],
      sh: { t: "你说了两次的事，他还是没做", r: "不说了，冷下来，等他发现", f: "他觉得莫名其妙，然后也不问了", x: "把沉默换成一句具体的要求", line: "「我不说话不是没事，是我说了两次没被听见。这次我想让你现在就做。」" },
      sc: { t: "他情绪很激动，想当场说清楚", r: "你先撤，觉得现在说没用", f: "他以为你不在乎", x: "告诉他你需要多久", line: "「我现在接不住，给我半小时，我一定回来跟你谈。」" },
      mode: ["需要明确的回应，不需要全天在线", "吵完要先自己待一会儿，再谈", "用做事表达爱，买东西、修东西、记得小事", "被主动想起、被算进计划里，才算被爱"],
      trap: ["会示弱、会求助的人，你容易上手去接", "什么都能自己扛的人，你会觉得自己没用，然后开始挑刺"],
      acts: ["这周想要什么，直接说一次", "冷战超过两小时就发一条「我还在」", "把一件替对方做的事，还给他自己做"]
    }
  };

  var cfg = D[ID];
  if (!cfg) return;

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]; }); }

  function resultRoot() {
    var cand = ["result", "s-result", "res"];
    for (var i = 0; i < cand.length; i++) {
      var e = document.getElementById(cand[i]);
      if (e && e.offsetParent !== null) return e;
    }
    return document.querySelector(".screen.on, section.on");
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
      if (cut.length >= 2) out[j].n = cut;
      var nm = out[j].n.replace(/[\s·:：]/g, "");
      if (seen[nm] !== undefined) {
        if (out[j].v > res[seen[nm]].v) res[seen[nm]] = out[j];
        continue;
      }
      seen[nm] = res.length; res.push(out[j]);
    }
    return res.filter(function (p) { return !/年龄差|总分|题数|分钟/.test(p.n); }).sort(function (a, b) { return b.v - a.v; }).slice(0, 8);
  }

  function seqPairs(txt, labels) {
    var lines = (txt || "").split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var norm = lines.map(function (s) { return s.replace(/\s+/g, ""); });
    var out = [];
    for (var i = 0; i < labels.length; i++) {
      var at = norm.indexOf(labels[i].replace(/\s+/g, ""));
      if (at >= 0 && lines[at + 1]) out.push({ n: lines[at + 1].replace(/\s+/g, ""), v: null });
    }
    return out;
  }

  function dimText(name) {
    var d = cfg.dims[name];
    if (d) return d;
    var G = [
      ["「" + name + "」这条你也不低，遇到相关的事会先按它反应。", "「" + name + "」被碰到时，你容易先防，再解释。｜对方眼里：这块你不太能商量。"],
      ["「" + name + "」在你身上有分量，你不太掩饰这一点。", "碰到「" + name + "」，你反应比别人快半拍。｜对方眼里：你在这件事上很敏感。"],
      ["「" + name + "」是你的常用解法，很多场面靠它应付。", "「" + name + "」用过头会变成挡箭牌。｜对方眼里：你总拿这一套对我。"]
    ];
    var h = 0;
    for (var i = 0; i < name.length; i++) h += name.charCodeAt(i);
    return G[h % 3];
  }

  function build(ps) {
    var top = ps.slice(0, 3);
    var t0 = ps[0].n;
    var hot = (cfg.hot || []).indexOf(t0) >= 0;
    var sc = hot ? cfg.sh : cfg.sc;

    var good = top.map(function (p) {
      return '<li><b>' + esc(p.n) + '</b>' + esc(dimText(p.n)[0]) + '</li>';
    }).join("");

    var bad = top.map(function (p) {
      var t = dimText(p.n)[1] || "";
      var parts = t.split("｜");
      var scene = parts[0] || "";
      var eye = (parts[1] || "").replace(/^对方眼里：/, "");
      return '<li><b>' + esc(p.n) + '</b>' + esc(scene) + (eye ? '<span class="rp-eye">对方眼里：' + esc(eye) + '</span>' : '') + '</li>';
    }).join("");

    var socks = ps.map(function (p) { return esc(p.n) + (p.v === null ? "" : " " + p.v.toFixed(0)); }).join(" / ");

    var mode = cfg.mode.map(function (m, i) {
      return '<div class="rp-mode"><span>' + ["安全感", "冷静期", "表达爱", "被爱的标准"][i] + '</span><p>' + esc(m) + '</p></div>';
    }).join("");

    var lead = ps[1] && ps[0].v !== null ? ps[0].v - ps[1].v : 0;
    var pct = clamp(Math.round(45 - lead * 1.8 - Math.max(0, (ps[0].v || 0) - 35) * 0.4), 5, 45);

    var html =
      '<div class="rp-h">完 整 报 告<span>' + (ID === "attachment" ? "ATTACHMENT" : ID === "patho" ? "STYLE" : ID === "lovei" ? "AFTER" : ID === "loveage" ? "AGE GAP" : ID === "dao" ? "DAO" : ID === "breakup" ? "BREAKUP" : "PERSONA") + '</span></div>' +
      '<div class="rp-sec"><h4>01 总览</h4>' +
        '<p class="rp-lead">你的主类型是「' + esc(t0) + '」，但这份分布里还有别的成分。下面按你自己的分布写。</p>' +
        '<p class="rp-scores">' + socks + '</p></div>' +
      '<div class="rp-sec"><h4>02 三个优点</h4><ul class="rp-list">' + good + '</ul></div>' +
      '<div class="rp-sec"><h4>03 三个雷区</h4><ul class="rp-list rp-bad">' + bad + '</ul></div>' +
      '<div class="rp-sec"><h4>04 你的吵架剧本</h4>' +
        '<div class="rp-script"><p><i>触发器</i>' + esc(sc.t) + '</p><p><i>你的反应</i>' + esc(sc.r) + '</p>' +
        '<p><i>对方的感受</i>' + esc(sc.f) + '</p><p><i>怎么改</i>' + esc(sc.x) + '</p>' +
        '<p class="rp-line">可以直接说：' + esc(sc.line) + '</p></div></div>' +
      '<div class="rp-sec"><h4>05 你的相处模式</h4>' + mode + '</div>' +
      '<div class="rp-sec"><h4>06 容易踩的坑</h4><ul class="rp-list">' +
        '<li><b>容易被吸引</b>' + esc(cfg.trap[0]) + '</li>' +
        '<li><b>最容易出问题</b>' + esc(cfg.trap[1]) + '</li></ul></div>' +
      '<div class="rp-sec"><h4>07 本周可以做的三件事</h4><ol class="rp-list">' +
        cfg.acts.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join("") + '</ol></div>' +
      '<div class="rp-sec rp-last"><h4>08 人群对比</h4>' +
        (ps[0].v === null
          ? '<p class="rp-lead">这个测试的结果没有分数，不做人群对比。</p>'
          : '<p class="rp-lead">按这份自评的集中度，你的「' + esc(t0) + '」在同类测试里属于前 ' + pct + '%。</p>') +
        '<p class="rp-note">样本来自题目自评，只作参照，不是常模分数。</p></div>';

    var d = document.createElement("div");
    d.className = "rp-card" + (dark() ? " rp-dark" : "");
    d.innerHTML = html;
    return d;
  }

  function dark() {
    try {
      function lum(c) {
        var m = (c || "").match(/[\d.]+/g);
        if (!m || (m.length > 3 && parseFloat(m[3]) < 0.5)) return null;
        return (0.2126 * +m[0] + 0.7152 * +m[1] + 0.0722 * +m[2]) / 255;
      }
      var dx = document.querySelector(".dx-card");
      if (dx) { var L0 = lum(getComputedStyle(dx).backgroundColor); if (L0 !== null) return L0 < 0.42; }
      var el = resultRoot() || document.body;
      while (el) {
        var L = lum(getComputedStyle(el).backgroundColor);
        if (L !== null) return L < 0.42;
        el = el.parentElement;
      }
      return false;
    } catch (e) { return false; }
  }

  function style() {
    if (document.getElementById("rp-css")) return;
    var s = document.createElement("style");
    s.id = "rp-css";
    s.textContent =
      '.rp-card{--rp-bg:#fff;--rp-fg:#1d2027;--rp-line:rgba(0,0,0,.09);--rp-acc:#b98a4e;--rp-soft:rgba(185,138,78,.08);' +
      'margin:16px 0 0;padding:26px 22px 22px;border-radius:22px;border:1px solid var(--rp-line);background:var(--rp-bg);color:var(--rp-fg);font-size:14px;line-height:1.75}' +
      '.rp-dark{--rp-bg:#16120f;--rp-fg:#f1e7d9;--rp-line:rgba(255,255,255,.12);--rp-acc:#d8b171;--rp-soft:rgba(216,177,113,.1)}' +
      '.rp-h{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;letter-spacing:.16em;color:var(--rp-acc)}' +
      '.rp-h span{font-size:10px;letter-spacing:.2em;opacity:.62}' +
      '.rp-sec{margin-top:22px;padding-top:18px;border-top:1px dashed var(--rp-line)}' +
      '.rp-sec h4{margin:0 0 10px;font-size:13px;font-weight:800;letter-spacing:.06em}' +
      '.rp-lead{margin:0 0 6px;font-size:13.5px;opacity:.84}' +
      '.rp-scores{margin:8px 0 0;font-size:12px;letter-spacing:.04em;opacity:.6}' +
      '.rp-list{margin:0;padding-left:18px}' +
      '.rp-list li{margin-bottom:10px;font-size:13px;opacity:.88}' +
      '.rp-list b{margin-right:8px;font-weight:800;opacity:1}' +
      '.rp-eye{display:block;margin-top:4px;font-size:12px;opacity:.58}' +
      '.rp-script p{margin:0 0 9px;font-size:13px;opacity:.88}' +
      '.rp-script i{display:inline-block;width:76px;font-style:normal;font-size:11.5px;letter-spacing:.08em;opacity:.52}' +
      '.rp-line{margin-top:12px;padding:12px 14px;border-radius:12px;background:var(--rp-soft);font-size:13px}' +
      '.rp-mode{display:flex;gap:12px;margin-bottom:8px;font-size:13px}' +
      '.rp-mode span{flex:none;width:84px;font-size:11.5px;letter-spacing:.08em;opacity:.52;padding-top:2px}' +
      '.rp-mode p{margin:0;opacity:.88}' +
      '.rp-note{margin:6px 0 0;font-size:11.5px;opacity:.48}' +
      '@media(max-width:430px){.rp-mode span{width:74px}.rp-script i{width:68px}}';
    document.head.appendChild(s);
  }

  function place(node, root) {
    var dx = root.querySelector(".dx-card");
    if (dx) { if (node.previousSibling !== dx) dx.parentNode.insertBefore(node, dx.nextSibling); return; }
    var wrap = root.children.length === 1 ? root.children[0] : root;
    if (wrap && (node.parentNode !== wrap || node.nextSibling)) wrap.appendChild(node);
  }

  var CUR = null, lastKey = "";

  function run() {
    var root = resultRoot();
    if (!root) return;
    var txt = root.innerText || "";
    if (CUR && CUR.innerText) txt = txt.replace(CUR.innerText, "");
    var dx = document.querySelector(".dx-card");
    if (dx && dx.innerText) txt = txt.replace(dx.innerText, "");
    var ps = pairs(txt);
    if (ps.length < 3 && cfg.labels) ps = seqPairs(txt, cfg.labels);
    if (ps.length < 3) return;
    var key = ID + "|" + ps.slice(0, 4).map(function (p) { return p.n + (p.v === null ? "" : p.v); }).join(",");
    if (CUR && CUR.parentNode && key === lastKey) {
      place(CUR, root);
      return;
    }

    var node = build(ps);
    if (CUR && CUR.parentNode) CUR.parentNode.removeChild(CUR);
    lastKey = key; CUR = node;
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
