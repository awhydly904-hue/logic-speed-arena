const STORAGE_KEY = "logic_speed_arena_v5_records";
const SEEN_KEY = "logic_speed_arena_v5_seen";
const PREFS_KEY = "logic_speed_arena_v5_prefs";
const COUNTDOWN_SECONDS = 30;

// بنك أسئلة ثابت غني (كمي + لفظي + تحصيلي/منطق)
const STATIC_QUESTIONS = [
  // كمي ومنطق
  { id: "q1", track: "QUANT", category: "كمي - نسب ومساحات", question: "إذا ضاعفنا طول ضلع مربع مرتين، فبكم مرة تزيد مساحته؟", options: ["مرتين", "3 مرات", "4 مرات", "8 مرات"], answer: 2, hint: "مساحة المربع = الضلع × الضلع.", explain: "(2L)² = 4L²." },
  { id: "q2", track: "QUANT", category: "أنماط ومنطق", question: "ما العدد التالي في المتتابعة: 2، 6، 12، 20، 30، ... ؟", options: ["36", "40", "42", "48"], answer: 2, hint: "الفرق يزيد بمقدار 2 كل مرة.", explain: "الزيادات: +4، +6، +8، +10، ثم +12 = 42." },
  { id: "q3", track: "QUANT", category: "احتمالات", question: "عند رمي حجر نرد منتظم مرة واحدة، ما احتمال ظهور عدد أولي؟", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, hint: "تذكر أن العدد 1 ليس أولياً.", explain: "الأعداد الأولية: 2، 3، 5 (3 من 6 = 1/2)." },
  { id: "q4", track: "QUANT", category: "منطق واستنتاج", question: "أي العبارات التالية تكافئ (إذا أمطرت الأرض فستبتل)؟", options: ["إذا ابتلت الأرض فقد أمطرت", "إذا لم تبتل الأرض فلم تمطر", "إذا لم تمطر الأرض فستبتل", "الأرض لا تبتل أبداً"], answer: 1, hint: "استخدم عكس النقيض.", explain: "المكافئ المنطقي للشرط هو عكس النقيض." },
  { id: "q5", track: "QUANT", category: "جبر ومعادلات", question: "إذا كان (أ + ب)² = 100 و أ² + ب² = 64، فما قيمة أ × ب؟", options: ["12", "18", "24", "36"], answer: 1, hint: "(أ + ب)² = أ² + ب² + 2أب.", explain: "100 = 64 + 2أب ← أب = 18." },
  { id: "q6", track: "QUANT", category: "هندسة وزوايا", question: "مجموع الزوايا الداخلية للشكل الرباعي يساوي:", options: ["180°", "270°", "360°", "540°"], answer: 2, hint: "الرباعي ينقسم إلى مثلثين.", explain: "2 × 180° = 360°." },
  { id: "q7", track: "QUANT", category: "كمي - متوسطات", question: "متوسط 3 أعداد فردية متتالية هو 15. ما أصغرها؟", options: ["11", "13", "15", "17"], answer: 1, hint: "المتوسط هو العدد الأوسط.", explain: "الأعداد هي 13، 15، 17 وأصغرها 13." },
  { id: "q8", track: "QUANT", category: "تحليل بيانات", question: "معدّل درجات طالب في 3 اختبارات هو 80. كم يحتاج في الرابع ليصبح المعدّل 85؟", options: ["90", "95", "100", "105"], answer: 2, hint: "اطرح المجموع الحالي من المطلوب.", explain: "340 - 240 = 100." },

  // لفظي (تناظر + ترادف/تضاد + إكمال جمل)
  { id: "v1", track: "VERBAL", category: "لفظي - تناظر لفظي", question: "طبيب : مستشفى — العلاقة المشابهة هي:", options: ["معلم : مدرسة", "كتاب : ورق", "سيارة : وقود", "نار : رماد"], answer: 0, hint: "الشخص ومكان عمله.", explain: "المعلم يعمل في المدرسة." },
  { id: "v2", track: "VERBAL", category: "لفظي - تناظر لفظي", question: "غصن : شجرة — العلاقة المشابهة هي:", options: ["غرفة : منزل", "ماء : عطش", "ليل : نهار", "قلم : كتابة"], answer: 0, hint: "جزء من كل.", explain: "الغرفة جزء من المنزل." },
  { id: "v3", track: "VERBAL", category: "لفظي - تناظر لفظي", question: "مشرط : جراح — العلاقة المشابهة هي:", options: ["فرشاة : رسام", "طالب : فصل", "بحر : سفينة", "شتاء : برد"], answer: 0, hint: "الأداة ومستخدمها.", explain: "المشرط أداة الجراح، والفرشاة أداة الرسام." },
  { id: "v4", track: "VERBAL", category: "لفظي - تناظر لفظي", question: "سيف : غمد — العلاقة المشابهة هي:", options: ["خنجر : جراب", "قمر : شمس", "نهر : ماء", "عين : بصر"], answer: 0, hint: "الشيء ومكان حفظه.", explain: "السيف في الغمد والخنجر في الجراب." },
  { id: "v5", track: "VERBAL", category: "لفظي - تناظر لفظي", question: "نحلة : عسل — العلاقة المشابهة هي:", options: ["بقرة : حليب", "أسد : عرين", "طائر : ريش", "سحاب : صيف"], answer: 0, hint: "الكائن وما ينتجه.", explain: "النحلة تنتج العسل والبقرة تنتج الحليب." },
  { id: "v6", track: "VERBAL", category: "لفظي - تناظر لفظي", question: "إهمال : فشل — العلاقة المشابهة هي:", options: ["اجتهاد : نجاح", "نوم : يقظة", "حديد : معدن", "خاتم : فضة"], answer: 0, hint: "سبب ونتيجة.", explain: "الإهمال يسبب الفشل والاجتهاد يسبب النجاح." },
  { id: "v7", track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما مرادف كلمة (وجل)؟", options: ["خوف", "فرح", "غضب", "طمأنينة"], answer: 0, hint: "شعور بالرهبة.", explain: "الوجل هو الخوف." },
  { id: "v8", track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما ضد كلمة (إيثار)؟", options: ["أنانية", "تعاون", "سخاء", "وفاء"], answer: 0, hint: "الإيثار تفضيل الغير.", explain: "ضد الإيثار هو الأنانية." },
  { id: "v9", track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما مرادف كلمة (حصيف)؟", options: ["ذو رأي سديد", "متسرع", "ضعيف البنية", "كثير الكلام"], answer: 0, hint: "تُقال لصاحب العقل الراجح.", explain: "الحصيف هو المحكم الرأي." },
  { id: "v10", track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما ضد كلمة (جَزَع)؟", options: ["صبر", "قلق", "فزع", "حزن"], answer: 0, hint: "الجزع عدم تحمل الشدائد.", explain: "ضد الجزع هو الصبر." },
  { id: "v11", track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما ضد كلمة (إسهاب)؟", options: ["إيجاز", "إطالة", "تفصيل", "بيان"], answer: 0, hint: "الإسهاب هو الإطالة.", explain: "ضد الإسهاب هو الإيجاز." },
  { id: "v12", track: "VERBAL", category: "لفظي - إكمال جمل", question: "لا يُقاس نجاح الإنسان بما يصل إليه من .........، بل بما يتغلب عليه من .........", options: ["قمة - عقبات", "مال - أصدقاء", "راحة - نجاحات", "شهرة - جوائز"], answer: 0, hint: "وازن بين الهدف والتحدي.", explain: "المعنى يستقيم بـ (قمة - عقبات)." },
  { id: "v13", track: "VERBAL", category: "لفظي - إكمال جمل", question: "القراءة للعقل كـ ......... للجسد، كلاهما يمنحه .........", options: ["الرياضة - القوة", "النوم - الكسل", "الدواء - المرض", "التعب - الراحة"], answer: 0, hint: "تشبيه إيجابي.", explain: "الرياضة تمنح الجسد القوة." },
  { id: "v14", track: "VERBAL", category: "لفظي - إكمال جمل", question: "من أراد ......... فعليه بالصبر، فإن العجلة مفتاح .........", options: ["النجاح - الندم", "الفشل - الفوز", "العلم - الجهل", "الراحة - التعب"], answer: 0, hint: "الجزء الثاني يحذر من التسرع.", explain: "النجاح - الندم." },
  { id: "v15", track: "VERBAL", category: "لفظي - إكمال جمل", question: "الكلمة الطيبة ......... القلوب، وتُزيل ما فيها من .........", options: ["تؤلف - جفاء", "تفرق - محبة", "تغلق - صفاء", "تُضعف - قوة"], answer: 0, hint: "أثر الكلمة الطيبة إيجابي.", explain: "تؤلف - جفاء." }
];

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = arr => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// مولّد أسئلة كمية ومنطقية تتغير أرقامها في كل جولة
function generateFreshQuantQuestions(count = 40) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const t = i % 9;
    if (t === 0) {
      const a = rand(2, 9), x = rand(3, 14), b = rand(2, 20);
      const total = a * x + b;
      const opts = shuffle([x, x + 1, Math.max(1, x - 1), x + 3]);
      list.push({
        id: `gen-alg-${i}-${Date.now()}`, track: "QUANT", category: "جبر ومعادلات",
        question: `إذا كان ${a}س + ${b} = ${total}، فما قيمة س؟`,
        options: opts.map(String), answer: opts.indexOf(x),
        hint: `اطرح ${b} من ${total} ثم اقسم على ${a}.`,
        explain: `${a}س = ${total - b} ← س = ${x}.`
      });
    } else if (t === 1) {
      const pct = [5, 10, 15, 20, 25, 30, 40][rand(0, 6)];
      const base = rand(2, 12) * 100;
      const ans = (base * pct) / 100;
      const opts = shuffle([ans, ans + 15, Math.max(5, ans - 10), ans + 30]);
      list.push({
        id: `gen-pct-${i}-${Date.now()}`, track: "QUANT", category: "نسب ومئويات",
        question: `ما قيمة ${pct}% من ${base}؟`,
        options: opts.map(String), answer: opts.indexOf(ans),
        hint: `اضرب ${base} في ${pct} ثم اقسم على 100.`,
        explain: `${base} × (${pct}/100) = ${ans}.`
      });
    } else if (t === 2) {
      const l = rand(5, 18), w = rand(3, 14);
      const ans = l * w;
      const opts = shuffle([ans, (l + w) * 2, ans + l, Math.max(6, ans - w)]);
      list.push({
        id: `gen-area-${i}-${Date.now()}`, track: "QUANT", category: "كمي - نسب ومساحات",
        question: `مستطيل طوله ${l} سم وعرضه ${w} سم. ما مساحته؟`,
        options: opts.map(v => `${v} سم²`), answer: opts.indexOf(ans),
        hint: "المساحة = الطول × العرض.",
        explain: `${l} × ${w} = ${ans} سم².`
      });
    } else if (t === 3) {
      const n = rand(3, 7), avg = rand(12, 35);
      const ans = n * avg;
      const opts = shuffle([ans, ans + avg, Math.max(5, ans - avg), n + avg]);
      list.push({
        id: `gen-avg-${i}-${Date.now()}`, track: "QUANT", category: "كمي - متوسطات",
        question: `المتوسط الحسابي لـ ${n} أعداد هو ${avg}. ما مجموعها؟`,
        options: opts.map(String), answer: opts.indexOf(ans),
        hint: "المجموع = المتوسط × العدد.",
        explain: `${n} × ${avg} = ${ans}.`
      });
    } else if (t === 4) {
      const speed = rand(60, 120), hours = [1.5, 2, 2.5, 3, 3.5][rand(0, 4)];
      const ans = speed * hours;
      const opts = shuffle([ans, ans + speed, Math.max(30, ans - speed / 2), speed * (hours + 1)]);
      list.push({
        id: `gen-spd-${i}-${Date.now()}`, track: "QUANT", category: "كمي - سرعة وحركة",
        question: `سيارة تسير بسرعة ${speed} كم/ساعة لمدة ${hours} ساعة. كم المسافة المقطوعة؟`,
        options: opts.map(v => `${v} كم`), answer: opts.indexOf(ans),
        hint: "المسافة = السرعة × الزمن.",
        explain: `${speed} × ${hours} = ${ans} كم.`
      });
    } else if (t === 5) {
      const start = rand(2, 18), step = rand(3, 11);
      const seq = [0, 1, 2, 3].map(k => start + k * step);
      const ans = start + 4 * step;
      const opts = shuffle([ans, ans + step, ans - 1, ans + 2 * step]);
      list.push({
        id: `gen-seq-${i}-${Date.now()}`, track: "QUANT", category: "أنماط ومنطق",
        question: `ما العدد التالي في المتتابعة: ${seq.join("، ")}، ... ؟`,
        options: opts.map(String), answer: opts.indexOf(ans),
        hint: `الفرق بين كل حدين ثابت.`,
        explain: `الزيادة الثابتة +${step} ← ${ans}.`
      });
    } else if (t === 6) {
      const red = rand(2, 7), blue = rand(2, 7), total = red + blue;
      const correct = `${red}/${total}`;
      const dist = [`1/${total}`, `${blue}/${total}`, `${Math.max(1, red - 1)}/${total}`, `1/2`].filter(x => x !== correct);
      const opts = shuffle([correct, ...dist.slice(0, 3)]);
      list.push({
        id: `gen-prb-${i}-${Date.now()}`, track: "QUANT", category: "احتمالات",
        question: `كيس فيه ${red} كرات حمراء و${blue} زرقاء. ما احتمال سحب كرة حمراء؟`,
        options: opts, answer: opts.indexOf(correct),
        hint: "الاحتمال = الجزء ÷ الكل.",
        explain: `${red} ÷ ${total} = ${correct}.`
      });
    } else if (t === 7) {
      const ang = rand(35, 140), ans = 180 - ang;
      const opts = shuffle([ans, Math.max(5, 90 - Math.min(ang, 85)), ans + 10, Math.max(10, ans - 10)]);
      list.push({
        id: `gen-geo-${i}-${Date.now()}`, track: "QUANT", category: "هندسة وزوايا",
        question: `زاويتان متكاملتان إحداهما ${ang}°. ما قياس الأخرى؟`,
        options: opts.map(v => `${v}°`), answer: opts.indexOf(ans),
        hint: "مجموع المتكاملتين = 180°.",
        explain: `180 - ${ang} = ${ans}°.`
      });
    } else {
      const days = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
      const s = rand(0, 6), add = rand(8, 30);
      const ans = days[(s + add) % 7];
      const opts = shuffle([ans, days[(s + add + 1) % 7], days[(s + add + 2) % 7], days[(s + add + 4) % 7]]);
      list.push({
        id: `gen-day-${i}-${Date.now()}`, track: "QUANT", category: "منطق واستنتاج",
        question: `إذا كان اليوم ${days[s]}، فبعد ${add} يوماً سيكون؟`,
        options: opts, answer: opts.indexOf(ans),
        hint: `احسب باقي قسمة ${add} على 7.`,
        explain: `${add} mod 7 = ${add % 7} ← ${ans}.`
      });
    }
  }
  return list;
}

// متغيرات الحالة
let selectedTrack = "ALL";
let selectedCount = 10;
let timerMode = "open";
let suddenDeath = false;
let activeQuestions = [];
let wrongDetails = [];
let weakestCategory = null;
let currentIdx = 0;
let startTime = 0;
let hintPenalty = 0;
let hintUsed = false;
let currentStreak = 0;
let maxStreak = 0;
let timerInterval = null;
let advanceTimeout = null;
let results = [];
let locked = false;

const $ = id => document.getElementById(id);

function loadSeen() {
  try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || []; } catch { return []; }
}
function saveSeen(ids) {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids.slice(-30))); } catch {}
}

