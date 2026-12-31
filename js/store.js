import { CLIENT_SEED, COACH_SLOTS, LESSONS, PLANS } from "./data.js";

const KEY = "whole.app.v2";

let state = null;

function iso(date) {
  return date.toISOString().slice(0, 10);
}

function shift(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return iso(date);
}

function clientUser(client) {
  return {
    id: client.id,
    name: client.name,
    email: client.email,
    password: "whole1234",
    role: "client",
    phone: client.phone,
    code: client.code,
    goal: "أنام في وقت ثابت وأتمرن ثلاث مرات أسبوعيًا.",
    days: 3,
    time: "evening",
    joinedAt: client.since
  };
}

function seed() {
  const users = CLIENT_SEED.map(clientUser);
  users.unshift({
    id: "me",
    name: "مريم عبد الله",
    email: "menna.client@example.com",
    password: "whole1234",
    role: "client",
    phone: "01000000009",
    code: "WHOLE-4417",
    goal: "أثبت على النوم والتمرين، وأقلّل التوتر في العمل.",
    days: 3,
    time: "evening",
    joinedAt: shift(-16)
  });
  users.push({
    id: "coach",
    name: "ليلى رفعت",
    email: "coach@whole.app",
    password: "coach1234",
    role: "coach",
    phone: "+201000000000",
    code: "",
    goal: "",
    days: 0,
    time: "evening",
    joinedAt: shift(-40)
  });

  const subscriptions = {};
  CLIENT_SEED.forEach(function (client) {
    subscriptions[client.id] = {
      plan: client.plan,
      status: client.plan === "free" ? "free" : "active",
      until: client.plan === "free" ? "" : shift(client.plan === "pro" ? 210 : 18)
    };
  });
  subscriptions.me = { plan: "plus", status: "active", until: shift(21) };

  const lessonsDone = { me: ["l1", "l2"] };
  CLIENT_SEED.forEach(function (client) {
    lessonsDone[client.id] = client.lessonsDone.slice();
  });

  const checkins = [
    { id: "ck1", userId: "me", date: shift(-2), mood: 3, energy: 3, sleep: 6, note: "يوم مزدحم لكن مشيت ١٥ دقيقة." },
    { id: "ck2", userId: "me", date: shift(-1), mood: 4, energy: 4, sleep: 7, note: "نمت أبكر بنصف ساعة." }
  ];
  CLIENT_SEED.forEach(function (client) {
    checkins.push({
      id: "ck-" + client.id,
      userId: client.id,
      date: client.lastCheckin,
      mood: 3,
      energy: 4,
      sleep: 7,
      note: ""
    });
  });

  const habits = [
    { id: "h1", userId: "me", name: "مشي ١٥ دقيقة", done: [shift(-1)] },
    { id: "h2", userId: "me", name: "نوم قبل ١٢", done: [shift(-1)] }
  ];

  const goals = [
    { id: "g1", userId: "me", title: "٣ تمارين في الأسبوع", target: "12 تمرين في الشهر", done: 5 },
    { id: "g2", userId: "me", title: "نوم ٧ ساعات", target: "٢٠ ليلة هذا الشهر", done: 11 }
  ];

  const journal = [
    { id: "j1", userId: "me", date: shift(-1), text: "لاحظت أن التوتر يزيد قبل الاجتماعات الصباحية، والتنفّس دقيقتين ساعد فعلًا." }
  ];

  const workouts = [
    { id: "wk1", userId: "me", workoutId: "k1", date: shift(-3), minutes: 12, effort: "mid" },
    { id: "wk2", userId: "me", workoutId: "k4", date: shift(-1), minutes: 8, effort: "low" }
  ];

  const slots = COACH_SLOTS.map(function (slot, index) {
    return { id: slot.id, day: slot.day, time: slot.time, open: index !== 5 };
  });

  const sessions = [
    { id: "se1", userId: "me", slotId: "s1", date: shift(3), time: "18:00", status: "booked" },
    { id: "se2", userId: "c1", slotId: "s3", date: shift(4), time: "11:00", status: "booked" }
  ];

  const payments = [
    { id: "p1", userId: "me", plan: "plus", amount: 100, date: shift(-9), status: "paid", code: "WHOLE-4417" },
    { id: "p2", userId: "c1", plan: "plus", amount: 100, date: shift(-6), status: "paid", code: "WHOLE-1023" },
    { id: "p3", userId: "c2", plan: "pro", amount: 800, date: shift(-12), status: "paid", code: "WHOLE-7781" },
    { id: "p4", userId: "c4", plan: "plus", amount: 100, date: shift(-2), status: "paid", code: "WHOLE-3350" },
    { id: "p5", userId: "c3", plan: "plus", amount: 100, date: shift(-1), status: "pending", code: "WHOLE-6620" }
  ];

  const assessments = {
    me: {
      answers: { q1: 3, q2: 3, q3: 2, q4: 3, q5: 2, q6: 2, q7: 3, q8: 2, q9: 4, q10: 3, q11: 4, q12: 3 },
      doneAt: shift(-14)
    }
  };

  const notifications = [
    { id: "n1", title: "جلسة الأسبوع", body: "تذكير بجلسة الأحد الساعة ٦ مساءً.", date: shift(-4), audience: "all" },
    { id: "n2", title: "درس جديد", body: "درس الأسبوع الثالث متاح الآن.", date: shift(-8), audience: "paid" }
  ];

  const audit = [
    { id: "a1", type: "subscription.activate", plan: "plus", name: "كريم عادل", date: shift(-2) },
    { id: "a2", type: "lesson.edit", title: "النوم كرافعة أولى للطاقة", date: shift(-5) },
    { id: "a3", type: "slot.add", day: 4, time: "18:30", date: shift(-6) }
  ];

  return {
    users: users,
    subscriptions: subscriptions,
    lessonsDone: lessonsDone,
    worksheets: {},
    checkins: checkins,
    habits: habits,
    goals: goals,
    journal: journal,
    workouts: workouts,
    slots: slots,
    sessions: sessions,
    payments: payments,
    assessments: assessments,
    notifications: notifications,
    audit: audit,
    lessonEdits: {},
    sessionId: "",
    settings: { whatsapp: "+201000000000" }
  };
}

