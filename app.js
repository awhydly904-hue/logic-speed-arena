const QUESTIONS = [
  {
    category: "كمي - نسب ومساحات",
    question: "إذا ضاعفنا طول ضلع مربع مرتين، فبكم مرة تزيد مساحته مقارنة بالمساحة الأصلية؟",
    options: ["مرتين", "3 مرات", "4 مرات", "8 مرات"],
    answer: 2,
    explain: "المساحة تتناسب طردياً مع مربع الضلع: (2L)² = 4L²."
  },
  {
    category: "أنماط ومنطق",
    question: "ما العدد التالي في المتتابعة: 2، 6، 12، 20، 30، ... ؟",
    options: ["36", "40", "42", "48"],
    answer: 2,
    explain: "الزيادات متتالية زوجية: +4، +6، +8، +10، ثم +12 لتصبح 42."
  },
  {
    category: "احتمالات",
    question: "كيس فيه 4 كرات حمراء و6 كرات زرقاء. ما احتمال سحب كرة حمراء عشوائياً؟",
    options: ["1/5", "2/5", "3/5", "2/3"],
    answer: 1,
    explain: "عدد الحمراء 4 من أصل 10 كرات: 4/10 = 2/5."
  },
  {
    category: "كمي - سرعة وحركة",
    question: "سيارة تقطع 180 كم خلال ساعتين. كم تقطع في 45 دقيقة بنفس السرعة؟",
    options: ["45 كم", "60 كم", "67.5 كم", "90 كم"],
    answer: 2,
    explain: "السرعة = 90 كم/ساعة. في 45 دقيقة (0.75 ساعة): 90 × 0.75 = 67.5 كم."
  },
  {
    category: "منطق واستنتاج",
    question: "إذا كان كل عدد يقبل القسمة على 6 يقبل القسمة على 3، وعدد ما لا يقبل القسمة على 3، فماذا نستنتج؟",
    options: [
      "يقبل القسمة على 6",
      "لا يقبل القسمة على 6",
      "عدد زوجي دائماً",
      "لا يمكن الاستنتاج"
    ],
    answer: 1,
    explain: "بالنفي المعاكس (Contrapositive): لو كان يقبل على 6 لكان يقبل على 3."
  },
  {
    category: "كمي - متوسطات",
    question: "المتوسط الحسابي لخمسة أعداد هو 24. ما مجموع هذه الأعداد الخمسة؟",
    options: ["29", "96", "120", "144"],
    answer: 2,
    explain: "المجموع = المتوسط × العدد = 24 × 5 = 120."
  }
];

let currentIdx = 0;
let startTime = 0;
let timerInterval = null;
let results = [];
let locked = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const qIndexEl = document.getElementById("q-index");
const qTotalEl = document.getElementById("q-total");
const timerEl = document.getElementById("timer");
const qCategoryEl = document.getElementById("q-category");
const qTextEl = document.getElementById("q-text");
const optionsBoxEl = document.getElementById("options-box");
const feedbackEl = document.getElementById("feedback");

qTotalEl.textContent = QUESTIONS.length;

document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("restart-btn").addEventListener("click", startGame);

function startGame() {
  currentIdx = 0;
  results = [];
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  locked = false;
  feedbackEl.classList.add("hidden");
  feedbackEl.textContent = "";

  const q = QUESTIONS[currentIdx];
  qIndexEl.textContent = currentIdx + 1;
  qCategoryEl.textContent = q.category;
  qTextEl.textContent = q.question;

  optionsBoxEl.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    optionsBoxEl.appendChild(btn);
  });

  startTime = performance.now();
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const elapsed = (performance.now() - startTime) / 1000;
    timerEl.textContent = `${elapsed.toFixed(1)}s`;
  }, 100);
}

function handleAnswer(selectedIdx, clickedBtn) {
  if (locked) return;
  locked = true;
  clearInterval(timerInterval);

  const elapsedSec = Number(((performance.now() - startTime) / 1000).toFixed(2));
  const q = QUESTIONS[currentIdx];
  const isCorrect = selectedIdx === q.answer;

  const allBtns = optionsBoxEl.querySelectorAll(".option-btn");
  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
  });

  if (!isCorrect) {
    clickedBtn.classList.add("wrong");
  }

  results.push({
    category: q.category,
    isCorrect,
    time: elapsedSec
  });

  feedbackEl.classList.remove("hidden");
  feedbackEl.innerHTML = `${isCorrect ? "✅ إجابة صحيحة!" : "❌ إجابة غير صحيحة."} (${elapsedSec}s)<br>${q.explain}`;

  setTimeout(() => {
    currentIdx++;
    if (currentIdx < QUESTIONS.length) {
      loadQuestion();
    } else {
      showResults();
    }
  }, 1500);
}

function showResults() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  timerEl.textContent = "0.0s";

  const correctCount = results.filter(r => r.isCorrect).length;
  const accuracy = Math.round((correctCount / results.length) * 100);
  const times = results.map(r => r.time);
  const avgTime = (times.reduce((a, b) => a + b, 0) / times.length).toFixed(2);
  const fastest = Math.min(...times).toFixed(2);

  // حساب متوسط الوقت لكل قسم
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

  let rank = "B";
  if (accuracy >= 85 && Number(avgTime) <= 7) rank = "S";
  else if (accuracy >= 70) rank = "A";

  document.getElementById("rank-badge").textContent = rank;
  document.getElementById("summary-line").textContent = `أجبت صح على ${correctCount} من ${results.length} أسئلة`;
  document.getElementById("accuracy-val").textContent = `${accuracy}%`;
  document.getElementById("avg-time-val").textContent = `${avgTime}s`;
  document.getElementById("fastest-val").textContent = `${fastest}s`;
  document.getElementById("slowest-cat-val").textContent = slowestCat;
}
