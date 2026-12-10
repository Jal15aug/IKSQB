// SWAYAM Exam Prep - App Controller (Routing, Flowcharts, Question Bank, Quiz, Search & Dark Mode)

(function () {
  "use strict";

  var NOTES = window.SWAYAM_NOTES;
  var QB = window.SWAYAM_QUESTIONS;
  var UNIT_ORDER = ["unit-1", "unit-2", "unit-3", "unit-4"];

  var STORAGE_KEYS = {
    revised: "swayam_iks_revised_v1",
    mcq: "swayam_iks_mcq_v1",
    theme: "swayam_iks_theme_v1"
  };

  function loadJson(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Ignore storage failures in restricted modes
    }
  }

  function loadString(key, fallback) {
    try {
      var v = window.localStorage.getItem(key);
      return v !== null ? v : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveString(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage failures
    }
  }

  var state = {
    route: "home",
    qbTab: "sixMark",
    unitFilter: "all",
    openAnswers: {},
    revised: loadJson(STORAGE_KEYS.revised, {}),
    mcqAns: loadJson(STORAGE_KEYS.mcq, {}),
    theme: loadString(STORAGE_KEYS.theme, "light")
  };

  var shell = document.getElementById("app-shell");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var themeToggle = document.getElementById("theme-toggle");
  var themeIcon = document.getElementById("theme-icon");
  var backToTop = document.getElementById("back-to-top");

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\x22/g, "&quot;")
      .replace(/\x27/g, "&#39;");
  }

  function splitStepText(text) {
    var idx = String(text || "").indexOf(":");
    if (idx > 0 && idx < 42) {
      return {
        title: text.slice(0, idx).trim(),
        body: text.slice(idx + 1).trim()
      };
    }
    return { title: text, body: "" };
  }

  function formatPoint(text) {
    var idx = String(text || "").indexOf(":");
    if (idx > 0 && idx < 64) {
      return "<strong>" + esc(text.slice(0, idx + 1)) + "</strong> " + esc(text.slice(idx + 1).trim());
    }
    return esc(text);
  }

  function countAllTopics() {
    var total = 0;
    var done = 0;
    UNIT_ORDER.forEach(function (uid) {
      var u = NOTES.units[uid];
      u.topics.forEach(function (t) {
        total += 1;
        if (state.revised[t.id]) {
          done += 1;
        }
      });
    });
    return { total: total, done: done };
  }

  function countUnitTopics(uid) {
    var u = NOTES.units[uid];
    var total = u.topics.length;
    var done = 0;
    u.topics.forEach(function (t) {
      if (state.revised[t.id]) {
        done += 1;
      }
    });
    return { total: total, done: done };
  }

  function countMcqScore() {
    var answered = 0;
    var correct = 0;
    QB.mcqs.forEach(function (m) {
      if (Object.prototype.hasOwnProperty.call(state.mcqAns, m.num)) {
        answered += 1;
        if (state.mcqAns[m.num] === m.ans) {
          correct += 1;
        }
      }
    });
    return { answered: answered, correct: correct, total: QB.mcqs.length };
  }

  function updateTopNavActive() {
    var pills = document.querySelectorAll(".main-nav .nav-pill");
    pills.forEach(function (btn) {
      var r = btn.getAttribute("data-route");
      if (r === state.route) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  function renderFlowchart(fc) {
    if (!fc) return "";
    var html = '<div class="flow-box">';
    if (fc.caption) {
      html += '<div class="flow-caption">' + esc(fc.caption) + "</div>";
    }
    if (fc.steps && fc.steps.length) {
      html += '<div class="flow-row">';
      fc.steps.forEach(function (step, idx) {
        if (idx > 0) {
          html += '<div class="flow-arrow" aria-hidden="true">&rarr;</div>';
        }
        var parsed = splitStepText(step.text);
        var colorClass = step.color ? " " + esc(step.color) : "";
        html += '<div class="flow-node' + colorClass + '">';
        html += "<strong>" + esc(parsed.title) + "</strong>";
        if (parsed.body) {
          html += "<span>" + esc(parsed.body) + "</span>";
        }
        html += "</div>";
      });
      html += "</div>";
    }
    if (fc.branches && fc.branches.length) {
      html += '<div class="flow-split">';
      fc.branches.forEach(function (branch) {
        var bColor = branch.color ? " " + esc(branch.color) : "";
        html += '<div class="flow-branch' + bColor + '">';
        html += '<div class="flow-branch-title">' + esc(branch.title) + "</div>";
        if (branch.steps && branch.steps.length) {
          html += "<ul>";
          branch.steps.forEach(function (item) {
            html += "<li>" + esc(item) + "</li>";
          });
          html += "</ul>";
        }
        html += "</div>";
      });
      html += "</div>";
    }
    html += "</div>";
    return html;
  }

  function renderTable(tbl) {
    if (!tbl || !tbl.headers || !tbl.rows) return "";
    var html = '<div class="table-wrap"><table class="study-table"><thead><tr>';
    tbl.headers.forEach(function (h) {
      html += "<th>" + esc(h) + "</th>";
    });
    html += "</tr></thead><tbody>";
    tbl.rows.forEach(function (row) {
      html += "<tr>";
      row.forEach(function (cell, idx) {
        html += idx === 0 ? "<td><strong>" + esc(cell) + "</strong></td>" : "<td>" + esc(cell) + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }

  function renderTopicCard(topic) {
    var isDone = Boolean(state.revised[topic.id]);
    var html = '<article class="topic-card' + (isDone ? " revised" : "") + '" id="' + esc(topic.id) + '">';
    html += '<div class="topic-header"><div>';
    html += '<span class="topic-kicker">' + esc(topic.kicker) + "</span>";
    html += "<h2>" + esc(topic.title) + "</h2>";
    html += "</div>";
    html += '<button class="revise-check-btn' + (isDone ? " checked" : "") + '" type="button" data-toggle-topic="' + esc(topic.id) + '">';
    html += isDone ? "&#10003; Revised" : "Mark Revised";
    html += "</button></div>";

    if (topic.lead) {
      html += '<p class="topic-lead">' + esc(topic.lead) + "</p>";
    }
    if (topic.flowchart) {
      html += renderFlowchart(topic.flowchart);
    }
    if (topic.table) {
      html += renderTable(topic.table);
    }
    if (topic.groups && topic.groups.length) {
      topic.groups.forEach(function (grp) {
        html += '<div class="note-group">';
        html += '<h3 class="note-group-title">' + esc(grp.heading) + "</h3>";
        html += '<ul class="note-list">';
        grp.pts.forEach(function (pt) {
          html += "<li>" + formatPoint(pt) + "</li>";
        });
        html += "</ul></div>";
      });
    }
    if (topic.callout) {
      html += '<div class="callout">';
      html += '<span class="callout-title">' + esc(topic.callout.title) + "</span>";
      html += esc(topic.callout.text);
      html += "</div>";
    }
    html += "</article>";
    return html;
  }

  function renderHome() {
    var prog = countAllTopics();
    var pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
    var mcqStat = countMcqScore();

    var html = "";
    html += '<section class="hero-banner">';
    html += '<div class="hero-top"><div>';
    html += '<span class="hero-kicker">SWAYAM IKS Course | Dr. Roli Pradhan</span>';
    html += "<h1>Units 1&ndash;4 Exam Revision &amp; 52-Question Bank</h1>";
    html += "<p>Super-clear, beginner-friendly revision notes with point-wise flowcharts plus solved answers to every 5-, 6-, 8-mark question and all 20 MCQs.</p>";
    html += "</div>";

    html += '<div class="hero-progress-box">';
    html += "<strong>Revision Readiness Tracker</strong>";
    html += '<div class="progress-bar-track"><div class="progress-bar-fill" style="width:' + pct + '%"></div></div>';
    html += '<div class="hero-progress-meta"><span>' + prog.done + " / " + prog.total + " topics revised (" + pct + '%)</span><span>MCQs: ' + mcqStat.correct + "/" + mcqStat.total + "</span></div>";
    html += "</div></div>";

    html += '<div class="note-group" style="margin-top:18px;background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.22);color:#fff;">';
    html += '<h3 class="note-group-title" style="color:#fef08a;">How to Revise Fast Before Exam</h3>';
    html += '<ul class="note-list" style="color:rgba(255,255,255,0.94);">';
    NOTES.howToUse.forEach(function (tip) {
      html += "<li>" + esc(tip) + "</li>";
    });
    html += "</ul></div>";
    html += "</section>";

    html += '<div class="section-header"><div>';
    html += '<span class="section-badge">Choose a Unit (Handy Revision Notes)</span>';
    html += "<h2>Select Any Unit From 1 to 4</h2>";
    html += "<p>Click any unit card below to open its easy-English point-wise flowcharts, comparison tables, and exam Answer Anchor.</p>";
    html += "</div></div>";

    html += '<section class="units-grid">';
    UNIT_ORDER.forEach(function (uid) {
      var u = NOTES.units[uid];
      var uProg = countUnitTopics(uid);
      html += '<button class="unit-card" type="button" data-open-unit="' + esc(uid) + '">';
      html += "<div>";
      html += '<div class="unit-card-top"><span class="unit-num-pill">' + esc(u.number) + '</span><span class="unit-time-pill">' + esc(u.readTime) + "</span></div>";
      html += "<h3>" + esc(u.shortTitle) + "</h3>";
      html += "<p>" + esc(u.subtitle) + "</p>";
      html += '<div class="unit-topic-chips">';
      u.chips.forEach(function (c) {
        html += '<span class="topic-chip">' + esc(c) + "</span>";
      });
      html += "</div></div>";
      html += '<div class="unit-card-footer">';
      html += '<span class="unit-progress-mini">' + uProg.done + "/" + uProg.total + " topics checked</span>";
      html += '<span class="unit-card-cta">Open Notes &rarr;</span>';
      html += "</div></button>";
    });
    html += "</section>";

    html += '<section class="qb-home-section">';
    html += '<div class="section-header"><div>';
    html += '<span class="section-badge bank">Complete Question Bank</span>';
    html += "<h2>52 SWAYAM Exam Practice Questions (Fully Solved)</h2>";
    html += "<p>Organized by mark pattern — open any section to study point-wise solved answers or test yourself with instant MCQ feedback.</p>";
    html += "</div></div>";

    html += '<div class="qb-grid">';
    var qbCards = [
      { tab: "sixMark", tag: "Section A | 6 Marks", title: "12 Six-Mark Questions", desc: "Q1–Q12 (~200–250 words) with structured easy-English answers.", cta: "Study 6-Mark Qs →" },
      { tab: "fiveMark", tag: "Section B | 5 Marks", title: "12 Five-Mark Questions", desc: "Q13–Q24 (~150–200 words) with definition, points & examples.", cta: "Study 5-Mark Qs →" },
      { tab: "eightMark", tag: "Section C | 8 Marks", title: "8 Eight-Mark Questions", desc: "Q25–Q32 (~300–350 words) with comparisons & critical balance.", cta: "Study 8-Mark Qs →" },
      { tab: "mcqs", tag: "Section D | 1 Mark Each", title: "20 Interactive MCQs", desc: "Q1–Q20 across Units 1–4 with instant score & explanations.", cta: "Start MCQ Quiz →" }
    ];
    qbCards.forEach(function (card) {
      html += '<button class="qb-card" type="button" data-open-qb="' + esc(card.tab) + '">';
      html += '<div><span class="qb-tag">' + esc(card.tag) + "</span>";
      html += "<h4>" + esc(card.title) + "</h4>";
      html += "<p>" + esc(card.desc) + "</p></div>";
      html += '<span class="qb-link">' + esc(card.cta) + "</span>";
      html += "</button>";
    });
    html += "</div></section>";

    html += '<section class="mem-home-banner">';
    html += '<div><span class="section-badge mem">Final Hour Rapid Recall</span>';
    html += '<h2 style="margin:6px 0 4px;font-family:var(--font-serif);">Last-Minute Memory Sheet &amp; Quick Terms</h2>';
    html += '<p style="margin:0;color:var(--text-muted);font-size:14.5px;">High-yield Units 1&ndash;4 summary table, 10 rapid self-test cards, 25 essential terms, 12 hot topics, and mark formulas.</p></div>';
    html += '<button class="btn-primary" type="button" data-route="memory-sheet">&#9889; Open Memory Sheet &rarr;</button>';
    html += "</section>";

    shell.innerHTML = html;
  }

  function renderUnitView(unitId, scrollTargetId) {
    var u = NOTES.units[unitId] || NOTES.units["unit-1"];
    var idx = UNIT_ORDER.indexOf(u.id);
    var prevUnit = idx > 0 ? NOTES.units[UNIT_ORDER[idx - 1]] : null;
    var nextUnit = idx < UNIT_ORDER.length - 1 ? NOTES.units[UNIT_ORDER[idx + 1]] : null;
    var uProg = countUnitTopics(u.id);

    var html = '<div class="view-topbar">';
    html += '<button class="btn-back" type="button" data-route="home">&larr; Home (All 4 Units)</button>';
    html += '<div class="quick-unit-switcher">';
    UNIT_ORDER.forEach(function (uid) {
      var item = NOTES.units[uid];
      html += '<button class="nav-pill' + (uid === u.id ? " active" : "") + '" type="button" data-open-unit="' + esc(uid) + '">' + esc(item.number) + "</button>";
    });
    html += '<button class="btn-secondary" type="button" data-jump-unit-qb="' + esc(u.number) + '">Practice ' + esc(u.number) + " Questions &rarr;</button>";
    html += "</div></div>";

    html += '<section class="unit-hero">';
    html += '<div class="unit-hero-badges">';
    html += '<span class="source-pill teal">' + esc(u.number) + " Notes</span>";
    html += '<span class="source-pill">' + esc(u.readTime) + "</span>";
    html += '<span class="source-pill navy">' + uProg.done + " / " + uProg.total + " Topics Revised</span>";
    html += "</div>";
    html += "<h1>" + esc(u.title) + "</h1>";
    html += "<p>" + esc(u.subtitle) + "</p>";
    html += '<div class="anchor-box"><strong>Unit Answer Anchor (Use This Structure in Exam!)</strong>' + esc(u.answerAnchor) + "</div>";
    html += "</section>";

    html += '<div class="unit-layout">';
    html += '<aside class="unit-sidebar"><p class="sidebar-title">Topics in ' + esc(u.number) + '</p><ul class="toc-list">';
    u.topics.forEach(function (t, i) {
      var done = Boolean(state.revised[t.id]);
      html += '<li><button class="toc-link' + (done ? " done" : "") + '" type="button" data-scroll-topic="' + esc(t.id) + '">';
      html += '<span class="toc-dot"></span><span>' + (i + 1) + ". " + esc(t.title) + "</span></button></li>";
    });
    html += "</ul></aside>";

    html += '<div class="notes-column">';
    u.topics.forEach(function (t) {
      html += renderTopicCard(t);
    });
    html += "</div></div>";

    html += '<div class="unit-bottom-nav">';
    html += prevUnit
      ? '<button class="btn-secondary" type="button" data-open-unit="' + esc(prevUnit.id) + '">&larr; ' + esc(prevUnit.number) + ": " + esc(prevUnit.shortTitle) + "</button>"
      : '<button class="btn-secondary" type="button" data-route="home">&larr; Back to Home</button>';
    html += '<button class="btn-primary" type="button" data-jump-unit-qb="' + esc(u.number) + '">Test ' + esc(u.number) + " Questions</button>";
    html += nextUnit
      ? '<button class="btn-primary" type="button" data-open-unit="' + esc(nextUnit.id) + '">' + esc(nextUnit.number) + ": " + esc(nextUnit.shortTitle) + " &rarr;</button>"
      : '<button class="btn-primary" type="button" data-route="memory-sheet">&#9889; Last-Minute Memory Sheet &rarr;</button>';
    html += "</div>";

    shell.innerHTML = html;

    if (scrollTargetId) {
      var el = document.getElementById(scrollTargetId);
      if (el) {
        setTimeout(function () {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      }
    }
  }

  function renderQuestionBank(scrollTargetId) {
    var html = '<div class="view-topbar">';
    html += '<button class="btn-back" type="button" data-route="home">&larr; Home</button>';
    html += '<button class="btn-secondary" type="button" data-route="memory-sheet">&#9889; Memory Sheet</button>';
    html += "</div>";

    var tabFormula = {
      sixMark: "Section A Formula (6 Marks): " + NOTES.formulas.m6,
      fiveMark: "Section B Formula (5 Marks): " + NOTES.formulas.m5,
      eightMark: "Section C Formula (8 Marks): " + NOTES.formulas.m8,
      mcqs: "Section D: Pick one best option for each MCQ to see instant feedback and a 1-line explanation.",
      quickRev: QB.studyTip
    };

    html += '<section class="unit-hero bank-theme">';
    html += '<div class="unit-hero-badges"><span class="source-pill navy">SWAYAM Official Practice Set</span><span class="source-pill teal">52 Total Questions</span></div>';
    html += "<h1>Comprehensive Exam Question Bank (Solved in Easy English)</h1>";
    html += "<p>All 32 written questions (6-Mark, 5-Mark, 8-Mark) plus 20 interactive MCQs, key definitions, and most important topics.</p>";
    html += '<div class="anchor-box"><strong>Answer Guide</strong>' + esc(tabFormula[state.qbTab]) + "</div>";
    html += "</section>";

    html += '<div class="tab-bar" role="tablist">';
    var tabs = [
      { id: "sixMark", label: "Section A: 6-Mark (12)" },
      { id: "fiveMark", label: "Section B: 5-Mark (12)" },
      { id: "eightMark", label: "Section C: 8-Mark (8)" },
      { id: "mcqs", label: "Section D: 20 MCQs" },
      { id: "quickRev", label: "Quick Terms (25) & Hot Topics" }
    ];
    tabs.forEach(function (t) {
      html += '<button class="sub-tab' + (state.qbTab === t.id ? " active" : "") + '" type="button" data-qb-tab="' + esc(t.id) + '">' + esc(t.label) + "</button>";
    });
    html += "</div>";

    if (state.qbTab !== "quickRev") {
      html += '<div class="tab-bar">';
      var unitFilters = ["all", "Unit 1", "Unit 2", "Unit 3", "Unit 4"];
      unitFilters.forEach(function (uf) {
        var label = uf === "all" ? "All Units" : uf;
        html += '<button class="sub-tab' + (state.unitFilter === uf ? " active-teal" : "") + '" type="button" data-unit-filter="' + esc(uf) + '">' + esc(label) + "</button>";
      });
      html += "</div>";
    }

    if (state.qbTab === "quickRev") {
      html += '<section class="topic-card" style="margin-bottom:20px;">';
      html += '<span class="topic-kicker">Quick Definitions</span>';
      html += '<h2 style="margin:0 0 12px;font-size:20px;">25 Important Terms to Remember</h2>';
      html += '<div class="table-wrap"><table class="study-table"><thead><tr><th>Term</th><th>Simple Meaning</th></tr></thead><tbody>';
      QB.quickTerms.forEach(function (row) {
        html += "<tr><td><strong>" + esc(row.term) + "</strong></td><td>" + esc(row.meaning) + "</td></tr>";
      });
      html += "</tbody></table></div></section>";

      html += '<section class="topic-card">';
      html += '<span class="topic-kicker">High-Priority Checklist</span>';
      html += '<h2 style="margin:0 0 12px;font-size:20px;">12 Most Important Topics for Revision</h2>';
      html += '<div class="note-group"><ul class="note-list">';
      QB.importantTopics.forEach(function (tp, idx) {
        html += "<li><strong>" + (idx + 1) + ".</strong> " + esc(tp) + "</li>";
      });
      html += "</ul></div>";
      html += '<div class="callout"><span class="callout-title">Exam Writing Tip</span>' + esc(QB.studyTip) + "</div>";
      html += "</section>";
    } else if (state.qbTab === "mcqs") {
      var filteredMcqs = QB.mcqs.filter(function (m) {
        return state.unitFilter === "all" || m.unit === state.unitFilter;
      });
      var score = countMcqScore();
      html += '<div class="quiz-toolbar">';
      html += '<span class="score-pill">Score: ' + score.correct + " / " + score.total + " Correct (Answered: " + score.answered + "/" + score.total + ")</span>";
      html += '<button class="btn-secondary" type="button" id="reset-mcq-btn">Reset All MCQ Answers</button>';
      html += "</div>";

      filteredMcqs.forEach(function (m) {
        var picked = Object.prototype.hasOwnProperty.call(state.mcqAns, m.num) ? state.mcqAns[m.num] : null;
        html += '<div class="mcq-card" id="mcq-' + m.num + '">';
        html += '<span class="qa-meta">' + esc(m.unit) + " &bull; 1 Mark</span>";
        html += '<p class="mcq-q">' + esc(m.q) + "</p>";
        html += '<div class="mcq-options">';
        m.opts.forEach(function (optText, idx) {
          var cls = "mcq-opt";
          if (picked !== null) {
            if (idx === m.ans) cls += " correct";
            else if (idx === picked && picked !== m.ans) cls += " wrong";
          }
          html += '<button class="' + cls + '" type="button" data-mcq-num="' + m.num + '" data-opt-idx="' + idx + '">' + esc(optText) + "</button>";
        });
        html += "</div>";
        if (picked !== null) {
          var right = picked === m.ans;
          html += '<div class="mcq-exp"><strong>' + (right ? "Correct! " : "Note: ") + "</strong>" + esc(m.exp) + "</div>";
        }
        html += "</div>";
      });
    } else {
      var list = QB.sections[state.qbTab].filter(function (item) {
        return state.unitFilter === "all" || item.unit === state.unitFilter;
      });
      html += '<div class="quiz-toolbar">';
      html += '<span class="score-pill">Showing ' + list.length + " Question" + (list.length === 1 ? "" : "s") + "</span>";
      html += '<div style="display:flex;gap:8px;flex-wrap:wrap;">';
      html += '<button class="btn-secondary" type="button" id="expand-all-qa">Show All Answers</button>';
      html += '<button class="btn-secondary" type="button" id="collapse-all-qa">Hide All Answers</button>';
      html += "</div></div>";

      list.forEach(function (item) {
        var isOpen = Boolean(state.openAnswers[item.id]);
        html += '<article class="qa-card" id="qa-' + esc(item.id) + '">';
        html += '<div class="qa-head"><div>';
        html += '<span class="qa-meta">' + esc(item.unit) + " &bull; " + esc(item.wordTarget) + "</span>";
        html += '<h3 class="qa-title">' + esc(item.q) + "</h3>";
        html += "</div>";
        html += '<button class="qa-toggle" type="button" data-toggle-qa="' + esc(item.id) + '">' + (isOpen ? "Hide Answer" : "View Answer") + "</button>";
        html += "</div>";

        if (isOpen) {
          html += '<div class="qa-body">';
          if (item.flow && item.flow.length) {
            html += renderFlowchart({ caption: "Quick Answer Map (Remember These Steps)", steps: item.flow });
          }
          html += '<span class="qa-section-label">Introduction</span>';
          html += "<p style='margin:0 0 8px;'>" + esc(item.intro) + "</p>";
          html += '<span class="qa-section-label">Main Answer Points</span><ul>';
          item.pts.forEach(function (pt) {
            html += "<li>" + formatPoint(pt) + "</li>";
          });
          html += "</ul>";
          if (item.extraGroups && item.extraGroups.length) {
            item.extraGroups.forEach(function (eg) {
              html += '<div class="note-group">';
              html += '<h4 class="note-group-title">' + esc(eg.heading) + "</h4>";
              html += '<ul class="note-list">';
              eg.pts.forEach(function (ept) {
                html += "<li>" + formatPoint(ept) + "</li>";
              });
              html += "</ul></div>";
            });
          }
          if (item.table) {
            html += '<span class="qa-section-label">Quick Comparison Table</span>';
            html += renderTable(item.table);
          }
          if (item.example) {
            html += '<span class="qa-section-label">Example / Exam Tip</span>';
            html += "<p style='margin:0 0 8px;'>" + formatPoint(item.example) + "</p>";
          }
          html += '<span class="qa-section-label">Conclusion</span>';
          html += "<p style='margin:0;'>" + formatPoint(item.conclusion) + "</p>";
          html += "</div>";
        }
        html += "</article>";
      });
    }

    shell.innerHTML = html;

    if (scrollTargetId) {
      var target = document.getElementById(scrollTargetId);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
      }
    }
  }

  function renderMemorySheet() {
    var ms = NOTES.memorySheet;
    var html = '<div class="view-topbar">';
    html += '<button class="btn-back" type="button" data-route="home">&larr; Home</button>';
    html += '<button class="btn-secondary" type="button" data-route="question-bank">Open 52-Question Bank &rarr;</button>';
    html += "</div>";

    html += '<section class="unit-hero mem-theme">';
    html += '<div class="unit-hero-badges"><span class="source-pill" style="background:var(--coral-soft);color:var(--coral);">Last-Minute Sheet</span><span class="source-pill teal">Page 9 Summary</span></div>';
    html += "<h1>" + esc(ms.title) + "</h1>";
    html += "<p>" + esc(ms.subtitle) + "</p>";
    html += "</section>";

    html += '<section class="topic-card" style="margin-bottom:20px;">';
    html += '<span class="topic-kicker">1. High-Yield Facts Table</span>';
    html += '<h2 style="margin:0 0 12px;font-size:20px;">What You Must Remember From Each Unit</h2>';
    html += '<div class="table-wrap"><table class="study-table"><thead><tr><th>Unit</th><th>High-Yield Key Facts</th></tr></thead><tbody>';
    ms.table.forEach(function (row) {
      html += "<tr><td><strong>" + esc(row.unit) + "</strong></td><td>" + esc(row.facts) + "</td></tr>";
    });
    html += "</tbody></table></div></section>";

    html += '<section class="topic-card" style="margin-bottom:20px;">';
    html += '<span class="topic-kicker">2. Exam Scoring Rules</span>';
    html += '<h2 style="margin:0 0 12px;font-size:20px;">5-, 6-, and 8-Mark Answer Formulas</h2>';
    html += '<div class="flow-split">';
    var colors = ["navy", "amber", "coral"];
    ms.formulas.forEach(function (f, i) {
      html += '<div class="flow-branch ' + colors[i % colors.length] + '">';
      html += '<div class="flow-branch-title">' + esc(f.marks) + "</div>";
      html += "<p style='margin:4px 0 0;font-size:13.5px;color:var(--text-muted);'>" + esc(f.pattern) + "</p>";
      html += "</div>";
    });
    html += "</div></section>";

    html += '<section class="topic-card">';
    html += '<div class="topic-header"><div><span class="topic-kicker">3. Oral Practice Check</span><h2>10 Rapid Self-Test Prompts (Speak Aloud First!)</h2></div>';
    html += '<div style="display:flex;gap:8px;flex-wrap:wrap;">';
    html += '<button class="btn-secondary" type="button" id="show-all-hints">Reveal All Hints</button>';
    html += '<button class="btn-secondary" type="button" id="hide-all-hints">Hide All Hints</button>';
    html += "</div></div>";

    ms.rapidTest.forEach(function (rt, i) {
      var key = "rt-" + i;
      var shown = Boolean(state.openAnswers[key]);
      html += '<div class="qa-card" style="margin-bottom:10px;">';
      html += '<div class="qa-head"><div>';
      html += '<h3 class="qa-title">' + esc(rt.q) + "</h3></div>";
      html += '<button class="qa-toggle" type="button" data-toggle-qa="' + key + '">' + (shown ? "Hide Hint" : "Show Hint") + "</button>";
      html += "</div>";
      if (shown) {
        var hintParts = String(rt.hint || "").split(" | ");
        html += '<div class="qa-body"><span class="qa-section-label">Quick Point-Wise Answer Guide</span><ul>';
        hintParts.forEach(function (hp) {
          html += "<li>" + formatPoint(hp) + "</li>";
        });
        html += "</ul></div>";
      }
      html += "</div>";
    });
    html += "</section>";

    html += '<section class="topic-card" style="margin-top:20px;">';
    html += '<span class="topic-kicker">4. Quick Terms &amp; Hot Topics</span>';
    html += '<h2 style="margin:0 0 12px;font-size:20px;">25 Important Terms &amp; 12 Top Exam Topics</h2>';
    html += '<div class="table-wrap"><table class="study-table"><thead><tr><th>Term</th><th>Simple Meaning</th></tr></thead><tbody>';
    QB.quickTerms.forEach(function (row) {
      html += "<tr><td><strong>" + esc(row.term) + "</strong></td><td>" + esc(row.meaning) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    html += '<div class="note-group"><h3 class="note-group-title">Most Important Topics to Revise</h3><ul class="note-list">';
    QB.importantTopics.forEach(function (tp, idx) {
      html += "<li><strong>" + (idx + 1) + ".</strong> " + esc(tp) + "</li>";
    });
    html += "</ul></div>";
    html += '<div class="callout"><span class="callout-title">Exam Strategy Tip</span>' + esc(QB.studyTip) + "</div>";
    html += "</section>";

    shell.innerHTML = html;
  }

  function render(scrollTargetId) {
    updateTopNavActive();
    if (state.route === "home") {
      renderHome();
    } else if (state.route === "question-bank") {
      renderQuestionBank(scrollTargetId);
    } else if (state.route === "memory-sheet") {
      renderMemorySheet();
    } else if (NOTES.units[state.route]) {
      renderUnitView(state.route, scrollTargetId);
    } else {
      state.route = "home";
      renderHome();
    }
    if (!scrollTargetId) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function navigate(route, opts) {
    opts = opts || {};
    state.route = route;
    if (opts.qbTab) state.qbTab = opts.qbTab;
    if (opts.unitFilter) state.unitFilter = opts.unitFilter;
    if (opts.openId) state.openAnswers[opts.openId] = true;
    if (window.location.hash !== "#" + route) {
      try {
        window.history.pushState(null, "", "#" + route);
      } catch (e) {
        window.location.hash = route;
      }
    }
    render(opts.scrollTo || null);
  }

  function buildSearchIndex() {
    var items = [];
    UNIT_ORDER.forEach(function (uid) {
      var u = NOTES.units[uid];
      u.topics.forEach(function (t) {
        var textParts = [t.title, t.lead || "", t.kicker || ""];
        if (t.groups) {
          t.groups.forEach(function (g) {
            textParts.push(g.heading);
            g.pts.forEach(function (p) { textParts.push(p); });
          });
        }
        if (t.table && t.table.rows) {
          t.table.rows.forEach(function (r) { textParts.push(r.join(" ")); });
        }
        if (t.callout) textParts.push(t.callout.text);
        items.push({
          type: "note",
          meta: u.number + " | Revision Note",
          title: t.title,
          snippet: t.lead || "",
          haystack: textParts.join(" ").toLowerCase(),
          route: uid,
          scrollTo: t.id
        });
      });
    });

    var secNames = { sixMark: "6-Mark Question", fiveMark: "5-Mark Question", eightMark: "8-Mark Question" };
    Object.keys(secNames).forEach(function (secKey) {
      QB.sections[secKey].forEach(function (qItem) {
        var extraText = "";
        if (qItem.extraGroups) {
          qItem.extraGroups.forEach(function (g) {
            extraText += " " + g.heading + " " + g.pts.join(" ");
          });
        }
        if (qItem.table && qItem.table.rows) {
          qItem.table.rows.forEach(function (r) { extraText += " " + r.join(" "); });
        }
        items.push({
          type: "qa",
          meta: qItem.unit + " | " + secNames[secKey],
          title: qItem.q,
          snippet: qItem.intro,
          haystack: (qItem.q + " " + qItem.intro + " " + qItem.pts.join(" ") + extraText).toLowerCase(),
          route: "question-bank",
          qbTab: secKey,
          openId: qItem.id,
          scrollTo: "qa-" + qItem.id
        });
      });
    });

    if (QB.quickTerms) {
      QB.quickTerms.forEach(function (qt) {
        items.push({
          type: "term",
          meta: "Quick Term Definition",
          title: qt.term + " — " + qt.meaning,
          snippet: "Open Quick Terms & Hot Topics",
          haystack: (qt.term + " " + qt.meaning).toLowerCase(),
          route: "question-bank",
          qbTab: "quickRev"
        });
      });
    }

    QB.mcqs.forEach(function (m) {
      items.push({
        type: "mcq",
        meta: m.unit + " | MCQ",
        title: m.q,
        snippet: m.exp,
        haystack: (m.q + " " + m.opts.join(" ") + " " + m.exp).toLowerCase(),
        route: "question-bank",
        qbTab: "mcqs",
        scrollTo: "mcq-" + m.num
      });
    });
    return items;
  }

  var SEARCH_INDEX = buildSearchIndex();

  function runSearch(query) {
    var q = String(query || "").trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      return;
    }
    var matches = [];
    for (var i = 0; i < SEARCH_INDEX.length; i += 1) {
      if (SEARCH_INDEX[i].haystack.indexOf(q) !== -1) {
        matches.push(SEARCH_INDEX[i]);
        if (matches.length >= 12) break;
      }
    }
    if (!matches.length) {
      searchResults.innerHTML = '<div class="search-item"><span class="search-item-meta">No Match</span><div class="search-item-title">Try words like Harappa, Pramana, Nyaya, Veda, Nalanda, or Q15</div></div>';
      searchResults.hidden = false;
      return;
    }
    var html = "";
    matches.forEach(function (m, idx) {
      html += '<button class="search-item" type="button" data-search-idx="' + idx + '">';
      html += '<span class="search-item-meta">' + esc(m.meta) + "</span>";
      html += '<div class="search-item-title">' + esc(m.title) + "</div>";
      html += '<div class="search-item-snippet">' + esc(m.snippet) + "</div>";
      html += "</button>";
    });
    searchResults.innerHTML = html;
    searchResults._matches = matches;
    searchResults.hidden = false;
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    if (state.theme === "dark") {
      document.body.classList.add("dark-mode");
      themeIcon.innerHTML = "&#9728;&#65039;";
    } else {
      document.body.classList.remove("dark-mode");
      themeIcon.innerHTML = "&#127769;";
    }
    saveString(STORAGE_KEYS.theme, state.theme);
  }

  document.addEventListener("click", function (e) {
    var target = e.target;

    var searchBtn = target.closest("[data-search-idx]");
    if (searchBtn && searchResults._matches) {
      var m = searchResults._matches[Number(searchBtn.getAttribute("data-search-idx"))];
      searchResults.hidden = true;
      searchInput.value = "";
      if (m) {
        if (m.route === "question-bank") {
          state.unitFilter = "all";
        }
        navigate(m.route, { qbTab: m.qbTab, openId: m.openId, scrollTo: m.scrollTo });
      }
      return;
    }

    if (!target.closest(".search-wrap")) {
      searchResults.hidden = true;
    }

    var routeBtn = target.closest("[data-route]");
    if (routeBtn) {
      navigate(routeBtn.getAttribute("data-route"));
      return;
    }

    var openUnitBtn = target.closest("[data-open-unit]");
    if (openUnitBtn) {
      navigate(openUnitBtn.getAttribute("data-open-unit"));
      return;
    }

    var openQbBtn = target.closest("[data-open-qb]");
    if (openQbBtn) {
      state.unitFilter = "all";
      navigate("question-bank", { qbTab: openQbBtn.getAttribute("data-open-qb") });
      return;
    }

    var jumpUnitQb = target.closest("[data-jump-unit-qb]");
    if (jumpUnitQb) {
      navigate("question-bank", { qbTab: "sixMark", unitFilter: jumpUnitQb.getAttribute("data-jump-unit-qb") });
      return;
    }

    var qbTabBtn = target.closest("[data-qb-tab]");
    if (qbTabBtn) {
      state.qbTab = qbTabBtn.getAttribute("data-qb-tab");
      render();
      return;
    }

    var filterBtn = target.closest("[data-unit-filter]");
    if (filterBtn) {
      state.unitFilter = filterBtn.getAttribute("data-unit-filter");
      render();
      return;
    }

    var scrollTopicBtn = target.closest("[data-scroll-topic]");
    if (scrollTopicBtn) {
      var tid = scrollTopicBtn.getAttribute("data-scroll-topic");
      var tel = document.getElementById(tid);
      if (tel) tel.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    var toggleTopicBtn = target.closest("[data-toggle-topic]");
    if (toggleTopicBtn) {
      var topicId = toggleTopicBtn.getAttribute("data-toggle-topic");
      if (state.revised[topicId]) {
        delete state.revised[topicId];
      } else {
        state.revised[topicId] = true;
      }
      saveJson(STORAGE_KEYS.revised, state.revised);
      var scrollPos = window.scrollY;
      render();
      window.scrollTo({ top: scrollPos, behavior: "auto" });
      return;
    }

    var toggleQaBtn = target.closest("[data-toggle-qa]");
    if (toggleQaBtn) {
      var qaId = toggleQaBtn.getAttribute("data-toggle-qa");
      state.openAnswers[qaId] = !state.openAnswers[qaId];
      var yPos = window.scrollY;
      render();
      window.scrollTo({ top: yPos, behavior: "auto" });
      return;
    }

    if (target.id === "expand-all-qa") {
      QB.sections[state.qbTab].forEach(function (item) {
        if (state.unitFilter === "all" || item.unit === state.unitFilter) {
          state.openAnswers[item.id] = true;
        }
      });
      render();
      return;
    }

    if (target.id === "collapse-all-qa") {
      QB.sections[state.qbTab].forEach(function (item) {
        delete state.openAnswers[item.id];
      });
      render();
      return;
    }

    if (target.id === "show-all-hints") {
      NOTES.memorySheet.rapidTest.forEach(function (_, i) {
        state.openAnswers["rt-" + i] = true;
      });
      var sy1 = window.scrollY;
      render();
      window.scrollTo({ top: sy1, behavior: "auto" });
      return;
    }

    if (target.id === "hide-all-hints") {
      NOTES.memorySheet.rapidTest.forEach(function (_, i) {
        delete state.openAnswers["rt-" + i];
      });
      var sy2 = window.scrollY;
      render();
      window.scrollTo({ top: sy2, behavior: "auto" });
      return;
    }

    var mcqOpt = target.closest("[data-mcq-num]");
    if (mcqOpt) {
      var qNum = Number(mcqOpt.getAttribute("data-mcq-num"));
      var optIdx = Number(mcqOpt.getAttribute("data-opt-idx"));
      state.mcqAns[qNum] = optIdx;
      saveJson(STORAGE_KEYS.mcq, state.mcqAns);
      var my = window.scrollY;
      render();
      window.scrollTo({ top: my, behavior: "auto" });
      return;
    }

    if (target.id === "reset-mcq-btn") {
      state.mcqAns = {};
      saveJson(STORAGE_KEYS.mcq, state.mcqAns);
      render();
      return;
    }
  });

  searchInput.addEventListener("input", function () {
    runSearch(searchInput.value);
  });

  searchInput.addEventListener("focus", function () {
    if (searchInput.value.trim()) {
      runSearch(searchInput.value);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== searchInput && document.activeElement.tagName !== "INPUT") {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === "Escape") {
      searchResults.hidden = true;
      searchInput.blur();
    }
  });

  themeToggle.addEventListener("click", function () {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  window.addEventListener("scroll", function () {
    backToTop.hidden = window.scrollY < 320;
  });

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("hashchange", function () {
    var h = (window.location.hash || "#home").replace(/^#/, "");
    if (h === "home" || h === "question-bank" || h === "memory-sheet" || NOTES.units[h]) {
      state.route = h;
      render();
    }
  });

  applyTheme(state.theme);
  var initialHash = (window.location.hash || "#home").replace(/^#/, "");
  if (initialHash === "question-bank" || initialHash === "memory-sheet" || NOTES.units[initialHash]) {
    state.route = initialHash;
  }
  render();
})();