function init() {
  // استرجاع آخر إعدادات
  try {
    const p = JSON.parse(localStorage.getItem(PREFS_KEY));
    if (p) {
      selectedTrack = p.track || "ALL";
      selectedCount = p.count || 10;
      timerMode = p.timerMode || "open";
    }
  } catch {}

  document.querySelectorAll(".track-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.track === selectedTrack);
    btn.onclick = () => {
      document.querySelectorAll(".track-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedTrack = btn.dataset.track;
      savePrefs();
      populateCategories();
    };
  });

  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.count) === selectedCount);
    btn.onclick = () => {
      document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCount = Number(btn.dataset.count);
      if ($("q-total")) $("q-total").textContent = selectedCount;
      savePrefs();
    };
  });

  document.querySelectorAll(".timer-mode-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === timerMode);
    btn.onclick = () => {
      document.querySelectorAll(".timer-mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      timerMode = btn.dataset.mode;
      savePrefs();
    };
  });

  if ($("start-btn")) $("start-btn").onclick = () => startGame({});
  if ($("restart-btn")) $("restart-btn").onclick = () => startGame({});
  if ($("review-wrong-btn")) $("review-wrong-btn").onclick = () => startGame({ reviewWrong: true });
  if ($("train-weakest-btn")) $("train-weakest-btn").onclick = () => weakestCategory && startGame({ forceCategory: weakestCategory });
  if ($("hint-btn")) $("hint-btn").onclick = revealHint;
  if ($("next-btn")) $("next-btn").onclick = goNextQuestion;
  if ($("home-from-quiz-btn")) $("home-from-quiz-btn").onclick = goHome;
  if ($("home-from-result-btn")) $("home-from-result-btn").onclick = goHome;
  if ($("reset-records-btn")) $("reset-records-btn").onclick = resetRecords;

  if ($("theme-toggle-btn")) {
    $("theme-toggle-btn").onclick = () => {
      document.body.classList.toggle("light-theme");
      $("theme-toggle-btn").textContent = document.body.classList.contains("light-theme") ? "☀️" : "🌙";
    };
  }

  document.addEventListener("keydown", e => {
    if ($("quiz-screen").classList.contains("hidden")) return;
    if (!locked && ["1", "2", "3", "4"].includes(e.key)) {
      const btn = $("options-box").querySelectorAll(".option-btn")[Number(e.key) - 1];
      if (btn) btn.click();
    } else if (locked && e.key === "Enter") {
      goNextQuestion();
    }
  });

  populateCategories();
  renderRecords();
}

