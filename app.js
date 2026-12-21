const STORAGE_KEY = "logic_speed_arena_clean_v4";
const COUNTDOWN_SECONDS = 30;

const QUESTIONS = [
  // كمي ومنطق
  { track: "QUANT", category: "كمي - نسب ومساحات", question: "إذا ضاعفنا طول ضلع مربع مرتين، فبكم مرة تزيد مساحته؟", options: ["مرتين", "3 مرات", "4 مرات", "8 مرات"], answer: 2, hint: "مساحة المربع = الضلع × الضلع.", explain: "(2L)² = 4L²." },
  { track: "QUANT", category: "أنماط ومنطق", question: "ما العدد التالي في المتتابعة: 2، 6، 12، 20، 30، ... ؟", options: ["36", "40", "42", "48"], answer: 2, hint: "الفرق يزيد بمقدار 2 كل مرة.", explain: "الزيادات: +4، +6، +8، +10، ثم +12 = 42." },
  { track: "QUANT", category: "احتمالات", question: "كيس فيه 4 كرات حمراء و6 زرقاء. ما احتمال سحب حمراء؟", options: ["1/5", "2/5", "3/5", "2/3"], answer: 1, hint: "اقسم الحمراء على المجموع الكلي.", explain: "4/10 = 2/5." },
  { track: "QUANT", category: "كمي - سرعة وحركة", question: "سيارة تقطع 180 كم في ساعتين. كم تقطع في 45 دقيقة؟", options: ["45 كم", "60 كم", "67.5 كم", "90 كم"], answer: 2, hint: "السرعة = 90 كم/ساعة.", explain: "90 × 0.75 = 67.5 كم." },
  { track: "QUANT", category: "كمي - متوسطات", question: "المتوسط الحسابي لـ 5 أعداد هو 24. ما مجموعها؟", options: ["29", "96", "120", "144"], answer: 2, hint: "المجموع = المتوسط × العدد.", explain: "24 × 5 = 120." },
  { track: "QUANT", category: "نسب ومئويات", question: "ما قيمة 15% من 400؟", options: ["45", "50", "60", "75"], answer: 2, hint: "10% = 40، ثم أضف نصفها.", explain: "40 + 20 = 60." },
  { track: "QUANT", category: "هندسة وزوايا", question: "زاويتان متكاملتان إحداهما 115°. ما قياس الأخرى؟", options: ["55°", "65°", "75°", "85°"], answer: 1, hint: "مجموع المتكاملتين = 180°.", explain: "180 - 115 = 65°." },
  { track: "QUANT", category: "جبر ومعادلات", question: "إذا كان 3س + 5 = 26، فما قيمة 2س - 1؟", options: ["11", "13", "14", "15"], answer: 1, hint: "أوجد س أولاً.", explain: "3س = 21 ← س = 7 ← 2(7)-1 = 13." },
  { track: "QUANT", category: "منطق واستنتاج", question: "إذا كان اليوم الثلاثاء، فبعد 9 أيام سيكون:", options: ["السبت", "الأحد", "الاثنين", "الخميس"], answer: 3, hint: "باقي قسمة 9 على 7 هو 2.", explain: "الثلاثاء + يومان = الخميس." },
  { track: "QUANT", category: "تحليل بيانات", question: "باع متجر 60 قطعة السبت و90 الأحد. ما نسبة الزيادة؟", options: ["25%", "33%", "50%", "60%"], answer: 2, hint: "الفرق ÷ القيمة الأصلية.", explain: "30 ÷ 60 = 50%." },

  // لفظي
  { track: "VERBAL", category: "لفظي - تناظر لفظي", question: "طبيب : مستشفى — العلاقة المشابهة هي:", options: ["معلم : مدرسة", "كتاب : ورق", "سيارة : وقود", "نار : رماد"], answer: 0, hint: "الشخص ومكان عمله.", explain: "المعلم يعمل في المدرسة." },
  { track: "VERBAL", category: "لفظي - تناظر لفظي", question: "غصن : شجرة — العلاقة المشابهة هي:", options: ["غرفة : منزل", "ماء : عطش", "ليل : نهار", "قلم : كتابة"], answer: 0, hint: "جزء من كل.", explain: "الغرفة جزء من المنزل." },
  { track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما مرادف كلمة (وجل)؟", options: ["خوف", "فرح", "غضب", "طمأنينة"], answer: 0, hint: "شعور بالرهبة.", explain: "الوجل هو الخوف." },
  { track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما ضد كلمة (إيثار)؟", options: ["أنانية", "تعاون", "سخاء", "وفاء"], answer: 0, hint: "الإيثار تفضيل الغير.", explain: "الضد هو الأنانية." },
  { track: "VERBAL", category: "لفظي - إكمال جمل", question: "القراءة للعقل كـ ......... للجسد، كلاهما يمنحه .........", options: ["الرياضة - القوة", "النوم - الكسل", "الدواء - المرض", "التعب - الراحة"], answer: 0, hint: "تشبيه إيجابي.", explain: "الرياضة تمنح الجسد القوة." },
  { track: "VERBAL", category: "لفظي - إكمال جمل", question: "من أراد ......... فعليه بالصبر، فإن العجلة مفتاح .........", options: ["النجاح - الندم", "الفشل - الفوز", "العلم - الجهل", "الراحة - التعب"], answer: 0, hint: "الجزء الثاني يحذر من التسرع.", explain: "النجاح - الندم." }
];

// متغيرات الحالة
let selectedTrack = "ALL";
let selectedCount = 10;
let timerMode = "open";
let activeQuestions = [];
let wrongQuestionsPool = [];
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

// عناصر الصفحة
const $ = id => document.getElementById(id);

function init() {
  // ربط أزرار المسار
  document.querySelectorAll(".track-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".track-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedTrack = btn.dataset.track;
      populateCategories();
    };
  });

  // ربط أزرار طول الجولة
  document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCount = Number(btn.dataset.count);
      if ($("q-total")) $("q-total").textContent = selectedCount;
    };
  });

  // ربط أزرار المؤقت
  document.querySelectorAll(".timer-mode-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".timer-mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      timerMode = btn.dataset.mode;
    };
  });

  // الأزرار الرئيسية
  if ($("start-btn")) $("start-btn").onclick = () => startGame({});
  if ($("restart-btn")) $("restart-btn").onclick = () => startGame({});
  if ($("review-wrong-btn")) $("review-wrong-btn").onclick = () => startGame({ reviewWrong: true });
  if ($("train-weakest-btn")) $("train-weakest-btn").onclick = () => weakestCategory && startGame({ forceCategory: weakestCategory });
  if ($("hint-btn")) $("hint-btn").onclick = revealHint;
  if ($("next-btn")) $("next-btn").onclick = goNextQuestion;
  if ($("home-from-quiz-btn")) $("home-from-quiz-btn").onclick = goHome;
  if ($("home-from-result-btn")) $("home-from-result-btn").onclick = goHome;
  if ($("reset-records-btn")) $("reset-records-btn").onclick = resetRecords;

  // الثيم الليلي / النهاري
  if ($("theme-toggle-btn")) {
    $("theme-toggle-btn").onclick = () => {
      document.body.classList.toggle("light-theme");
      $("theme-toggle-btn").textContent = document.body.classList.contains("light-theme") ? "☀️" : "🌙";
    };
  }

  // اختصارات الكيبورد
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

