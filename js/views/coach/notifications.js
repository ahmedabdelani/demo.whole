import { el, field, formatDate, pageHead, toast } from "../../ui.js";
import { t } from "../../i18n.js";
import { render } from "../../router.js";
import { addAudit, clients, load, update } from "../../store.js";

export function renderCoachNotifications(ctx) {
  const db = load();
  const titleInput = el("input", { class: "input", type: "text", placeholder: t("coach.notifTitle") });
  const bodyInput = el("textarea", { class: "textarea", placeholder: t("coach.notifBody") });
  const audience = el(
    "select",
    { class: "select" },
    el("option", { value: "all" }, t("notif.all")),
    el("option", { value: "paid" }, t("notif.paid"))
  );

  function send() {
    if (!titleInput.value.trim() || !bodyInput.value.trim()) {
      toast(t("common.required"));
      return;
    }
    update(function (state) {
      state.notifications.unshift({
        id: "n" + Date.now(),
        title: titleInput.value.trim(),
        body: bodyInput.value.trim(),
        date: new Date().toISOString().slice(0, 10),
        audience: audience.value
      });
    });
    addAudit({ type: "notification.send", title: titleInput.value.trim() });
    toast(t("coach.sent"));
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.notifications"), clients().length + " " + t("coach.statClients")),
    el(
      "article",
      { class: "card" },
      field(t("coach.notifTitle"), titleInput),
      field(t("coach.notifBody"), bodyInput),
      field(t("coach.notifAudience"), audience),
      el("button", { class: "btn btn--primary", type: "button", onClick: send }, t("coach.sendNotif"))
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("coach.recent")),
      el(
        "ul",
        { class: "list" },
        db.notifications.map(function (item) {
          return el(
            "li",
            { class: "list__item" },
            el("div", { class: "list__main" }, el("p", { class: "list__title" }, item.title), el("p", { class: "list__meta" }, item.body)),
            el("div", { class: "row" }, el("span", { class: "badge" }, t("notif." + item.audience)), el("span", { class: "badge" }, formatDate(item.date)))
          );
        })
      )
    )
  );
}
