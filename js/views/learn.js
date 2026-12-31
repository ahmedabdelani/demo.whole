import { el, pageHead } from "../ui.js";
import { pick, t } from "../i18n.js";
import { doneLessons, lessonOpen } from "../store.js";

export function renderLearn(ctx) {
  const user = ctx.user;
  const done = doneLessons(user.id);
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("learn.title"), t("learn.sub")),
    el(
      "div",
      { class: "stack" },
      ctx.lessons.map(function (lesson) {
        const isDone = done.indexOf(lesson.id) !== -1;
        const isOpen = lessonOpen(lesson, user.id);
        return el(
          "article",
          { class: "card" },
          el(
            "div",
            { class: "row row--between" },
            el("p", { class: "kicker", style: "margin:0" }, t("common.week", { n: lesson.week })),
            el(
              "div",
              { class: "row" },
              lesson.free ? el("span", { class: "badge badge--ok" }, t("learn.free")) : null,
              isDone ? el("span", { class: "badge badge--accent" }, t("learn.done")) : null,
              !isOpen ? el("span", { class: "badge" }, t("learn.locked")) : null
            )
          ),
          el("h3", { style: "margin-top:8px" }, pick(lesson.title)),
          el("p", { class: "small muted" }, pick(lesson.summary)),
          el(
            "a",
            { class: "btn " + (isOpen ? "btn--primary" : "btn--secondary") + " btn--sm", href: "/app/learn/" + lesson.id, style: "margin-top:12px" },
            isOpen ? t("common.open") : t("lesson.lockedTitle")
          )
        );
      })
    )
  );
}
