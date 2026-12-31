import { el, formatDate, pageHead, toast } from "../../ui.js";
import { pick, t } from "../../i18n.js";
import { render } from "../../router.js";
import { addAudit, findUser, load, update } from "../../store.js";
import { PLANS } from "../../data.js";

export function renderCoachPayments(ctx) {
  const db = load();

  function activate(payment) {
    update(function (state) {
      const target = state.payments.find(function (item) {
        return item.id === payment.id;
      });
      target.status = "paid";
      const plan = PLANS.find(function (item) {
        return item.id === payment.plan;
      });
      const until = new Date();
      until.setDate(until.getDate() + plan.days);
      state.subscriptions[payment.userId] = { plan: plan.id, status: "active", until: until.toISOString().slice(0, 10) };
    });
    const user = findUser(payment.userId);
    addAudit({ type: "subscription.activate", plan: payment.plan, name: user ? user.name : payment.userId });
    toast(t("common.saved"));
    render();
  }

  const total = db.payments
    .filter(function (payment) {
      return payment.status === "paid";
    })
    .reduce(function (sum, payment) {
      return sum + payment.amount;
    }, 0);

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.payments"), t("pay.sub")),
    el("div", { class: "tile" }, el("p", { class: "tile__label" }, t("coach.statRevenue")), el("p", { class: "tile__value" }, t("common.egp", { n: String(total) }))),
    el(
      "article",
      { class: "card" },
      el(
        "div",
        { class: "table__scroll" },
        el(
          "table",
          { class: "table" },
          el("thead", null, el("tr", null, el("th", null, t("coach.name")), el("th", null, t("coach.plan")), el("th", null, t("common.egp", { n: "" }).replace("{n} ", "")), el("th", null, t("pay.code")), el("th", null, t("coach.status")), el("th", null, ""))),
          el(
            "tbody",
            null,
            db.payments.map(function (payment) {
              const user = findUser(payment.userId);
              const plan = PLANS.find(function (item) {
                return item.id === payment.plan;
              });
              return el(
                "tr",
                null,
                el("td", null, user ? user.name : "", el("p", { class: "list__meta" }, formatDate(payment.date))),
                el("td", null, plan ? pick(plan.name) : ""),
                el("td", null, String(payment.amount)),
                el("td", { class: "small" }, user ? user.code : ""),
                el("td", null, el("span", { class: "badge " + (payment.status === "paid" ? "badge--ok" : "badge--warn") }, t("status." + payment.status))),
                el(
                  "td",
                  null,
                  payment.status === "pending" ? el("button", { class: "btn btn--primary btn--sm", type: "button", onClick: function () { activate(payment); } }, t("coach.activate")) : null
                )
              );
            })
          )
        )
      ),
      el("p", { class: "hint table__hint" }, t("coach.scrollHint"))
    )
  );
}
