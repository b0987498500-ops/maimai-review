window.LESSONS = window.LESSONS || {};

(function () {
  const THEME_KEY = "maimai_theme_v1";
  const PENDING_MISTAKES_KEY = "miley_notes_pending_mistakes_v1";
  const CUSTOM_NOTES_KEY = "maimai_custom_notes";

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const root = document.documentElement;
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
    });
  }

  function showToast(msg) {
    let el = document.getElementById("toastMsg");
    if (!el) {
      el = document.createElement("div");
      el.id = "toastMsg";
      el.className = "toast-msg";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  window.reveal = function (el) {
    const sec = el.closest("section.card");
    if (!sec || !sec.classList.contains("recite-on")) return;
    el.classList.toggle("revealed");
  };

  window.setTableMasked = function (tableId, masked) {
    const table = document.getElementById(tableId);
    const btn = document.getElementById(`btn-mask-${tableId}`);
    if (!table) return;
    table.classList.toggle("is-masked", masked);
    table.querySelectorAll("td.mask-cell").forEach(c => c.classList.remove("is-revealed"));
    if (btn) {
      btn.classList.toggle("is-active", masked);
      btn.textContent = masked ? "👁️ 退出背誦（顯示全部）" : "🎓 進入翻牌背誦模式";
    }
  };

  window.toggleMaskMode = function (tableId) {
    const table = document.getElementById(tableId);
    if (!table) return;
    window.setTableMasked(tableId, !table.classList.contains("is-masked"));
  };

  window.toggleCell = function (cell) {
    const table = cell.closest(".cmp-table");
    if (!table || !table.classList.contains("is-masked")) return;
    cell.classList.toggle("is-revealed");
  };

  window.toggleSectionRecite = function (sectionId, btn) {
    const sec = document.getElementById(sectionId);
    if (!sec) return;
    const isOn = sec.classList.toggle("recite-on");
    sec.querySelectorAll(".cloze").forEach(c => c.classList.remove("revealed"));
    sec.querySelectorAll(".cmp-table").forEach(t => window.setTableMasked(t.id, isOn));
    btn.classList.toggle("is-active", isOn);
    btn.textContent = isOn ? "👁️ 退出本節背誦（顯示答案）" : "🎓 進入翻牌背誦模式";
  };

  const SUBJ_META = {
    "數學": { notesSubj: "math", wrongSubj: "數學", icon: "fa-calculator" },
    "英文": { notesSubj: "english", wrongSubj: "英文", icon: "fa-language" },
    "生物": { notesSubj: "science", wrongSubj: "自然/生物", icon: "fa-dna" },
    "理化": { notesSubj: "science", wrongSubj: "自然/理化", icon: "fa-flask" },
    "國文": { notesSubj: "chinese", wrongSubj: "國文", icon: "fa-book-open" },
    "歷史": { notesSubj: "social", wrongSubj: "社會", icon: "fa-landmark" },
    "地理": { notesSubj: "social", wrongSubj: "社會", icon: "fa-earth-asia" },
    "公民": { notesSubj: "social", wrongSubj: "社會", icon: "fa-scale-balanced" }
  };

  let activeLesson = null;
  const NOTES_MODIFIED_KEY = "maimai_notes_local_modified_ts";
  const NOTES_CLOUD_URL = "https://gkablmvucuvokkebmaeq.supabase.co";
  const NOTES_CLOUD_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdrYWJsbXZ1Y3V2b2trZWJtYWVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk5ODQzNzcsImV4cCI6MjEwNTU2MDM3N30.t9cqObH7T4m7s-N4yoApsPnlMxnAJe6V_12K6mXvMnw";
  const NOTES_SYNC_DOC_ID = "miley_notes_primary_sync";

  async function syncNoteToNotesCloud(newNote) {
    try {
      const res = await fetch(`${NOTES_CLOUD_URL}/rest/v1/user_sync_progress?id=eq.${NOTES_SYNC_DOC_ID}&select=progress_data`, {
        method: "GET",
        headers: {
          "apikey": NOTES_CLOUD_KEY,
          "Authorization": `Bearer ${NOTES_CLOUD_KEY}`
        }
      });
      let cloudData = {};
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0 && rows[0].progress_data) {
          cloudData = rows[0].progress_data;
        }
      }
      const deleted = Array.isArray(cloudData.deletedIds) ? cloudData.deletedIds : [];
      const cloudCustom = Array.isArray(cloudData.customNotes) ? cloudData.customNotes : [];
      let localCustom = [];
      try {
        const raw = localStorage.getItem(CUSTOM_NOTES_KEY);
        localCustom = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(localCustom)) localCustom = [];
      } catch (e) { localCustom = []; }

      const map = new Map();
      [...cloudCustom, ...localCustom, newNote].forEach(n => {
        if (!n || !n.id || deleted.includes(n.id)) return;
        if (!map.has(n.id)) map.set(n.id, n);
      });
      const mergedCustom = Array.from(map.values());
      const nowTs = Date.now();
      const nextPayload = {
        ...cloudData,
        timestamp: Math.max(nowTs, Number(cloudData.timestamp || 0)),
        customNotes: mergedCustom
      };

      await fetch(`${NOTES_CLOUD_URL}/rest/v1/user_sync_progress`, {
        method: "POST",
        headers: {
          "apikey": NOTES_CLOUD_KEY,
          "Authorization": `Bearer ${NOTES_CLOUD_KEY}`,
          "Content-Type": "application/json",
          "Prefer": "resolution=merge-duplicates"
        },
        body: JSON.stringify({
          id: NOTES_SYNC_DOC_ID,
          device_name: /mobile|iphone|ipad|android/i.test(navigator.userAgent) ? "Mobile" : "Desktop",
          last_updated: new Date().toISOString(),
          progress_data: nextPayload
        })
      });
    } catch (e) {
      console.warn("Sync note to cloud failed:", e);
    }
  }

  function saveNotePayload(title, lines, quizArr, imageUrl, imageCaption) {
    if (!activeLesson) return;
    const meta = SUBJ_META[activeLesson.subj] || { notesSubj: "social", wrongSubj: "社會", icon: "fa-book" };
    const newNote = {
      id: "portal-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      stage: "review3",
      volume: "第 1～5 冊",
      stageName: "複習 · 三模筆記本",
      subject: meta.notesSubj,
      subjectName: activeLesson.subj,
      subjectIcon: meta.icon,
      gradeVersion: `三模複習 · ${activeLesson.subj}`,
      unit: `${activeLesson.subj} ${activeLesson.unit}`,
      title: `【${activeLesson.subj}】${title}`,
      concept: `${activeLesson.subj}：${title}`,
      coreConcepts: lines.length ? lines : [title],
      isPortalNote: true,
      createdTime: new Date().toLocaleString("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }),
      quiz: Array.isArray(quizArr) ? quizArr : []
    };
    if (imageUrl) {
      newNote.image = imageUrl;
      if (imageCaption) newNote.imageCaption = imageCaption;
    }

    try {
      const raw = localStorage.getItem(CUSTOM_NOTES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const safe = Array.isArray(list) ? list : [];
      const isDupe = safe.some(n => n && n.stage === newNote.stage && n.title === newNote.title && JSON.stringify(n.coreConcepts) === JSON.stringify(newNote.coreConcepts));
      if (!isDupe) {
        safe.push(newNote);
        localStorage.setItem(CUSTOM_NOTES_KEY, JSON.stringify(safe));
        localStorage.setItem(NOTES_MODIFIED_KEY, String(Date.now()));
        syncNoteToNotesCloud(newNote);
      }
      showToast(`✅ 已傳送到麥麥筆記（三模筆記本 · ${activeLesson.subj}）！`);
    } catch (e) {
      showToast("⚠️ 傳送失敗，請確認瀏覽器儲存權限");
    }
  }

  function getSentReviewNoteTitles() {
    const titles = new Set();
    try {
      const raw = localStorage.getItem(CUSTOM_NOTES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list)) {
        list.forEach(n => {
          if (n && n.stage === "review3" && n.title) titles.add(n.title);
        });
      }
    } catch (e) {}
    return titles;
  }

  function markAlreadySentButtons() {
    const sentTitles = getSentReviewNoteTitles();
    document.querySelectorAll(".send-note-btn[data-note-title]").forEach(btn => {
      const isSent = sentTitles.has(btn.dataset.noteTitle);
      if (isSent) {
        btn.textContent = "✅ 已傳送";
        btn.disabled = true;
        btn.classList.add("is-sent");
      } else {
        btn.textContent = "📝 傳送到麥麥筆記";
        btn.disabled = false;
        btn.classList.remove("is-sent");
      }
    });
  }

  async function syncSentNotesFromCloud() {
    try {
      const res = await fetch(`${NOTES_CLOUD_URL}/rest/v1/user_sync_progress?id=eq.${NOTES_SYNC_DOC_ID}&select=progress_data`, {
        method: "GET",
        headers: {
          "apikey": NOTES_CLOUD_KEY,
          "Authorization": `Bearer ${NOTES_CLOUD_KEY}`
        }
      });
      if (!res.ok) return;
      const rows = await res.json();
      if (!Array.isArray(rows) || !rows.length || !rows[0].progress_data) return;
      const cloudData = rows[0].progress_data;
      const deleted = Array.isArray(cloudData.deletedIds) ? cloudData.deletedIds : [];
      const cloudCustom = Array.isArray(cloudData.customNotes) ? cloudData.customNotes : [];

      let localCustom = [];
      try {
        const raw = localStorage.getItem(CUSTOM_NOTES_KEY);
        localCustom = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(localCustom)) localCustom = [];
      } catch (e) { localCustom = []; }

      const map = new Map();
      [...cloudCustom, ...localCustom].forEach(n => {
        if (!n || !n.id || deleted.includes(n.id)) return;
        if (!map.has(n.id)) map.set(n.id, n);
      });
      localStorage.setItem(CUSTOM_NOTES_KEY, JSON.stringify(Array.from(map.values())));
      markAlreadySentButtons();
    } catch (e) {
      console.warn("Fetch sent notes from cloud failed:", e);
    }
  }

  window.sendBoxToNotes = function (btn, title, quizKey) {
    const box = btn.closest(".key-box");
    if (!box) return;
    const lines = Array.from(box.querySelectorAll("ul.key-list li")).map(li => li.innerText.replace(/\s+/g, " ").trim());
    const fallbackQuiz = (activeLesson.quiz && activeLesson.quiz.length) ? [activeLesson.quiz[0]] : [];
    const quizArr = (activeLesson.noteQuizzes && activeLesson.noteQuizzes[quizKey]) || fallbackQuiz;
    saveNotePayload(title, lines, quizArr);
    btn.textContent = "✅ 已傳送";
    btn.disabled = true;
    btn.classList.add("is-sent");
  };

  window.sendTableToNotes = function (btn, tableId, title, quizKey) {
    const table = document.getElementById(tableId);
    if (!table) return;
    const headers = Array.from(table.querySelectorAll("thead th")).map(th => th.innerText.trim());
    const lines = Array.from(table.querySelectorAll("tbody tr")).map(tr => {
      const cells = Array.from(tr.querySelectorAll("td")).map(td => {
        const real = td.querySelector(".cell-real-answer");
        return (real ? real.innerText : td.innerText).replace(/\s+/g, " ").trim();
      });
      return cells.map((c, i) => `${headers[i] || ""}: ${c}`).join("｜");
    });
    const fallbackQuiz = (activeLesson.quiz && activeLesson.quiz.length) ? [activeLesson.quiz[0]] : [];
    const quizArr = (activeLesson.noteQuizzes && activeLesson.noteQuizzes[quizKey]) || fallbackQuiz;
    saveNotePayload(title, lines, quizArr);
    if (btn) {
      btn.textContent = "✅ 已傳送";
      btn.disabled = true;
      btn.classList.add("is-sent");
    }
  };

  window.sendDiagramToNotes = function (btn) {
    const box = btn.closest(".diagram-box");
    if (!box) return;
    const title = box.dataset.title || "圖解重點";
    const caption = box.dataset.caption || "";
    const imgEl = box.querySelector("img.illust-img");
    const svgEl = box.querySelector("svg");
    let imageUrl = "";
    if (imgEl) {
      imageUrl = new URL(imgEl.getAttribute("src"), window.location.href).href;
    } else if (svgEl) {
      const svgStr = new XMLSerializer().serializeToString(svgEl);
      imageUrl = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgStr);
    }
    const fallbackQuiz = (activeLesson.quiz && activeLesson.quiz.length) ? [activeLesson.quiz[0]] : [];
    const lines = caption ? [caption] : [title];
    saveNotePayload(title, lines, fallbackQuiz, imageUrl, caption || title);
    btn.textContent = "✅ 已傳送";
    btn.disabled = true;
    btn.classList.add("is-sent");
  };

  window.checkQuiz = function (btn, choice) {
    const item = btn.closest(".quiz-item");
    const ans = item.dataset.ans;
    item.querySelectorAll(".opt-btn").forEach(b => b.classList.remove("correct", "wrong"));
    btn.classList.add(choice === ans ? "correct" : "wrong");
    item.querySelector(".quiz-exp").classList.add("show");
    const actions = item.querySelector(".quiz-actions");
    const qid = item.dataset.qid;
    if (actions && !actions.dataset.sent) {
      actions.innerHTML = `<button type="button" class="send-wrong-btn" onclick="sendQuestionToWrongBook('${qid}')">📤 傳送到麥麥錯題網站</button>`;
    }
  };

  window.sendQuestionToWrongBook = function (qid) {
    if (!activeLesson) return;
    const item = document.querySelector(`.quiz-item[data-qid="${qid}"]`);
    if (!item) return;
    const meta = SUBJ_META[activeLesson.subj] || { wrongSubj: "社會" };
    const stem = item.querySelector(".quiz-q").innerText.trim();
    const opts = Array.from(item.querySelectorAll(".opt-btn")).map(b => "○ " + b.innerText.trim()).join("\n");
    const solution = Array.from(item.querySelectorAll(".exp-line")).map(l => l.innerText.trim()).join("\n");

    const payload = {
      sourceNoteQuizId: qid,
      subject: meta.wrongSubj,
      examPeriod: `${activeLesson.date} ${activeLesson.subj}`,
      errorReason: "觀念不懂",
      concept: `${activeLesson.subj} ${activeLesson.unit}`,
      stem: `${stem}\n\n${opts}`,
      answer: item.dataset.ans,
      solution: solution,
      mistakeNote: `📘 來自【麥麥三模複習】${activeLesson.date} ${activeLesson.subj} ${activeLesson.unit}`
    };

    try {
      const raw = localStorage.getItem(PENDING_MISTAKES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const safe = Array.isArray(list) ? list : [];
      if (!safe.some(x => x && x.sourceNoteQuizId === qid)) {
        safe.push(payload);
        localStorage.setItem(PENDING_MISTAKES_KEY, JSON.stringify(safe));
      }
      showToast("✅ 已傳送到麥麥錯題網站！");
    } catch (e) {
      showToast("⚠️ 傳送失敗，請確認瀏覽器儲存權限");
    }

    const actions = item.querySelector(".quiz-actions");
    if (actions) {
      actions.dataset.sent = "1";
      actions.innerHTML = `<span class="send-wrong-btn is-sent">✅ 已傳送到麥麥錯題網站</span>`;
    }
  };

  function renderLesson() {
    const params = new URLSearchParams(window.location.search);
    const dayId = params.get("day") || "12-28";
    activeLesson = window.LESSONS[dayId];
    const root = document.getElementById("lessonRoot");

    if (!activeLesson) {
      root.innerHTML = `<section class="card"><h2>找不到該日課程（${dayId}）</h2><p><a href="./index.html">返回總控台</a></p></section>`;
      return;
    }

    document.title = `${activeLesson.date} ${activeLesson.subj} ${activeLesson.unit}｜麥麥三模複習`;
    document.getElementById("topPill").textContent = `${activeLesson.date}・${activeLesson.subj} ${activeLesson.unit}`;

    const navHtml = activeLesson.sections.map(s => `<a href="#${s.id}">${s.badge} ${s.title}</a>`).join("")
      + ((activeLesson.interactives && activeLesson.interactives.length) ? `<a href="#interactives">🎮 互動實驗室 (${activeLesson.interactives.length})</a>` : "")
      + `<a href="#quiz">✅ 觀念檢測</a><a href="#hanlin">🎯 翰林刷題</a>`;

    const sectionsHtml = activeLesson.sections.map(sec => {
      const boxesHtml = (sec.boxes || []).map((box, bIdx) => {
        const qKey = box.quizKey || box.title;
        const boxId = `${sec.id}_box_${bIdx}`;
        const fullNoteTitle = `【${activeLesson.subj}】${box.title}`.replace(/"/g, "&quot;");
        return `
          <div class="key-box" id="${boxId}">
            <div class="key-box-head">
              <strong>${box.title}</strong>
              <button class="send-note-btn" type="button" data-note-title="${fullNoteTitle}" onclick="sendBoxToNotes(this, '${box.title.replace(/'/g, "\\'")}', '${qKey.replace(/'/g, "\\'")}')">📝 傳送到麥麥筆記</button>
            </div>
            <ul class="key-list">
              ${box.lines.map(l => `<li>${l}</li>`).join("")}
            </ul>
          </div>
        `;
      }).join("");

      const tablesHtml = (sec.tables || []).map((tbl, tIdx) => {
        const tid = `${sec.id}_tbl_${tIdx}`;
        const qKey = tbl.quizKey || tbl.title;
        const fullTblTitle = `【${activeLesson.subj}】${tbl.title}`.replace(/"/g, "&quot;");
        return `
          <div class="widget">
            <div class="table-toolbar">
              <div class="widget-title">${tbl.title}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="send-note-btn" type="button" data-note-title="${fullTblTitle}" onclick="sendTableToNotes(this, '${tid}', '${tbl.title.replace(/'/g, "\\'")}', '${qKey.replace(/'/g, "\\'")}')">📝 傳送到麥麥筆記</button>
                <button class="mask-mode-btn" id="btn-mask-${tid}" type="button" onclick="toggleMaskMode('${tid}')">🎓 進入翻牌背誦模式</button>
              </div>
            </div>
            <div class="table-wrap">
              <table class="cmp-table" id="${tid}">
                <thead><tr>${tbl.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
                <tbody>
                  ${tbl.rows.map(row => `
                    <tr>
                      <td><strong>${row[0]}</strong></td>
                      ${row.slice(1).map(cell => `
                        <td class="mask-cell" onclick="toggleCell(this)">
                          <span class="cell-mask-card">🔒 點擊翻牌</span>
                          <div class="cell-real-answer">${cell}</div>
                        </td>
                      `).join("")}
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }).join("");

      const diagramsHtml = (sec.diagrams || []).map(d => {
        const visual = d.img
          ? `<img class="illust-img" src="${d.img}" alt="${d.title}" loading="lazy" decoding="async" title="點擊放大檢視高解析度圖片" />`
          : (d.svg || "");
        const safeTitle = (d.title || "").replace(/"/g, "&quot;");
        const safeCap = (d.caption || "").replace(/"/g, "&quot;");
        const fullDiagTitle = `【${activeLesson.subj}】${d.title || "圖解重點"}`.replace(/"/g, "&quot;");
        return `
          <div class="diagram-box" data-title="${safeTitle}" data-caption="${safeCap}">
            <div class="diagram-head">
              <span>🖼️ 圖解輔助｜${d.title}</span>
              <button class="send-note-btn" type="button" data-note-title="${fullDiagTitle}" onclick="sendDiagramToNotes(this)">📝 傳送到麥麥筆記</button>
            </div>
            <div class="diagram-svg-wrap">${visual}</div>
            <div class="diagram-zoom-hint">🔍 點擊圖片可放大檢視原圖細節（維持原始高解析度）</div>
            ${d.caption ? `<div class="diagram-caption">💡 ${d.caption}</div>` : ""}
          </div>
        `;
      }).join("");

      return `
        <section class="card" id="${sec.id}">
          <div class="sec-title">
            <div class="sec-title-left"><span class="badge">${sec.badge}</span> <span>${sec.title}</span></div>
            <button class="mask-mode-btn" type="button" onclick="toggleSectionRecite('${sec.id}', this)">🎓 進入翻牌背誦模式</button>
          </div>
          <div class="key-grid">${boxesHtml}</div>
          ${diagramsHtml}
          ${tablesHtml}
        </section>
      `;
    }).join("");

    const quizHtml = (activeLesson.quiz || []).map((q, qIdx) => {
      const qid = `${dayId}_q${qIdx + 1}`;
      const correctOpt = q.options.find(o => o.correct);
      return `
        <div class="quiz-item" data-qid="${qid}" data-ans="${correctOpt ? correctOpt.prefix : "A"}">
          <div class="quiz-q">${qIdx + 1}. ${q.question}</div>
          <div class="quiz-opts">
            ${q.options.map(o => `<button class="opt-btn" onclick="checkQuiz(this, '${o.prefix}')">(${o.prefix}) ${o.text}</button>`).join("")}
          </div>
          <div class="quiz-exp">
            ${q.options.map(o => `<div class="exp-line"><strong>(${o.prefix}) ${o.correct ? "正確" : "錯誤"}：</strong>${o.explanation}</div>`).join("")}
            <div class="quiz-actions"></div>
          </div>
        </div>
      `;
    }).join("");

    const hanlinHtml = (activeLesson.hanlin || []).map(h => `<li>${h}</li>`).join("");

    const interHtml = (activeLesson.interactives && activeLesson.interactives.length)
      ? `<section class="card interactive-lab" id="interactives">
           <div class="sec-title">
             <div class="sec-title-left"><span class="badge">互動式教材</span> <span>動手操作實驗室（共 ${activeLesson.interactives.length} 個互動工具）</span></div>
           </div>
           <div id="interactiveRoot"></div>
         </section>`
      : "";

    root.innerHTML = `
      <header class="hero">
        <h1>${activeLesson.date}｜${activeLesson.subj} ${activeLesson.unit}</h1>
        <p>${activeLesson.intro}</p>
        <nav class="unit-nav">${navHtml}</nav>
      </header>
      ${sectionsHtml}
      ${interHtml}
      <section class="card" id="quiz">
        <div class="sec-title">
          <div class="sec-title-left"><span class="badge">觀念與細節檢測</span> <span>${(activeLesson.quiz || []).length} 題易錯細節快篩</span></div>
        </div>
        ${quizHtml}
      </section>
      <section class="hanlin-box" id="hanlin">
        <h2>🎯 下一步：前往「翰林雲端學院」勾選對應章節刷題</h2>
        <ul>${hanlinHtml}</ul>
      </section>
    `;

    if (window.renderInteractives && activeLesson.interactives) {
      window.renderInteractives(activeLesson.interactives, document.getElementById("interactiveRoot"));
    }

    initLeftToc(activeLesson);
    markAlreadySentButtons();
    syncSentNotesFromCloud();
  }

  function initLeftToc(lesson) {
    const drawer = document.getElementById("lessonTocDrawer");
    const toggleBtn = document.getElementById("tocToggleBtn");
    const closeBtn = document.getElementById("tocCloseBtn");
    const tocList = document.getElementById("tocList");
    const backdrop = document.getElementById("tocBackdrop");
    const portalInput = document.getElementById("tocPortalInput");
    const portalPasteBtn = document.getElementById("tocPortalPasteBtn");
    const portalSendBtn = document.getElementById("tocPortalSendBtn");
    if (!drawer || !tocList) return;

    const TOC_KEY = "maimai_toc_open_v1";
    const items = [];

    (lesson.sections || []).forEach(sec => {
      items.push(`<a class="toc-link" href="#${sec.id}" data-target="${sec.id}"><span>${sec.badge}</span><span>${sec.title}</span></a>`);
      (sec.boxes || []).forEach((box, bIdx) => {
        const boxId = `${sec.id}_box_${bIdx}`;
        items.push(`<a class="toc-sublink" href="#${boxId}" data-target="${boxId}">${box.title}</a>`);
      });
    });

    items.push(`<div class="toc-divider"></div>`);
    if (lesson.interactives && lesson.interactives.length) {
      items.push(`<a class="toc-link" href="#interactives" data-target="interactives">🎮 互動實驗室 (${lesson.interactives.length})</a>`);
    }
    items.push(`<a class="toc-link" href="#quiz" data-target="quiz">✅ 觀念檢測 (${(lesson.quiz || []).length} 題)</a>`);
    items.push(`<a class="toc-link" href="#hanlin" data-target="hanlin">🎯 翰林雲端學院刷題</a>`);

    tocList.innerHTML = items.join("");

    function setTocOpen(open) {
      drawer.classList.toggle("is-open", open);
      document.body.classList.toggle("toc-open", open);
      if (backdrop) backdrop.classList.toggle("is-visible", open);
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
      try { localStorage.setItem(TOC_KEY, open ? "1" : "0"); } catch (e) {}
    }

    const saved = (() => { try { return localStorage.getItem(TOC_KEY); } catch (e) { return null; } })();
    const defaultOpen = saved !== null ? saved === "1" : window.innerWidth >= 1280;
    setTocOpen(defaultOpen);

    if (toggleBtn) toggleBtn.addEventListener("click", () => setTocOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setTocOpen(false));
    if (backdrop) backdrop.addEventListener("click", () => setTocOpen(false));

    // 確保放大/縮放或雙指縮放時，左上角三條橫線按鈕永遠固定在可視畫面左上角不消失
    if (toggleBtn && window.visualViewport) {
      const pinTopBtn = () => {
        const vv = window.visualViewport;
        const scale = vv.scale || 1;
        toggleBtn.style.top = `${vv.offsetTop + 8 / scale}px`;
        toggleBtn.style.left = `${vv.offsetLeft + 8 / scale}px`;
        toggleBtn.style.transformOrigin = "top left";
        toggleBtn.style.transform = scale !== 1 ? `scale(${1 / scale})` : "";
      };
      window.visualViewport.addEventListener("resize", pinTopBtn);
      window.visualViewport.addEventListener("scroll", pinTopBtn);
      pinTopBtn();
    }

    // 支援在目錄欄內往左滑動收合
    let swipeStartX = null;
    drawer.addEventListener("pointerdown", (e) => {
      if (e.target.closest("textarea, button, a, input")) return;
      swipeStartX = e.clientX;
    });
    drawer.addEventListener("pointerup", (e) => {
      if (swipeStartX === null) return;
      if (e.clientX - swipeStartX < -45) setTocOpen(false);
      swipeStartX = null;
    });

    // 筆記傳送門：貼上 & 傳送到三模複習筆記本
    if (portalPasteBtn && portalInput) {
      portalPasteBtn.addEventListener("click", async () => {
        try {
          const text = await navigator.clipboard.readText();
          if (text) {
            portalInput.value = text.trim();
            portalInput.focus();
          } else {
            showToast("📋 剪貼簿目前沒有文字，請直接長按貼上");
          }
        } catch (err) {
          portalInput.focus();
          showToast("📋 請直接在輸入框內按貼上（Ctrl+V / 長按貼上）");
        }
      });
    }

    if (portalSendBtn && portalInput) {
      portalSendBtn.addEventListener("click", () => {
        const text = portalInput.value.trim();
        if (!text) {
          showToast("⚠️ 請先輸入或貼上要傳送的一句話");
          portalInput.focus();
          return;
        }
        const shortTitle = text.length > 22 ? text.slice(0, 22) + "…" : text;
        const lines = text.split("\n").map(s => s.trim()).filter(Boolean);
        const fallbackQuiz = (lesson.quiz && lesson.quiz.length) ? [lesson.quiz[0]] : [];
        saveNotePayload(`隨手摘錄：${shortTitle}`, lines, fallbackQuiz);
        portalInput.value = "";
      });
    }

    // 點擊目錄項目：滑到該章節，窄螢幕自動收合
    tocList.addEventListener("click", (e) => {
      const link = e.target.closest("a[data-target]");
      if (!link) return;
      if (window.innerWidth < 1280) {
        setTocOpen(false);
      }
    });

    // 捲動時自動高亮目前所在章節
    const allLinks = Array.from(tocList.querySelectorAll("a[data-target]"));
    const targets = allLinks.map(a => document.getElementById(a.dataset.target)).filter(Boolean);
    if ("IntersectionObserver" in window && targets.length) {
      const obs = new IntersectionObserver((entries) => {
        const visible = entries.filter(en => en.isIntersecting);
        if (!visible.length) return;
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const topId = visible[0].target.id;
        allLinks.forEach(a => a.classList.toggle("is-active", a.dataset.target === topId));
      }, { rootMargin: "-12% 0px -70% 0px", threshold: 0 });
      targets.forEach(t => obs.observe(t));
    }
  }

  function initImageLightbox() {
    if (document.getElementById("imgLightbox")) return;
    const modal = document.createElement("div");
    modal.id = "imgLightbox";
    modal.className = "img-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="img-lightbox-bar">
        <div class="img-lightbox-title">
          <span id="imgLightboxTitle">圖片檢視</span>
          <span class="img-lightbox-res" id="imgLightboxRes"></span>
        </div>
        <div class="img-lightbox-controls">
          <button class="img-lightbox-btn is-active" type="button" data-mode="fit">符合螢幕</button>
          <button class="img-lightbox-btn" type="button" data-mode="native">原圖 1:1</button>
          <button class="img-lightbox-btn" type="button" data-mode="1.5">1.5x</button>
          <button class="img-lightbox-btn" type="button" id="imgLightboxClose">✕ 關閉</button>
        </div>
      </div>
      <div class="img-lightbox-stage" id="imgLightboxStage"></div>
    `;
    document.body.appendChild(modal);

    const titleEl = document.getElementById("imgLightboxTitle");
    const resEl = document.getElementById("imgLightboxRes");
    const stageEl = document.getElementById("imgLightboxStage");
    const modeBtns = Array.from(modal.querySelectorAll("[data-mode]"));
    let activeEl = null;
    let activeIsSvg = false;
    let currentMode = "fit";

    function applyMode(mode) {
      currentMode = mode;
      modeBtns.forEach(b => b.classList.toggle("is-active", b.dataset.mode === mode));
      if (!activeEl) return;

      if (mode === "fit") {
        activeEl.classList.remove("is-zoomed");
        activeEl.style.maxWidth = "100%";
        activeEl.style.maxHeight = "100%";
        activeEl.style.width = activeIsSvg ? "min(960px, 100%)" : "auto";
        activeEl.style.height = "auto";
        stageEl.style.alignItems = "center";
        stageEl.style.justifyContent = "center";
      } else {
        activeEl.classList.add("is-zoomed");
        activeEl.style.maxWidth = "none";
        activeEl.style.maxHeight = "none";
        const baseW = activeIsSvg
          ? 1100
          : (activeEl.naturalWidth || 1152);
        const factor = mode === "1.5" ? 1.5 : 1;
        activeEl.style.width = `${Math.round(baseW * factor)}px`;
        activeEl.style.height = "auto";
        stageEl.style.alignItems = "flex-start";
        stageEl.style.justifyContent = "flex-start";
      }
    }

    function closeLightbox() {
      modal.classList.remove("is-open");
      stageEl.innerHTML = "";
      activeEl = null;
    }

    modeBtns.forEach(btn => {
      btn.addEventListener("click", () => applyMode(btn.dataset.mode));
    });
    document.getElementById("imgLightboxClose").addEventListener("click", closeLightbox);
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target === stageEl) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeLightbox();
    });

    document.addEventListener("click", (e) => {
      const imgTarget = e.target.closest(".diagram-svg-wrap img.illust-img");
      const svgTarget = !imgTarget ? e.target.closest(".diagram-svg-wrap svg") : null;
      if (!imgTarget && !svgTarget) return;

      const box = (imgTarget || svgTarget).closest(".diagram-box");
      const boxTitle = box ? (box.dataset.title || "") : "";

      stageEl.innerHTML = "";
      if (imgTarget) {
        activeIsSvg = false;
        const img = document.createElement("img");
        img.src = imgTarget.currentSrc || imgTarget.src;
        img.alt = imgTarget.alt || boxTitle || "";
        const updateRes = () => {
          if (img.naturalWidth && img.naturalHeight) {
            resEl.textContent = `(${img.naturalWidth}×${img.naturalHeight} 原圖)`;
          }
        };
        img.addEventListener("load", updateRes);
        img.addEventListener("click", (ev) => {
          ev.stopPropagation();
          applyMode(currentMode === "fit" ? "native" : "fit");
        });
        stageEl.appendChild(img);
        activeEl = img;
        titleEl.textContent = img.alt || "高解析度圖片檢視";
        resEl.textContent = "";
        if (img.complete) updateRes();
      } else {
        activeIsSvg = true;
        const svgClone = svgTarget.cloneNode(true);
        svgClone.addEventListener("click", (ev) => {
          ev.stopPropagation();
          applyMode(currentMode === "fit" ? "native" : "fit");
        });
        stageEl.appendChild(svgClone);
        activeEl = svgClone;
        titleEl.textContent = boxTitle || "向量圖解檢視";
        resEl.textContent = "(向量原圖 · 無限清晰)";
      }

      applyMode("fit");
      modal.classList.add("is-open");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderLesson();
    initImageLightbox();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && activeLesson) syncSentNotesFromCloud();
  });
  window.addEventListener("focus", () => {
    if (activeLesson) syncSentNotesFromCloud();
  });
})();
