const STORAGE_KEY = "logic_speed_arena_records_v3";
const COUNTDOWN_SECONDS = 30;

const QUESTIONS = [
  { category: "كمي - نسب ومساحات", question: "إذا ضاعفنا طول ضلع مربع مرتين، فبكم مرة تزيد مساحته مقارنة بالمساحة الأصلية؟", options: ["مرتين", "3 مرات", "4 مرات", "8 مرات"], answer: 2, explain: "المساحة تتناسب طردياً مع مربع الضلع: (2L)² = 4L²." },
  { category: "أنماط ومنطق", question: "ما العدد التالي في المتتابعة: 2، 6، 12، 20، 30، ... ؟", options: ["36", "40", "42", "48"], answer: 2, explain: "الزيادات متتالية زوجية: +4، +6، +8، +10، ثم +12 لتصبح 42." },
  { category: "احتمالات", question: "كيس فيه 4 كرات حمراء و6 كرات زرقاء. ما احتمال سحب كرة حمراء عشوائياً؟", options: ["1/5", "2/5", "3/5", "2/3"], answer: 1, explain: "عدد الحمراء 4 من أصل 10 كرات: 4/10 = 2/5." },
  { category: "كمي - سرعة وحركة", question: "سيارة تقطع 180 كم خلال ساعتين. كم تقطع في 45 دقيقة بنفس السرعة؟", options: ["45 كم", "60 كم", "67.5 كم", "90 كم"], answer: 2, explain: "السرعة = 90 كم/ساعة. في 45 دقيقة (0.75 ساعة): 90 × 0.75 = 67.5 كم." },
  { category: "منطق واستنتاج", question: "إذا كان كل عدد يقبل القسمة على 6 يقبل القسمة على 3، وعدد ما لا يقبل القسمة على 3، فماذا نستنتج؟", options: ["يقبل القسمة على 6", "لا يقبل القسمة على 6", "عدد زوجي دائماً", "لا يمكن الاستنتاج"], answer: 1, explain: "بالنفي المعاكس: لو كان يقبل على 6 لكان يقبل على 3." },
  { category: "كمي - متوسطات", question: "المتوسط الحسابي لخمسة أعداد هو 24. ما مجموع هذه الأعداد الخمسة؟", options: ["29", "96", "120", "144"], answer: 2, explain: "المجموع = المتوسط × العدد = 24 × 5 = 120." },
  { category: "نسب ومئويات", question: "سعر سلعة 200 ريال، ثم ارتفع بنسبة 25%، ثم خُفّض بنسبة 20%. ما السعر النهائي؟", options: ["190 ريال", "200 ريال", "210 ريال", "220 ريال"], answer: 1, explain: "بعد الزيادة: 200 × 1.25 = 250. بعد التخفيض: 250 × 0.8 = 200 ريال." },
  { category: "هندسة وزوايا", question: "قياس زاويتين متتامتين بنسبة 2 : 3. ما قياس الزاوية الكبرى؟", options: ["36°", "45°", "54°", "60°"], answer: 2, explain: "مجموع الزاويتين المتتامتين 90°. الجزء الواحد = 90 ÷ 5 = 18°، الكبرى = 3 × 18 = 54°." },
  { category: "جبر ومعادلات", question: "إذا كان 3س + 5 = 26، فما قيمة 2س - 1؟", options: ["11", "13", "14", "15"], answer: 1, explain: "3س = 21 إذن س = 7. بالتعويض: 2(7) - 1 = 13." },
  { category: "تحليل بيانات", question: "معدّل درجات طالب في 3 اختبارات هو 80. كم يجب أن يجيب في الاختبار الرابع ليصبح المعدّل 85؟", options: ["90", "95", "100", "105"], answer: 2, explain: "المجموع المطلوب لـ 4 اختبارات = 85 × 4 = 340. المجموع الحالي = 240. الفرق = 100." },
  { category: "أنماط ومنطق", question: "ما العدد المختلف ضمن المجموعة: 16، 25، 36، 48؟", options: ["16", "25", "36", "48"], answer: 3, explain: "16 و25 و36 مربعات كاملة، بينما 48 ليس مربعاً كاملاً." },
  { category: "احتمالات", question: "عند رمي حجر نرد منتظم مرة واحدة، ما احتمال ظهور عدد أولي؟", options: ["1/6", "1/3", "1/2", "2/3"], answer: 2, explain: "الأعداد الأولية على النرد هي 2، 3، 5 (3 من 6 = 1/2)." },
  { category: "هندسة وزوايا", question: "مثلث متطابق الأضلاع محيطه 27 سم. ما طول ضلعه؟", options: ["7 سم", "8 سم", "9 سم", "12 سم"], answer: 2, explain: "طول الضلع = المحيط ÷ 3 = 27 ÷ 3 = 9 سم." },
  { category: "جبر ومعادلات", question: "إذا كان (أ + ب)² = 100 و أ² + ب² = 64، فما قيمة أ × ب؟", options: ["12", "18", "24", "36"], answer: 1, explain: "(أ + ب)² = أ² + ب² + 2أب ← 100 = 64 + 2أب ← أب = 18." },
  { category: "كمي - نسب ومساحات", question: "مستطيل طوله 12 سم وعرضه 5 سم. ما مساحته؟", options: ["17 سم²", "34 سم²", "50 سم²", "60 سم²"], answer: 3, explain: "مساحة المستطيل = الطول × العرض = 12 × 5 = 60 سم²." },
  { category: "كمي - سرعة وحركة", question: "قطار يسير بسرعة 120 كم/ساعة. كم دقيقة يحتاج لقطع 60 كم؟", options: ["20 دقيقة", "30 دقيقة", "40 دقيقة", "45 دقيقة"], answer: 1, explain: "الزمن = 60 ÷ 120 = 0.5 ساعة = 30 دقيقة." },
  { category: "نسب ومئويات", question: "ما قيمة 15% من 400؟", options: ["45", "50", "60", "75"], answer: 2, explain: "10% تساوي 40، و5% تساوي 20، المجموع = 60." },
  { category: "منطق واستنتاج", question: "إذا كان أحمد أطول من سالم، وسالم أطول من فهد، فمن الأقصر؟", options: ["أحمد", "سالم", "فهد", "متساوون"], answer: 2, explain: "الترتيب تنازلياً: أحمد > سالم > فهد، فالأقصر هو فهد." },
  { category: "كمي - متوسطات", question: "ما المتوسط الحسابي للأعداد: 10، 14، 18، 22؟", options: ["14", "16", "18", "20"], answer: 1, explain: "المجموع = 64، والعدد = 4، المتوسط = 64 ÷ 4 = 16." },
  { category: "تحليل بيانات", question: "إذا باع متجر 60 قطعة يوم السبت و90 قطعة يوم الأحد، فما نسبة الزيادة؟", options: ["25%", "33%", "50%", "60%"], answer: 2, explain: "الفرق = 30، والنسبة = 30 ÷ 60 = 0.5 = 50%." },
  { category: "أنماط ومنطق", question: "ما العدد التالي في المتتابعة: 1، 4، 9، 16، 25، ... ؟", options: ["30", "32", "36", "49"], answer: 2, explain: "مربعات الأعداد الطبيعية: 1²، 2²، 3²، 4²، 5²، ثم 6² = 36." },
  { category: "احتمالات", question: "صندوق فيه 5 أقلام سوداء و5 أقلام زرقاء. ما احتمال سحب قلم غير أسود؟", options: ["1/4", "1/2", "3/4", "1"], answer: 1, explain: "الأقلام غير السوداء هي الزرقاء: 5 من 10 = 1/2." },
  { category: "هندسة وزوايا", question: "مجموع زوايا الشكل الرباعي الداخلة يساوي:", options: ["180°", "270°", "360°", "540°"], answer: 2, explain: "قاعدة مجموع الزوايا الداخلية لأي رباعي = 360°." },
  { category: "جبر ومعادلات", question: "إذا كان س² - 9 = 0 و س > 0، فما قيمة س؟", options: ["2", "3", "6", "9"], answer: 1, explain: "س² = 9، وبما أن س موجبة إذن س = 3." },
  { category: "كمي - نسب ومساحات", question: "محيط مربع 36 سم. ما مساحته؟", options: ["64 سم²", "72 سم²", "81 سم²", "100 سم²"], answer: 2, explain: "طول الضلع = 36 ÷ 4 = 9 سم، والمساحة = 9² = 81 سم²." },
  { category: "كمي - سرعة وحركة", question: "عدّاء يقطع 400 متر في 50 ثانية. ما سرعته بالمتر/ثانية؟", options: ["6 م/ث", "7 م/ث", "8 م/ث", "10 م/ث"], answer: 2, explain: "السرعة = المسافة ÷ الزمن = 400 ÷ 50 = 8 م/ث." },
  { category: "نسب ومئويات", question: "إذا كان 20% من عدد يساوي 30، فما هو العدد؟", options: ["120", "150", "180", "200"], answer: 1, explain: "العدد = 30 × 5 = 150." },
  { category: "منطق واستنتاج", question: "كل طالب في الصف يملك حاسباً. خالد طالب في الصف. ماذا نستنتج؟", options: ["خالد لا يملك حاسباً", "خالد يملك حاسباً", "خالد يملك حاسبين", "لا يمكن الجزم"], answer: 1, explain: "ينطبق الحكم العام على كل فرد داخل المجموعة." },
  { category: "كمي - متوسطات", question: "إذا كان متوسط 4 أعداد هو 15، وأضفنا عدداً خمساً ليصبح المتوسط 16، فما العدد الخامس؟", options: ["16", "18", "20", "24"], answer: 2, explain: "المجموع السابق = 60، المجموع الجديد = 80، العدد الخامس = 20." },
  { category: "تحليل بيانات", question: "إذا كانت نسبة الناجحين في مدرسة 80% من أصل 250 طالباً، فكم عدد الراسبين؟", options: ["25", "40", "50", "200"], answer: 2, explain: "نسبة الراسبين 20%؛ 250 × 0.2 = 50 طالباً." },
  { category: "أنماط ومنطق", question: "ما العدد التالي في المتتابعة: 3، 9، 27، 81، ... ؟", options: ["108", "162", "243", "324"], answer: 2, explain: "ضرب في 3 في كل خطوة: 81 × 3 = 243." },
  { category: "احتمالات", question: "احتمال وقوع حدث مستحيل يساوي:", options: ["0", "0.5", "1", "-1"], answer: 0, explain: "احتمال الحدث المستحيل دائماً 0." },
  { category: "هندسة وزوايا", question: "زاويتان متكاملتان إحداهما 115°. ما قياس الأخرى؟", options: ["55°", "65°", "75°", "85°"], answer: 1, explain: "مجموع المتكاملتين 180°؛ 180 - 115 = 65°." },
  { category: "جبر ومعادلات", question: "إذا كان 4(س + 2) = 28، فما قيمة س؟", options: ["3", "5", "7", "9"], answer: 1, explain: "س + 2 = 7 إذن س = 5." },
  { category: "كمي - نسب ومساحات", question: "مثلث قاعدته 10 سم وارتفاعه 6 سم. ما مساحته؟", options: ["16 سم²", "30 سم²", "40 سم²", "60 سم²"], answer: 1, explain: "مساحة المثلث = 0.5 × القاعدة × الارتفاع = 0.5 × 10 × 6 = 30 سم²." },
  { category: "كمي - سرعة وحركة", question: "إذا انطلقت سيارتان في اتجاهين متعاكسين بسرعتين 70 و80 كم/ساعة، فبعد ساعة كم المسافة بينهما؟", options: ["10 كم", "75 كم", "150 كم", "220 كم"], answer: 2, explain: "تُجمع السرعتان في الاتجاهين المتعاكسين: 70 + 80 = 150 كم." },
  { category: "نسب ومئويات", question: "خصم 30% على جاكيت سعره 300 ريال. كم يصبح السعر بعد الخصم؟", options: ["90 ريال", "180 ريال", "210 ريال", "270 ريال"], answer: 2, explain: "قيمة الخصم = 90، السعر النهائي = 300 - 90 = 210 ريال." },
  { category: "منطق واستنتاج", question: "أي العبارات التالية تكافئ (إذا أمطرت الأرض فستبتل)؟", options: ["إذا ابتلت الأرض فقد أمطرت", "إذا لم تبتل الأرض فلم تمطر", "إذا لم تمطر الأرض فستبتل", "الأرض لا تبتل أبداً"], answer: 1, explain: "النفي المعاكس للعبارة الشرطية يكافئها منطقياً." },
  { category: "كمي - متوسطات", question: "متوسط 3 أعداد فردية متتالية هو 15. ما أصغر هذه الأعداد؟", options: ["11", "13", "15", "17"], answer: 1, explain: "الأعداد هي 13، 15، 17، وأصغرها 13." },
  { category: "تحليل بيانات", question: "في جدول مبيعات: يناير 40، فبراير 50، مارس 60. ما المتوسط الشهري؟", options: ["45", "50", "55", "60"], answer: 1, explain: "المجموع = 150 ÷ 3 = 50." },
  { category: "أنماط ومنطق", question: "ما العدد التالي في المتتابعة: 5، 10، 20، 40، ... ؟", options: ["60", "70", "80", "100"], answer: 2, explain: "مضاعفة كل حد: 40 × 2 = 80." },
  { category: "احتمالات", question: "عملة معدنية تُرمى مرة واحدة. ما احتمال ظهور الكتابة؟", options: ["1/4", "1/3", "1/2", "3/4"], answer: 2, explain: "نتيجتان ممكنتان متساويتا الاحتمال: 1/2." },
  { category: "هندسة وزوايا", question: "زاوية قائمة مقسومة إلى جزأين متساويين. قياس كل جزء:", options: ["30°", "45°", "60°", "90°"], answer: 1, explain: "90° ÷ 2 = 45°." },
  { category: "جبر ومعادلات", question: "إذا كان 2س + 3 = 11، فما قيمة س؟", options: ["3", "4", "5", "6"], answer: 1, explain: "2س = 8 إذن س = 4." },
  { category: "كمي - نسب ومساحات", question: "مكعب طول حرفه 3 سم. ما حجمه؟", options: ["9 سم³", "18 سم³", "27 سم³", "81 سم³"], answer: 2, explain: "حجم المكعب = الضلع³ = 3³ = 27 سم³." },
  { category: "كمي - سرعة وحركة", question: "سيارة تسير بسرعة 100 كم/ساعة لمدة 3.5 ساعة. كم المسافة المقطوعة؟", options: ["300 كم", "325 كم", "350 كم", "400 كم"], answer: 2, explain: "المسافة = 100 × 3.5 = 350 كم." },
  { category: "نسب ومئويات", question: "ارتفع راتب من 5000 إلى 5500 ريال. ما نسبة الزيادة؟", options: ["5%", "10%", "15%", "20%"], answer: 1, explain: "الزيادة = 500 ÷ 5000 = 0.1 = 10%." },
  { category: "منطق واستنتاج", question: "إذا كان اليوم الثلاثاء، فبعد 9 أيام سيكون:", options: ["السبت", "الأحد", "الاثنين", "الخميس"], answer: 3, explain: "9 mod 7 = 2، الثلاثاء + يومان = الخميس." },
  { category: "كمي - متوسطات", question: "ما وسيط الأعداد: 3، 7، 9، 12، 20؟", options: ["7", "9", "10", "12"], answer: 1, explain: "الأعداد مرتبة، والعدد الأوسط هو 9." },
  { category: "تحليل بيانات", question: "إذا كان مجموع 6 أعداد هو 90، فما متوسطها؟", options: ["12", "14", "15", "18"], answer: 2, explain: "المتوسط = 90 ÷ 6 = 15." }
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateMathQuestions(count = 15) {
  const generated = [];
  for (let i = 0; i < count; i++) {
    const type = i % 4;
    if (type === 0) {
      const a = randInt(2, 9);
      const x = randInt(3, 12);
      const b = randInt(2, 15);
      const total = a * x + b;
      const correct = x;
      const opts = shuffleArray([correct, correct + 1, Math.max(1, correct - 1), correct + 3]);
      generated.push({
        category: "جبر ومعادلات (مولّد)",
        question: `إذا كان ${a}س + ${b} = ${total}، فما قيمة س؟`,
        options: opts.map(String),
        answer: opts.indexOf(correct),
        explain: `${a}س = ${total - b} ← س = ${correct}.`
      });
    } else if (type === 1) {
      const pct = [10, 15, 20, 25, 30][randInt(0, 4)];
      const base = randInt(2, 10) * 100;
      const correct = (base * pct) / 100;
      const opts = shuffleArray([correct, correct + 20, Math.max(5, correct - 15), correct + 40]);
      generated.push({
        category: "نسب ومئويات (مولّد)",
        question: `ما قيمة ${pct}% من ${base}؟`,
        options: opts.map(String),
        answer: opts.indexOf(correct),
        explain: `${base} × (${pct}/100) = ${correct}.`
      });
    } else if (type === 2) {
      const l = randInt(5, 16);
      const w = randInt(3, 12);
      const correct = l * w;
      const opts = shuffleArray([correct, (l + w) * 2, correct + l, Math.max(6, correct - w)]);
      generated.push({
        category: "كمي - نسب ومساحات (مولّد)",
        question: `مستطيل طوله ${l} سم وعرضه ${w} سم. ما مساحته؟`,
        options: opts.map(v => `${v} سم²`),
        answer: opts.indexOf(correct),
        explain: `المساحة = ${l} × ${w} = ${correct} سم².`
      });
    } else {
      const n = randInt(3, 6);
      const avg = randInt(12, 30);
      const correct = n * avg;
      const opts = shuffleArray([correct, correct + avg, correct - avg, n + avg]);
      generated.push({
        category: "كمي - متوسطات (مولّد)",
        question: `المتوسط الحسابي لـ ${n} أعداد هو ${avg}. ما مجموعها؟`,
        options: opts.map(String),
        answer: opts.indexOf(correct),
        explain: `المجموع = ${n} × ${avg} = ${correct}.`
      });
    }
  }
  return generated;
}

let selectedCount = 10;
let timerMode = "open";
let activeQuestions = [];
let wrongQuestionsPool = [];
let currentIdx = 0;
let startTime = 0;
let timerInterval = null;
let advanceTimeout = null;
let results = [];
let locked = false;
let lastShareText = "";

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const categorySelect = document.getElementById("category-select");
const includeGeneratedCheckbox = document.getElementById("include-generated");
const progressBarEl = document.getElementById("progress-bar");
const qIndexEl = document.getElementById("q-index");
const qTotalEl = document.getElementById("q-total");
const timerEl = document.getElementById("timer");
const qCategoryEl = document.getElementById("q-category");
const qTextEl = document.getElementById("q-text");
const optionsBoxEl = document.getElementById("options-box");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const reviewWrongBtn = document.getElementById("review-wrong-btn");
const bestTimeLiveEl = document.getElementById("best-time-live");
const shareStatusEl = document.getElementById("share-status");

populateCategories();
qTotalEl.textContent = selectedCount;

document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCount = Number(btn.dataset.count);
    qTotalEl.textContent = selectedCount;
  });
});

