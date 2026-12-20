\function generateMathQuestions(count = 30) {
  const generated = [];

  for (let i = 0; i < count; i++) {
    const type = i % 10;

    if (type === 0) {
      // جبر ومعادلات
      const a = randInt(2, 9);
      const x = randInt(3, 12);
      const b = randInt(2, 15);
      const total = a * x + b;
      const opts = shuffleArray([x, x + 1, Math.max(1, x - 1), x + 3]);
      generated.push({
        category: "جبر ومعادلات",
        question: `إذا كان ${a}س + ${b} = ${total}، فما قيمة س؟`,
        options: opts.map(String),
        answer: opts.indexOf(x),
        explain: `${a}س = ${total - b} ← س = ${x}.`
      });
    } else if (type === 1) {
      // نسب ومئويات
      const pct = [10, 15, 20, 25, 30][randInt(0, 4)];
      const base = randInt(2, 10) * 100;
      const correct = (base * pct) / 100;
      const opts = shuffleArray([correct, correct + 20, Math.max(5, correct - 15), correct + 40]);
      generated.push({
        category: "نسب ومئويات",
        question: `ما قيمة ${pct}% من ${base}؟`,
        options: opts.map(String),
        answer: opts.indexOf(correct),
        explain: `${base} × (${pct}/100) = ${correct}.`
      });
    } else if (type === 2) {
      // كمي - نسب ومساحات
      const l = randInt(5, 16);
      const w = randInt(3, 12);
      const correct = l * w;
      const opts = shuffleArray([correct, (l + w) * 2, correct + l, Math.max(6, correct - w)]);
      generated.push({
        category: "كمي - نسب ومساحات",
        question: `مستطيل طوله ${l} سم وعرضه ${w} سم. ما مساحته؟`,
        options: opts.map(v => `${v} سم²`),
        answer: opts.indexOf(correct),
        explain: `المساحة = ${l} × ${w} = ${correct} سم².`
      });
    } else if (type === 3) {
      // كمي - متوسطات
      const n = randInt(3, 6);
      const avg = randInt(12, 30);
      const correct = n * avg;
      const opts = shuffleArray([correct, correct + avg, correct - avg, n + avg]);
      generated.push({
        category: "كمي - متوسطات",
        question: `المتوسط الحسابي لـ ${n} أعداد هو ${avg}. ما مجموعها؟`,
        options: opts.map(String),
        answer: opts.indexOf(correct),
        explain: `المجموع = ${n} × ${avg} = ${correct}.`
      });
    } else if (type === 4) {
      // كمي - سرعة وحركة
      const speed = randInt(60, 120);
      const hours = [1.5, 2, 2.5, 3][randInt(0, 3)];
      const correct = speed * hours;
      const opts = shuffleArray([correct, correct + speed, Math.max(30, correct - speed / 2), speed * (hours + 1)]);
      generated.push({
        category: "كمي - سرعة وحركة",
        question: `سيارة تسير بسرعة ${speed} كم/ساعة لمدة ${hours} ساعة. كم المسافة؟`,
        options: opts.map(v => `${v} كم`),
        answer: opts.indexOf(correct),
        explain: `المسافة = ${speed} × ${hours} = ${correct} كم.`
      });
    } else if (type === 5) {
      // أنماط ومنطق (متتابعة حسابية)
      const start = randInt(2, 15);
      const step = randInt(3, 9);
      const seq = [0, 1, 2, 3].map(k => start + k * step);
      const correct = start + 4 * step;
      const opts = shuffleArray([correct, correct + step, correct - 1, correct + 2 * step]);
      generated.push({
        category: "أنماط ومنطق",
        question: `ما العدد التالي في المتتابعة: ${seq.join("، ")}، ... ؟`,
        options: opts.map(String),
        answer: opts.indexOf(correct),
        explain: `الزيادة الثابتة +${step} في كل حد.`
      });
    } else if (type === 6) {
      // احتمالات
      const red = randInt(2, 6);
      const blue = randInt(2, 6);
      const total = red + blue;
      const correctText = `${red}/${total}`;
      const distractors = [`1/${total}`, `${blue}/${total}`, `${Math.max(1, red - 1)}/${total}`, `1/2`].filter(x => x !== correctText);
      const opts = shuffleArray([correctText, ...distractors.slice(0, 3)]);
      generated.push({
        category: "احتمالات",
        question: `كيس فيه ${red} كرات حمراء و${blue} كرات زرقاء. ما احتمال سحب حمراء؟`,
        options: opts,
        answer: opts.indexOf(correctText),
        explain: `الاحتمال = عدد الحمراء ÷ المجموع = ${red}/${total}.`
      });
    } else if (type === 7) {
      // هندسة وزوايا (زاويتان متكاملتان)
      const angle = randInt(40, 130);
      const correct = 180 - angle;
      const opts = shuffleArray([correct, 90 - Math.min(angle, 89), correct + 10, Math.max(10, correct - 10)]);
      generated.push({
        category: "هندسة وزوايا",
        question: `زاويتان متكاملتان إحداهما ${angle}°. ما قياس الأخرى؟`,
        options: opts.map(v => `${v}°`),
        answer: opts.indexOf(correct),
        explain: `مجموع المتكاملتين 180°؛ 180 - ${angle} = ${correct}°.`
      });
    } else if (type === 8) {
      // منطق واستنتاج (أيام الأسبوع)
      const days = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
      const startIdx = randInt(0, 6);
      const addDays = randInt(8, 25);
      const correct = days[(startIdx + addDays) % 7];
      const opts = shuffleArray([
        correct,
        days[(startIdx + addDays + 1) % 7],
        days[(startIdx + addDays + 2) % 7],
        days[(startIdx + addDays + 5) % 7]
      ]);
      generated.push({
        category: "منطق واستنتاج",
        question: `إذا كان اليوم ${days[startIdx]}، فبعد ${addDays} يوماً سيكون؟`,
        options: opts,
        answer: opts.indexOf(correct),
        explain: `باقي قسمة ${addDays} على 7 هو ${addDays % 7}.`
      });
    } else {
      // تحليل بيانات (نسبة زيادة)
      const oldVal = randInt(4, 9) * 10;
      const pct = [10, 20, 25, 50][randInt(0, 3)];
      const newVal = oldVal + (oldVal * pct) / 100;
      const correctText = `${pct}%`;
      const distractors = ["10%", "20%", "25%", "50%"].filter(x => x !== correctText);
      const opts = shuffleArray([correctText, ...distractors.slice(0, 3)]);
      generated.push({
        category: "تحليل بيانات",
        question: `ارتفعت المبيعات من ${oldVal} إلى ${newVal}. ما نسبة الزيادة؟`,
        options: opts,
        answer: opts.indexOf(correctText),
        explain: `الفرق ${newVal - oldVal} ÷ ${oldVal} = ${pct}%.`
      });
    }
  }

  return generated;
}
