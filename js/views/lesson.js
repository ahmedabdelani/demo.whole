import { el, toast } from "../ui.js";
import { pick, t } from "../i18n.js";
import { render } from "../router.js";
import { doneLessons, lessonOpen, update } from "../store.js";

function markDone(user, lesson) {
  update(function (db) {
    if (!db.lessonsDone[user.id]) {
      db.lessonsDone[user.id] = [];
    }
    if (db.lessonsDone[user.id].indexOf(lesson.id) === -1) {
      db.lessonsDone[user.id].push(lesson.id);
    }
  });
  toast(t("lesson.marked"));
  render();
}

export function renderLesson(ctx) {
  const user = ctx.user;
  const lesson = ctx.lessons.find(function (item) {
    return item.id === ctx.params.id;
  });
  if (!lesson) {
    return el("div", { class: "empty" }, el("h2", null, t("common.none")), el("a", { class: "btn btn--secondary", href: "/app/learn" }, t("lesson.back")));
  }
  if (!lessonOpen(lesson, user.id)) {
    return el(
      "div",
      { class: "card" },
      el("h1", null, t("lesson.lockedTitle")),
      el("p", null, t("lesson.lockedBody")),
      el("div", { class: "row", style: "margin-top:16px" }, el("a", { class: "btn btn--primary", href: "/app/pay" }, t("nav.pay")), el("a", { class: "btn btn--secondary", href: "/app/learn" }, t("lesson.back")))
    );
  }
  const isDone = doneLessons(user.id).indexOf(lesson.id) !== -1;
  const next = ctx.lessons.find(function (item) {
    return item.week === lesson.week + 1;
  });
  return el(
    "div",
    { class: "stack stack--lg" },
    el("a", { class: "small", href: "/app/learn" }, "← " + t("lesson.back")),
    el(
      "header",
      null,
      el("p", { class: "kicker" }, t("common.week", { n: lesson.week }) + " · " + t("common.minutes", { n: lesson.minutes })),
      el("h1", null, pick(lesson.title)),
      el("p", { class: "muted" }, pick(lesson.summary))
    ),
    el("div", { class: "video" }, el("div", null, el("p", { class: "strong" }, t("lesson.video")), el("p", { class: "small" }, t("lesson.videoNote")))),
    el(
      "div",
      { class: "lesson-body" },
      lesson.body.map(function (paragraph) {
        return el("p", null, pick(paragraph));
      }),
      el("h3", null, t("lesson.task")),
      el(
        "ul",
        null,
        lesson.points.map(function (point) {
          return el("li", null, pick(point));
        })
      ),
      el("div", { class: "card card--flat" }, el("p", { class: "strong", style: "margin:0" }, pick(lesson.task)))
    ),
    el(
      "div",
      { class: "row" },
      isDone
        ? el("span", { class: "badge badge--ok" }, t("lesson.marked"))
        : el("button", { class: "btn btn--primary", type: "button", onClick: function () { markDone(user, lesson); } }, t("lesson.markDone")),
      next ? el("a", { class: "btn btn--secondary", href: "/app/learn/" + next.id }, t("lesson.next")) : null
    )
  );
}
