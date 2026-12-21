const STORAGE_KEY = "logic_speed_arena_v6_records";
const SEEN_KEY = "logic_speed_arena_v6_seen";
const HARD_KEY = "logic_speed_arena_v6_hard";
const PREFS_KEY = "logic_speed_arena_v6_prefs";
const COUNTDOWN_SECONDS = 30;
const IDEAL_AVG_SECONDS = 12;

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

  // لفظي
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
  { id: "v15", track: "VERBAL", category: "لفظي - إكمال جمل", question: "الكلمة الطيبة ......... القلوب، وتُزيل ما فيها من .........", options: ["تؤلف - جفاء", "تفرق - محبة", "تغلق - صفاء", "تُضعف - قوة"], answer: 0, hint: "أثر الكلمة الطيبة إيجابي.", explain: "تؤلف - جفاء." },

  // تحصيلي سريع (فيزياء ومنطق علمي)
  { id: "t1", track: "TAHSILI", category: "تحصيلي - متجهات", question: "محصلة متجهين متعامدين قيمتاهما 3 N و 4 N تساوي:", options: ["1 N", "5 N", "7 N", "12 N"], answer: 1, hint: "استخدم نظرية فيثاغورس.", explain: "√(3² + 4²) = √25 = 5 N." },
  { id: "t2", track: "TAHSILI", category: "تحصيلي - حركة وتسارع", question: "إذا بدأت سيارة من السكون بتسارع 2 م/ث² لمدة 5 ثوانٍ، فكم سرعتها النهائية؟", options: ["2.5 م/ث", "7 م/ث", "10 م/ث", "25 م/ث"], answer: 2, hint: "Vf = Vi + a·t", explain: "0 + (2 × 5) = 10 م/ث." },
  { id: "t3", track: "TAHSILI", category: "تحصيلي - قوى واحتكاك", question: "يتجه اتجاه قوة الاحتكاك الحركي دائماً:", options: ["مع اتجاه الحركة", "عمودياً على الحركة", "عكس اتجاه الحركة", "نحو الأعلى"], answer: 2, hint: "الاحتكاك يقاوم الحركة.", explain: "قوة الاحتكاك دائماً تعاكس اتجاه الحركة." },
  { id: "t4", track: "TAHSILI", category: "تحصيلي - متجهات", question: "أي الكميات التالية كمية قياسية وليست متجهة؟", options: ["السرعة المتجهة", "القوة", "التسارع", "المسافة"], answer: 3, hint: "القياسية تُحدد بالمقدار فقط.", explain: "المسافة ليس لها اتجاه، فهي قياسية." },
  { id: "t5", track: "TAHSILI", category: "تحصيلي - قوى واحتكاك", question: "إذا كانت القوة العمودية 50 N ومعامل الاحتكاك الحركي 0.2، فما قوة الاحتكاك الحركي؟", options: ["5 N", "10 N", "25 N", "100 N"], answer: 1, hint: "fk = μk × FN", explain: "0.2 × 50 = 10 N." },
  { id: "t6", track: "TAHSILI", category: "تحصيلي - حركة وتسارع", question: "ميل منحنى (الموقع - الزمن) يمثل:", options: ["التسارع", "المسافة", "السرعة المتجهة", "القوة"], answer: 2, hint: "التغير في الموقع ÷ التغير في الزمن.", explain: "ميل منحنى الموقع-الزمن هو السرعة المتجهة." }
];

