import { el, pageHead } from "../ui.js";
import { pick, t } from "../i18n.js";
import { doneLessons, lessonOpen } from "../store.js";

function statusOf(lesson, userId) {
  if (doneLessons(userId).indexOf(lesson.id) !== -1) {
    return { key: "journey.done", className: "badge badge--ok" };
  }
  if (!lessonOpen(lesson, userId)) {
    return { key: "journey.locked", className: "badge" };
  }
  return { key: "journey.open", className: "badge badge--accent" };
}

export function renderJourney(ctx) {
  const user = ctx.user;
  const done = doneLessons(user.id);
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("journey.title"), t("journey.sub")),
    el(
      "div",
      { class: "weeks" },
      ctx.lessons.map(function (lesson) {
        const status = statusOf(lesson, user.id);
        const isCurrent = done.indexOf(lesson.id) === -1 && lessonOpen(lesson, user.id);
        return el(
          "div",
          { class: "week-row" },
          el("span", { class: "week-row__n" }, t("common.week", { n: lesson.week })),
          el(
            "div",
            null,
            el("span", { class: "strong" }, pick(lesson.title)),
            isCurrent ? el("span", { class: "badge badge--accent", style: "margin-inline-start:8px" }, t("journey.current")) : null
          ),
          lessonOpen(lesson, user.id)
            ? el("a", { class: status.className, href: "/app/learn/" + lesson.id }, t(status.key))
            : el("span", { class: status.className }, t(status.key))
        );
      })
    )
  );
}
