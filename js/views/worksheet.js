import { el, field, toast } from "../ui.js";
import { pick, t } from "../i18n.js";
import { render } from "../router.js";
import { saveWorksheet, worksheetEntry, worksheetOpen } from "../store.js";

export function renderWorksheet(ctx) {
  const user = ctx.user;
  const worksheet = ctx.worksheets.find(function (item) {
    return item.id === ctx.params.id;
  });
  if (!worksheet) {
    return el("div", { class: "empty" }, el("h2", null, t("common.none")), el("a", { class: "btn btn--secondary", href: "/app/worksheets" }, t("worksheet.back")));
  }
  if (!worksheetOpen(worksheet, user.id)) {
    return el(
      "div",
      { class: "card" },
      el("h1", null, t("worksheet.lockedTitle")),
      el("p", null, t("worksheet.lockedBody")),
      el("div", { class: "row", style: "margin-top:16px" }, el("a", { class: "btn btn--primary", href: "/app/pay" }, t("nav.pay")), el("a", { class: "btn btn--secondary", href: "/app/worksheets" }, t("worksheet.back")))
    );
  }

  const entry = worksheetEntry(user.id, worksheet.id);
  const draft = Object.assign({}, entry.values);

  function save() {
    saveWorksheet(user.id, worksheet.id, draft);
    toast(t("worksheet.saved"));
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    el("a", { class: "small", href: "/app/worksheets" }, "← " + t("worksheet.back")),
    el(
      "header",
      null,
      el("p", { class: "kicker" }, t("common.week", { n: worksheet.week })),
      el("h1", null, pick(worksheet.title)),
      el("p", { class: "muted" }, pick(worksheet.intro))
    ),
    el(
      "article",
      { class: "card" },
      worksheet.fields.map(function (item) {
        const control =
          item.type === "textarea"
            ? el("textarea", { class: "textarea", onInput: function (event) { draft[item.id] = event.target.value; } })
            : el("input", { class: "input", type: "text", onInput: function (event) { draft[item.id] = event.target.value; } });
        control.value = draft[item.id] || "";
        return field(pick(item.label), control);
      }),
      el("button", { class: "btn btn--primary", type: "button", onClick: save }, t("worksheet.save"))
    )
  );
}