const VERBAL_EXTRAS = [
  { id: "ve1", track: "VERBAL", category: "لفظي - تناظر لفظي", question: "رمضان : شوال — العلاقة المشابهة هي:", options: ["السبت : الأحد", "الشتاء : الصيف", "الفجر : المغرب", "يناير : مارس"], answer: 0, hint: "تتابع مباشر.", explain: "شوال يلي رمضان، والأحد يلي السبت." },
  { id: "ve2", track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما مرادف كلمة (تريّث)؟", options: ["تمهّل", "أسرع", "غادر", "تردد"], answer: 0, hint: "الأناة قبل القرار.", explain: "التريث هو التمهل." },
  { id: "ve3", track: "VERBAL", category: "لفظي - إكمال جمل", question: "المتشائم يرى ......... في كل فرصة، والمتفائل يرى ......... في كل صعوبة.", options: ["صعوبة - فرصة", "نجاحاً - فشلاً", "نهاية - طريقاً", "سهولة - عقبة"], answer: 0, hint: "مقابلة بين نظرتين.", explain: "صعوبة - فرصة." },
  { id: "ve4", track: "VERBAL", category: "لفظي - ترادف وتضاد", question: "ما مرادف كلمة (انبثق)؟", options: ["ظهر وخرج", "اختفى", "تراجع", "انكسر"], answer: 0, hint: "انبثق الفجر.", explain: "انبثق تعني خرج وظهر." },
  { id: "ve5", track: "VERBAL", category: "لفظي - إكمال جمل", question: "إدارة الوقت بفاعلية تساعد الطالب على ......... التوتر ورفع مستوى .........", options: ["تقليل - الإنجاز", "زيادة - القلق", "إهمال - التركيز", "تأجيل - النجاح"], answer: 0, hint: "تنظيم الوقت يخفف الضغط.", explain: "تقليل التوتر ورفع الإنجاز." }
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

function generateFreshQuantQuestions(count = 36) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const t = i % 9;
    if (t === 0) {
      const a = rand(2, 9), x = rand(3, 14), b = rand(2, 20), total = a * x + b;
      const opts = shuffle([x, x + 1, Math.max(1, x - 1), x + 3]);
      list.push({ id: `gen-alg-${i}-${Date.now()}`, track: "QUANT", category: "جبر ومعادلات", question: `إذا كان ${a}س + ${b} = ${total}، فما قيمة س؟`, options: opts.map(String), answer: opts.indexOf(x), hint: `اطرح ${b} من ${total} ثم اقسم على ${a}.`, explain: `${a}س = ${total - b} ← س = ${x}.` });
    } else if (t === 1) {
      const pct = [5, 10, 15, 20, 25, 30, 40][rand(0, 6)], base = rand(2, 12) * 100, ans = (base * pct) / 100;
      const opts = shuffle([ans, ans + 15, Math.max(5, ans - 10), ans + 30]);
      list.push({ id: `gen-pct-${i}-${Date.now()}`, track: "QUANT", category: "نسب ومئويات", question: `ما قيمة ${pct}% من ${base}؟`, options: opts.map(String), answer: opts.indexOf(ans), hint: `اضرب ${base} في ${pct} ثم اقسم على 100.`, explain: `${base} × (${pct}/100) = ${ans}.` });
    } else if (t === 2) {
      const l = rand(5, 18), w = rand(3, 14), ans = l * w;
      const opts = shuffle([ans, (l + w) * 2, ans + l, Math.max(6, ans - w)]);
      list.push({ id: `gen-area-${i}-${Date.now()}`, track: "QUANT", category: "كمي - نسب ومساحات", question: `مستطيل طوله ${l} سم وعرضه ${w} سم. ما مساحته؟`, options: opts.map(v => `${v} سم²`), answer: opts.indexOf(ans), hint: "المساحة = الطول × العرض.", explain: `${l} × ${w} = ${ans} سم².` });
    } else if (t === 3) {
      const n = rand(3, 7), avg = rand(12, 35), ans = n * avg;
      const opts = shuffle([ans, ans + avg, Math.max(5, ans - avg), n + avg]);
      list.push({ id: `gen-avg-${i}-${Date.now()}`, track: "QUANT", category: "كمي - متوسطات", question: `المتوسط الحسابي لـ ${n} أعداد هو ${avg}. ما مجموعها؟`, options: opts.map(String), answer: opts.indexOf(ans), hint: "المجموع = المتوسط × العدد.", explain: `${n} × ${avg} = ${ans}.` });
    } else if (t === 4) {
      const speed = rand(60, 120), hours = [1.5, 2, 2.5, 3, 3.5][rand(0, 4)], ans = speed * hours;
      const opts = shuffle([ans, ans + speed, Math.max(30, ans - speed / 2), speed * (hours + 1)]);
      list.push({ id: `gen-spd-${i}-${Date.now()}`, track: "QUANT", category: "كمي - سرعة وحركة", question: `سيارة تسير بسرعة ${speed} كم/ساعة لمدة ${hours} ساعة. كم المسافة المقطوعة؟`, options: opts.map(v => `${v} كم`), answer: opts.indexOf(ans), hint: "المسافة = السرعة × الزمن.", explain: `${speed} × ${hours} = ${ans} كم.` });
    } else if (t === 5) {
      const start = rand(2, 18), step = rand(3, 11), seq = [0, 1, 2, 3].map(k => start + k * step), ans = start + 4 * step;
      const opts = shuffle([ans, ans + step, ans - 1, ans + 2 * step]);
      list.push({ id: `gen-seq-${i}-${Date.now()}`, track: "QUANT", category: "أنماط ومنطق", question: `ما العدد التالي في المتتابعة: ${seq.join("، ")}، ... ؟`, options: opts.map(String), answer: opts.indexOf(ans), hint: "الفرق بين كل حدين ثابت.", explain: `الزيادة الثابتة +${step} ← ${ans}.` });
    } else if (t === 6) {
      const red = rand(2, 7), blue = rand(2, 7), total = red + blue, correct = `${red}/${total}`;
      const dist = [`1/${total}`, `${blue}/${total}`, `${Math.max(1, red - 1)}/${total}`, `1/2`].filter(x => x !== correct);
      const opts = shuffle([correct, ...dist.slice(0, 3)]);
      list.push({ id: `gen-prb-${i}-${Date.now()}`, track: "QUANT", category: "احتمالات", question: `كيس فيه ${red} كرات حمراء و${blue} زرقاء. ما احتمال سحب كرة حمراء؟`, options: opts, answer: opts.indexOf(correct), hint: "الاحتمال = الجزء ÷ الكل.", explain: `${red} ÷ ${total} = ${correct}.` });
    } else if (t === 7) {
      const ang = rand(35, 140), ans = 180 - ang;
      const opts = shuffle([ans, Math.max(5, 90 - Math.min(ang, 85)), ans + 10, Math.max(10, ans - 10)]);
      list.push({ id: `gen-geo-${i}-${Date.now()}`, track: "QUANT", category: "هندسة وزوايا", question: `زاويتان متكاملتان إحداهما ${ang}°. ما قياس الأخرى؟`, options: opts.map(v => `${v}°`), answer: opts.indexOf(ans), hint: "مجموع المتكاملتين = 180°.", explain: `180 - ${ang} = ${ans}°.` });
    } else {
      const days = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
      const s = rand(0, 6), add = rand(8, 30), ans = days[(s + add) % 7];
      const opts = shuffle([ans, days[(s + add + 1) % 7], days[(s + add + 2) % 7], days[(s + add + 4) % 7]]);
      list.push({ id: `gen-day-${i}-${Date.now()}`, track: "QUANT", category: "منطق واستنتاج", question: `إذا كان اليوم ${days[s]}، فبعد ${add} يوماً سيكون؟`, options: opts, answer: opts.indexOf(ans), hint: `احسب باقي قسمة ${add} على 7.`, explain: `${add} mod 7 = ${add % 7} ← ${ans}.` });
    }
  }
  return list;
}

