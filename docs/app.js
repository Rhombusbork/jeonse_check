/* 전세 대조 도우미 — no network, no storage. Everything lives in page memory only. */
"use strict";

/* ---------- pure functions (tested by tools/test_app.js) ---------- */
var PATTERNS = [
  { kind: "주민등록번호", re: /(?<!\d)(\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01]))[-\s]?([1-8])\d{6}(?!\d)/g,
    mask: function (m, a, b) { return a + "-" + b + "******"; } },
  { kind: "전화번호", re: /(?<!\d)(01[016789])[-\s.]?\d{3,4}[-\s.]?(\d{4})(?!\d)/g,
    mask: function (m, a, b) { return a + "-****-" + b; } },
  { kind: "계좌번호", re: /(?<![\d-])\d{2,6}-\d{2,6}-\d{2,7}(?:-\d{1,3})?(?![\d-])|(?<!\d)\d{10,14}(?!\d)/g,
    mask: function (m) { var keep = 4, n = 0, total = m.replace(/\D/g, "").length;
      return m.replace(/\d/g, function (d) { n++; return n > total - keep ? d : "*"; }); } }
];

function findSecrets(text) {
  var found = [], taken = [];
  PATTERNS.forEach(function (p) {
    p.re.lastIndex = 0; var m;
    while ((m = p.re.exec(text)) !== null) {
      var s = m.index, e = s + m[0].length;
      if (m[0].indexOf("*") >= 0) continue;
      if (p.kind === "계좌번호" && m[0].replace(/\D/g, "").length < 10) continue;
      var overlap = taken.some(function (t) { return s < t[1] && e > t[0]; });
      if (!overlap) { taken.push([s, e]); found.push({ kind: p.kind, start: s, end: e, text: m[0] }); }
    }
  });
  return found.sort(function (x, y) { return x.start - y.start; });
}

function maskSecrets(text) {
  var hits = findSecrets(text), out = "", pos = 0;
  hits.forEach(function (h) {
    var p = PATTERNS.filter(function (q) { return q.kind === h.kind; })[0];
    var re = new RegExp(p.re.source); var m = re.exec(h.text);
    out += text.slice(pos, h.start) + p.mask.apply(null, m); pos = h.end;
  });
  return out + text.slice(pos);
}

function gradeScenario(checks, marks) { /* marks: {index: "맞음"|"다름"|"모름"} */
  var right = 0;
  checks.forEach(function (c, i) { if (marks[i] === c.a) right++; });
  return { right: right, total: checks.length };
}

function splitList(text) { /* "a, b(c, d), e" → ["a", "b(c, d)", "e"]: commas outside brackets/quotes only (NN/g plain language: lists for complex content) */
  var out = [], cur = "", depth = 0, q = false;
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (ch === "(") depth++; else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (ch === "\u201c") q = true; else if (ch === "\u201d") q = false;
    if (ch === "," && depth === 0 && !q && text[i + 1] === " ") { out.push(cur.trim()); cur = ""; i++; continue; }
    cur += ch;
  }
  out.push(cur.trim().replace(/\.$/, ""));
  return out.filter(Boolean);
}

if (typeof module !== "undefined") module.exports = { findSecrets: findSecrets, maskSecrets: maskSecrets, gradeScenario: gradeScenario, splitList: splitList };