function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ track: selectedTrack, count: selectedCount, timerMode }));
  } catch {}
}

function populateCategories() {
  const select = $("category-select");
  if (!select) return;
  select.innerHTML = `<option value="ALL">كل أقسام المسار المختار</option>`;
  const filtered = STATIC_QUESTIONS.filter(q => selectedTrack === "ALL" || q.track === selectedTrack);
  const cats = [...new Set(filtered.map(q => q.category))];
  cats.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function startGame({ reviewWrong = false, forceCategory = null }) {
  clearInterval(timerInterval);
  clearTimeout(advanceTimeout);

  if (reviewWrong && wrongDetails.length) {
    activeQuestions = shuffle(wrongDetails.map(w => w.q));
  } else {
    const cat = forceCategory || ($("category-select") ? $("category-select").value : "ALL");
    const effectiveTrack = forceCategory
      ? (STATIC_QUESTIONS.find(q => q.category === forceCategory)?.track || "ALL")
      : selectedTrack;

    const seen = loadSeen();
    const freshGen = generateFreshQuantQuestions(45);
    const allPool = [...STATIC_QUESTIONS, ...freshGen].filter(q => {
      const tMatch = effectiveTrack === "ALL" || q.track === effectiveTrack;
      const cMatch = cat === "ALL" || q.category === cat;
      return tMatch && cMatch;
    });

    // أولوية للأسئلة الجديدة التي لم تظهر في الجولات الأخيرة
    const unseen = shuffle(allPool.filter(q => !seen.includes(q.id)));
    const alreadySeen = shuffle(allPool.filter(q => seen.includes(q.id)));
    const ordered = [...unseen, ...alreadySeen];

    const target = forceCategory ? Math.min(10, ordered.length) : Math.min(selectedCount, ordered.length);
    activeQuestions = ordered.slice(0, target);

    const newSeenIds = [...seen, ...activeQuestions.filter(q => !q.id.startsWith("gen-")).map(q => q.id)];
    saveSeen(newSeenIds);
  }

  if (!activeQuestions.length) return;

  currentIdx = 0;
  currentStreak = 0;
  maxStreak = 0;
  results = [];
  if ($("streak-live")) $("streak-live").textContent = "0";
  if ($("q-total")) $("q-total").textContent = activeQuestions.length;

  $("start-screen").classList.add("hidden");
  $("result-screen").classList.add("hidden");
  $("quiz-screen").classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  locked = false;
  hintUsed = false;
  hintPenalty = 0;
  if ($("hint-btn")) $("hint-btn").disabled = false;
  if ($("hint-box")) $("hint-box").classList.add("hidden");
  if ($("next-btn")) $("next-btn").classList.add("hidden");
  if ($("feedback")) $("feedback").classList.add("hidden");

  const q = activeQuestions[currentIdx];
  $("q-index").textContent = currentIdx + 1;
  if ($("progress-bar")) $("progress-bar").style.width = `${(currentIdx / activeQuestions.length) * 100}%`;
  $("q-category").textContent = q.category;
  $("q-text").textContent = q.question;

  const box = $("options-box");
  box.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.textContent = `${idx + 1}. ${opt}`;
    btn.onclick = () => handleAnswer(idx, btn);
    box.appendChild(btn);
  });

  startTime = performance.now();
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const elapsed = (performance.now() - startTime) / 1000;
    if (timerMode === "countdown") {
      const left = Math.max(0, COUNTDOWN_SECONDS - elapsed);
      $("timer").textContent = `${left.toFixed(1)}s`;
      if (left <= 0 && !locked) handleAnswer(-1, null);
    } else {
      $("timer").textContent = `${(elapsed + hintPenalty).toFixed(1)}s`;
    }
  }, 100);
}

