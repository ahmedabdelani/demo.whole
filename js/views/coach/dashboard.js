import { el, formatDate, pageHead, stat } from "../../ui.js";
import { pick, t } from "../../i18n.js";
import { auditText } from "../../audit.js";
import { clients, findUser, lastCheckin, load, planOf, subscriptionOf } from "../../store.js";
import { PLANS } from "../../data.js";

export function renderCoachDashboard(ctx) {
  const db = load();
  const all = clients();
  const active = all.filter(function (client) {
    return subscriptionOf(client.id).status === "active";
  });
  const month = new Date().toISOString().slice(0, 7);
  const revenue = db.payments
    .filter(function (payment) {
      return payment.status === "paid" && payment.date.slice(0, 7) === month;
    })
    .reduce(function (sum, payment) {
      return sum + payment.amount;
    }, 0);
  const weekSessions = db.sessions.filter(function (session) {
    return session.status === "booked";
  });
  const pending = db.payments.filter(function (payment) {
    return payment.status === "pending";
  });

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.dash"), t("coach.dashSub")),
    el(
      "div",
      { class: "grid-3" },
      stat(t("coach.statClients"), String(all.length)),
      stat(t("coach.statActive"), String(active.length)),
      stat(t("coach.statRevenue"), t("common.egp", { n: String(revenue) })),
      stat(t("coach.statSessions"), String(weekSessions.length))
    ),
    el(
      "div",
      { class: "grid-2" },
      el(
        "article",
        { class: "card" },
        el("div", { class: "card__head" }, el("h3", { class: "card__title" }, t("coach.payments")), el("a", { class: "small", href: "/coach/payments" }, t("common.open"))),
        pending.length
          ? el(
              "ul",
              { class: "list" },
              pending.map(function (payment) {
                const client = findUser(payment.userId);
                const plan = PLANS.find(function (item) {
                  return item.id === payment.plan;
                });
                return el(
                  "li",
                  { class: "list__item" },
                  el("div", { class: "list__main" }, el("p", { class: "list__title" }, client ? client.name : ""), el("p", { class: "list__meta" }, (plan ? pick(plan.name) : "") + " · " + (client ? client.code : ""))),
                  el("span", { class: "badge badge--warn" }, t("coach.pending"))
                );
              })
            )
          : el("p", { class: "muted" }, t("common.none"))
      ),
      el(
        "article",
        { class: "card" },
        el("div", { class: "card__head" }, el("h3", { class: "card__title" }, t("coach.recent"))),
        el(
          "ul",
          { class: "list" },
          db.audit.slice(0, 5).map(function (entry) {
            return el(
              "li",
              { class: "list__item" },
              el("div", { class: "list__main" }, el("p", { class: "list__title" }, auditText(entry)), el("p", { class: "list__meta" }, formatDate(entry.date)))
            );
          })
        )
      )
    ),
    el(
      "article",
      { class: "card" },
      el("div", { class: "card__head" }, el("h3", { class: "card__title" }, t("coach.clients")), el("a", { class: "small", href: "/coach/clients" }, t("common.open"))),
      el(
        "div",
        { class: "table__scroll" },
        el(
          "table",
          { class: "table" },
          el("thead", null, el("tr", null, el("th", null, t("coach.name")), el("th", null, t("coach.plan")), el("th", null, t("coach.status")), el("th", null, t("coach.lastCheckin")))),
          el(
            "tbody",
            null,
            all.slice(0, 4).map(function (client) {
              const sub = subscriptionOf(client.id);
              const checkin = lastCheckin(client.id);
              return el(
                "tr",
                null,
                el("td", null, el("a", { href: "/coach/clients/" + client.id }, client.name)),
                el("td", null, pick(planOf(client.id).name)),
                el("td", null, el("span", { class: "badge " + (sub.status === "active" ? "badge--ok" : "") }, t("status." + sub.status))),
                el("td", null, checkin ? formatDate(checkin.date) : t("common.none"))
              );
            })
          )
        )
      )
    )
  );
}
