export const DIMENSIONS = [
  { id: "body", ar: "الجسم", en: "Body", note: { ar: "الحركة والقوة والطاقة اليومية", en: "Movement, strength and daily energy" } },
  { id: "nutrition", ar: "الغذاء", en: "Nutrition", note: { ar: "طعام يثبّت الطاقة ولا يرهقك", en: "Food that steadies energy" } },
  { id: "sleep", ar: "النوم", en: "Sleep", note: { ar: "الرافعة الأولى للتركيز والمزاج", en: "The first lever for focus and mood" } },
  { id: "mind", ar: "العقل", en: "Mind", note: { ar: "هدوء التفكير ووقف الكلام الداخلي", en: "Calm thinking and quiet self-talk" } },
  { id: "connection", ar: "العلاقات", en: "Connection", note: { ar: "دائرة دعم حقيقية حولك", en: "A support circle that is real" } },
  { id: "purpose", ar: "الهدف", en: "Purpose", note: { ar: "سبب واضح تستيقظ من أجله", en: "A clear reason to get up" } }
];

export const LESSONS = [
  {
    id: "l1",
    week: 1,
    minutes: 6,
    free: true,
    title: { ar: "القياس الصادق وأدلة الثقة", en: "Honest baseline & Confidence Evidence" },
    summary: { ar: "نبدأ من نقطة حقيقية: تقييم صادق، وأدلة صغيرة تثبت أنك تتقدّم.", en: "We start from an honest point: a true assessment and small evidence of progress." },
    body: [
      { ar: "أغلب الناس يبدأون من مكان خاطئ: يقارنون أنفسهم بشخص في يومه الجيد. الأسبوع الأول ليس عن الحماس، بل عن القياس. أجب على التقييم بأمانة، واكتب في ورقة العمل ثلاث أشياء تعرف أنك تتجنبها.", en: "Most people start from the wrong place: they compare themselves to someone on a good day. Week one is not about motivation, it is about measurement. Answer the assessment honestly, then write three things you know you avoid." },
      { ar: "الثقة لا تأتي من الكلام، بل من الأدلة. كل أسبوع نسجّل دليلًا واحدًا صغيرًا: تمرين أتممته، نوم انتظمت فيه، مكالمة أجريتها. الأدلة المتراكمة تصنع رأيًا مختلفًا عن نفسك.", en: "Confidence does not come from talk, it comes from evidence. Every week you record one small proof: a workout finished, a night of sleep you protected, a call you made." }
    ],
    points: [
      { ar: "اكتب نقطة البداية كما هي، بلا تجميل.", en: "Write the starting point as it is, no polish." },
      { ar: "دليل واحد أسبوعيًا أفضل من خطة كبيرة.", en: "One weekly proof beats a large plan." },
      { ar: "لا تشارك الورقة مع أحد قبل أن تكملها.", en: "Do not share the worksheet before you finish it." }
    ],
    task: { ar: "أكمل ورقة «أدلة الثقة» قبل الأسبوع القادم.", en: "Finish the Confidence Evidence worksheet before next week." }
  },
  {
    id: "l2",
    week: 2,
    minutes: 7,
    free: true,
    title: { ar: "خريطة الـ ٨ أسابيع ومن الفكرة للفعل", en: "Eight-week map & Thought-to-Action" },
    summary: { ar: "تعرف أين أنت على الخريطة، وتحوّل فكرة عالقة إلى خطوة اليوم.", en: "See where you are on the map and turn a stuck thought into today's step." },
    body: [
      { ar: "الخريطة تحمي من الانقطاع. عندما تعرف أن الأسبوع الرابع عن الغذاء وسلّم الخوف، تتوقف عن محاولة إصلاح كل شيء في يوم واحد.", en: "The map protects you from dropping off. When you know week four is nutrition and the fear ladder, you stop trying to fix everything in one day." },
      { ar: "الفكرة التي تبقى في رأسك أسبوعًا ليست فكرة، بل عبء. اكتبها، ثم اكتب أصغر فعل ممكن اليوم. لا غدًا.", en: "A thought that stays in your head for a week is not a thought, it is weight. Write it, then write the smallest action possible today, not tomorrow." }
    ],
    points: [
      { ar: "أسبوع واحد، تركيز واحد.", en: "One week, one focus." },
      { ar: "الفعل الأصغر هو الذي يحدث فعلًا.", en: "The smallest action is the one that happens." },
      { ar: "سجّل ما أتممته، لا ما نويت.", en: "Record what you finished, not what you intended." }
    ],
    task: { ar: "اختر فكرة واحدة عالقة وحوّلها إلى خطوة مكتوبة.", en: "Pick one stuck thought and turn it into a written step." }
  },
  {
    id: "l3",
    week: 3,
    minutes: 6,
    free: false,
    title: { ar: "النوم كرافعة أولى للطاقة", en: "Sleep as the first lever" },
    summary: { ar: "قبل أي خطة تمرين أو غذاء، اضبط ساعة النوم.", en: "Before any training or food plan, fix the sleep hour." },
    body: [
      { ar: "لا يمكنك تدريب جسم متعب على التركيز. النوم هو الرافعة التي تحسّن المزاج والقرار والجوع في وقت واحد، ولذلك نبدأ به لا بالتمرين.", en: "You cannot coach a tired body into focus. Sleep is the lever that improves mood, decisions and hunger at once, which is why we start there, not with training." },
      { ar: "لا نطلب منك نومًا مثاليًا. نطلب وقتًا ثابتًا للاستيقاظ، وغرفة أهدأ، وساعة بلا شاشة قبل النوم. ثلاثة تغييرات صغيرة، لا نظام كامل.", en: "We are not asking for perfect sleep. We ask for a fixed wake time, a quieter room, and one screen-free hour before bed." }
    ],
    points: [
      { ar: "وقت استيقاظ ثابت أهم من وقت نوم مثالي.", en: "A fixed wake time matters more than a perfect bedtime." },
      { ar: "الكافيين بعد العصر يدفع النوم ساعتين.", en: "Afternoon caffeine pushes sleep two hours later." },
      { ar: "قِس النوم بجودة اليوم التالي، لا بعدد الساعات فقط.", en: "Measure sleep by tomorrow's quality, not hours alone." }
    ],
    task: { ar: "حدّد وقت استيقاظ واحدًا والتزم به سبعة أيام.", en: "Set one wake time and keep it for seven days." }
  },
  {
    id: "l4",
    week: 4,
    minutes: 7,
    free: false,
    title: { ar: "طعام يثبّت الطاقة وسلّم الخوف", en: "Steady nutrition & Fear Ladder" },
    summary: { ar: "طعام بسيط يمنع الانهيار المسائي، وخوف واحد تتدرّج عليه.", en: "Simple food that stops the evening crash, and one fear you climb toward." },
    body: [
      { ar: "الانهيار المسائي غالبًا ليس ضعف إرادة، بل غياب بروتين وكثير من السكر في النهار. ثلاث وجبات فيها بروتين واضح تكفي لتغيير المساء.", en: "The evening crash is rarely weak will, it is missing protein and too much sugar during the day. Three meals with clear protein change the evening." },
      { ar: "سلّم الخوف يعني أن تقترب من الشيء الذي تتجنبه بدرجات، لا بقفزة. اكتب خمس درجات من الأسهل إلى الأصعب، وابدأ بالدرجة الأولى هذا الأسبوع.", en: "The fear ladder means approaching what you avoid in steps, not one jump. Write five rungs from easiest to hardest and start on the first this week." }
    ],
    points: [
      { ar: "بروتين في كل وجبة قبل أي حساب للسعرات.", en: "Protein at every meal before counting anything." },
      { ar: "الماء قبل القهوة الثانية.", en: "Water before the second coffee." },
      { ar: "درجة واحدة على السلّم كل أسبوع.", en: "One rung per week." }
    ],
    task: { ar: "اكتب سلّم الخوف وابدأ بالدرجة الأولى.", en: "Write the fear ladder and start the first rung." }
  },
  {
    id: "l5",
    week: 5,
    minutes: 6,
    free: false,
    title: { ar: "دقيقتان للهدوء وعقد الأسبوع", en: "Two-minute reset & Weekly Contract" },
    summary: { ar: "أداة تنفّس قصيرة، ووعد صغير تكتبه لنفسك كل أسبوع.", en: "A short breathing tool and a small promise you write each week." },
    body: [
      { ar: "التوتر لا يُلغى بالتفكير فيه. دقيقتان من التنفّس البطيء، أربع ثوان شهيق وستّ زفير، تكفي لتهدئة الجسم قبل محادثة صعبة أو تمرين.", en: "Stress is not solved by thinking about it. Two minutes of slow breathing, four in and six out, calms the body before a hard conversation or a workout." },
      { ar: "عقد الأسبوع ليس خطة طموحة، بل ثلاثة التزامات صغيرة تعرف أنك تستطيع تنفيذها في أسبوع مزدحم. اكتبها بخط يدك إن أمكن.", en: "The weekly contract is not an ambitious plan. It is three small commitments you know you can keep in a busy week." }
    ],
    points: [
      { ar: "التنفّس أداة، لا طقس.", en: "Breathing is a tool, not a ritual." },
      { ar: "ثلاثة التزامات فقط.", en: "Three commitments only." },
      { ar: "المراجعة يوم الجمعة، لا كل يوم.", en: "Review on Friday, not every day." }
    ],
    task: { ar: "اكتب عقد الأسبوع بثلاثة التزامات.", en: "Write the weekly contract with three commitments." }
  },
  {
    id: "l6",
    week: 6,
    minutes: 7,
    free: false,
    title: { ar: "دائرة الدعم وخطة الرجوع بعد التعثر", en: "Support circle & Setback Recovery Plan" },
    summary: { ar: "من تتصل به عندما تتعثر، وما تقوله بالضبط.", en: "Who you call when you slip, and exactly what you say." },
    body: [
      { ar: "الدعم لا يعني أن يحل أحد مشاكلك. يعني أن يكون هناك شخص يعرف ما تحاول فعله، ويسألك عنه بلا محاكمة.", en: "Support does not mean someone solves your problems. It means someone knows what you are trying to do and asks about it without judgement." },
      { ar: "التعثر جزء من الخطة، لا نهايتها. اكتب مسبقًا: ما أول شيء سأفعله في اليوم التالي للتعثر؟ الجواب المكتوب قبل الحدث أقوى بكثير من قرار في لحظة الإحباط.", en: "A slip is part of the plan, not its end. Write in advance what you will do the day after a slip. A written answer is far stronger than a decision made in frustration." }
    ],
    points: [
      { ar: "شخصان يكفيان للدعم.", en: "Two people are enough." },
      { ar: "أخبرهما بما تحتاجه، لا بما تشعر به فقط.", en: "Tell them what you need, not only how you feel." },
      { ar: "خطة الرجوع تُكتب قبل التعثر.", en: "The recovery plan is written before the slip." }
    ],
    task: { ar: "اختر شخصين واكتب جملة تطلب بها الدعم.", en: "Pick two people and write the sentence you will send them." }
  },
  {
    id: "l7",
    week: 7,
    minutes: 6,
    free: false,
    title: { ar: "التمرين في أسبوع مزدحم", en: "Training on a week that fights back" },
    summary: { ar: "نسخة قصيرة من كل شيء، حتى لا ينهار الأسبوع كله.", en: "A short version of everything so the week does not collapse." },
    body: [
      { ar: "الأسبوع المزدحم ليس استثناءً، هو الأسبوع العادي. لذلك نحتاج نسخة قصيرة: عشر دقائق تمرين، وجبة جاهزة معروفة، ومشي قصير بدل الجلسة الكاملة.", en: "A busy week is not the exception, it is the normal week. So we need the short version: ten minutes of training, one known quick meal, a short walk instead of the full session." },
      { ar: "القاعدة: لا تُلغي، بل صغّر. تمرين واحد قصير يحفظ العادة، وإلغاء أسبوع كامل يهدمها.", en: "The rule: do not cancel, shrink. One short workout keeps the habit; a cancelled week breaks it." }
    ],
    points: [
      { ar: "عشر دقائق تُحسب.", en: "Ten minutes counts." },
      { ar: "جهّز وجبة الطوارئ مسبقًا.", en: "Prepare the emergency meal in advance." },
      { ar: "لا تفاوض على النوم في الأسابيع المزدحمة.", en: "Do not trade sleep in busy weeks." }
    ],
    task: { ar: "اكتب نسختك القصيرة من التمرين والغذاء.", en: "Write your short version of training and food." }
  },
  {
    id: "l8",
    week: 8,
    minutes: 8,
    free: false,
    title: { ar: "إعادة التقييم وخطة التسعين يومًا", en: "Retake assessment & 90-Day Growth Plan" },
    summary: { ar: "قِس ما تغيّر، واختر ما يستمر بعد البرنامج.", en: "Measure what changed and choose what continues after the programme." },
    body: [
      { ar: "أعد التقييم بنفس الأسئلة، وقارن الأرقام لا الشعور. الفرق الحقيقي غالبًا في بعد واحد أو اثنين، وهذا طبيعي.", en: "Retake the assessment with the same questions and compare numbers, not feelings. Real change usually shows in one or two dimensions, and that is normal." },
      { ar: "خطة التسعين يومًا تحمل ثلاثة أشياء فقط: عادة واحدة تحافظ عليها، وهدف واحد تقيسه، وشخص واحد يراجع معك شهريًا.", en: "The 90-day plan carries three things only: one habit you keep, one goal you measure, one person who reviews with you monthly." }
    ],
    points: [
      { ar: "قارن الأرقام بنفسك قبل ثمانية أسابيع.", en: "Compare numbers with yourself eight weeks ago." },
      { ar: "ثلاثة عناصر في الخطة، لا عشرة.", en: "Three elements in the plan, not ten." },
      { ar: "المراجعة الشهرية هي التي تحفظ الخطة.", en: "The monthly review is what keeps the plan." }
    ],
    task: { ar: "أكمل خطة التسعين يومًا واحجز جلسة مراجعة.", en: "Complete the 90-day plan and book a review session." }
  }
];