function revealHint() {
  if (locked || hintUsed) return;
  hintUsed = true;
  hintPenalty = 3;
  $("hint-btn").disabled = true;
  const q = activeQuestions[currentIdx];
  $("hint-box").textContent = `💡 تلميح: ${q.hint}`;
  $("hint-box").classList.remove("hidden");
}

function handleAnswer(selectedIdx, clickedBtn) {
  if (locked) return;
  locked = true;
  clearInterval(timerInterval);

  const time = Number((((performance.now() - startTime) / 1000) + hintPenalty).toFixed(2));
  const q = activeQuestions[currentIdx];
  const isCorrect = selectedIdx === q.answer;

  if (isCorrect) {
    currentStreak++;
    if (currentStreak > maxStreak) maxStreak = currentStreak;
  } else {
    currentStreak = 0;
  }
  if ($("streak-live")) $("streak-live").textContent = currentStreak;

  $("options-box").querySelectorAll(".option-btn").forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
  });
  if (clickedBtn && !isCorrect) clickedBtn.classList.add("wrong");

  results.push({ q, selectedIdx, category: q.category, isCorrect, time });

  $("feedback").innerHTML = `${isCorrect ? "✅ إجابة صحيحة!" : "❌ إجابة خاطئة"} (${time}s)<br>${q.explain}`;
  $("feedback").classList.remove("hidden");
  $("next-btn").classList.remove("hidden");

  advanceTimeout = setTimeout(goNextQuestion, 1800);
}

