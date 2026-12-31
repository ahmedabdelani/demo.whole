import { el, formatDate, pageHead } from "../ui.js";
import { pick, t } from "../i18n.js";
import { worksheetEntry, worksheetOpen } from "../store.js";

export function renderWorksheets(ctx) {
  const user = ctx.user;
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("worksheets.title"), t("worksheets.sub")),
    el(
      "div",
      { class: "stack" },
      ctx.worksheets.map(function (worksheet) {
        const entry = worksheetEntry(user.id, worksheet.id);
        const isOpen = worksheetOpen(worksheet, user.id);
        return el(
          "article",
          { class: "card" },
          el(
            "div",
            { class: "row row--between" },
            el("p", { class: "kicker", style: "margin:0" }, t("common.week", { n: worksheet.week })),
            isOpen ? el("span", { class: "badge badge--ok" }, t("journey.open")) : el("span", { class: "badge" }, t("worksheets.locked"))
          ),
          el("h3", { style: "margin-top:8px" }, pick(worksheet.title)),
          el("p", { class: "small muted" }, pick(worksheet.intro)),
          el(
            "div",
            { class: "row", style: "margin-top:12px" },
            el("a", { class: "btn " + (isOpen ? "btn--primary" : "btn--secondary") + " btn--sm", href: "/app/worksheets/" + worksheet.id }, isOpen ? t("worksheets.open") : t("worksheets.locked")),
            entry.savedAt ? el("span", { class: "small muted" }, t("worksheets.saved", { date: formatDate(entry.savedAt) })) : null
          )
        );
      })
    )
  );
}