/* ---------- page ---------- */
if (typeof document !== "undefined") (function () {
  var D = window.JEONSE_DATA, dirty = false;
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k]; else if (k === "cls") e.className = attrs[k]; else e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function pairTitle(t) { /* "A ↔ B" → two paper tags joined by a connector; text order unchanged for screen readers */
    var sides = t.split(" ↔ "), out = [];
    if (sides.length < 2) return [t];
    sides.forEach(function (x, j) { if (j) out.push(el("span", { cls: "vs", text: " ↔ " })); out.push(el("span", { cls: "paper", text: x })); }); /* 3-way pairs too */
    return out;
  }
  function ext(u, text) { /* new window said in words for screen readers, ↗ for eyes (KRDS link: 새 창 열림) */
    return el("a", { href: u, target: "_blank", rel: "noopener noreferrer", translate: "no" }, [text, el("span", { cls: "sr", text: " (새 창)" })]);
  }
  function link(u) { return ext(u, u.replace(/^https?:\/\/(www\.|mobile\.)?/, "")); }
  function host(u) { return u.replace(/^https?:\/\/(www\.|mobile\.|m\.)?/, "").split("/")[0]; }
  function hostLinks(list) { /* text names where it goes (Shneiderman P33); same host twice → numbered (KRDS: different targets, different labels) */
    var hs = list.map(host), seen = {};
    return list.map(function (u, i) {
      var many = hs.filter(function (h) { return h === hs[i]; }).length > 1;
      seen[hs[i]] = (seen[hs[i]] || 0) + 1;
      return ext(u, hs[i] + (many ? " (" + seen[hs[i]] + ")" : ""));
    });
  }
  function withLinks(text) { /* text → nodes, URLs become safe links */
    var span = el("span"), parts = text.split(/(https?:\/\/[^\s·)]+)/);
    parts.forEach(function (p, i) { span.appendChild(i % 2 ? link(p) : document.createTextNode(p)); });
    return span;
  }
  function toggles(labelId, onPick) { /* group named by its card title / question (WCAG 2.4.6) */
    var g = el("div", { cls: "toggles", role: "group", "aria-labelledby": labelId });
    ["맞음", "다름", "모름"].forEach(function (v) {
      var b = el("button", { type: "button", cls: "tg", "data-v": v, "aria-pressed": "false", text: v });
      b.addEventListener("click", function () { /* pressing the picked one again clears it (Nielsen 3) */
        var off = b.getAttribute("aria-pressed") === "true";
        g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", !off && x === b ? "true" : "false"); });
        dirty = true; if (onPick) onPick(off ? null : v);
      });
      g.appendChild(b);
    });
    return g;
  }
  var memo = document.getElementById("memo-text");
  function addToMemo(line) {
    memo.value += (memo.value && !/\n$/.test(memo.value) ? "\n" : "") + line + "\n";
    memo.dispatchEvent(new Event("input")); /* stay in place; the caller shows feedback (Nielsen 1) */
  }

  /* 1. 시점별 대조 */
  var tabs = document.getElementById("stage-tabs"), panel = document.getElementById("stage-panel");
  var picked = {}, heroLinks = document.querySelectorAll(".line a");
  function showStage(i, fromUser) {
    tabs.querySelectorAll("button").forEach(function (b, j) {
      b.setAttribute("aria-selected", i === j ? "true" : "false"); b.tabIndex = i === j ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", "stage-tab-" + i);
    if (fromUser) history.replaceState(null, "", "#stage-" + (i + 1)); /* deep link to the picked stage */
    panel.textContent = "";
    var st = D.stages[i];
    var prog = el("p", { cls: "progress", role: "status" });
    function count() {
      var n = st.pairs.filter(function (_, k) { return picked[i + "-" + k]; }).length;
      prog.textContent = st.pairs.length + "쌍 중 " + n + "쌍 확인했어요." + (n === st.pairs.length ? " 이 시점은 다 봤어요." : "");
      tabs.children[i].classList.toggle("done", n === st.pairs.length); /* stepper: finished stage gets a check */
      if (heroLinks[i]) heroLinks[i].classList.toggle("done", n === st.pairs.length); /* first-screen time line shows the same */
    }
    count(); panel.appendChild(prog);
    st.pairs.forEach(function (p, k) {
      var key = i + "-" + k;
      var n = p.pair.split(" ↔ ").length, duo = n > 1 && !/https?:/.test(p.what) ? " duo duo" + n : "", sheets = null;
      if (duo) { /* C R18 creativity: the papers laid side by side, one highlighter band across all of them = the field to compare; eyes only, words stay in the dl */
        sheets = el("div", { cls: "sheets" + duo, "aria-hidden": "true" });
        for (var j = 0; j < n; j++) sheets.appendChild(el("span", { cls: "sb c" + (2 * j + 1) }));
        sheets.appendChild(el("span", { cls: "band", text: p.what }));
      }
      var card = el("article", { cls: "card pair" }, [
        el("h3", { id: "pair-" + key, cls: "pair-h" + duo }, pairTitle(p.pair)), /* C design: two papers meeting — the site's one idea */
        sheets,
        el("dl", {}, [
          el("dt", { cls: duo ? "sr" : "", text: "무엇을 맞추나" }), el("dd", { cls: duo ? "sr" : "" }, [withLinks(p.what)]),
          el("dt", { text: "어디서 떼나" }), el("dd", {}, [withLinks(p.where)]),
          el("dt", { text: "다르면" }), el("dd", {}, [withLinks(p.ifdiff)]),
          el("dt", { text: "할 일" }), el("dd", {}, [withLinks(p.todo)])
        ])
      ]);
      var row = el("div", { cls: "pair-actions" });
      var tg = toggles("pair-" + key, function (v) { if (v) { picked[key] = v; card.setAttribute("data-v", v); } else { delete picked[key]; card.removeAttribute("data-v"); } count(); });
      if (picked[key]) { tg.querySelector('[data-v="' + picked[key] + '"]').setAttribute("aria-pressed", "true"); card.setAttribute("data-v", picked[key]); } /* C: picked verdict colours the card edge, so a scan shows status */
      var add = el("button", { type: "button", cls: "ghost", text: "메모에 적기", "aria-describedby": "pair-" + key });
      var done = el("span", { cls: "added", "aria-live": "polite" });
      add.addEventListener("click", function () {
        addToMemo("[" + st.name + "] " + p.pair + " → " + (picked[key] || "확인 전") + " : ");
        done.textContent = "메모에 적었어요. "; done.appendChild(el("a", { href: "#memo", text: "메모장 보기 ↓" })); /* link text names its target (WCAG 2.4.4) */
      });
      row.appendChild(tg); row.appendChild(add); row.appendChild(done); card.appendChild(row);
      panel.appendChild(card);
    });
    if (i + 1 < D.stages.length) { /* NN/g tabs: later tabs are as critical as the first, so lead on to the next one */
      var next = el("button", { type: "button", cls: "next", text: "다음 시점: " + (i + 2) + ". " + D.stages[i + 1].name + " →" });
      next.addEventListener("click", function () { showStage(i + 1, true); tabs.children[i + 1].focus(); });
      panel.appendChild(next);
    }
  }
  D.stages.forEach(function (s, i) {
    var b = el("button", { type: "button", role: "tab", id: "stage-tab-" + i, "aria-controls": "stage-panel", "aria-selected": "false", text: (i + 1) + ". " + s.name });
    b.addEventListener("click", function () { showStage(i, true); });
    b.addEventListener("keydown", function (e) { /* ARIA tabs: arrows/Home/End move and select */
      var n = D.stages.length, j = { ArrowRight: i + 1, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 }[e.key];
      if (j === undefined) return;
      e.preventDefault(); j %= n; showStage(j, true); tabs.children[j].focus();
    });
    tabs.appendChild(b);
  });
  heroLinks.forEach(function (a, i) { /* first-screen time line: open that stage and move focus to its tab */
    a.addEventListener("click", function (e) { e.preventDefault(); showStage(i, true); document.getElementById("sijeom").scrollIntoView(); tabs.children[i].focus({ preventScroll: true }); });
  });
  var hs = /^#stage-(\d)$/.exec(location.hash), start = hs ? Math.min(+hs[1], D.stages.length) - 1 : 0;
  showStage(Math.max(start, 0));
  if (hs) document.getElementById("sijeom").scrollIntoView();
  var lawBox = document.getElementById("laws");
  D.laws.forEach(function (l) {
    lawBox.appendChild(el("li", {}, [el("strong", { text: l.when }), " " + l.text + " "].concat(["출처: "].concat(hostLinks(l.src)))));
  });
  var placeBox = document.getElementById("places");
  D.places.forEach(function (p) { placeBox.appendChild(el("li", {}, [withLinks(p)])); });

  function listOrText(t) { var items = splitList(t); return items.length > 1 ? el("ul", { cls: "steps" }, items.map(function (x) { return el("li", { text: x }); })) : document.createTextNode(t); }

  /* 2. 사례 */
  function paperPic(sides, band, v, gap) { /* shared paper picture: 2–3 papers side by side, one band across, = or ≠ (R20 CSS); gap = dashed slip for what no paper showed (R23) */
    if (sides.length < 2 || sides.length > 3) return null;
    var d = " duo duo" + sides.length, tags = el("div", { cls: "pic-h" + d }), sh = el("div", { cls: "sheets" + d });
    sides.forEach(function (x, j) { if (j) tags.appendChild(el("span", { cls: "vs", text: " ↔ " })); tags.appendChild(el("span", { cls: "paper", text: x.replace(/\s*\(.*\)$/, "") })); sh.appendChild(el("span", { cls: "sb c" + (2 * j + 1) })); });
    sh.appendChild(el("span", { cls: "band", text: band }));
    return el("div", { cls: "pic", "data-v": v, "aria-hidden": "true" }, [tags, sh].concat(gap ? [el("p", { cls: "gap", text: "안 보인 것: " + gap })] : []));
  }
  var sum = document.getElementById("case-summary");
  D.summary.forEach(function (s) { sum.appendChild(el("li", { text: s })); });
  var cl = document.getElementById("case-list");
  D.cases.forEach(function (c) {
    var d = el("details", { cls: "card case", id: "case-" + c.n }, [
      el("summary", {}, [el("span", { cls: "num", text: String(c.n) }), " " + c.title + " ", el("span", { cls: "kind", text: c.kind || "" })]), /* C: 수법 tag as a small slip of paper */
      el("dl", {}, [
        el("dt", { text: "수법" }), el("dd", { text: c.how || "" }),
        el("dt", { text: "왜 서류가 맞았나" }), el("dd", {}, [c.why || "", c.looked ? paperPic(c.looked.split(" ↔ "), "서류끼리는 맞음", "맞음", c.gap) : null]), /* C R23: the twist as a picture — papers agree (=), the risk sits outside them (dashed slip) */
        el("dt", { text: "막을 방법" }), el("dd", {}, [listOrText(c.prevent || "")])
      ].concat((c.notes || []).length ? [el("dt", { text: "더 보기" }), el("dd", { text: c.notes.join(" ") })] : [])),
      el("p", { cls: "src" }, ["출처: "].concat(hostLinks(c.src)))
    ]);
    cl.appendChild(d);
  });

  var allBtn = el("button", { type: "button", cls: "ghost", "aria-controls": "case-list", text: "사례 모두 펼치기" }); /* NN/g accordions: Expand All */
  function caseBoxes() { return [].slice.call(cl.querySelectorAll("details")); }
  function syncAll() { allBtn.textContent = caseBoxes().every(function (d) { return d.open; }) ? "사례 모두 접기" : "사례 모두 펼치기"; }
  allBtn.addEventListener("click", function () { var open = allBtn.textContent === "사례 모두 펼치기"; caseBoxes().forEach(function (d) { d.open = open; }); syncAll(); });
  cl.addEventListener("toggle", syncAll, true);
  cl.parentNode.insertBefore(el("p", { cls: "all" }, [allBtn]), cl);

  /* filter cases by 수법 kind (one pressed at a time; "모두" shows all) */
  var kinds = [], fbar = el("div", { cls: "kinds", role: "group", "aria-label": "수법 종류로 거르기" });
  D.cases.forEach(function (c) { if (c.kind && kinds.indexOf(c.kind) < 0) kinds.push(c.kind); });
  function setKind(k) {
    fbar.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-k") === k ? "true" : "false"); });
    caseBoxes().forEach(function (d, i) { d.hidden = k !== "" && D.cases[i].kind !== k; });
  }
  [""].concat(kinds).forEach(function (k) {
    var n = k ? D.cases.filter(function (c) { return c.kind === k; }).length : D.cases.length;
    var b = el("button", { type: "button", cls: "tg", "data-k": k, "aria-pressed": k ? "false" : "true", text: (k || "모두") + " " + n });
    b.addEventListener("click", function () { setKind(k); });
    fbar.appendChild(b);
  });
  cl.parentNode.insertBefore(fbar, cl);

  /* print: open every accordion and print every stage, then put things back (NN/g: expand at print) */
  var wasOpen = [], printStages = el("div", { cls: "print-only", id: "print-stages" });
  document.getElementById("stage-panel").after(printStages);
  window.addEventListener("beforeprint", function () {
    if (!wasOpen.length) wasOpen = [].slice.call(document.querySelectorAll("details")).map(function (d) { var o = d.open; d.open = true; return [d, o]; }); /* fires twice in some browsers */
    printStages.textContent = "";
    D.stages.forEach(function (st, i) {
      printStages.appendChild(el("h3", { text: (i + 1) + ". " + st.name }));
      printStages.appendChild(el("ul", {}, st.pairs.map(function (p, k) {
        return el("li", {}, [el("strong", { text: p.pair + (picked[i + "-" + k] ? " [" + picked[i + "-" + k] + "]" : "") }), " — " + p.what + " / " + p.where + " / 다르면: " + p.ifdiff + " / 할 일: " + p.todo]);
      })));
    });
  });
  window.addEventListener("afterprint", function () { wasOpen.forEach(function (x) { x[0].open = x[1]; }); wasOpen = []; });

  function caseTitle(n) { var c = D.cases.filter(function (x) { return x.n === n; })[0]; return c ? c.title : ""; }

  function answerPic(c) { /* C R22 creativity: the answer drawn in the same paper picture as the pair cards (band across the papers; 다름 → band breaks, ≠). Eyes only; words are in the li */
    var m = /^([^:↔]+):\s*(.+)$/.exec(c.q);
    return paperPic((m ? m[2] : c.q).split(" ↔ "), (m ? m[1] + " · " : "") + "정답 " + c.a, c.a);
  }

  /* 3. 연습 시나리오 */
  var sl = document.getElementById("scenario-list");
  D.scenarios.forEach(function (s) {
    var marks = {};
    var docs = el("div", { cls: "docs" }, s.docs.map(function (d) {
      return el("table", { cls: "doc" }, [el("caption", { text: d.name }),
        el("tbody", {}, d.rows.map(function (r) { return el("tr", {}, [el("th", { scope: "row", text: r[0] }), el("td", { text: r[1] })]); }))]);
    }));
    var checks = el("ol", { cls: "checks" }, s.checks.map(function (c, i) {
      return el("li", {}, [el("span", { id: "q-" + s.id + "-" + i, text: c.q }), toggles("q-" + s.id + "-" + i, function (v) { marks[i] = v; })]);
    }));
    var result = el("div", { cls: "reveal", hidden: "" });
    var said = el("p", { cls: "sr", role: "status" }); /* always in the page, so the score is announced (WCAG 4.1.3) */
    var btn = el("button", { type: "button", cls: "primary", text: "정답 보기" });
    btn.addEventListener("click", function () {
      var g = gradeScenario(s.checks, marks);
      result.textContent = ""; said.textContent = s.checks.length + "개 중 " + g.right + "개 맞혔어요.";
      result.appendChild(el("p", { cls: "score", text: s.checks.length + "개 중 " + g.right + "개 맞혔어요." }));
      result.appendChild(el("ol", {}, s.checks.map(function (c, i) {
        var ok = marks[i] === c.a; /* right/wrong said in words, not only by colour (WCAG 1.4.1) */
        return el("li", { cls: ok ? "ok" : "no" }, [el("strong", { text: ok ? "맞혔어요" : marks[i] ? "틀렸어요" : "고르지 않았어요" }), " · " + c.q + " → 정답: " + c.a + (marks[i] ? " (내 답: " + marks[i] + ")" : ""), answerPic(c)]);
      })));
      result.appendChild(el("p", { text: s.reveal }));
      result.appendChild(el("p", {}, ["실제 사례: ", el("a", { href: "#case-" + s.case, text: "사례 " + s.case + ". " + caseTitle(s.case) })]));
      result.hidden = false;
    });
    sl.appendChild(el("article", { cls: "card scenario" }, [
      el("h3", { text: s.title }),
      el("p", { cls: "meta" }, [el("span", { cls: "chip", text: s.stage }), s.allMatch ? el("span", { cls: "chip warn", text: "서류는 다 맞는 유형" }) : null]),
      el("p", { text: s.story }), docs, el("h4", { text: "맞춰 보기" }), checks, btn, said, result
    ]));
  });
  function openHash() { /* #case-N opens its card on load, on hash change, and on a repeat click */
    var m = /^#case-\d+$/.exec(location.hash), t = m && document.getElementById(location.hash.slice(1));
    if (t && t.tagName === "DETAILS") { if (t.hidden) setKind(""); t.open = true; t.scrollIntoView(); }
  }
  window.addEventListener("hashchange", openHash);
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#case-"]');
    if (a && a.getAttribute("href") === location.hash) setTimeout(openHash, 0);
  });

  /* 4. 메모장 */
  var warn = document.getElementById("memo-warn"), warnText = document.getElementById("memo-warn-text");
  memo.addEventListener("input", function (e) {
    dirty = dirty || memo.value.length > 0;
    if (e && e.isTrusted && beforeMask !== null) { beforeMask = null; undoBox.hidden = true; }
    var hits = findSecrets(memo.value);
    warn.hidden = hits.length === 0;
    if (hits.length) {
      var kinds = hits.map(function (h) { return h.kind; }).filter(function (k, i, a) { return a.indexOf(k) === i; });
      warnText.textContent = kinds.join("·") + "처럼 보이는 숫자가 " + hits.length + "개 있어요. 여기엔 안 적는 게 안전해요.";
    }
  });
  var undoBox = document.getElementById("memo-undo"), beforeMask = null;
  document.getElementById("memo-mask").addEventListener("click", function () {
    beforeMask = memo.value;
    memo.value = maskSecrets(memo.value); memo.dispatchEvent(new Event("input"));
    undoBox.hidden = false; document.getElementById("memo-undo-btn").focus();
  });
  document.getElementById("memo-undo-btn").addEventListener("click", function () { /* Nielsen 3: undo the mask */
    if (beforeMask !== null) { memo.value = beforeMask; beforeMask = null; memo.dispatchEvent(new Event("input")); }
    undoBox.hidden = true; memo.focus();
  });
  document.getElementById("memo-save").addEventListener("click", function () {
    var blob = new Blob([memo.value], { type: "text/plain;charset=utf-8" });
    var a = el("a", { href: URL.createObjectURL(blob), download: "전세대조_메모.txt" });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  document.getElementById("memo-print").addEventListener("click", function () {
    document.getElementById("print-memo").textContent = memo.value || "(메모 없음)";
    document.body.classList.add("print-memo"); window.print(); document.body.classList.remove("print-memo");
  });
  document.getElementById("memo-clear").addEventListener("click", function () {
    if (memo.value && !window.confirm("메모를 모두 지울까요? 되돌릴 수 없어요.")) return;
    memo.value = ""; memo.dispatchEvent(new Event("input")); dirty = false;
  });
  window.addEventListener("beforeunload", function (e) {
    if (dirty || memo.value) { e.preventDefault(); e.returnValue = ""; }
  });

  /* 5. 출처 */
  var sb = document.getElementById("source-list");
  function kind(u) { /* Stanford credibility #1/#3: say what kind of source it is, so readers can weigh it */
    var h = host(u);
    if (/\.go\.kr$|^khug\.or\.kr$|^elaw\.klri\.re\.kr$|^gov\.kr$|^vworld\.kr$|^realtyprice\.kr$/.test(h)) return "공식";
    if (/^lawtalk\.co\.kr$/.test(h)) return "변호사 해설";
    return "언론";
  }
  D.sources.forEach(function (s) { sb.appendChild(el("li", {}, [el("span", { cls: "kind", text: kind(s.url) }), " ", link(s.url), el("span", { cls: "used", text: " · " + s.used.join(", ") })])); });
  /* C usability: on wide screens the TOC stays beside the page (style.css "rail"); mark the section being read */
  var tocLinks = [].slice.call(document.querySelectorAll(".toc a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        tocLinks.forEach(function (a) { if (a.getAttribute("href") === "#" + e.target.id) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    tocLinks.forEach(function (a) { var t = document.querySelector(a.getAttribute("href")); if (t) io.observe(t); });
  }
  document.documentElement.classList.remove("loading");
  openHash();
})();