function goNextQuestion() {
  clearTimeout(advanceTimeout);
  currentIdx++;
  if (currentIdx < activeQuestions.length) loadQuestion();
  else showResults();
}

function showResults() {
  $("quiz-screen").classList.add("hidden");
  $("result-screen").classList.remove("hidden");
  $("timer").textContent = "0.0s";

  wrongDetails = results.filter(r => !r.isCorrect);
  if ($("review-wrong-btn")) {
    $("review-wrong-btn").classList.toggle("hidden", wrongDetails.length === 0);
    $("review-wrong-btn").textContent = `راجع الأخطاء (${wrongDetails.length})`;
  }

  const correct = results.filter(r => r.isCorrect).length;
  const accuracy = Math.round((correct / results.length) * 100);
  const times = results.map(r => r.time);
  const avgTime = Number((times.reduce((a, b) => a + b, 0) / times.length).toFixed(2));
  const fastest = Math.min(...times);

  let rank = "B";
  if (accuracy >= 85 && avgTime <= 7) rank = "S";
  else if (accuracy >= 70) rank = "A";

  $("rank-badge").textContent = rank;
  $("summary-line").textContent = `أجبت صح على ${correct} من ${results.length}`;
  $("accuracy-val").textContent = `${accuracy}%`;
  $("avg-time-val").textContent = `${avgTime.toFixed(2)}s`;
  $("fastest-val").textContent = `${fastest.toFixed(2)}s`;
  if ($("max-streak-val")) $("max-streak-val").textContent = maxStreak;

  const map = {};
  results.forEach(r => {
    if (!map[r.category]) map[r.category] = { right: 0, count: 0 };
    map[r.category].count++;
    if (r.isCorrect) map[r.category].right++;
  });

  const sorted = Object.entries(map).map(([cat, d]) => ({
    cat,
    acc: Math.round((d.right / d.count) * 100),
    right: d.right,
    count: d.count
  })).sort((a, b) => a.acc - b.acc);

  weakestCategory = sorted.length ? sorted[0].cat : null;
  if ($("train-weakest-btn") && weakestCategory) {
    $("train-weakest-btn").classList.remove("hidden");
    $("train-weakest-btn").textContent = `تدرّب على (${weakestCategory})`;
  }

  // عرض تحليل الأقسام + تفاصيل الأخطاء في نفس البطاقة
  let html = sorted.map(s =>
    `<div class="cat-row ${s.acc < 60 ? "weak" : ""}"><span>${s.cat} (${s.right}/${s.count})</span><strong>${s.acc}%</strong></div>`
  ).join("");

  if (wrongDetails.length) {
    html += `<div style="margin-top:12px;font-weight:700;color:var(--danger);">مراجعة سريعة لأخطائك:</div>`;
    html += wrongDetails.map(w => {
      const userAns = w.selectedIdx >= 0 ? w.q.options[w.selectedIdx] : "انتهى الوقت";
      const rightAns = w.q.options[w.q.answer];
      return `<div class="cat-row weak" style="flex-direction:column;align-items:flex-start;gap:4px;">
        <strong>${w.q.question}</strong>
        <span>إجابتك: ${userAns} | الصح: ${rightAns}</span>
        <span style="opacity:.85;">${w.q.explain}</span>
      </div>`;
    }).join("");
  }
  $("breakdown-box").innerHTML = html;

  const store = loadStore();
  saveStore({
    bestAccuracy: store.bestAccuracy === null ? accuracy : Math.max(store.bestAccuracy, accuracy),
    fastestAnswer: store.fastestAnswer === null ? fastest : Math.min(store.fastestAnswer, fastest),
    bestStreak: store.bestStreak === null ? maxStreak : Math.max(store.bestStreak, maxStreak)
  });
  renderRecords();
}

function goHome() {
  clearInterval(timerInterval);
  clearTimeout(advanceTimeout);
  $("quiz-screen").classList.add("hidden");
  $("result-screen").classList.add("hidden");
  $("start-screen").classList.remove("hidden");
  $("timer").textContent = "0.0s";
}

function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { bestAccuracy: null, fastestAnswer: null, bestStreak: null };
  } catch {
    return { bestAccuracy: null, fastestAnswer: null, bestStreak: null };
  }
}

function saveStore(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function renderRecords() {
  const s = loadStore();
  if ($("best-accuracy-home")) $("best-accuracy-home").textContent = s.bestAccuracy !== null ? `${s.bestAccuracy}%` : "-";
  if ($("best-time-home")) $("best-time-home").textContent = s.fastestAnswer !== null ? `${s.fastestAnswer.toFixed(2)}s` : "-";
  if ($("best-streak-home")) $("best-streak-home").textContent = s.bestStreak !== null ? s.bestStreak : "-";
}

function resetRecords() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(SEEN_KEY);
  renderRecords();
}

document.addEventListener("DOMContentLoaded", init);