function populateCategories() {
  const select = $("category-select");
  if (!select) return;
  select.innerHTML = `<option value="ALL">كل أقسام المسار المختار</option>`;
  const filtered = QUESTIONS.filter(q => selectedTrack === "ALL" || q.track === selectedTrack);
  const cats = [...new Set(filtered.map(q => q.category))];
  cats.forEach(cat => {
    const count = filtered.filter(q => q.category === cat).length;
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = `${cat} (${count})`;
    select.appendChild(opt);
  });
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startGame({ reviewWrong = false, forceCategory = null }) {
  clearInterval(timerInterval);
  clearTimeout(advanceTimeout);

  if (reviewWrong && wrongQuestionsPool.length) {
    activeQuestions = shuffle(wrongQuestionsPool);
  } else {
    const cat = forceCategory || ($("category-select") ? $("category-select").value : "ALL");
    let pool = QUESTIONS.filter(q => {
      const tMatch = forceCategory ? true : (selectedTrack === "ALL" || q.track === selectedTrack);
      const cMatch = cat === "ALL" || q.category === cat;
      return tMatch && cMatch;
    });
    activeQuestions = shuffle(pool).slice(0, Math.min(selectedCount, pool.length));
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

  results.push({ q, category: q.category, isCorrect, time });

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

  wrongQuestionsPool = results.filter(r => !r.isCorrect).map(r => r.q);
  if ($("review-wrong-btn")) {
    $("review-wrong-btn").classList.toggle("hidden", wrongQuestionsPool.length === 0);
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

  // تحليل الأقسام
  const map = {};
  results.forEach(r => {
    if (!map[r.category]) map[r.category] = { right: 0, count: 0, total: 0 };
    map[r.category].count++;
    map[r.category].total += r.time;
    if (r.isCorrect) map[r.category].right++;
  });

  const sorted = Object.entries(map).map(([cat, d]) => ({
    cat,
    acc: Math.round((d.right / d.count) * 100),
    avg: d.total / d.count,
    right: d.right,
    count: d.count
  })).sort((a, b) => a.acc - b.acc);

  weakestCategory = sorted.length ? sorted[0].cat : null;
  if ($("train-weakest-btn") && weakestCategory) {
    $("train-weakest-btn").classList.remove("hidden");
    $("train-weakest-btn").textContent = `تدرّب على (${weakestCategory})`;
  }

  $("breakdown-box").innerHTML = sorted.map(s =>
    `<div class="cat-row ${s.acc < 60 ? "weak" : ""}"><span>${s.cat} (${s.right}/${s.count})</span><strong>${s.acc}%</strong></div>`
  ).join("");

  // حفظ الرقم القياسي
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
  renderRecords();
}

document.addEventListener("DOMContentLoaded", init);
