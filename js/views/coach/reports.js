import { el, num, pageHead } from "../../ui.js";
import { t } from "../../i18n.js";
import { clients, doneLessons, worksheetCount } from "../../store.js";

function row(client) {
  const done = doneLessons(client.id).length;
  const percent = Math.round((done / 8) * 100);
  return el(
    "div",
    { class: "score" },
    el("span", { class: "score__name" }, client.name),
    el("span", { class: "score__bar" }, el("span", { class: "score__fill", style: "width:" + percent + "%" })),
    el("span", { class: "small muted nowrap" }, num(done + " / 8"), " · " + t("nav.worksheets") + " ", num(worksheetCount(client.id)))
  );
}

export function renderCoachReports(ctx) {
  const all = clients();
  const total = all.reduce(function (sum, client) {
    return sum + doneLessons(client.id).length;
  }, 0);
  const average = all.length ? (total / all.length).toFixed(1) : "0";
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.reportTitle"), t("coach.reportSub")),
    el("div", { class: "tile" }, el("p", { class: "tile__label" }, t("coach.lessonsDone")), el("p", { class: "tile__value" }, average + " / 8")),
    el("article", { class: "card" }, all.map(row))
  );
}
