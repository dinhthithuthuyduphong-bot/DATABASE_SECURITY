/* Engine trắc nghiệm dùng chung: trang luyện tập từng chương và trang đề thi thử 50 câu. */
(function () {
  "use strict";
  var LETTERS = ["A", "B", "C", "D", "E", "F"];
  var ORDER = ["ch1", "ch3", "ch2", "ca", "ac", "bc", "bio", "he", "dfl", "dw", "dp", "smc", "ifc"];
  var SECTION = { ch1: "ch1", ch2: "ch2", ch3: "ch3", ac: "ac", bio: "bio", ca: "ca", ifc: "ifc", dfl: "dfl", dp: "dp", he: "he", bc: "bc", dw: "dw", smc: "smc" };
  /* Cấu trúc đề chính thức cô công bố: [nhãn, các ngân hàng dùng, số câu]. */
  var BLUEPRINT = [
    ["1. Introduction", ["ch1"], 8], ["2. Cryptography", ["ch3"], 6],
    ["3. Identification & Authentication (gồm Continuous Auth)", ["ch2", "ca"], 4], ["4. DAC-MAC", ["ac"], 3],
    ["5. Blockchain", ["bc"], 2], ["6. Biometric Template Protection", ["bio"], 5],
    ["7. Homomorphic Encryption", ["he"], 5], ["8. Federated Learning", ["dfl"], 3],
    ["9. Security in Data Warehouse", ["dw"], 2], ["10. Differential Privacy", ["dp"], 7],
    ["11. Secure Multiparty Computation", ["smc"], 1], ["12. Information Flow Control", ["ifc"], 4]
  ];
  function store(key, val) { try { if (val === undefined) return JSON.parse(localStorage.getItem(key) || "null"); localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; } }

  /* ---------- Tiện ích ngẫu nhiên & định dạng số ---------- */
  var R = {
    rand: Math.random,
    pick: function (arr) { return arr[Math.floor(Math.random() * arr.length)]; },
    shuffle: function (arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    },
    pickN: function (arr, n) { return R.shuffle(arr).slice(0, n); },
    fmt: function (x) {
      if (!isFinite(x)) return "∞";
      var s = (Math.round(x * 1000) / 1000).toString();
      return s.replace(".", ",");
    },
    pct: function (x) { return (Math.round(x * 1000) / 10).toString().replace(".", ",") + "%"; },
    modpow: function (b, e, m) { var r = 1; b = b % m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e >>= 1; } return r; },
    /* Ghép đáp án đúng với các phương án nhiễu, loại trùng, đủ 4 phương án; trả {o, a}. */
    uniqueOpts: function (ans, distractors) {
      var seen = {}; var list = [ans]; seen[ans] = 1;
      distractors.forEach(function (d) { if (list.length < 4 && !seen[d]) { seen[d] = 1; list.push(d); } });
      var k = 2;
      while (list.length < 4) { var f = ans + " (×" + k + ")"; if (!seen[f]) { seen[f] = 1; list.push(f); } k++; }
      return { o: list, a: 0 };
    }
  };

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); });
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* Chuẩn hóa một câu: thêm topic, trộn phương án (trừ khi fx), ghi lại vị trí đáp án đúng. */
  function prepare(q, topic) {
    var idx = q.o.map(function (_, i) { return i; });
    if (!q.fx) idx = R.shuffle(idx);
    return { src: q, topic: topic, q: q.q, o: idx.map(function (i) { return q.o[i]; }), a: idx.indexOf(q.a), e: q.e, h: !!q.h, c: !!q.c };
  }

  function generated(topic) {
    var B = BANK[topic]; if (!B.gen) return [];
    var out = [];
    B.gen.forEach(function (g) { try { out.push(g(R)); } catch (err) { /* bỏ qua bộ sinh lỗi */ } });
    return out;
  }

  /* ---------- Hiển thị một câu ---------- */
  function renderQuestion(item, no, opts) {
    var box = el("article", { "class": "question", id: "q" + no });
    var top = el("div", { "class": "qtop" });
    top.appendChild(el("span", { "class": "qno" }, "Câu " + no + "."));
    var tags = el("span", { "class": "qtags" });
    if (opts.showTopic) tags.appendChild(el("span", { "class": "lvl topic" }, BANK[item.topic].short));
    if (opts.showLevel && item.h) tags.appendChild(el("span", { "class": "lvl hard" }, "Khó"));
    if (opts.showLevel && item.c) tags.appendChild(el("span", { "class": "lvl calc" }, "Tính toán"));
    top.appendChild(tags);
    box.appendChild(top);
    box.appendChild(el("div", { "class": "qtext" }, item.q));
    var list = el("div", { "class": "opts", role: "radiogroup" });
    item.o.forEach(function (text, i) {
      var id = "q" + no + "o" + i;
      var lab = el("label", { "class": "opt", "for": id });
      var inp = el("input", { type: "radio", name: "q" + no, id: id, value: String(i) });
      inp.addEventListener("change", function () { if (opts.onAnswer) opts.onAnswer(no); });
      lab.appendChild(inp);
      lab.appendChild(el("span", { "class": "letter" }, LETTERS[i] + "."));
      lab.appendChild(el("span", null, text));
      list.appendChild(lab);
    });
    box.appendChild(list);
    item._box = box; item._no = no;
    return box;
  }

  function chosen(item) {
    var c = item._box.querySelector("input:checked");
    return c ? Number(c.value) : -1;
  }

  function gradeOne(item, revealTags) {
    var pick = chosen(item), ok = pick === item.a;
    item._box.classList.add("locked");
    item._box.querySelectorAll("input").forEach(function (i) { i.disabled = true; });
    var labels = item._box.querySelectorAll(".opt");
    labels[item.a].classList.add("correct");
    if (pick >= 0 && !ok) labels[pick].classList.add("wrong");
    if (revealTags) {
      var tags = item._box.querySelector(".qtags");
      if (!tags.children.length) {
        tags.appendChild(el("span", { "class": "lvl topic" }, BANK[item.topic].short));
        if (item.h) tags.appendChild(el("span", { "class": "lvl hard" }, "Khó"));
        if (item.c) tags.appendChild(el("span", { "class": "lvl calc" }, "Tính toán"));
      }
    }
    var verdict = pick < 0 ? '<span class="verdict no">Chưa trả lời.</span>' : ok ? '<span class="verdict ok">Đúng.</span>' : '<span class="verdict no">Sai — bạn chọn ' + LETTERS[pick] + '.</span>';
    var sol = el("div", { "class": "sol" }, "<div>" + verdict + " Đáp án đúng: <b>" + LETTERS[item.a] + "</b>.</div><div><b>Lời giải:</b> " + item.e + "</div>");
    item._box.appendChild(sol);
    return { ok: ok, answered: pick >= 0 };
  }

  function scoreBox(results, items, title) {
    var right = results.filter(function (r) { return r.ok; }).length;
    var total = items.length;
    var box = el("section", { "class": "scorebox", id: "score" });
    box.appendChild(el("div", { "class": "eyebrow" }, title || "Kết quả"));
    box.appendChild(el("div", { "class": "big" }, right + " / " + total + ' <span style="font-size:1.1rem;color:var(--muted)">· điểm ' + (Math.round(right / total * 100) / 10).toString().replace(".", ",") + " / 10</span>"));
    var by = {}, keys = [];
    items.forEach(function (it, i) { var k = it.grp || BANK[it.topic].short; if (!by[k]) { by[k] = [0, 0]; keys.push(k); } by[k][1]++; if (results[i].ok) by[k][0]++; });
    if (items[0] && items[0].grp) keys = BLUEPRINT.map(function (r) { return r[0]; }).filter(function (k) { return by[k]; });
    if (keys.length > 1) {
      var bd = el("div", { "class": "breakdown" });
      keys.forEach(function (k) { bd.appendChild(el("div", { "class": by[k][0] < by[k][1] ? "weak" : "" }, "<span>" + k + '</span><b class="num">' + by[k][0] + "/" + by[k][1] + "</b>")); });
      box.appendChild(bd);
    }
    var hard = items.map(function (it, i) { return it.h ? results[i].ok : null; }).filter(function (x) { return x !== null; });
    if (hard.length) box.appendChild(el("p", { "class": "num" }, "Câu khó: đúng " + hard.filter(Boolean).length + "/" + hard.length + ". Kéo xuống để xem lời giải chi tiết từng câu."));
    else box.appendChild(el("p", null, "Kéo xuống để xem lời giải chi tiết từng câu."));
    return box;
  }

  /* ---------- Trang luyện tập theo chương ---------- */
  function renderTopic(topic, root, only) {
    var B = BANK[topic];
    document.title = B.short + " · Trắc nghiệm";
    root.innerHTML = "";
    var head = el("header", { "class": "qhead" });
    head.appendChild(el("div", { "class": "eyebrow" }, only ? "Luyện lại các câu làm sai" : "Ngân hàng câu hỏi đầy đủ của phần này"));
    head.appendChild(el("h1", null, B.title));
    if (B.noSlide) head.appendChild(el("div", { "class": "note" }, "<strong>Lưu ý nguồn</strong><p>Repo chưa có slide cho phần này; câu hỏi viết từ kiến thức chuẩn về chủ đề. Nếu có slide, hãy tải lên để cập nhật cho sát đề.</p>"));
    var best = store("ds-best-" + topic);
    if (best && !only) head.appendChild(el("p", { "class": "num", style: "color:var(--muted)" }, "Kết quả tốt nhất lần trước: " + best.r + "/" + best.t + "."));
    var statusLine = el("div", { "class": "statusbar" });
    head.appendChild(statusLine);
    head.appendChild(el("p", { "class": "lead" }, "Làm hết phần trắc nghiệm rồi bấm <b>OK – Nộp bài</b> để hiện đáp án và lời giải chi tiết. Phần tự luận: viết bài vào ô trống, bấm <b>OK</b> dưới mỗi câu để xem lời giải mẫu. Bấm <b>Làm đề mới</b> để trộn lại phương án" + (B.gen ? " và sinh câu tính toán với số liệu mới." : ".")));
    head.appendChild(el("div", { "class": "cta-row" }, '<a class="btn" href="../index.html#' + SECTION[topic] + '">← Ôn lý thuyết chương này</a><a class="btn" href="../de-thi-thu.html">Làm đề thi thử 50 câu</a>'));
    root.appendChild(head);

    var scoreSlot = el("div"); root.appendChild(scoreSlot);

    var items = (only || B.mcq).map(function (q) { return prepare(q, topic); });
    if (!only) generated(topic).forEach(function (q) { items.push(prepare(q, topic)); });
    var answered = {};
    function updateStatus() {
      statusLine.innerHTML = '<span class="num">' + items.length + " câu trắc nghiệm</span>·<span>" + B.essay.length + " câu tự luận</span>·<span class=\"num\">Đã làm " + Object.keys(answered).length + "/" + items.length + "</span>";
    }
    updateStatus();

    var mcqSec = el("section", { "class": "page", style: "padding:0;max-width:none" });
    mcqSec.appendChild(el("h2", null, "Phần I · Trắc nghiệm"));
    items.forEach(function (it, i) { mcqSec.appendChild(renderQuestion(it, i + 1, { showLevel: true, onAnswer: function (n) { answered[n] = 1; updateStatus(); } })); });
    root.appendChild(mcqSec);

    var essaySec = el("section", { "class": "page", style: "padding:0;max-width:none" });
    essaySec.appendChild(el("h2", null, "Phần II · Tự luận / bài tập"));
    var revealers = [];
    if (only) essaySec.hidden = true;
    (only ? [] : B.essay).forEach(function (es, i) {
      var box = el("article", { "class": "question essay" });
      box.appendChild(el("div", { "class": "qtop" }, '<span class="qno">Bài ' + (i + 1) + '.</span><span class="qtext">' + es.q + "</span>"));
      var ta = el("textarea", { id: "essay-" + topic + "-" + i, placeholder: "Viết bài làm của bạn ở đây…", "aria-label": "Bài làm câu tự luận " + (i + 1) });
      box.appendChild(ta);
      var btn = el("button", { "class": "btn", type: "button" }, "OK – xem lời giải");
      var shown = false;
      function reveal() { if (shown) return; shown = true; btn.disabled = true; box.appendChild(el("div", { "class": "sol" }, "<div><b>Lời giải chi tiết:</b></div><div>" + es.s + "</div>")); }
      btn.addEventListener("click", reveal);
      revealers.push(reveal);
      box.appendChild(el("div", { "class": "cta-row" })).appendChild(btn);
      essaySec.appendChild(box);
    });
    root.appendChild(essaySec);

    var actions = el("div", { "class": "sticky-actions" });
    var again = el("button", { "class": "btn", type: "button" }, "Làm đề mới (trộn lại)");
    var submit = el("button", { "class": "btn primary", type: "button" }, "OK – Nộp bài & xem đáp án");
    actions.appendChild(again); actions.appendChild(submit);
    root.appendChild(actions);

    submit.addEventListener("click", function () {
      var res = items.map(function (it) { return gradeOne(it, false); });
      revealers.forEach(function (f) { f(); });
      scoreSlot.innerHTML = ""; var sb = scoreBox(res, items, "Kết quả phần trắc nghiệm"); scoreSlot.appendChild(sb);
      submit.disabled = true;
      var right = res.filter(function (r) { return r.ok; }).length;
      if (!only) { var prev = store("ds-best-" + topic); if (!prev || right / items.length > prev.r / prev.t) store("ds-best-" + topic, { r: right, t: items.length }); }
      var wrong = items.filter(function (it, i) { return !res[i].ok; }).map(function (it) { return it.src; });
      if (wrong.length) {
        var rb = el("button", { "class": "btn primary", type: "button" }, "Luyện lại " + wrong.length + " câu sai");
        rb.addEventListener("click", function () { renderTopic(topic, root, wrong); window.scrollTo(0, 0); });
        sb.appendChild(el("div", { "class": "cta-row" })).appendChild(rb);
      } else sb.appendChild(el("p", null, "Đúng hết — phần này đã sẵn sàng."));
      scoreSlot.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    again.addEventListener("click", function () { renderTopic(topic, root, only); window.scrollTo(0, 0); });
  }

  /* ---------- Đề thi thử 50 câu theo cấu trúc chính thức ---------- */
  function buildExam() {
    // 5 câu khó (lời cô dặn ban đầu): 2 DP, 2 HE, 1 Biometrics — đây là giả định của trang, cô không nói phần nào.
    var hardNeed = { dp: 2, he: 2, bio: 1 };
    var minCalc = { dp: 4, he: 2, bio: 1 };
    var exam = [];
    BLUEPRINT.forEach(function (row) {
      var label = row[0], keys = row[1], n = row[2], picked = [];
      if (keys.length > 1) {
        // Identification & Authentication: 1–2 câu Continuous Auth, còn lại từ Chương 2.
        var nca = R.pick([1, 2]);
        var notHard = function (q) { return !q.h; };
        picked = R.shuffle(BANK.ca.mcq.filter(notHard)).slice(0, nca).map(function (q) { return prepare(q, "ca"); })
          .concat(R.shuffle(BANK.ch2.mcq.filter(notHard)).slice(0, n - nca).map(function (q) { return prepare(q, "ch2"); }));
      } else {
        var t = keys[0];
        var pool = BANK[t].mcq.concat(generated(t)).map(function (q) { return prepare(q, t); });
        var hard = R.shuffle(pool.filter(function (q) { return q.h; }));
        var easy = R.shuffle(pool.filter(function (q) { return !q.h; }));
        var take = hard.slice(0, hardNeed[t] || 0), need = n - take.length;
        var calc = easy.filter(function (q) { return q.c; }), plain = easy.filter(function (q) { return !q.c; });
        var c = Math.max(0, (minCalc[t] || 0) - take.filter(function (q) { return q.c; }).length);
        var chosenCalc = calc.slice(0, Math.min(c, need));
        var rest = R.shuffle(plain.concat(calc.slice(chosenCalc.length))).slice(0, need - chosenCalc.length);
        picked = take.concat(chosenCalc, rest);
      }
      picked.forEach(function (q) { q.grp = label; });
      exam = exam.concat(picked);
    });
    return exam;
  }

  function renderExam(root) {
    root.innerHTML = "";
    var head = el("header", { "class": "qhead" });
    head.appendChild(el("div", { "class": "eyebrow" }, "Mô phỏng đề thi cuối kỳ · Bảo mật CSDL"));
    head.appendChild(el("h1", null, "Đề thi thử 50 câu trắc nghiệm"));
    head.appendChild(el("p", { "class": "lead" }, "Theo cấu trúc chính thức cô công bố: 50 câu trắc nghiệm trong 70 phút, được mang mọi tài liệu giấy vào phòng thi. Số câu từng phần đúng như thông báo của cô. Nên luyện hết ngân hàng câu hỏi từng phần trước khi làm đề này. Mỗi lần “Tạo đề mới” ra một đề khác (câu tính toán sinh số liệu mới)."));
    var table = '<div class="table-wrap"><table><thead><tr><th>Phần</th><th class="num">Số câu</th></tr></thead><tbody>' +
      BLUEPRINT.map(function (r) { return "<tr><td>" + r[0] + '</td><td class="num">' + r[2] + "</td></tr>"; }).join("") +
      '<tr><td><b>Tổng</b> — trang này đặt 5 câu khó (2 DP, 2 HE, 1 Biometrics); việc phân bổ câu khó là giả định</td><td class="num"><b>50</b></td></tr></tbody></table></div>';
    head.appendChild(el("details", null, "<summary>Xem ma trận đề (theo thông báo chính thức của cô)</summary>" + table));
    var cfg = el("div", { "class": "controls" });
    cfg.innerHTML = '<label>Thời gian làm bài<select id="exam-time"><option value="70" selected>70 phút (như đề thật)</option><option value="60">60 phút</option><option value="90">90 phút</option><option value="0">Không giới hạn</option></select></label>' +
      '<label>Thứ tự câu hỏi<select id="exam-order"><option value="mix" selected>Trộn ngẫu nhiên như đề thật</option><option value="ch">Theo thứ tự chương</option></select></label>';
    head.appendChild(cfg);
    var startRow = el("div", { "class": "cta-row" });
    var startBtn = el("button", { "class": "btn primary", type: "button" }, "Bắt đầu làm bài");
    startRow.appendChild(startBtn);
    startRow.appendChild(el("a", { "class": "btn", href: "index.html" }, "← Về trang lý thuyết"));
    head.appendChild(startRow);
    root.appendChild(head);

    var work = el("div", { "class": "page", style: "padding:0;max-width:none" });
    root.appendChild(work);

    startBtn.addEventListener("click", function () { start(work, Number(document.getElementById("exam-time").value), document.getElementById("exam-order").value); head.querySelector(".controls").hidden = true; startRow.hidden = true; });
  }

  function start(work, minutes, order) {
    work.innerHTML = "";
    var items = buildExam();
    if (order === "mix") items = R.shuffle(items);
    var scoreSlot = el("div"); work.appendChild(scoreSlot);

    var bar = el("div", { "class": "statusbar" });
    var timer = el("span", { "class": "timer", "aria-live": "polite" });
    var count = el("span", { "class": "num" });
    bar.appendChild(timer); bar.appendChild(count);
    work.appendChild(bar);

    var nav = el("nav", { "class": "navgrid", "aria-label": "Chuyển nhanh tới câu" });
    work.appendChild(nav);
    var answered = {};
    function updateCount() { count.textContent = "Đã làm " + Object.keys(answered).length + "/" + items.length; }
    items.forEach(function (it, i) {
      var a = el("a", { href: "#q" + (i + 1) }, String(i + 1));
      it._nav = a; nav.appendChild(a);
    });
    items.forEach(function (it, i) {
      work.appendChild(renderQuestion(it, i + 1, { showTopic: false, showLevel: false, onAnswer: function (n) { answered[n] = 1; it._nav.classList.add("done"); updateCount(); } }));
    });
    updateCount();

    var actions = el("div", { "class": "sticky-actions" });
    var newBtn = el("button", { "class": "btn", type: "button" }, "Tạo đề mới");
    var submit = el("button", { "class": "btn primary", type: "button" }, "OK – Nộp bài");
    actions.appendChild(newBtn); actions.appendChild(submit);
    work.appendChild(actions);

    var deadline = minutes ? Date.now() + minutes * 60000 : 0, tick = null, done = false;
    function draw() {
      if (!deadline) { timer.textContent = "Không giới hạn thời gian"; return; }
      var left = Math.max(0, deadline - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      timer.textContent = "Còn " + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
      timer.classList.toggle("low", left < 5 * 60000);
      if (left <= 0) finish(true);
    }
    draw();
    if (deadline) tick = setInterval(draw, 1000);

    var confirmArmed = false;
    function finish(auto) {
      if (done) return;
      var missing = items.length - Object.keys(answered).length;
      if (!auto && missing > 0 && !confirmArmed) {
        confirmArmed = true;
        submit.textContent = "Còn " + missing + " câu chưa làm — bấm lần nữa để nộp";
        return;
      }
      done = true; if (tick) clearInterval(tick);
      var res = items.map(function (it) { return gradeOne(it, true); });
      items.forEach(function (it, i) { it._nav.classList.remove("done"); it._nav.classList.add(res[i].ok ? "r-ok" : "r-no"); });
      scoreSlot.innerHTML = ""; scoreSlot.appendChild(scoreBox(res, items, auto ? "Hết giờ — bài đã được nộp tự động" : "Kết quả đề thi thử"));
      submit.disabled = true; submit.textContent = "Đã nộp";
      timer.textContent = "Đã nộp bài";
      scoreSlot.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    submit.addEventListener("click", function () { finish(false); });
    newBtn.addEventListener("click", function () { if (tick) clearInterval(tick); start(work, minutes, order); window.scrollTo(0, 0); });
  }

  window.QZ = { R: R, renderTopic: renderTopic, renderExam: renderExam, ORDER: ORDER, BLUEPRINT: BLUEPRINT, store: store, el: el, prepare: prepare, renderQuestion: renderQuestion, gradeOne: gradeOne };
})();
