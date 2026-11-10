(function () {
  "use strict";
  var SITE = window.SITE || { chapters: [] };
  var Q = window.QUESTIONS || null;
  var body = document.body;
  var page = body.getAttribute("data-page") || "index.html";
  var ROOT = body.getAttribute("data-root") || "";
  var isHome = page === "index.html";
  var PRE = isHome ? "pages/" : "";
  var LOGO = '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1"/><path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"/><circle cx="12" cy="12" r="2"/>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function icon(path, size) {
    return '<svg class="ico" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + path + "</svg>";
  }
  function fileOf(href) { return (href || "").split("/").pop(); }
  function isUnit(ch) { return ch.kind === "unit"; }
  function sideNum(ch) { return isUnit(ch) ? ch.n : ch.badge || ch.label.charAt(0); }

  /* ---------- page lookup ---------- */
  var order = [], byFile = {}, byNum = {};
  SITE.chapters.forEach(function (ch) {
    var cp = { file: ch.file, label: ch.title, ch: ch, kind: "chapter" };
    order.push(cp);
    byFile[ch.file] = cp;
    ch.topics.forEach(function (t) {
      var tp = { file: t.file, label: t.num + " " + t.title, num: t.num, ch: ch, kind: "topic" };
      order.push(tp);
      byFile[t.file] = tp;
      byNum[t.num] = tp;
    });
  });
  var cur = byFile[page] || null;

  /* ---------- shared layout: header, sidebar, breadcrumbs, pager, footer ---------- */
  (function buildLayout() {
    var main = document.getElementById("content");
    if (!main) return;
    if (cur) body.style.setProperty("--accent", cur.ch.color);

    var header = document.createElement("header");
    header.className = "topbar";
    header.innerHTML = '<button class="menu-btn" id="menu-btn" aria-label="Open menu">☰</button>' +
      '<a class="brand" href="' + ROOT + 'index.html"><span class="logo">' + icon(LOGO, 22) + '</span><span class="brand-text">' + esc(SITE.title) + "</span></a>" +
      '<div class="search"><input id="q" type="search" placeholder="' + esc(SITE.searchHint || "Search topics") + '" autocomplete="off" aria-label="Search">' +
      '<div id="results" class="results"></div></div>';

    var li = function (file, text) {
      return '<li><a href="' + PRE + file + '" class="' + (file === page ? "active" : "") + '">' + text + "</a></li>";
    };
    var nav = '<nav class="sidebar" id="sidebar"><div class="side-inner"><a class="side-home' + (isHome ? " active" : "") +
      '" href="' + ROOT + 'index.html">🏠 Course home</a>';
    SITE.chapters.forEach(function (ch) {
      nav += '<details class="side-ch"' + (cur && cur.ch === ch ? " open" : "") + ' style="--c:' + ch.color + '"><summary>' +
        '<span class="side-num">' + sideNum(ch) + "</span><span>" + esc(ch.title) + "</span></summary><ul>" + li(ch.file, "Overview");
      ch.topics.forEach(function (t) {
        var sn = t.num.replace("Practical ", "P").replace("Appendix ", "");
        nav += li(t.file, '<span class="side-sn">' + esc(sn) + "</span>" + esc(t.title));
      });
      nav += "</ul></details>";
    });
    nav += "</div></nav>";

    var layout = document.createElement("div");
    layout.className = "layout";
    main.parentNode.insertBefore(layout, main);
    layout.innerHTML = nav;
    layout.appendChild(main);
    body.insertBefore(header, body.firstChild);

    if (cur) {
      var crumbs = '<a href="' + ROOT + 'index.html">Home</a><span>›</span>' + (cur.kind === "chapter" ? esc(cur.ch.label)
        : '<a href="' + cur.ch.file + '">' + esc(cur.ch.label) + "</a><span>›</span>" + esc(cur.num));
      main.insertAdjacentHTML("afterbegin", '<div class="crumbs">' + crumbs + "</div>");
      var i = order.indexOf(cur), prev = order[i - 1], next = order[i + 1];
      main.insertAdjacentHTML("beforeend", '<nav class="pager">' +
        (prev ? '<a class="prev" href="' + prev.file + '"><small>Previous</small><span>' + esc(prev.label) + "</span></a>" : "<span></span>") +
        (next ? '<a class="next" href="' + next.file + '"><small>Next</small><span>' + esc(next.label) + "</span></a>" : "<span></span>") + "</nav>");
    }

    main.insertAdjacentHTML("beforeend", '<footer class="foot"><span class="course">' + esc(SITE.course) + "<br>" + esc(SITE.level) + "</span><br>" +
      esc(SITE.tagline) + " · " + esc(SITE.title) + '<br><span class="copyright">© ' + new Date().getFullYear() + " " + esc(SITE.author) + ". " +
      esc(SITE.credentials) + ".<br>All Rights Reserved.</span></footer>");
    body.insertAdjacentHTML("beforeend", '<button class="to-top" id="to-top" aria-label="Back to top">↑</button>');
  })();

  document.querySelectorAll("[data-site]").forEach(function (el) {
    var v = SITE[el.getAttribute("data-site")];
    if (v) el.textContent = v;
  });

  /* ---------- home page: stats and unit cards ---------- */
  function countQuestions(kind) {
    return Q ? Q[kind].reduce(function (n, s) { return n + s.items.length; }, 0) : 0;
  }
  (function buildHome() {
    var stats = document.getElementById("home-stats"), grid = document.getElementById("chapter-grid");
    if (!stats || !grid) return;
    var units = SITE.chapters.filter(isUnit), topics = 0;
    units.forEach(function (ch) { topics += ch.topics.length; });
    var nq = countQuestions("mcq") + countQuestions("structured");
    stats.innerHTML = [[units.length, "units"], [topics, "short topics"], [(SITE.counts || {}).figures || 0, "diagrams"], [nq, "practice questions"]]
      .map(function (s) { return '<div class="stat"><b>' + s[0] + "</b><span>" + s[1] + "</span></div>"; }).join("");
    grid.innerHTML = SITE.chapters.map(function (ch) {
      var files = ch.topics.map(function (t) { return t.file; }).join(" ");
      return '<a class="chapter-card" href="pages/' + ch.file + '" style="--c:' + ch.color + '" data-files="' + files + '">' +
        '<div class="cc-top"><span class="cc-icon">' + icon(ch.icon, 26) + '</span><span class="cc-num">' + esc(ch.label) + "</span></div>" +
        "<h3>" + esc(ch.title) + "</h3><p>" + ch.topics.length + " topics</p>" +
        '<div class="progress"><i></i></div><span class="cc-pct">Not started</span></a>';
    }).join("");
  })();

  /* ---------- Final Revision questions (from questions.js) ---------- */
  function topicLink(num, text) {
    var p = byNum[num];
    return p && p.file !== page ? '<a class="xref" href="' + PRE + p.file + '">' + text + "</a>" : text;
  }
  function autolink(s) {
    return s
      .replace(/\bPractical ([12])\b/g, function (m) { return topicLink(m, m); })
      .replace(/\b[Ss]ection (\d{1,2}\.\d{1,2}(?:\.\d{1,2})?)\b/g, function (m, n) { return topicLink(n, m); })
      .replace(/\(see (\d{1,2}\.\d{1,2}(?:\.\d{1,2})?)\)/g, function (m, n) { return "(see " + topicLink(n, n) + ")"; })
      .replace(/\bUnit (\d{1,2})\b(?! to)/g, function (m, n) {
        var ch = SITE.chapters.filter(function (c) { return isUnit(c) && String(c.n) === n; })[0];
        return ch ? '<a class="xref" href="' + PRE + ch.file + '">' + m + "</a>" : m;
      });
  }
  function inline(t) {
    return String(t).split("`").map(function (part, i) {
      if (i % 2) return "<code>" + esc(part) + "</code>";
      return autolink(esc(part)).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    }).join("");
  }
  var LANGS = { java: "Java", pseudo: "Pseudocode", cpp: "C++", python: "Python", text: "Text" };
  function renderCode(code) {
    var lang = "text", m = /^([a-z]+)\n/.exec(code);
    if (m && LANGS[m[1]]) { lang = m[1]; code = code.slice(m[0].length); }
    code = code.replace(/^\n/, "");
    return '<div class="code" data-lang="' + lang + '"><div class="code-head"><span class="lang lang-' + lang + '">' + LANGS[lang] +
      '</span><span class="code-actions"><button class="copy" type="button">Copy</button></span></div>' +
      '<pre><code class="lang-' + lang + '">' + esc(code) + "</code></pre></div>";
  }
  function renderTable(rows) {
    var head = rows[0], data = rows.slice(1);
    var h = '<div class="table-wrap"><table class="data"><thead><tr>' +
      head.map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
    data.forEach(function (r) { h += "<tr>" + r.map(function (c) { return "<td>" + inline(c) + "</td>"; }).join("") + "</tr>"; });
    return h + "</tbody></table></div>";
  }
  function renderAnswer(text) {
    var out = "";
    String(text).split(/```([a-z]*\n)?([\s\S]*?)\n?```/).forEach(function (part, i, arr) {
      if (i % 3 === 1) return;
      if (i % 3 === 2) { out += renderCode((arr[i - 1] || "") + (part || "")); return; }
      part.trim().split(/\n\s*\n/).forEach(function (para) {
        var lines = para.split("\n").filter(function (l) { return l.trim(); });
        var all = function (re) { return lines.every(function (l) { return re.test(l); }); };
        if (!lines.length) return;
        if (all(/^\|/)) {
          out += renderTable(lines.map(function (l) { return l.slice(1).split(" | ").map(function (c) { return c.trim(); }); }));
        } else if (all(/^- /)) {
          out += "<ul>" + lines.map(function (l) { return "<li>" + inline(l.slice(2)) + "</li>"; }).join("") + "</ul>";
        } else if (all(/^\d+\. /)) {
          out += "<ol>" + lines.map(function (l) { return "<li>" + inline(l.replace(/^\d+\. /, "")) + "</li>"; }).join("") + "</ol>";
        } else {
          out += "<p>" + lines.map(inline).join("<br>") + "</p>";
        }
      });
    });
    return out;
  }
  function addToc(items) {
    var article = document.querySelector("article.prose");
    if (!article || items.length < 3) return;
    article.insertAdjacentHTML("beforebegin", '<details class="mini-toc" open><summary>On this page</summary><ol>' +
      items.map(function (t) { return '<li><a href="#' + t[0] + '">' + esc(t[1]) + "</a></li>"; }).join("") + "</ol></details>");
  }
  (function buildMcq() {
    var app = document.getElementById("mcq-app");
    if (!app || !Q) return;
    var total = countQuestions("mcq"), n = 1, toc = [], key = "";
    var h = '<p class="quiz-intro">' + total + " questions in " + Q.mcq.length + " sets. Click an option to check it straight away; " +
      "your running score is shown at the bottom of the screen. Each answer links to the topic to review.</p>" + '<div class="quiz" id="quiz">';
    Q.mcq.forEach(function (set, si) {
      var id = "mcq-set-" + (si + 1), rng = "Q" + n + "–" + (n + set.items.length - 1);
      toc.push([id, set.title + " (" + rng + ")"]);
      h += '<h2 id="' + id + '" class="set-head">' + esc(set.title) + " <small>" + rng + "</small></h2>";
      set.items.forEach(function (it) {
        h += '<div class="q" data-answer="' + esc(it.a) + '"><p class="q-stem"><span class="q-n">' + n + "</span>" + inline(it.q) + '</p><div class="opts">';
        it.o.forEach(function (o, j) {
          var l = "abcd".charAt(j);
          h += '<button type="button" class="opt" data-l="' + l + '"><b>' + l + "</b><span>" + inline(o) + "</span></button>";
        });
        h += '</div><div class="q-feedback"><span class="verdict"></span> ' + inline(it.e) +
          ' <span class="q-review">' + (it.r ? topicLink(it.r, "Review " + esc(it.r)) : "") + "</span></div></div>";
        key += "<tr><td>" + n + "</td><td><b>" + esc(it.a) + "</b></td><td>" + inline(it.e) + "</td><td>" + (it.r ? topicLink(it.r, esc(it.r)) : "") + "</td></tr>";
        n++;
      });
    });
    h += '<div class="quiz-score" id="quiz-score">Answer the questions to see your score.</div>' +
      '<button type="button" class="btn ghost" id="quiz-reset">Reset quiz</button></div>';
    h += '<details class="answers"><summary>Show the full answer key (' + total + ' questions)</summary><div class="answers-body">' +
      '<div class="table-wrap"><table class="data"><thead><tr><th>Q</th><th>Answer</th><th>Explanation</th><th>Review</th></tr></thead><tbody>' +
      key + "</tbody></table></div></div></details>";
    app.innerHTML = h;
    addToc(toc);
  })();
  (function buildStructured() {
    var app = document.getElementById("sq-app");
    if (!app || !Q) return;
    var total = countQuestions("structured"), n = 1, toc = [];
    var h = '<p class="quiz-intro">' + total + " exam-style questions with marks. Write your answer first, then open " +
      "“Show model answer” to check it. Each answer links to the topic to review.</p>";
    Q.structured.forEach(function (set, si) {
      var id = "sq-set-" + (si + 1), rng = "S" + n + "–S" + (n + set.items.length - 1);
      toc.push([id, set.title + " (" + rng + ")"]);
      h += '<h2 id="' + id + '" class="set-head">' + esc(set.title) + " <small>" + rng + "</small></h2>";
      set.items.forEach(function (it) {
        var marks = it.m ? ' <span class="marks">[' + it.m + " mark" + (it.m > 1 ? "s" : "") + "]</span>" : "";
        h += '<div class="sq"><div class="sq-stem"><span class="q-n">S' + n + '</span><div class="sq-q">' + renderAnswer(it.q).replace(/<\/p>$/, marks + "</p>") + "</div></div>" +
          '<details class="answers"><summary>Show model answer</summary><div class="answers-body">' + renderAnswer(it.a) +
          (it.r ? '<p class="q-review">' + topicLink(it.r, "Review " + esc(it.r)) + "</p>" : "") + "</div></details></div>";
        n++;
      });
    });
    app.innerHTML = h;
    addToc(toc);
  })();

  /* ---------- storage ---------- */
  var store = {
    get: function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage disabled */ } }
  };
  var KEY = "oop-";

  /* ---------- mobile menu ---------- */
  var menuBtn = document.getElementById("menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () { body.classList.toggle("nav-open"); });
    document.querySelector(".content").addEventListener("click", function () { body.classList.remove("nav-open"); });
  }
  var active = document.querySelector(".side-ch a.active");
  if (active) active.scrollIntoView({ block: "center" });

  /* ---------- progress ---------- */
  var visited = store.get(KEY + "visited", {});
  if (!isHome) { visited[page] = 1; store.set(KEY + "visited", visited); }
  document.querySelectorAll(".side-ch li a").forEach(function (a) {
    if (visited[fileOf(a.getAttribute("href"))]) a.classList.add("done");
  });
  document.querySelectorAll(".topic-card").forEach(function (c) {
    if (visited[c.getAttribute("data-file")]) c.classList.add("done");
  });
  document.querySelectorAll(".chapter-card").forEach(function (c) {
    var files = (c.getAttribute("data-files") || "").split(" ").filter(Boolean);
    var n = files.filter(function (f) { return visited[f]; }).length;
    var pct = files.length ? Math.round((n / files.length) * 100) : 0;
    c.querySelector(".progress i").style.width = pct + "%";
    c.querySelector(".cc-pct").textContent = pct === 0 ? "Not started" : pct === 100 ? "Completed ✓" : pct + "% of topics opened";
  });

  /* ---------- back to top ---------- */
  var top = document.getElementById("to-top");
  if (top) {
    window.addEventListener("scroll", function () { top.classList.toggle("show", window.scrollY > 600); });
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- search ---------- */
  var q = document.getElementById("q"), box = document.getElementById("results"), sel = -1;
  function search(term) {
    var words = term.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return (window.SEARCH_INDEX || []).map(function (p) {
      var t = p.t.toLowerCase(), x = p.x.toLowerCase(), score = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i], inT = t.indexOf(w) >= 0, inX = x.indexOf(w);
        if (!inT && inX < 0) return null;
        score += (inT ? 10 : 0) + (inX >= 0 ? 1 + Math.min(5, x.split(w).length - 1) : 0);
      }
      return { p: p, score: score };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 12);
  }
  function snippet(text, w) {
    var i = text.toLowerCase().indexOf(w);
    if (i < 0) return esc(text.slice(0, 110)) + "…";
    var s = Math.max(0, i - 50), part = text.slice(s, i + 80);
    return (s ? "…" : "") + esc(part).replace(new RegExp("(" + esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>") + "…";
  }
  if (q) {
    q.addEventListener("input", function () {
      var term = q.value.trim(), res = search(term);
      sel = -1;
      if (!term) { box.classList.remove("open"); return; }
      box.innerHTML = res.length ? res.map(function (r) {
        return '<a href="' + PRE + r.p.u + '"><b>' + esc(r.p.t) + "</b><small>" + esc(r.p.c) + " · " + snippet(r.p.x, term.toLowerCase().split(/\s+/)[0]) + "</small></a>";
      }).join("") : '<div class="none">No matching topics.</div>';
      box.classList.add("open");
    });
    q.addEventListener("keydown", function (e) {
      var links = box.querySelectorAll("a");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
        links.forEach(function (l, i) { l.classList.toggle("sel", i === sel); });
      } else if (e.key === "Enter" && links.length) {
        window.location.href = links[Math.max(sel, 0)].getAttribute("href");
      } else if (e.key === "Escape") { box.classList.remove("open"); q.blur(); }
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".search")) box.classList.remove("open"); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "/" && document.activeElement !== q && !/input|select|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
    });
  }

  /* ---------- syntax highlighting (Java, pseudocode, C++, Python) ---------- */
  function span(cls, text) { return cls ? '<span class="' + cls + '">' + esc(text) + "</span>" : esc(text); }
  function lex(src, rules) {
    var re = new RegExp(rules.map(function (r) { return "(" + r[0] + ")"; }).join("|"), "gm");
    var out = "", last = 0, m;
    while ((m = re.exec(src))) {
      if (!m[0]) { re.lastIndex++; continue; }
      var cls = "";
      for (var i = 0; i < rules.length; i++) { if (m[i + 1] !== undefined) { cls = rules[i][1]; break; } }
      out += esc(src.slice(last, m.index)) + span(cls, m[0]);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  var STR = "'(?:\\\\.|[^'\\\\\\n])*'|\"(?:\\\\.|[^\"\\\\\\n])*\"";
  var NUM = ["\\b\\d+(?:\\.\\d+)?[fFdDlL]?\\b", "tk-num"];
  var TYPE = ["\\b[A-Z]\\w*", "tk-type"];
  var FN = ["\\b[a-z_]\\w*(?=\\s*\\()", "tk-fn"];
  var JAVA_RULES = [
    ["\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/", "tk-com"],
    [STR, "tk-str"],
    ["@\\w+", "tk-pre"],
    ["\\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|" +
      "import|instanceof|int|interface|long|new|package|private|protected|public|record|return|short|static|super|switch|synchronized|this|throw|throws|" +
      "transient|try|var|void|volatile|while)\\b", "tk-kw"],
    ["\\b(?:true|false|null)\\b|\\b[A-Z][A-Z0-9]*_[A-Z0-9_]+\\b|\\bPI\\b", "tk-const"],
    TYPE, FN, NUM
  ];
  var CPP_RULES = [
    ["^\\s*#\\w+[^\\n]*", "tk-pre"],
    ["\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/", "tk-com"],
    [STR, "tk-str"],
    ["\\b(?:auto|bool|break|case|char|class|const|delete|do|double|else|for|if|int|namespace|new|override|private|protected|public|return|" +
      "static|std|struct|this|using|virtual|void|while)\\b", "tk-kw"],
    ["\\b(?:true|false|nullptr|NULL)\\b", "tk-const"],
    ["~\\w+", "tk-fn"],
    TYPE, FN, NUM
  ];
  var PY_RULES = [
    ["#[^\\n]*", "tk-com"],
    [STR, "tk-str"],
    ["\\b(?:and|as|class|def|del|elif|else|except|for|from|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with)\\b", "tk-kw"],
    ["\\b(?:True|False|None|self)\\b", "tk-const"],
    ["\\b__\\w+__\\b", "tk-fn"],
    TYPE, FN, NUM
  ];
  var PSEUDO_RULES = [
    ["\\/\\/[^\\n]*", "tk-com"],
    [STR, "tk-str"],
    ["\\b(?:BEGIN|END|READ|PRINT|IF|THEN|ELSE|WHILE|DO|FOR|TO|STEP|REPEAT|UNTIL|PROCEDURE|FUNCTION|RETURN|CALL|MOD|DIV|AND|OR|NOT)\\b", "tk-kw"],
    ["\\b(?:true|false|TRUE|FALSE)\\b", "tk-const"],
    ["\\b[a-zA-Z_]\\w*(?=\\()", "tk-fn"],
    NUM
  ];
  function highlight(src, lang) {
    var rules = { java: JAVA_RULES, cpp: CPP_RULES, python: PY_RULES, pseudo: PSEUDO_RULES }[lang];
    return rules ? lex(src, rules) : esc(src);
  }
  function highlightAll(root) {
    root.querySelectorAll("pre code[class*='lang-']").forEach(function (c) {
      if (c.getAttribute("data-hl")) return;
      c.innerHTML = highlight(c.textContent, (/lang-(\w+)/.exec(c.className) || [])[1]);
      c.setAttribute("data-hl", "1");
    });
  }
  highlightAll(document);
  function copyText(text, b) {
    var done = function () { b.textContent = "Copied ✓"; setTimeout(function () { b.textContent = "Copy"; }, 1500); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done);
    else { var t = document.createElement("textarea"); t.value = text; body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); done(); }
  }
  document.querySelectorAll(".code .copy").forEach(function (b) {
    b.addEventListener("click", function () { copyText(b.closest(".code").querySelector("code").textContent, b); });
  });

  /* ---------- quiz ---------- */
  var quiz = document.getElementById("quiz");
  if (quiz) {
    var qs = quiz.querySelectorAll(".q"), scoreEl = document.getElementById("quiz-score");
    var update = function () {
      var done = quiz.querySelectorAll(".q.done").length, ok = quiz.querySelectorAll(".q.ok").length;
      scoreEl.textContent = done ? "Score: " + ok + " / " + done + " answered" + (done === qs.length ? "  (" + Math.round(ok * 100 / qs.length) + "%)" : "") : "Answer the questions to see your score.";
    };
    qs.forEach(function (qq) {
      qq.querySelectorAll(".opt").forEach(function (o) {
        o.addEventListener("click", function () {
          if (qq.classList.contains("done")) return;
          var right = o.getAttribute("data-l") === qq.getAttribute("data-answer");
          qq.classList.add("done", right ? "ok" : "bad");
          o.classList.add(right ? "right" : "wrong");
          var correct = qq.querySelector('.opt[data-l="' + qq.getAttribute("data-answer") + '"]');
          if (correct) correct.classList.add("right");
          qq.querySelector(".verdict").textContent = right ? "Correct!" : "Not quite. The answer is (" + qq.getAttribute("data-answer") + ").";
          update();
        });
      });
    });
    document.getElementById("quiz-reset").addEventListener("click", function () {
      qs.forEach(function (qq) {
        qq.classList.remove("done", "ok", "bad");
        qq.querySelectorAll(".opt").forEach(function (o) { o.classList.remove("right", "wrong"); });
      });
      update();
    });
  }

  /* ---------- topic checklist ---------- */
  var skills = store.get(KEY + "skills", {});
  document.querySelectorAll(".checklist input").forEach(function (cb) {
    var k = cb.getAttribute("data-key");
    cb.checked = !!skills[k];
    cb.addEventListener("change", function () { skills[k] = cb.checked; store.set(KEY + "skills", skills); });
  });

  /* ---------- programming labs ---------- */
  function presetButtons(list) {
    return '<div class="lab-presets">' + list.map(function (p, i) { return '<button type="button" data-i="' + i + '">' + esc(p) + "</button>"; }).join("") + "</div>";
  }
  function shuffled(n) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)), t = a[j]; a[j] = a[k]; a[k] = t; }
    return a;
  }

  /* multiple-choice drill shared by the symbol, modifier and relationship labs.
     items: { p: prompt html, o: option labels, a: correct label, e: explanation html } */
  function choiceQuiz(el, title, hint, items) {
    el.innerHTML = "<h4>" + title + '</h4><p class="lab-hint">' + hint + "</p>" +
      '<div class="cq-card"><div class="cq-p"></div><div class="lab-presets cq-opts"></div></div><div class="lab-msg cq-msg"></div>' +
      '<div class="cq-foot"><span class="pq-score">Score: 0 / 0</span><button type="button" class="btn cq-next">Next question →</button></div>';
    var P = el.querySelector(".cq-p"), O = el.querySelector(".cq-opts"), M = el.querySelector(".cq-msg"), S = el.querySelector(".pq-score");
    var deck = [], cur = null, done = false, right = 0, asked = 0;
    var next = function () {
      if (!deck.length) deck = shuffled(items.length);
      cur = items[deck.pop()];
      done = false;
      P.innerHTML = cur.p;
      O.innerHTML = cur.o.map(function (o, i) { return '<button type="button" data-i="' + i + '">' + o + "</button>"; }).join("");
      M.className = "lab-msg cq-msg";
      M.innerHTML = "";
    };
    O.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || done) return;
      done = true;
      asked++;
      var ok = cur.o[+b.getAttribute("data-i")] === cur.a;
      if (ok) right++;
      O.querySelectorAll("button").forEach(function (x) {
        if (cur.o[+x.getAttribute("data-i")] === cur.a) x.classList.add("right");
        else if (x === b) x.classList.add("wrong");
      });
      M.className = "lab-msg cq-msg " + (ok ? "ok" : "err");
      M.innerHTML = (ok ? "✓ Correct. " : "✗ Not quite. The answer is <b>" + cur.a + "</b>. ") + cur.e;
      S.textContent = "Score: " + right + " / " + asked;
    });
    el.querySelector(".cq-next").addEventListener("click", next);
    next();
  }

  /* flowchart symbol quiz (1.2.1) */
  var fl = document.getElementById("flow-lab");
  if (fl) {
    var shape = function (inner) {
      return '<svg viewBox="0 0 200 90" width="200" height="90" aria-hidden="true"><g fill="#e0e7ff" stroke="#4f46e5" stroke-width="3">' + inner + "</g></svg>";
    };
    var SYM = [
      ["Terminator", shape('<rect x="30" y="20" width="140" height="50" rx="25"/>'), "The oval marks <b>Start</b> and <b>Stop</b>. A flowchart has exactly one Start."],
      ["Process", shape('<rect x="35" y="18" width="130" height="54" rx="3"/>'), "A rectangle holds a calculation or assignment such as <code>total = total + i</code>."],
      ["Input/Output", shape('<polygon points="55,18 175,18 145,72 25,72"/>'), "A parallelogram reads a value (READ) or displays a result (PRINT)."],
      ["Decision", shape('<polygon points="100,8 170,45 100,82 30,45"/>'), "A diamond asks a yes/no question and has exactly two labelled exits."],
      ["Flow line", shape('<line x1="25" y1="45" x2="160" y2="45" fill="none"/><polygon points="175,45 155,34 155,56" fill="#4f46e5"/>'), "An arrow shows the direction of flow from one step to the next."],
      ["Connector", shape('<circle cx="100" cy="45" r="22"/><text x="100" y="53" text-anchor="middle" font-size="22" font-weight="700" fill="#4f46e5" stroke="none">A</text>'),
        "A small circle joins parts of a chart, for example to continue on another page, so that flow lines do not cross."]
    ];
    var names = SYM.map(function (s) { return s[0]; });
    choiceQuiz(fl, "Flowchart symbol quiz", "Name each symbol. Read the explanation after every answer: knowing what each symbol is <em>used for</em> matters as much as its name.",
      SYM.map(function (s) { return { p: "Which flowchart symbol is this?" + s[1], o: names, a: s[0], e: s[2] }; }));
  }

  /* trace table stepper (1.4.1) */
  var tr = document.getElementById("trace-lab");
  if (tr) {
    var TR_CODE = ["BEGIN", "  READ n", "  total = 0", "  i = 1", "  WHILE i <= n DO", "    total = total + i", "    i = i + 1", "  END WHILE", "  PRINT total", "END"];
    tr.innerHTML = '<h4>Trace table stepper</h4><p class="lab-hint">Choose <code>n</code>, then press <b>Step</b> to run one line at a time. ' +
      "Predict the next row before you press. The highlighted line is the one that has just run, and a changed value is shaded.</p>" +
      '<div class="tr-bar"><label class="lab-field">n (0 to 12)<input type="text" class="tr-n" value="4" inputmode="numeric" spellcheck="false"></label>' +
      '<div class="lab-presets"><button type="button" class="tr-step">Step ▸</button><button type="button" class="tr-all">Run to the end</button><button type="button" class="tr-reset">Reset</button></div></div>' +
      '<div class="tr-grid"><ol class="tr-code">' + TR_CODE.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ol>" +
      '<div class="tr-table"></div></div><div class="lab-msg tr-msg"></div>';
    var trIn = tr.querySelector(".tr-n"), trTab = tr.querySelector(".tr-table"), trMsg = tr.querySelector(".tr-msg"), trLines = tr.querySelectorAll(".tr-code li");
    var steps = [], pos = 0;
    var build = function (n) {
      var s = [], v = { n: "", i: "", total: "", cond: "", out: "" };
      var push = function (line, ch) { var r = { line: line, ch: ch }; for (var k in v) r[k] = v[k]; s.push(r); v.cond = ""; };
      v.n = n; push(1, "n");
      v.total = 0; push(2, "total");
      v.i = 1; push(3, "i");
      for (;;) {
        var c = v.i <= n;
        v.cond = c ? "true" : "false";
        push(4, "cond");
        if (!c) break;
        v.total += v.i; push(5, "total");
        v.i += 1; push(6, "i");
      }
      v.out = v.total; push(8, "out");
      return s;
    };
    var show = function () {
      trLines.forEach(function (li, k) { li.classList.toggle("on", pos > 0 && steps[pos - 1].line === k); });
      var h = '<div class="table-wrap"><table class="data"><thead><tr><th>Line</th><th>n</th><th>i</th><th>total</th><th>i &lt;= n</th><th>Output</th></tr></thead><tbody>';
      for (var k = 0; k < pos; k++) {
        var r = steps[k];
        h += "<tr><td>" + (r.line + 1) + "</td>" + ["n", "i", "total", "cond", "out"].map(function (f) {
          return "<td" + (r.ch === f ? ' class="ch"' : "") + ">" + esc(r[f]) + "</td>";
        }).join("") + "</tr>";
      }
      if (!pos) h += '<tr><td colspan="6">Press Step to run the first line.</td></tr>';
      trTab.innerHTML = h + "</tbody></table></div>";
      var end = pos === steps.length;
      trMsg.className = "lab-msg tr-msg" + (end ? " ok" : "");
      trMsg.textContent = end ? "Finished after " + steps.length + " steps. Output: " + steps[pos - 1].out + ". Check: 1 + 2 + … + n = n(n + 1) / 2 = " +
        (steps[0].n * (steps[0].n + 1) / 2) + "." : "";
      tr.querySelector(".tr-step").disabled = end;
    };
    var reset = function () {
      var n = Number(trIn.value), ok = /^\d{1,2}$/.test(trIn.value.trim()) && n <= 12;
      trIn.classList.toggle("bad", !ok);
      if (!ok) return;
      steps = build(n);
      pos = 0;
      show();
    };
    tr.querySelector(".tr-step").addEventListener("click", function () { if (pos < steps.length) { pos++; show(); } });
    tr.querySelector(".tr-all").addEventListener("click", function () { pos = steps.length; show(); });
    tr.querySelector(".tr-reset").addEventListener("click", reset);
    trIn.addEventListener("input", reset);
    reset();
  }

  /* grade program tester (1.4.2) */
  var gr = document.getElementById("grade-lab");
  if (gr) {
    var GR_PRE = ["80", "75", "74", "65", "64", "50", "49", "0", "100", "-5", "101", "abc"];
    var BOUND = { 0: 1, 49: 1, 50: 1, 64: 1, 65: 1, 74: 1, 75: 1, 100: 1 };
    var gradeOk = function (m) { return m >= 75 ? "A" : m >= 65 ? "B" : m >= 50 ? "C" : "F"; };
    var gradeBug = function (m) { return m > 75 ? "A" : m > 65 ? "B" : m > 50 ? "C" : "F"; };
    gr.innerHTML = '<h4>Grade program tester</h4><p class="lab-hint">The rules: A for 75 to 100, B for 65 to 74, C for 50 to 64, F for 0 to 49, and anything else is <b>Invalid</b>. ' +
      "Add test inputs to build a test table. Then switch to the buggy program (it uses <code>&gt;</code> instead of <code>&gt;=</code> and never rejects invalid marks) " +
      "and see which of your tests catch the bugs.</p>" +
      '<div class="lab-controls"><label>Program under test<select class="gr-prog"><option value="ok">Correct program</option><option value="bug">Buggy program</option></select></label>' +
      '<label>Marks<input type="text" class="gr-in" value="74" spellcheck="false"></label></div>' +
      '<div class="lab-presets"><button type="button" class="gr-add">Add test</button><button type="button" class="gr-std">Add the standard set</button><button type="button" class="gr-clear">Clear</button></div>' +
      '<div class="gr-out"></div><div class="lab-msg gr-msg"></div>';
    var tests = [];
    var classify = function (s) {
      var t = s.trim();
      if (!/^-?\d+$/.test(t)) return { kind: "Invalid", m: null };
      var m = Number(t);
      if (m < 0 || m > 100) return { kind: "Invalid", m: m };
      return { kind: BOUND[m] ? "Boundary" : "Normal", m: m };
    };
    var render = function () {
      var bug = gr.querySelector(".gr-prog").value === "bug", fails = 0;
      var h = '<div class="table-wrap"><table class="data"><thead><tr><th>ID</th><th>Input</th><th>Type</th><th>Expected</th><th>Actual</th><th>Pass?</th></tr></thead><tbody>';
      tests.forEach(function (t, k) {
        var c = classify(t), exp = c.kind === "Invalid" ? "Invalid" : gradeOk(c.m), act;
        if (!bug) act = exp;
        else act = c.m === null ? "Error: not a number" : gradeBug(c.m);
        var pass = act === exp;
        if (!pass) fails++;
        h += "<tr><td>T" + (k + 1) + "</td><td><code>" + esc(t) + "</code></td><td>" + c.kind + "</td><td>" + exp + "</td><td>" + esc(act) + "</td><td" +
          (pass ? ">✓" : ' class="lab-bad">✗') + "</td></tr>";
      });
      if (!tests.length) h += '<tr><td colspan="6">No tests yet. Add a value or the standard set.</td></tr>';
      gr.querySelector(".gr-out").innerHTML = h + "</tbody></table></div>";
      var msg = gr.querySelector(".gr-msg");
      if (!tests.length) { msg.className = "lab-msg gr-msg"; msg.textContent = ""; return; }
      var kinds = {};
      tests.forEach(function (t) { kinds[classify(t).kind] = 1; });
      var missing = ["Normal", "Boundary", "Invalid"].filter(function (k) { return !kinds[k]; });
      msg.className = "lab-msg gr-msg " + (fails || missing.length ? "err" : "ok");
      msg.textContent = (bug ? (fails ? fails + " test" + (fails > 1 ? "s" : "") + " caught the bugs. " : "No test caught the bugs yet: try the boundary values. ") :
        "All tests pass on the correct program. ") + (missing.length ? "Your table has no " + missing.join(" or ") + " data yet." : "Your table covers normal, boundary and invalid data.");
    };
    var add = function (v) { if (v.trim() && tests.length < 20) tests.push(v.trim()); render(); };
    gr.querySelector(".gr-add").addEventListener("click", function () { add(gr.querySelector(".gr-in").value); });
    gr.querySelector(".gr-in").addEventListener("keydown", function (e) { if (e.key === "Enter") add(gr.querySelector(".gr-in").value); });
    gr.querySelector(".gr-std").addEventListener("click", function () { tests = GR_PRE.slice(); render(); });
    gr.querySelector(".gr-clear").addEventListener("click", function () { tests = []; render(); });
    gr.querySelector(".gr-prog").addEventListener("change", render);
    render();
  }

  /* garbage collection stepper (3.2.2) */
  var gc = document.getElementById("gc-lab");
  if (gc) {
    var GC_CODE = ['Student a = new Student("Nimal", 80);', 'Student b = new Student("Kamala", 60);', "a = b;", "b = null;", "a = null;"];
    var GC_STEPS = [
      { a: undefined, b: undefined, objs: [], note: "Press Next to run the first line." },
      { a: 1, b: undefined, objs: [1], note: "<code>new</code> creates object 1 on the heap and the constructor sets its fields. The reference <code>a</code> on the stack holds its address." },
      { a: 1, b: 2, objs: [1, 2], note: "A second object is created. Each reference points to its own object." },
      { a: 2, b: 2, objs: [1, 2], note: "<code>a</code> now points to object 2 as well. Nothing refers to object 1 any more, so it is <b>eligible for garbage collection</b>." },
      { a: 2, b: null, objs: [1, 2], note: "<code>b</code> is set to <code>null</code>, but <code>a</code> still refers to object 2, so object 2 is <b>not</b> eligible." },
      { a: null, b: null, objs: [1, 2], note: "Now no reference reaches object 2 either: both objects are eligible. The garbage collector frees them at a time it chooses; <code>System.gc()</code> can only request a collection." }
    ];
    var OBJ = { 1: 'Student { name = "Nimal", marks = 80 }', 2: 'Student { name = "Kamala", marks = 60 }' };
    gc.innerHTML = '<h4>Garbage collection stepper</h4><p class="lab-hint">Step through the example one line at a time. Watch which objects can still be reached from a reference on the stack.</p>' +
      '<ol class="gc-code">' + GC_CODE.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ol>" +
      '<div class="lab-presets"><button type="button" class="gc-back">◂ Back</button><button type="button" class="gc-next">Next ▸</button><button type="button" class="gc-reset">Reset</button></div>' +
      '<div class="gc-stage"><div class="gc-col"><h5>Stack (references)</h5><div class="gc-refs"></div></div><div class="gc-col"><h5>Heap (objects)</h5><div class="gc-objs"></div></div></div>' +
      '<div class="lab-msg gc-msg"></div>';
    var gpos = 0;
    var refTxt = function (v) { return v === undefined ? '<span class="gc-empty">not declared yet</span>' : v === null ? "<b>null</b>" : "→ object " + v; };
    var gshow = function () {
      var s = GC_STEPS[gpos];
      gc.querySelectorAll(".gc-code li").forEach(function (li, k) { li.classList.toggle("on", k === gpos - 1); });
      gc.querySelector(".gc-refs").innerHTML = ["a", "b"].map(function (r) { return '<div class="gc-ref"><code>' + r + "</code><span>" + refTxt(s[r]) + "</span></div>"; }).join("");
      gc.querySelector(".gc-objs").innerHTML = s.objs.length ? s.objs.map(function (o) {
        var by = ["a", "b"].filter(function (r) { return s[r] === o; });
        return '<div class="gc-obj' + (by.length ? "" : " dead") + '"><b>object ' + o + "</b> " + esc(OBJ[o]) + "<small>" +
          (by.length ? "reachable from " + by.join(" and ") : "unreachable: eligible for garbage collection") + "</small></div>";
      }).join("") : '<span class="gc-empty">empty</span>';
      var msg = gc.querySelector(".gc-msg");
      msg.className = "lab-msg gc-msg" + (gpos ? " ok" : "");
      msg.innerHTML = (gpos ? "Line " + gpos + ": " : "") + s.note;
      gc.querySelector(".gc-back").disabled = !gpos;
      gc.querySelector(".gc-next").disabled = gpos === GC_STEPS.length - 1;
    };
    gc.querySelector(".gc-next").addEventListener("click", function () { if (gpos < GC_STEPS.length - 1) { gpos++; gshow(); } });
    gc.querySelector(".gc-back").addEventListener("click", function () { if (gpos) { gpos--; gshow(); } });
    gc.querySelector(".gc-reset").addEventListener("click", function () { gpos = 0; gshow(); });
    gshow();
  }

  /* access modifier quiz (3.3.1) */
  var ac = document.getElementById("access-lab");
  if (ac) {
    var MODS = [["private", "visible only inside the class that declares it", [1, 0, 0, 0]],
      ["default (no keyword)", "visible inside its own package only", [1, 1, 0, 0]],
      ["protected", "visible inside its own package and in subclasses in other packages", [1, 1, 1, 0]],
      ["public", "visible everywhere", [1, 1, 1, 1]]];
    var LOCS = ["the <b>same class</b> (inside <code>Account</code> itself)", "<b>another class in the same package</b>",
      "a <b>subclass in a different package</b>", "an <b>unrelated class in a different package</b>"];
    var acItems = [];
    MODS.forEach(function (m) {
      LOCS.forEach(function (l, k) {
        acItems.push({ p: "Class <code>Account</code> has a <code>" + m[0].split(" ")[0] + "</code> attribute" + (m[0].indexOf("default") === 0 ? " (declared with no access keyword)" : "") +
          ". Can code in " + l + " use it directly?", o: ["Yes", "No"], a: m[2][k] ? "Yes" : "No", e: "A " + m[0] + " member is " + m[1] + "." });
      });
    });
    choiceQuiz(ac, "Access modifier quiz", "Decide whether each access is allowed. All four access levels and all four places are mixed at random.", acItems);
  }

  /* relationship classifier (4.4.1) */
  var rl = document.getElementById("rel-lab");
  if (rl) {
    var KINDS = ["Association", "Aggregation", "Composition", "Inheritance"];
    var PAIRS = [
      ["Teacher", "Student", "Association", "A teacher teaches students, but neither is part of the other and both exist independently."],
      ["Doctor", "Patient", "Association", "A doctor treats patients; they only use each other and have independent lifetimes."],
      ["Customer", "Order", "Association", "A customer places orders, but an order is not a part of the customer."],
      ["Department", "Teacher", "Aggregation", "A department has teachers, but the teachers still exist if the department closes."],
      ["Library", "Book", "Aggregation", "A library has books, but a book is created outside and can move to another library."],
      ["Team", "Player", "Aggregation", "A team has players, and a player can leave and join another team."],
      ["Playlist", "Song", "Aggregation", "Deleting a playlist does not delete the songs, and one song can be in many playlists."],
      ["House", "Room", "Composition", "Rooms are part of the house and are destroyed with it."],
      ["Human", "Heart", "Composition", "The heart is part of the body and is not shared with another body."],
      ["Invoice", "InvoiceLine", "Composition", "An invoice line has no meaning outside its invoice and is created by it."],
      ["Book", "Chapter", "Composition", "Chapters belong to one book and disappear with it."],
      ["Car", "Engine", "Composition", "In this module's example, the Car creates its own Engine inside its constructor and never shares it."],
      ["Dog", "Animal", "Inheritance", "A Dog <b>is an</b> Animal: use <code>extends</code>, not a has-a relationship."],
      ["Manager", "Employee", "Inheritance", "A Manager <b>is an</b> Employee with extra behaviour."],
      ["Circle", "Shape", "Inheritance", "A Circle <b>is a</b> Shape and overrides <code>area()</code>."]
    ];
    choiceQuiz(rl, "Relationship classifier", "Choose the relationship for each pair. First ask \"is X a kind of Y?\" (inheritance). If not, ask whether one is a part of the other, " +
      "and whether the part can live without the whole.", PAIRS.map(function (p) {
        return { p: "How are <b>" + p[0] + "</b> and <b>" + p[1] + "</b> related?", o: KINDS, a: p[2], e: p[3] };
      }));
  }
})();