export const WORKSHEETS = [
  {
    id: "w1",
    week: 1,
    title: { ar: "أدلة الثقة", en: "Confidence Evidence" },
    intro: { ar: "أدلة صغيرة تثبت أنك تتقدّم، تُكتب أسبوعيًا.", en: "Small weekly proofs that you are moving." },
    fields: [
      { id: "avoid", type: "textarea", label: { ar: "ثلاثة أشياء تعرف أنك تتجنبها", en: "Three things you know you avoid" } },
      { id: "evidence", type: "textarea", label: { ar: "دليل واحد من هذا الأسبوع", en: "One proof from this week" } },
      { id: "next", type: "text", label: { ar: "دليل الأسبوع القادم", en: "Next week's proof" } }
    ]
  },
  {
    id: "w2",
    week: 2,
    title: { ar: "من الفكرة للفعل", en: "Thought-to-Action" },
    intro: { ar: "فكرة عالقة واحدة، وخطوة صغيرة اليوم.", en: "One stuck thought, one small step today." },
    fields: [
      { id: "thought", type: "textarea", label: { ar: "الفكرة العالقة", en: "The stuck thought" } },
      { id: "small", type: "text", label: { ar: "أصغر خطوة ممكنة اليوم", en: "Smallest step today" } },
      { id: "when", type: "text", label: { ar: "متى وأين ستفعلها", en: "When and where" } }
    ]
  },
  {
    id: "w3",
    week: 4,
    title: { ar: "سلّم الخوف", en: "Fear Ladder" },
    intro: { ar: "خمس درجات من الأسهل إلى الأصعب.", en: "Five rungs from easiest to hardest." },
    fields: [
      { id: "target", type: "text", label: { ar: "الموقف الذي تتجنبه", en: "The situation you avoid" } },
      { id: "rungs", type: "textarea", label: { ar: "الدرجات الخمس", en: "The five rungs" } },
      { id: "first", type: "text", label: { ar: "الدرجة الأولى هذا الأسبوع", en: "First rung this week" } }
    ]
  },
  {
    id: "w4",
    week: 5,
    title: { ar: "عقد الأسبوع", en: "Weekly Contract" },
    intro: { ar: "ثلاثة التزامات صغيرة تعرف أنك تستطيعها.", en: "Three small commitments you can keep." },
    fields: [
      { id: "one", type: "text", label: { ar: "الالتزام الأول", en: "Commitment one" } },
      { id: "two", type: "text", label: { ar: "الالتزام الثاني", en: "Commitment two" } },
      { id: "three", type: "text", label: { ar: "الالتزام الثالث", en: "Commitment three" } },
      { id: "review", type: "text", label: { ar: "يوم المراجعة", en: "Review day" } }
    ]
  },
  {
    id: "w5",
    week: 6,
    title: { ar: "خطة الرجوع بعد التعثر", en: "Setback Recovery Plan" },
    intro: { ar: "ما ستفعله في اليوم التالي للتعثر.", en: "What you do the day after a slip." },
    fields: [
      { id: "trigger", type: "textarea", label: { ar: "أكثر تعثر متوقع", en: "The most likely slip" } },
      { id: "first", type: "text", label: { ar: "أول فعل بعد التعثر", en: "First action after it" } },
      { id: "call", type: "text", label: { ar: "من ستتصل به", en: "Who you will call" } }
    ]
  },
  {
    id: "w6",
    week: 8,
    title: { ar: "خطة التسعين يومًا", en: "90-Day Growth Plan" },
    intro: { ar: "عادة تحافظ عليها، هدف تقيسه، وشخص يراجع معك.", en: "One habit, one measured goal, one reviewer." },
    fields: [
      { id: "habit", type: "text", label: { ar: "العادة التي تستمر", en: "The habit that continues" } },
      { id: "goal", type: "text", label: { ar: "الهدف الذي تقيسه", en: "The goal you measure" } },
      { id: "reviewer", type: "text", label: { ar: "من يراجع معك شهريًا", en: "Monthly reviewer" } }
    ]
  }
];