export function load() {
  if (state) {
    return state;
  }
  const raw = localStorage.getItem(KEY);
  if (raw) {
    try {
      state = JSON.parse(raw);
    } catch (error) {
      state = seed();
    }
  }
  if (!state || !state.users) {
    state = seed();
    persist();
  }
  normalise();
  return state;
}

function normalise() {
  state.payments.forEach(function (payment) {
    const user = state.users.find(function (item) {
      return item.id === payment.userId;
    });
    if (!user) {
      return;
    }
    if (payment.code && user.code !== payment.code) {
      user.code = payment.code;
    }
    payment.code = user.code;
  });
}

function persist() {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function save() {
  persist();
}

export function update(mutator) {
  load();
  mutator(state);
  persist();
}

export function reset() {
  state = seed();
  state.sessionId = "";
  persist();
}

export function currentUser() {
  const db = load();
  if (!db.sessionId) {
    return null;
  }
  return db.users.find(function (user) {
    return user.id === db.sessionId;
  }) || null;
}

export function setSession(userId) {
  update(function (db) {
    db.sessionId = userId;
  });
}

export function findUser(id) {
  return load().users.find(function (user) {
    return user.id === id;
  }) || null;
}

export function findUserByEmail(email) {
  const wanted = String(email).trim().toLowerCase();
  return load().users.find(function (user) {
    return user.email.toLowerCase() === wanted;
  }) || null;
}

export function clients() {
  return load().users.filter(function (user) {
    return user.role === "client";
  });
}

export function subscriptionOf(userId) {
  return load().subscriptions[userId] || { plan: "free", status: "free", until: "" };
}

export function planOf(userId) {
  const sub = subscriptionOf(userId);
  return PLANS.find(function (plan) {
    return plan.id === sub.plan;
  }) || PLANS[0];
}

export function hasPaidAccess(userId) {
  const sub = subscriptionOf(userId);
  return sub.status === "active" && (sub.plan === "plus" || sub.plan === "pro");
}

export function doneLessons(userId) {
  return load().lessonsDone[userId] || [];
}

export function lessonOpen(lesson, userId) {
  if (lesson.free) {
    return true;
  }
  return hasPaidAccess(userId);
}

export function worksheetOpen(worksheet, userId) {
  if (worksheet.week <= 2) {
    return true;
  }
  return hasPaidAccess(userId);
}

export function currentLesson(userId) {
  const done = doneLessons(userId);
  const open = LESSONS.filter(function (lesson) {
    return lessonOpen(lesson, userId);
  });
  return open.find(function (lesson) {
    return done.indexOf(lesson.id) === -1;
  }) || open[open.length - 1];
}

export function checkinFor(userId, date) {
  return load().checkins.find(function (item) {
    return item.userId === userId && item.date === date;
  }) || null;
}

export function streakOf(userId) {
  const dates = load().checkins.filter(function (item) {
    return item.userId === userId;
  }).map(function (item) {
    return item.date;
  });
  let streak = 0;
  let cursor = new Date();
  for (let index = 0; index < 60; index += 1) {
    const key = iso(cursor);
    if (dates.indexOf(key) === -1) {
      if (index === 0) {
        cursor.setDate(cursor.getDate() - 1);
        continue;
      }
      break;
    }
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function worksheetEntry(userId, worksheetId) {
  const all = load().worksheets[userId] || {};
  return all[worksheetId] || { values: {}, savedAt: "" };
}

export function saveWorksheet(userId, worksheetId, values) {
  update(function (db) {
    if (!db.worksheets[userId]) {
      db.worksheets[userId] = {};
    }
    db.worksheets[userId][worksheetId] = { values: values, savedAt: new Date().toISOString() };
  });
}

export function worksheetCount(userId) {
  const all = load().worksheets[userId] || {};
  return Object.keys(all).filter(function (id) {
    return Object.keys(all[id].values).length > 0;
  }).length;
}

export function assessmentOf(userId) {
  return load().assessments[userId] || null;
}

export function saveAssessment(userId, answers) {
  update(function (db) {
    db.assessments[userId] = { answers: answers, doneAt: new Date().toISOString() };
  });
}

export function addAudit(event) {
  update(function (db) {
    db.audit.unshift(Object.assign({ id: "a" + Date.now(), date: new Date().toISOString() }, event));
  });
}

export function removeClient(userId) {
  update(function (db) {
    db.users = db.users.filter(function (user) {
      return user.id !== userId;
    });
    delete db.subscriptions[userId];
    delete db.lessonsDone[userId];
    delete db.worksheets[userId];
    delete db.assessments[userId];
    db.checkins = db.checkins.filter(function (item) {
      return item.userId !== userId;
    });
    db.habits = db.habits.filter(function (item) {
      return item.userId !== userId;
    });
    db.goals = db.goals.filter(function (item) {
      return item.userId !== userId;
    });
    db.journal = db.journal.filter(function (item) {
      return item.userId !== userId;
    });
    db.workouts = db.workouts.filter(function (item) {
      return item.userId !== userId;
    });
    db.sessions = db.sessions.filter(function (item) {
      return item.userId !== userId;
    });
    db.payments = db.payments.filter(function (item) {
      return item.userId !== userId;
    });
  });
}

export function lastCheckin(userId) {
  const all = load().checkins.filter(function (item) {
    return item.userId === userId;
  });
  all.sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  });
  return all[0] || null;
}

export function lessons() {
  const db = load();
  return LESSONS.map(function (lesson) {
    const edit = db.lessonEdits[lesson.id];
    if (!edit) {
      return lesson;
    }
    return Object.assign({}, lesson, {
      title: { ar: edit.title, en: lesson.title.en },
      summary: { ar: edit.summary, en: lesson.summary.en },
      body: [{ ar: edit.body, en: lesson.body[0].en }]
    });
  });
}