document.querySelectorAll(".timer-mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".timer-mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    timerMode = btn.dataset.mode;
  });
});

document.getElementById("start-btn").addEventListener("click", () => startGame(false));
document.getElementById("restart-btn").addEventListener("click", () => startGame(false));
reviewWrongBtn.addEventListener("click", () => startGame(true));
nextBtn.addEventListener("click", goNextQuestion);
document.getElementById("home-from-quiz-btn").addEventListener("click", goHome);
document.getElementById("home-from-result-btn").addEventListener("click", goHome);
document.getElementById("share-btn").addEventListener("click", shareResult);
document.getElementById("reset-records-btn").addEventListener("click", resetRecords);

document.addEventListener("keydown", e => {
  if (quizScreen.classList.contains("hidden")) return;
  if (!locked && ["1", "2", "3", "4"].includes(e.key)) {
    const idx = Number(e.key) - 1;
    const btn = optionsBoxEl.querySelectorAll(".option-btn")[idx];
    if (btn) handleAnswer(idx, btn);
  } else if (locked && e.key === "Enter") {
    goNextQuestion();
  }
});

function populateCategories() {
  const cats = [...new Set(QUESTIONS.map(q => q.category))];
  cats.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    categorySelect.appendChild(opt);
  });
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function goHome() {
  clearInterval(timerInterval);
  clearTimeout(advanceTimeout);
  locked = false;
  timerEl.textContent = "0.0s";
  qIndexEl.textContent = "0";
  qTotalEl.textContent = selectedCount;
  progressBarEl.style.width = "0%";
  shareStatusEl.classList.add("hidden");

  quizScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
  renderRecords();
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { bestAccuracy: null, fastestAnswer: null, history: [] };
    const parsed = JSON.parse(raw);
    return {
      bestAccuracy: typeof parsed.bestAccuracy === "number" ? parsed.bestAccuracy : null,
      fastestAnswer: typeof parsed.fastestAnswer === "number" ? parsed.fastestAnswer : null,
      history: Array.isArray(parsed.history) ? parsed.history : []
    };
  } catch {
    return { bestAccuracy: null, fastestAnswer: null, history: [] };
  }
}

function saveStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

function renderRecords() {
  const store = loadStore();
  const accText = store.bestAccuracy === null ? "-" : `${store.bestAccuracy}%`;
  const timeText = store.fastestAnswer === null ? "-" : `${store.fastestAnswer.toFixed(2)}s`;

  document.getElementById("best-accuracy-home").textContent = accText;
  document.getElementById("best-time-home").textContent = timeText;
  document.getElementById("best-accuracy-result").textContent = accText;
  document.getElementById("best-time-result").textContent = timeText;
  bestTimeLiveEl.textContent = `أسرع رقم: ${timeText}`;

  const historyList = document.getElementById("history-list");
  if (!store.history.length) {
    historyList.innerHTML = `<div class="history-row"><span>لا توجد جولات محفوظة بعد.</span></div>`;
    return;
  }

  historyList.innerHTML = store.history
    .map(item => `<div class="history-row"><span>${item.rank} | دقة ${item.accuracy}% (${item.correct}/${item.total})</span><span>متوسط ${item.avgTime.toFixed(2)}s • ${item.date}</span></div>`)
    .join("");
}

function resetRecords() {
  localStorage.removeItem(STORAGE_KEY);
  renderRecords();
  shareStatusEl.textContent = "تم تصفير الأرقام وسجل الجولات.";
  shareStatusEl.classList.remove("hidden");
}