export const WORKOUTS = [
  {
    id: "k1",
    minutes: 12,
    level: { ar: "مبتدئ", en: "Beginner" },
    title: { ar: "الجسم الكامل بلا أدوات", en: "Full body, no equipment" },
    exercises: [
      { name: { ar: "قرفصاء", en: "Squat" }, scheme: "3 × 12" },
      { name: { ar: "تمرين الضغط على الركبتين", en: "Knee push-up" }, scheme: "3 × 8" },
      { name: { ar: "جسر الحوض", en: "Glute bridge" }, scheme: "3 × 12" },
      { name: { ar: "بلانك", en: "Plank" }, scheme: "3 × 20 ثانية" }
    ]
  },
  {
    id: "k2",
    minutes: 10,
    level: { ar: "مبتدئ", en: "Beginner" },
    title: { ar: "ظهر وكتف", en: "Back and shoulders" },
    exercises: [
      { name: { ar: "سوبرمان", en: "Superman" }, scheme: "3 × 10" },
      { name: { ar: "سحب بالمقاومة", en: "Band row" }, scheme: "3 × 12" },
      { name: { ar: "رفع الذراعين للجانب", en: "Lateral raise" }, scheme: "3 × 12" }
    ]
  },
  {
    id: "k3",
    minutes: 14,
    level: { ar: "متوسط", en: "Intermediate" },
    title: { ar: "أرجل وقلب", en: "Legs and cardio" },
    exercises: [
      { name: { ar: "طعنات", en: "Lunge" }, scheme: "3 × 10 لكل رجل" },
      { name: { ar: "قرفصاء بقفزة", en: "Jump squat" }, scheme: "3 × 10" },
      { name: { ar: "جري في المكان", en: "High knees" }, scheme: "4 × 30 ثانية" }
    ]
  },
  {
    id: "k4",
    minutes: 8,
    level: { ar: "مبتدئ", en: "Beginner" },
    title: { ar: "بطن وثبات", en: "Core and stability" },
    exercises: [
      { name: { ar: "بلانك جانبي", en: "Side plank" }, scheme: "3 × 20 ثانية" },
      { name: { ar: "دراجة هوائية", en: "Bicycle crunch" }, scheme: "3 × 15" },
      { name: { ar: "رفع الحوض بقدم واحدة", en: "Single leg bridge" }, scheme: "3 × 10" }
    ]
  },
  {
    id: "k5",
    minutes: 11,
    level: { ar: "متوسط", en: "Intermediate" },
    title: { ar: "قوة الصدر والذراع", en: "Chest and arms" },
    exercises: [
      { name: { ar: "ضغط كامل", en: "Full push-up" }, scheme: "4 × 8" },
      { name: { ar: "ضغط مائل", en: "Incline push-up" }, scheme: "3 × 12" },
      { name: { ar: "تثبيت على الحائط", en: "Wall hold" }, scheme: "3 × 30 ثانية" }
    ]
  },
  {
    id: "k6",
    minutes: 9,
    level: { ar: "مبتدئ", en: "Beginner" },
    title: { ar: "إطالة وتهدئة", en: "Mobility and cooldown" },
    exercises: [
      { name: { ar: "إطالة الورك", en: "Hip stretch" }, scheme: "2 × 40 ثانية" },
      { name: { ar: "إطالة الصدر", en: "Chest opener" }, scheme: "2 × 40 ثانية" },
      { name: { ar: "تنفّس بطيء", en: "Slow breathing" }, scheme: "2 دقيقة" }
    ]
  }
];

