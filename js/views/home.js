import { el, formatDate, icon, num, pageHead, stat, todayISO } from "../ui.js";
import { pick, t } from "../i18n.js";
import { checkinFor, currentLesson, doneLessons, hasPaidAccess, planOf, streakOf, subscriptionOf, worksheetCount } from "../store.js";

function nextLessonCard(user) {
  const lesson = currentLesson(user.id);
  if (!lesson) {
    return null;
  }
  return el(
    "article",
    { class: "card" },
    el("p", { class: "kicker" }, t("common.week", { n: lesson.week }) + " · " + t("common.minutes", { n: lesson.minutes })),
    el("h3", null, pick(lesson.title)),
    el("p", null, pick(lesson.summary)),
    el(
      "div",
      { class: "row", style: "margin-top:16px" },
      el("a", { class: "btn btn--primary", href: "/app/learn/" + lesson.id }, t("home.open")),
      el("a", { class: "btn btn--ghost", href: "/app/journey" }, t("home.m_journey"))
    )
  );
}

function checkinCard(user) {
  const today = checkinFor(user.id, todayISO());
  return el(
    "article",
    { class: "card" },
    el(
      "div",
      { class: "card__head" },
      el("h3", { class: "card__title" }, t("home.checkin")),
      today ? el("span", { class: "badge badge--ok" }, t("home.checkinDone")) : el("span", { class: "badge" }, t("common.none"))
    ),
    el("p", { class: "small muted" }, today ? t("tools.note") + ": " + (today.note || t("common.none")) : t("tools.sub")),
    el("a", { class: "btn btn--secondary btn--sm", href: "/app/tools", style: "margin-top:12px" }, today ? t("home.checkinEdit") : t("home.checkin"))
  );
}

function moduleCard(title, sub, href, iconName) {
  return el(
    "a",
    { class: "card card--flat", href: href },
    el("div", { class: "row row--between" }, el("h4", { style: "margin:0" }, title), icon(iconName)),
    el("p", { class: "small muted", style: "margin-top:6px" }, sub)
  );
}

export function renderHome(ctx) {
  const user = ctx.user;
  const plan = planOf(user.id);
  const done = doneLessons(user.id).length;
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("home.greeting", { name: user.name }), pick(plan.name) + " · " + (hasPaidAccess(user.id) ? t("pay.active", { date: formatDate(subscriptionOf(user.id).until) }) : t("pay.freeNote"))),
    el(
      "div",
      { class: "grid-3" },
      stat(t("home.streak"), streakOf(user.id)),
      stat(t("nav.learn"), num(done + " / 8")),
      stat(t("nav.worksheets"), num(worksheetCount(user.id) + " / 6"))
    ),
    nextLessonCard(user),
    checkinCard(user),
    el("h3", null, t("home.modules")),
    el(
      "div",
      { class: "grid-2" },
      moduleCard(t("home.m_journey"), t("home.m_journeySub"), "/app/journey", "grid"),
      moduleCard(t("home.m_worksheets"), t("home.m_worksheetsSub"), "/app/worksheets", "book"),
      moduleCard(t("home.m_train"), t("home.m_trainSub"), "/app/train", "dumbbell"),
      moduleCard(t("home.m_tools"), t("home.m_toolsSub"), "/app/tools", "tools"),
      moduleCard(t("home.m_assessment"), t("home.m_assessmentSub"), "/app/progress", "chart"),
      moduleCard(t("home.m_coaching"), t("home.m_coachingSub"), "/app/coaching", "calendar"),
      moduleCard(t("home.m_pay"), t("home.m_paySub"), "/app/pay", "card"),
      moduleCard(t("nav.notifications"), t("home.m_notificationsSub"), "/app/notifications", "check"),
      moduleCard(t("nav.profile"), t("profile.account"), "/app/profile", "user")
    )
  );
}
