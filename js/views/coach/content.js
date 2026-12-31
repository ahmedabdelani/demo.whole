import { el, field, pageHead, toast } from "../../ui.js";
import { pick, t } from "../../i18n.js";
import { render } from "../../router.js";
import { addAudit, lessons, update } from "../../store.js";

function editor(ctx) {
  const lesson = lessons().find(function (item) {
    return item.id === ctx.params.id;
  });
  if (!lesson) {
    return el("div", { class: "empty" }, el("h2", null, t("common.none")), el("a", { class: "btn btn--secondary", href: "/coach/content" }, t("common.back")));
  }
  const titleInput = el("input", { class: "input", type: "text" });
  titleInput.value = lesson.title.ar;
  const summaryInput = el("input", { class: "input", type: "text" });
  summaryInput.value = lesson.summary.ar;
  const bodyInput = el("textarea", { class: "textarea", style: "min-height:180px" });
  bodyInput.value = lesson.body.map(function (paragraph) {
    return paragraph.ar;
  }).join("\n\n");

  function save() {
    if (!titleInput.value.trim()) {
      toast(t("common.required"));
      return;
    }
    update(function (state) {
      state.lessonEdits[lesson.id] = {
        title: titleInput.value.trim(),
        summary: summaryInput.value.trim(),
        body: bodyInput.value.trim()
      };
    });
    addAudit({ type: "lesson.edit", title: titleInput.value.trim() });
    toast(t("common.saved"));
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    el("a", { class: "small", href: "/coach/content" }, "← " + t("coach.content")),
    pageHead(t("common.week", { n: lesson.week }) + " · " + t("coach.content"), pick(lesson.title)),
    el(
      "article",
      { class: "card" },
      field(t("coach.lessonTitle"), titleInput),
      field(t("coach.lessonSummary"), summaryInput),
      field(t("coach.lessonBody"), bodyInput),
      el("button", { class: "btn btn--primary", type: "button", onClick: save }, t("coach.saveLesson"))
    )
  );
}

function listView(ctx) {
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.content"), t("learn.sub")),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("learn.title")),
      el(
        "ul",
        { class: "list" },
        lessons().map(function (lesson) {
          return el(
            "li",
            { class: "list__item" },
            el("div", { class: "list__main" }, el("p", { class: "list__title" }, pick(lesson.title)), el("p", { class: "list__meta" }, t("common.week", { n: lesson.week }) + " · " + t("common.minutes", { n: lesson.minutes }))),
            el("a", { class: "btn btn--secondary btn--sm", href: "/coach/content/" + lesson.id }, t("common.edit"))
          );
        })
      )
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("nav.worksheets")),
      el(
        "ul",
        { class: "list" },
        ctx.worksheets.map(function (worksheet) {
          return el(
            "li",
            { class: "list__item" },
            el("div", { class: "list__main" }, el("p", { class: "list__title" }, pick(worksheet.title)), el("p", { class: "list__meta" }, t("coach.worksheetFields") + ": " + worksheet.fields.length)),
            el("span", { class: "badge" }, t("common.week", { n: worksheet.week }))
          );
        })
      )
    ),
  );
}

export function renderCoachContent(ctx) {
  return ctx.params.id ? editor(ctx) : listView(ctx);
}