export const ASSESSMENT = [
  { id: "q1", dim: "body", ar: "أتحرك ٢٠ دقيقة على الأقل معظم أيام الأسبوع.", en: "I move at least 20 minutes most days." },
  { id: "q2", dim: "body", ar: "أشعر بطاقة كافية لإتمام يومي.", en: "I have enough energy to get through my day." },
  { id: "q3", dim: "nutrition", ar: "آكل ثلاث وجبات فيها بروتين واضح.", en: "I eat three meals with clear protein." },
  { id: "q4", dim: "nutrition", ar: "أشرب ماء كافيًا قبل القهوة.", en: "I drink enough water before coffee." },
  { id: "q5", dim: "sleep", ar: "أنام وأستيقظ في وقت شبه ثابت.", en: "I sleep and wake at a steady time." },
  { id: "q6", dim: "sleep", ar: "أستيقظ وأنا قادر على التركيز.", en: "I wake up able to focus." },
  { id: "q7", dim: "mind", ar: "أستطيع تهدئة نفسي عند التوتر.", en: "I can calm myself under stress." },
  { id: "q8", dim: "mind", ar: "لا أستمر في لوم نفسي بعد خطأ صغير.", en: "I do not keep blaming myself after a small mistake." },
  { id: "q9", dim: "connection", ar: "لدي شخصان أعرف أنهما يدعمانني.", en: "I have two people I know support me." },
  { id: "q10", dim: "connection", ar: "أطلب المساعدة قبل أن أتعثر تمامًا.", en: "I ask for help before I fully slip." },
  { id: "q11", dim: "purpose", ar: "أعرف لماذا أفعل ما أفعله هذا الشهر.", en: "I know why I am doing what I do this month." },
  { id: "q12", dim: "purpose", ar: "أرى تقدّمي في شيء يهمني.", en: "I can see progress in something that matters to me." }
];