function generateFreshTahsiliQuestions(count = 15) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const t = i % 3;
    if (t === 0) {
      const a = rand(2, 6), time = rand(3, 8), vf = a * time;
      const opts = shuffle([vf, vf + a, Math.max(1, vf - a), a + time]);
      list.push({ id: `gen-tah-acc-${i}-${Date.now()}`, track: "TAHSILI", category: "تحصيلي - حركة وتسارع", question: `جسم يبدأ من السكون بتسارع ${a} م/ث² لمدة ${time} ثوانٍ. ما سرعته النهائية؟`, options: opts.map(v => `${v} م/ث`), answer: opts.indexOf(vf), hint: "Vf = Vi + a·t", explain: `0 + (${a} × ${time}) = ${vf} م/ث.` });
    } else if (t === 1) {
      const mu = [0.2, 0.3, 0.4, 0.5][rand(0, 3)], fn = rand(2, 10) * 10, fk = Number((mu * fn).toFixed(1));
      const opts = shuffle([fk, fk + 5, Math.max(1, fk - 4), fn]);
      list.push({ id: `gen-tah-frc-${i}-${Date.now()}`, track: "TAHSILI", category: "تحصيلي - قوى واحتكاك", question: `إذا كانت القوة العمودية ${fn} N ومعامل الاحتكاك الحركي ${mu}، فما قوة الاحتكاك؟`, options: opts.map(v => `${v} N`), answer: opts.indexOf(fk), hint: "fk = μk × FN", explain: `${mu} × ${fn} = ${fk} N.` });
    } else {
      const pairs = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
      const [x, y, r] = pairs[rand(0, pairs.length - 1)];
      const opts = shuffle([r, x + y, Math.abs(x - y), r + 2]);
      list.push({ id: `gen-tah-vec-${i}-${Date.now()}`, track: "TAHSILI", category: "تحصيلي - متجهات", question: `ما محصلة متجهين متعامدين مقدارهما ${x} N و ${y} N؟`, options: opts.map(v => `${v} N`), answer: opts.indexOf(r), hint: "استخدم نظرية فيثاغورس.", explain: `√(${x}² + ${y}²) = ${r} N.` });
    }
  }
  return list;
}

