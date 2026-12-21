// إلحاق هذه الدوال والربط داخل app.js الخاص بـ v6 في logic-speed-arena

function ensureAnalyticsView() {
  const appRoot = document.querySelector(".app-shell") || document.body;
  const topBar = document.querySelector(".topbar") || document.querySelector("header");

  if (topBar && !$("analytics-toggle-btn")) {
    const navBtn = document.createElement("button");
    navBtn.id = "analytics-toggle-btn";
    navBtn.type = "button";
    navBtn.className = "btn ghost";
    navBtn.textContent = "📊 لوحة الأداء";
    navBtn.onclick = toggleAnalyticsScreen;
    topBar.appendChild(navBtn);
  }

  if (!$("analytics-screen")) {
    const section = document.createElement("section");
    section.id = "analytics-screen";
    section.className = "card hidden";
    section.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
        <div>
          <h2 style="margin:0;">لوحة الأداء والمراجعة</h2>
          <small style="opacity:.75;">قراءة سريعة لمساراتك، الأسئلة الصعبة، وسجل آخر 5 جولات</small>
        </div>
        <button id="back-from-analytics-btn" type="button" class="btn secondary">العودة للواجهة الرئيسية</button>
      </div>

      <div id="track-bars-box" style="display:grid;gap:10px;margin-bottom:16px;"></div>

      <div style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong>الأسئلة الصعبة المحفوظة</strong>
          <button id="start-hard-from-dash-btn" type="button" class="btn primary">ابدأ تحدّي الصعبة</button>
        </div>
        <div id="hard-questions-list" style="display:grid;gap:8px;"></div>
      </div>

      <div>
        <strong>سجل آخر 5 جولات</strong>
        <div id="history-dash-list" style="display:grid;gap:8px;margin-top:8px;"></div>
      </div>
    `;
    appRoot.appendChild(section);

    $("back-from-analytics-btn").onclick = () => showScreen("start-screen");
    $("start-hard-from-dash-btn").onclick = () => {
      gameMode = "hard";
      savePrefs();
      startGame({});
    };
  }
}

function showScreen(targetId) {
  ["start-screen", "quiz-screen", "result-screen", "analytics-screen"].forEach(id => {
    const el = $(id);
    if (el) el.classList.toggle("hidden", id !== targetId);
  });
  const btn = $("analytics-toggle-btn");
  if (btn) btn.textContent = targetId === "analytics-screen" ? "🏠 الرئيسية" : "📊 لوحة الأداء";
}

function toggleAnalyticsScreen() {
  const dash = $("analytics-screen");
  if (!dash || dash.classList.contains("hidden")) {
    renderAnalyticsScreen();
    showScreen("analytics-screen");
  } else {
    showScreen("start-screen");
  }
}

function renderAnalyticsScreen() {
  const store = loadStore();
  const history = store.history || [];

  const avgOf = key => {
    const vals = history.map(h => h[key]).filter(v => typeof v === "number");
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
  };

  const tracks = [
    { label: "الكمي والمنطق", val: avgOf("qAcc") },
    { label: "اللفظي", val: avgOf("vAcc") },
    { label: "التحصيلي السريع", val: avgOf("tAcc") }
  ];

  $("track-bars-box").innerHTML = tracks.map(t => `
    <div class="cat-row" style="flex-direction:column;align-items:stretch;gap:6px;">
      <div style="display:flex;justify-content:space-between;"><span>${t.label}</span><strong>${t.val}%</strong></div>
      <div style="height:8px;border-radius:999px;background:var(--card-soft);overflow:hidden;">
        <div style="width:${t.val}%;height:100%;background:var(--accent-2);"></div>
      </div>
    </div>
  `).join("");

  const hardEntries = Object.values(loadHardMap());
  $("hard-questions-list").innerHTML = hardEntries.length
    ? hardEntries.slice(0, 8).map(item => `
        <div class="cat-row weak" style="gap:10px;">
          <span>${item.q.question} <small>(تكرار: ${item.score})</small></span>
          <button type="button" class="btn ghost" onclick="removeHardItem('${item.q.id}')">إزالة</button>
        </div>
      `).join("")
    : `<div class="cat-row"><span>لا توجد أسئلة صعبة محفوظة حالياً.</span></div>`;

  $("history-dash-list").innerHTML = history.length
    ? history.map((h, idx) => `
        <div class="cat-row" style="gap:10px;">
          <span>${h.mode} • مرتبة ${h.rank} • دقة ${h.accuracy}% (${h.avgTime}s)</span>
          <button type="button" class="btn ghost" onclick="deleteHistoryItem(${idx})">حذف</button>
        </div>
      `).join("")
    : `<div class="cat-row"><span>ابدأ جولة ليظهر سجل آخر 5 جولات هنا.</span></div>`;
}

window.removeHardItem = function (id) {
  const map = loadHardMap();
  delete map[id];
  saveHardMap(map);
  renderRecords();
  renderAnalyticsScreen();
};

window.deleteHistoryItem = function (index) {
  const store = loadStore();
  store.history = (store.history || []).filter((_, i) => i !== index);
  saveStore(store);
  renderAnalyticsScreen();
};