export const PLANS = [
  {
    id: "free",
    name: { ar: "مجاني", en: "Free" },
    price: 0,
    days: 0,
    line: { ar: "الدرسان الأولان وأوراقهما", en: "First two lessons and their worksheets" },
    items: [
      { ar: "الدرس الأول والثاني", en: "Lessons one and two" },
      { ar: "التقييم الشخصي", en: "The assessment" },
      { ar: "أدوات اليوميات والعادات", en: "Journal and habits tools" }
    ]
  },
  {
    id: "plus",
    name: { ar: "بلس", en: "Plus" },
    price: 100,
    days: 30,
    line: { ar: "كل الدروس والأوراق وحجز الجلسات لـ ٣٠ يومًا", en: "All lessons, worksheets and booking for 30 days" },
    items: [
      { ar: "٨ دروس كاملة", en: "All eight lessons" },
      { ar: "٦ أوراق عمل", en: "Six worksheets" },
      { ar: "حجز جلسة واحدة شهريًا", en: "One session per month" }
    ]
  },
  {
    id: "pro",
    name: { ar: "برو", en: "Pro" },
    price: 800,
    days: 365,
    line: { ar: "وصول كامل لسنة مع أولوية في المتابعة", en: "Full access for a year with coaching priority" },
    items: [
      { ar: "كل ما في بلس", en: "Everything in Plus" },
      { ar: "٣ جلسات شهريًا", en: "Three sessions a month" },
      { ar: "مراجعة خطة التسعين يومًا", en: "90-day plan review" }
    ]
  }
];

