/* Trang "Ôn nhanh theo cheatsheet": câu hỏi giữ đúng thứ tự mục lục, mỗi câu gắn nơi cần tra. */
window.DrillPage = function (root) {
  "use strict";
  var el = QZ.el, tick = null, MIN = 30;
  function where(q) { return "trang <b>" + q.p + "</b>, cột <b>" + (q.d === "T" ? "trái" : "phải") + "</b>, dò chữ “" + q.k + "”"; }
  function current() { var m = /^#p(\d+)$/.exec(location.hash); var id = m ? +m[1] : 1; return DRILL.filter(function (P) { return P.id === id; })[0] || DRILL[0]; }

  function render(P, only) {
    if (tick) clearInterval(tick);
    root.innerHTML = "";
    var qs = only || P.qs, i = DRILL.indexOf(P);
    var head = el("header", { "class": "qhead" });
    head.appendChild(el("div", { "class": "eyebrow" }, only ? "Luyện lại câu sai" : "Ôn nhanh theo cheatsheet"));
    head.appendChild(el("h1", null, (P.id <= 12 ? P.id + ". " : "") + P.name));
    var nav = el("nav", { "class": "navgrid", "aria-label": "Chọn phần" });
    DRILL.forEach(function (D) {
      var b = QZ.store("ds-drill-" + D.id), a = el("a", { href: "#p" + D.id, title: D.name }, D.id <= 12 ? String(D.id) : "A–E");
      if (D === P) a.setAttribute("aria-current", "page");
      if (b) a.classList.add(b.r === b.t ? "r-ok" : "done");
      nav.appendChild(a);
    });
    head.appendChild(nav);
    head.appendChild(el("p", { "class": "lead" }, "Mở cheatsheet ở <b>trang " + P.page + "</b>. Câu hỏi đi từ trên xuống theo đúng thứ tự cheatsheet. Tự nhớ trước, không nhớ thì tự tìm, bí quá mới bấm “Note ở đâu?”. Dành khoảng 20 phút trả lời, 10 phút xem lại câu sai."));
    var bar = el("div", { "class": "statusbar" }), timer = el("span", { "class": "timer" }), count = el("span", { "class": "num" });
    bar.appendChild(timer); bar.appendChild(count); head.appendChild(bar);
    root.appendChild(head);
    var slot = el("div"); root.appendChild(slot);

    var end = 0, answered = {}, done = false;
    function draw() {
      if (!end) { timer.textContent = MIN + ":00"; return; }
      var left = Math.max(0, end - Date.now()), s = Math.ceil(left / 1000);
      timer.textContent = left ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : "Hết " + MIN + " phút";
      timer.classList.toggle("low", left < 5 * 60000);
      if (!left) clearInterval(tick);
    }
    function begin() { if (!end && !done) { end = Date.now() + MIN * 60000; tick = setInterval(draw, 1000); draw(); } }
    function upd() { count.textContent = "Đã làm " + Object.keys(answered).length + "/" + qs.length + (end ? "" : " · đồng hồ chạy khi chọn câu đầu tiên"); }

    var last = "";
    var items = qs.map(function (q, n) {
      if (q.h !== last) { last = q.h; root.appendChild(el("h2", { "class": "drill-h" }, q.h)); }
      var it = QZ.prepare(q, "drill");
      it.e = q.e + '</div><div class="where">Note ở: ' + where(q);
      var box = QZ.renderQuestion(it, n + 1, { onAnswer: function (k) { answered[k] = 1; begin(); upd(); } });
      if (q.c) box.querySelector(".qtags").appendChild(el("span", { "class": "lvl calc" }, "Tính toán"));
      var hint = el("button", { "class": "btn hint", type: "button" }, "Note ở đâu?");
      hint.addEventListener("click", function () { begin(); upd(); hint.replaceWith(el("div", { "class": "where" }, "Tra ở: " + where(q))); });
      it._hint = hint; box.appendChild(hint);
      root.appendChild(box);
      return it;
    });
    draw(); upd();

    var act = el("div", { "class": "sticky-actions" });
    var ok = el("button", { "class": "btn primary", type: "button" }, "OK – Xem đáp án");
    act.appendChild(ok); root.appendChild(act);
    ok.addEventListener("click", function () {
      done = true; if (tick) clearInterval(tick); ok.disabled = true;
      items.forEach(function (it) { var w = it._box.querySelector(":scope > .where"); if (w) w.remove(); it._hint.remove(); });
      var res = items.map(function (it) { return QZ.gradeOne(it, false); });
      var right = res.filter(function (r) { return r.ok; }).length, wrong = items.filter(function (_, n) { return !res[n].ok; }).map(function (it) { return it.src; });
      if (!only) { var pv = QZ.store("ds-drill-" + P.id); if (!pv || right / items.length > pv.r / pv.t) QZ.store("ds-drill-" + P.id, { r: right, t: items.length }); }
      var sb = el("section", { "class": "scorebox", id: "score" });
      sb.appendChild(el("div", { "class": "big" }, right + " / " + items.length));
      if (wrong.length) {
        sb.appendChild(el("p", null, "Chỗ cần đánh dấu lại trên cheatsheet:"));
        sb.appendChild(el("ul", null, wrong.map(function (q) { return "<li>" + q.h + ": " + where(q) + "</li>"; }).join("")));
      } else sb.appendChild(el("p", null, "Đúng hết."));
      var row = el("div", { "class": "cta-row" });
      function add(label, cls, fn) { var b = el("button", { "class": "btn " + cls, type: "button" }, label); b.addEventListener("click", fn); row.appendChild(b); }
      if (wrong.length) add("Luyện lại " + wrong.length + " câu sai", "primary", function () { render(P, wrong); window.scrollTo(0, 0); });
      if (only) add("Làm lại cả phần", "", function () { render(P); window.scrollTo(0, 0); });
      if (DRILL[i + 1]) add("Sang phần tiếp theo", wrong.length ? "" : "primary", function () { location.hash = "p" + DRILL[i + 1].id; });
      sb.appendChild(row); slot.appendChild(sb);
      slot.scrollIntoView({ block: "start" });
    });
  }
  window.addEventListener("hashchange", function () { if (/^#p\d+$/.test(location.hash)) { render(current()); window.scrollTo(0, 0); } });
  render(current());
};