let selectedTrack = "ALL";
let selectedCount = 10;
let timerMode = "open";
let gameMode = "normal"; // normal | sim | sudden | hard
let activeQuestions = [];
let wrongDetails = [];
let weakestCategory = null;
let currentIdx = 0;
let startTime = 0;
let simStartTime = 0;
let hintPenalty = 0;
let hintUsed = false;
let currentStreak = 0;
let maxStreak = 0;
let timerInterval = null;
let advanceTimeout = null;
let results = [];
let locked = false;
let lastShareSummary = "";

const $ = id => document.getElementById(id);

function loadSeen() {
  try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || []; } catch { return []; }
}
function saveSeen(ids) {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids.slice(-30))); } catch {}
}

function loadHardMap() {
  try { return JSON.parse(localStorage.getItem(HARD_KEY)) || {}; } catch { return {}; }
}
function saveHardMap(map) {
  try { localStorage.setItem(HARD_KEY, JSON.stringify(map)); } catch {}
}

function markHardQuestion(q, isHard) {
  if (!q || !q.id) return;
  const map = loadHardMap();
  if (isHard) {
    map[q.id] = { q, score: (map[q.id]?.score || 0) + 1 };
  } else if (map[q.id]) {
    map[q.id].score -= 1;
    if (map[q.id].score <= 0) delete map[q.id];
  }
  saveHardMap(map);
}

function loadStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!raw) return { bestAccuracy: null, fastestAnswer: null, bestStreak: null, history: [] };
    return {
      bestAccuracy: raw.bestAccuracy ?? null,
      fastestAnswer: raw.fastestAnswer ?? null,
      bestStreak: raw.bestStreak ?? null,
      history: Array.isArray(raw.history) ? raw.history : []
    };
  } catch {
    return { bestAccuracy: null, fastestAnswer: null, bestStreak: null, history: [] };
  }
}
function saveStore(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function ensureV6Controls() {
  // 1) إضافة زر مسار التحصيلي
  const trackPicker = document.querySelector(".track-btn")?.parentNode;
  if (trackPicker && !trackPicker.querySelector('[data-track="TAHSILI"]')) {
    const btn = document.createElement("button");
    btn.className = "track-btn";
    btn.type = "button";
    btn.dataset.track = "TAHSILI";
    btn.textContent = "تحصيلي سريع (فيزياء)";
    trackPicker.appendChild(btn);
  }

  // 2) إضافة أنماط v6 (محاكاة، السرعة القصوى، الأسئلة الصعبة)
  const startScreen = $("start-screen");
  const startBtn = $("start-btn");
  if (startScreen && startBtn && !$("mode-v6-box")) {
    const wrap = document.createElement("div");
    wrap.id = "mode-v6-box";
    wrap.className = "control-group";
    wrap.style.marginTop = "14px";
    wrap.innerHTML = `
      <label>نمط الجولة (v6)</label>
      <div class="mode-picker">
        <button class="game-mode-btn mode-btn active" data-gmode="normal" type="button">جولة عادية</button>
        <button class="game-mode-btn mode-btn" data-gmode="sim" type="button">محاكاة القدرات (مؤقت شامل)</button>
        <button class="game-mode-btn mode-btn" data-gmode="sudden" type="button">السرعة القصوى</button>
        <button class="game-mode-btn mode-btn" data-gmode="hard" type="button">الأسئلة الصعبة فقط</button>
      </div>
    `;
    startBtn.parentNode.insertBefore(wrap, startBtn);
  }

  // 3) شريط المؤقت الشامل للمحاكاة داخل شاشة الأسئلة
  const quizScreen = $("quiz-screen");
  if (quizScreen && !$("sim-timer-bar")) {
    const bar = document.createElement("div");
    bar.id = "sim-timer-bar";
    bar.className = "hidden";
    bar.style.cssText = "margin-bottom:10px;padding:8px 12px;border-radius:10px;background:var(--card-soft);border:1px solid var(--border);font-size:.88rem;display:flex;justify-content:space-between;";
    bar.innerHTML = `<span>الوقت الإجمالي للمحاكاة: <strong id="sim-total-time">0.0s</strong></span><span id="sim-pace-tag">الإيقاع: ممتاز</span>`;
    quizScreen.insertBefore(bar, quizScreen.firstChild);
  }

  // 4) أزرار تصدير الأخطاء ونسخ الملخص في شاشة النتائج
  const resultActions = $("result-screen")?.querySelector(".actions-row");
  if (resultActions && !$("copy-summary-btn")) {
    const copyBtn = document.createElement("button");
    copyBtn.id = "copy-summary-btn";
    copyBtn.className = "btn secondary";
    copyBtn.type = "button";
    copyBtn.textContent = "نسخ ملخص النتيجة";
    copyBtn.onclick = copySummary;
    resultActions.appendChild(copyBtn);

    const expErrBtn = document.createElement("button");
    expErrBtn.id = "export-errors-btn";
    expErrBtn.className = "btn ghost";
    expErrBtn.type = "button";
    expErrBtn.textContent = "تصدير الأخطاء (TXT)";
    expErrBtn.onclick = exportErrorsTXT;
    resultActions.appendChild(expErrBtn);

    const expCsvBtn = document.createElement("button");
    expCsvBtn.id = "export-errors-csv-btn";
    expCsvBtn.className = "btn ghost";
    expCsvBtn.type = "button";
    expCsvBtn.textContent = "تصدير الأخطاء (CSV)";
    expCsvBtn.onclick = exportErrorsCSV;
    resultActions.appendChild(expCsvBtn);
  }
}

function init() {
  ensureV6Controls();

  try {
    const p = JSON.parse(localStorage.getItem(PREFS_KEY));
    if (p) {
      selectedTrack = p.track || "ALL";
      selectedCount = p.count || 10;
      timerMode = p.timerMode || "open";
      gameMode = p.gameMode || "normal";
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

  document.querySelectorAll(".mode-btn:not(.game-mode-btn)").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.count) === selectedCount);
    btn.onclick = () => {
      document.querySelectorAll(".mode-btn:not(.game-mode-btn)").forEach(b => b.classList.remove("active"));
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

  document.querySelectorAll(".game-mode-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.gmode === gameMode);
    btn.onclick = () => {
      document.querySelectorAll(".game-mode-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      gameMode = btn.dataset.gmode;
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
    localStorage.setItem(PREFS_KEY, JSON.stringify({ track: selectedTrack, count: selectedCount, timerMode, gameMode }));
  } catch {}
}

function populateCategories() {
  const select = $("category-select");
  if (!select) return;
  const base = [...STATIC_QUESTIONS, ...VERBAL_EXTRAS];
  select.innerHTML = `<option value="ALL">كل أقسام المسار المختار</option>`;
  const filtered = base.filter(q => selectedTrack === "ALL" || q.track === selectedTrack);
  const cats = [...new Set(filtered.map(q => q.category))];
  cats.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat;
    opt.textContent = cat;
    select.appendChild(opt);
  });
}

function pickPrioritized(pool, limit, seen, hardMap) {
  const hardItems = shuffle(pool.filter(q => hardMap[q.id]));
  const unseen = shuffle(pool.filter(q => !hardMap[q.id] && !seen.includes(q.id)));
  const rest = shuffle(pool.filter(q => !hardMap[q.id] && seen.includes(q.id)));
  return [...hardItems, ...unseen, ...rest].slice(0, limit);
}

function startGame({ reviewWrong = false, forceCategory = null }) {
  clearInterval(timerInterval);
  clearTimeout(advanceTimeout);

  const seen = loadSeen();
  const hardMap = loadHardMap();
  const allStatic = [...STATIC_QUESTIONS, ...VERBAL_EXTRAS];
  const freshQuant = generateFreshQuantQuestions(36);
  const freshTahsili = generateFreshTahsiliQuestions(15);
  const combinedPool = [...allStatic, ...freshQuant, ...freshTahsili];

  if (reviewWrong && wrongDetails.length) {
    activeQuestions = shuffle(wrongDetails.map(w => w.q));
  } else if (!forceCategory && gameMode === "hard") {
    const storedHard = Object.values(hardMap).sort((a, b) => b.score - a.score).map(item => item.q);
    activeQuestions = storedHard.length
      ? shuffle(storedHard).slice(0, Math.min(selectedCount, storedHard.length))
      : pickPrioritized(combinedPool, Math.min(selectedCount, combinedPool.length), seen, hardMap);
  } else if (!forceCategory && gameMode === "sim") {
    const half = Math.max(3, Math.floor(selectedCount / 2));
    const qPool = combinedPool.filter(q => q.track === "QUANT");
    const vPool = combinedPool.filter(q => q.track === "VERBAL");
    const qPart = pickPrioritized(qPool, half, seen, hardMap).map(q => ({ ...q, category: `محاكاة كمي • ${q.category}` }));
    const vPart = pickPrioritized(vPool, Math.max(3, selectedCount - qPart.length), seen, hardMap).map(q => ({ ...q, category: `محاكاة لفظي • ${q.category}` }));
    activeQuestions = [...qPart, ...vPart];
  } else {
    const cat = forceCategory || ($("category-select") ? $("category-select").value : "ALL");
    const effectiveTrack = forceCategory
      ? (allStatic.find(q => q.category === forceCategory)?.track || "ALL")
      : selectedTrack;

    const pool = combinedPool.filter(q => {
      const tMatch = effectiveTrack === "ALL" || q.track === effectiveTrack;
      const cMatch = cat === "ALL" || q.category === cat;
      return tMatch && cMatch;
    });

    const target = forceCategory ? Math.min(10, pool.length) : Math.min(selectedCount, pool.length);
    activeQuestions = pickPrioritized(pool, target, seen, hardMap);
  }

  if (!activeQuestions.length) return;

  saveSeen([...seen, ...activeQuestions.filter(q => !q.id.startsWith("gen-")).map(q => q.id)]);

  currentIdx = 0;
  currentStreak = 0;
  maxStreak = 0;
  results = [];
  simStartTime = performance.now();
  if ($("streak-live")) $("streak-live").textContent = "0";
  if ($("q-total")) $("q-total").textContent = activeQuestions.length;
  if ($("sim-timer-bar")) $("sim-timer-bar").classList.toggle("hidden", gameMode !== "sim");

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
  $("q-category").textContent = gameMode === "sudden" ? `⚡ ${q.category}` : q.category;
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
    if (gameMode === "sim" && $("sim-total-time")) {
      const totalElapsed = (performance.now() - simStartTime) / 1000;
      $("sim-total-time").textContent = `${totalElapsed.toFixed(1)}s`;
      const avgSoFar = totalElapsed / Math.max(1, currentIdx + 1);
      const paceEl = $("sim-pace-tag");
      if (paceEl) {
        if (avgSoFar <= IDEAL_AVG_SECONDS) {
          paceEl.textContent = "الإيقاع: ممتاز ✅";
          paceEl.style.color = "var(--accent-2)";
        } else {
          paceEl.textContent = "الإيقاع: بطيء — سرّع ⚡";
          paceEl.style.color = "var(--danger)";
        }
      }
    }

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

  // تسجيل السؤال في بنك الأسئلة الصعبة عند الخطأ أو التلميح أو البطء (>15s)
  const isHard = !isCorrect || hintUsed || time > 15;
  markHardQuestion(q, isHard);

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

  results.push({ q, selectedIdx, track: q.track, category: q.category, isCorrect, time });

  if (gameMode === "sudden" && !isCorrect) {
    $("feedback").innerHTML = `⚡ انتهت جولة السرعة القصوى! سلسلة نهائية: ${maxStreak}<br>${q.explain}`;
    $("feedback").classList.remove("hidden");
    advanceTimeout = setTimeout(showResults, 1600);
    return;
  }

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

function computeTrackStats(resList, trackName) {
  const arr = resList.filter(r => r.track === trackName);
  if (!arr.length) return null;
  const acc = Math.round((arr.filter(r => r.isCorrect).length / arr.length) * 100);
  const avg = Number((arr.reduce((s, r) => s + r.time, 0) / arr.length).toFixed(2));
  return { acc, avg, count: arr.length };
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
  const accuracy = results.length ? Math.round((correct / results.length) * 100) : 0;
  const times = results.map(r => r.time);
  const avgTime = times.length ? Number((times.reduce((a, b) => a + b, 0) / times.length).toFixed(2)) : 0;
  const fastest = times.length ? Math.min(...times) : 0;

  let rank = "B";
  if (accuracy >= 85 && avgTime <= 7) rank = "S";
  else if (accuracy >= 70) rank = "A";

  const modeNames = { normal: "جولة عادية", sim: "محاكاة القدرات", sudden: "السرعة القصوى", hard: "الأسئلة الصعبة" };
  const modeLabel = modeNames[gameMode] || "جولة";

  $("rank-badge").textContent = rank;
  $("summary-line").textContent = `أجبت صح على ${correct} من ${results.length} (${modeLabel})`;
  $("accuracy-val").textContent = `${accuracy}%`;
  $("avg-time-val").textContent = `${avgTime.toFixed(2)}s`;
  $("fastest-val").textContent = `${fastest.toFixed(2)}s`;
  if ($("max-streak-val")) $("max-streak-val").textContent = maxStreak;

  const qStats = computeTrackStats(results, "QUANT");
  const vStats = computeTrackStats(results, "VERBAL");
  const tStats = computeTrackStats(results, "TAHSILI");

  // حفظ السجل لمؤشر التحسن عبر آخر 5 جولات
  const store = loadStore();
  const prevHistory = store.history || [];
  const newEntry = {
    mode: modeLabel,
    rank,
    accuracy,
    avgTime,
    maxStreak,
    qAcc: qStats?.acc ?? null,
    vAcc: vStats?.acc ?? null,
    tAcc: tStats?.acc ?? null,
    date: new Date().toLocaleDateString("ar-SA")
  };
  const updatedHistory = [newEntry, ...prevHistory].slice(0, 5);
  saveStore({
    bestAccuracy: store.bestAccuracy === null ? accuracy : Math.max(store.bestAccuracy, accuracy),
    fastestAnswer: store.fastestAnswer === null ? fastest : Math.min(store.fastestAnswer, fastest),
    bestStreak: store.bestStreak === null ? maxStreak : Math.max(store.bestStreak, maxStreak),
    history: updatedHistory
  });

  // مؤشر التقدم حسب المسار
  let trendHtml = `<div class="cat-row"><span>مؤشر الأداء حسب المسار (هذه الجولة):</span><strong>`;
  const parts = [];
  if (qStats) parts.push(`كمي ${qStats.acc}% (${qStats.avg}s)`);
  if (vStats) parts.push(`لفظي ${vStats.acc}% (${vStats.avg}s)`);
  if (tStats) parts.push(`تحصيلي ${tStats.acc}% (${tStats.avg}s)`);
  trendHtml += `${parts.join(" • ") || "-"}</strong></div>`;

  if (prevHistory.length) {
    const prevAvgAcc = Math.round(prevHistory.reduce((s, h) => s + h.accuracy, 0) / prevHistory.length);
    const diff = accuracy - prevAvgAcc;
    const status = diff > 0 ? `تحسّن (+${diff}%) 📈` : diff < 0 ? `تراجع (${diff}%) 📉` : "ثابت (=) ➡️";
    trendHtml += `<div class="cat-row"><span>مقارنة بمتوسط آخر ${prevHistory.length} جولات (${prevAvgAcc}%)</span><strong>${status}</strong></div>`;
  }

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

  weakestCategory = sorted.length ? sorted[0].cat.replace(/^محاكاة (كمي|لفظي) • /, "") : null;
  if ($("train-weakest-btn") && weakestCategory) {
    $("train-weakest-btn").classList.remove("hidden");
    $("train-weakest-btn").textContent = `تدرّب على (${weakestCategory})`;
  }

  let html = trendHtml + sorted.map(s =>
    `<div class="cat-row ${s.acc < 60 ? "weak" : ""}"><span>${s.cat} (${s.right}/${s.count})</span><strong>${s.acc}%</strong></div>`
  ).join("");

  if (wrongDetails.length) {
    html += `<div style="margin-top:12px;font-weight:700;color:var(--danger);">مراجعة سريعة لأخطائك (${wrongDetails.length}):</div>`;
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

  lastShareSummary = [
    `ساحة القدرات والمنطق (v6) — ${modeLabel}`,
    `المرتبة: ${rank} | الدقة: ${accuracy}% (${correct}/${results.length})`,
    `المتوسط: ${avgTime}s | أسرع إجابة: ${fastest}s | أطول سلسلة: ${maxStreak}`,
    parts.length ? parts.join(" • ") : ""
  ].filter(Boolean).join("\n");

  renderRecords();
}

async function copySummary() {
  if (!lastShareSummary) return;
  try {
    await navigator.clipboard.writeText(lastShareSummary);
    if ($("share-status")) {
      $("share-status").textContent = "تم نسخ ملخص النتيجة!";
      $("share-status").classList.remove("hidden");
    }
  } catch {}
}

function downloadFile(name, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function exportErrorsTXT() {
  if (!wrongDetails.length) return;
  const lines = ["ملخص الأخطاء للمراجعة — ساحة القدرات والمنطق v6", "==========================================", ""];
  wrongDetails.forEach((w, idx) => {
    const userAns = w.selectedIdx >= 0 ? w.q.options[w.selectedIdx] : "انتهى الوقت";
    const rightAns = w.q.options[w.q.answer];
    lines.push(`${idx + 1}) [${w.category}] ${w.q.question}`);
    lines.push(`   إجابتك: ${userAns}`);
    lines.push(`   الصح: ${rightAns}`);
    lines.push(`   الشرح: ${w.q.explain}`, "");
  });
  downloadFile("logic-arena-errors.txt", lines.join("\n"), "text/plain;charset=utf-8;");
}

function exportErrorsCSV() {
  if (!wrongDetails.length) return;
  const rows = ["Category,Question,YourAnswer,CorrectAnswer,Explanation"];
  wrongDetails.forEach(w => {
    const userAns = w.selectedIdx >= 0 ? w.q.options[w.selectedIdx] : "انتهى الوقت";
    const rightAns = w.q.options[w.q.answer];
    const esc = s => `"${String(s).replace(/"/g, '""')}"`;
    rows.push([esc(w.category), esc(w.q.question), esc(userAns), esc(rightAns), esc(w.q.explain)].join(","));
  });
  downloadFile("logic-arena-errors.csv", "\uFEFF" + rows.join("\n"), "text/csv;charset=utf-8;");
}

function goHome() {
  clearInterval(timerInterval);
  clearTimeout(advanceTimeout);
  $("quiz-screen").classList.add("hidden");
  $("result-screen").classList.add("hidden");
  $("start-screen").classList.remove("hidden");
  $("timer").textContent = "0.0s";
}

function renderRecords() {
  const s = loadStore();
  if ($("best-accuracy-home")) $("best-accuracy-home").textContent = s.bestAccuracy !== null ? `${s.bestAccuracy}%` : "-";
  if ($("best-time-home")) $("best-time-home").textContent = s.fastestAnswer !== null ? `${s.fastestAnswer.toFixed(2)}s` : "-";
  if ($("best-streak-home")) $("best-streak-home").textContent = s.bestStreak !== null ? s.bestStreak : "-";

  const hardCount = Object.keys(loadHardMap()).length;
  const hardBtn = document.querySelector('[data-gmode="hard"]');
  if (hardBtn) hardBtn.textContent = `الأسئلة الصعبة فقط (${hardCount})`;
}

function resetRecords() {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(SEEN_KEY);
  localStorage.removeItem(HARD_KEY);
  renderRecords();
}

document.addEventListener("DOMContentLoaded", init);