export const HABIT_SUGGESTIONS = [
  { ar: "مشي ١٥ دقيقة", en: "15 minute walk" },
  { ar: "نوم قبل ١٢", en: "Sleep before midnight" },
  { ar: "ماء ٨ أكواب", en: "Eight glasses of water" },
  { ar: "تمرين قصير", en: "Short workout" },
  { ar: "بدون شاشة قبل النوم", en: "No screen before bed" }
];

export const COACH_SLOTS = [
  { id: "s1", day: 6, time: "18:00" },
  { id: "s2", day: 6, time: "19:30" },
  { id: "s3", day: 0, time: "11:00" },
  { id: "s4", day: 0, time: "17:00" },
  { id: "s5", day: 2, time: "20:00" },
  { id: "s6", day: 4, time: "18:30" }
];

export const CLIENT_SEED = [
  {
    id: "c1",
    name: "منة سامي",
    email: "menna@example.com",
    code: "WHOLE-1023",
    plan: "plus",
    since: "2026-12-02",
    lessonsDone: ["l1", "l2", "l3"],
    lastCheckin: "2026-12-30",
    phone: "01000000001"
  },
  {
    id: "c2",
    name: "يوسف الشريف",
    email: "youssef@example.com",
    code: "WHOLE-7781",
    plan: "pro",
    since: "2026-11-18",
    lessonsDone: ["l1", "l2", "l3", "l4", "l5"],
    lastCheckin: "2026-12-29",
    phone: "01000000002"
  },
  {
    id: "c3",
    name: "سلمى فؤاد",
    email: "salma@example.com",
    code: "WHOLE-6620",
    plan: "free",
    since: "2026-12-21",
    lessonsDone: ["l1"],
    lastCheckin: "2026-12-28",
    phone: "01000000003"
  },
  {
    id: "c4",
    name: "كريم عادل",
    email: "karim@example.com",
    code: "WHOLE-3350",
    plan: "plus",
    since: "2026-12-11",
    lessonsDone: ["l1", "l2", "l3", "l4"],
    lastCheckin: "2026-12-31",
    phone: "01000000004"
  }
];