function startGame(reviewMode) {
  clearInterval(timerInterval);
  clearTimeout(advanceTimeout);

  if (reviewMode && wrongQuestionsPool.length) {
    activeQuestions = shuffleArray(wrongQuestionsPool);
  } else {
    const selectedCat = categorySelect.value;
    let pool = selectedCat === "ALL" ? [...QUESTIONS] : QUESTIONS.filter(q => q.category === selectedCat);
    if (includeGeneratedCheckbox.checked) {
      const generated = generateMathQuestions(20).filter(q => selectedCat === "ALL" || q.category.startsWith(selectedCat));
      pool = [...pool, ...generated];
    }
    activeQuestions = shuffleArray(pool).slice(0, Math.min(selectedCount, pool.length));
  }

  qTotalEl.textContent = activeQuestions.length;
  currentIdx = 0;
  results = [];
  lastShareText = "";
  shareStatusEl.classList.add("hidden");
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  renderRecords();
  loadQuestion();
}

function loadQuestion() {
  locked = false;
  nextBtn.classList.add("hidden");
  feedbackEl.classList.add("hidden");
  feedbackEl.textContent = "";

  const q = activeQuestions[currentIdx];
  qIndexEl.textContent = currentIdx + 1;
  progressBarEl.style.width = `${(currentIdx / activeQuestions.length) * 100}%`;
  qCategoryEl.textContent = q.category;
  qTextEl.textContent = q.question;

  optionsBoxEl.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${idx + 1}. ${opt}`;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    optionsBoxEl.appendChild(btn);
  });

  startTime = performance.now();
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const elapsed = (performance.now() - startTime) / 1000;
    if (timerMode === "countdown") {
      const left = Math.max(0, COUNTDOWN_SECONDS - elapsed);
      timerEl.textContent = `${left.toFixed(1)}s`;
      if (left <= 0 && !locked) {
        handleAnswer(-1, null);
      }
    } else {
      timerEl.textContent = `${elapsed.toFixed(1)}s`;
    }
  }, 100);
}

function handleAnswer(selectedIdx, clickedBtn) {
  if (locked) return;
  locked = true;
  clearInterval(timerInterval);

  const elapsedSec = Number(Math.min(COUNTDOWN_SECONDS, (performance.now() - startTime) / 1000).toFixed(2));
  const q = activeQuestions[currentIdx];
  const isCorrect = selectedIdx === q.answer;

  const allBtns = optionsBoxEl.querySelectorAll(".option-btn");
  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
  });

  if (clickedBtn && !isCorrect) {
    clickedBtn.classList.add("wrong");
  }

  results.push({
    questionObj: q,
    category: q.category,
    isCorrect,
    time: elapsedSec
  });

  const statusText = selectedIdx === -1 ? "⏱️ انتهى الوقت!" : isCorrect ? "✅ إجابة صحيحة!" : "❌ إجابة غير صحيحة.";
  feedbackEl.classList.remove("hidden");
  feedbackEl.innerHTML = `${statusText} (${elapsedSec}s)<br>${q.explain}`;
  nextBtn.classList.remove("hidden");

  advanceTimeout = setTimeout(goNextQuestion, 1800);
}

function goNextQuestion() {
  clearTimeout(advanceTimeout);
  currentIdx++;
  if (currentIdx < activeQuestions.length) {
    loadQuestion();
  } else {
    progressBarEl.style.width = "100%";
    showResults();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  timerEl.textContent = "0.0s";

  wrongQuestionsPool = results.filter(r => !r.isCorrect).map(r => r.questionObj);
  reviewWrongBtn.classList.toggle("hidden", wrongQuestionsPool.length === 0);
  reviewWrongBtn.textContent = `راجع الأسئلة الغلط فقط (${wrongQuestionsPool.length})`;

  const correctCount = results.filter(r => r.isCorrect).length;
  const accuracy = Math.round((correctCount / results.length) * 100);
  const times = results.map(r => r.time);
  const avgTime = Number((times.reduce((a, b) => a + b, 0) / times.length).toFixed(2));
  const fastest = Math.min(...times);

  let rank = "B";
  if (accuracy >= 85 && avgTime <= 7) rank = "S";
  else if (accuracy >= 70) rank = "A";

  const store = loadStore();
  const updatedHistory = [
    {
      rank,
      accuracy,
      correct: correctCount,
      total: results.length,
      avgTime,
      date: new Date().toLocaleDateString("ar-SA")
    },
    ...store.history
  ].slice(0, 5);

  const updated = {
    bestAccuracy: store.bestAccuracy === null ? accuracy : Math.max(store.bestAccuracy, accuracy),
    fastestAnswer: store.fastestAnswer === null ? fastest : Math.min(store.fastestAnswer, fastest),
    history: updatedHistory
  };
  saveStore(updated);

  const catMap = {};
  results.forEach(r => {
    if (!catMap[r.category]) catMap[r.category] = { totalTime: 0, count: 0, right: 0 };
    catMap[r.category].totalTime += r.time;
    catMap[r.category].count += 1;
    if (r.isCorrect) catMap[r.category].right += 1;
  });

  let slowestCat = "-";
  let maxAvg = -1;
  const breakdownBox = document.getElementById("breakdown-box");
  breakdownBox.innerHTML = "";

  Object.entries(catMap).forEach(([cat, data]) => {
    const catAvg = data.totalTime / data.count;
    if (catAvg > maxAvg) {
      maxAvg = catAvg;
      slowestCat = cat;
    }
    const row = document.createElement("div");
    row.className = "cat-row";
    row.innerHTML = `<span>${cat} (${data.right}/${data.count})</span><strong>${catAvg.toFixed(2)}s متوسط</strong>`;
    breakdownBox.appendChild(row);
  });

  document.getElementById("rank-badge").textContent = rank;
  document.getElementById("summary-line").textContent = `أجبت صح على ${correctCount} من ${results.length} أسئلة`;
  document.getElementById("accuracy-val").textContent = `${accuracy}%`;
  document.getElementById("avg-time-val").textContent = `${avgTime.toFixed(2)}s`;
  document.getElementById("fastest-val").textContent = `${fastest.toFixed(2)}s`;
  document.getElementById("slowest-cat-val").textContent = slowestCat;

  renderRecords();

  lastShareText = [
    `ساحة القدرات والمنطق (v3) - المرتبة: ${rank}`,
    `الدقة: ${accuracy}% (${correctCount}/${results.length})`,
    `متوسط السرعة: ${avgTime.toFixed(2)}s | أسرع إجابة: ${fastest.toFixed(2)}s`,
    `أبطأ قسم: ${slowestCat}`,
    window.location.href
  ].join("\n");
}

async function shareResult() {
  if (!lastShareText) return;
  if (navigator.share) {
    try {
      await navigator.share({ title: "بطاقة أداء - ساحة القدرات والمنطق", text: lastShareText });
      shareStatusEl.textContent = "تمت مشاركة النتيجة.";
      shareStatusEl.classList.remove("hidden");
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(lastShareText);
    shareStatusEl.textContent = "تم نسخ ملخص النتيجة؛ الصقه في واتساب أو أي تطبيق.";
  } catch {
    shareStatusEl.textContent = "تعذر النسخ تلقائياً.";
  }
  shareStatusEl.classList.remove("hidden");
}

renderRecords();
