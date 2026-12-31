import { el, formatDate, pageHead, toast } from "../ui.js";
import { pick, t } from "../i18n.js";
import { render } from "../router.js";
import { load, planOf, subscriptionOf, update } from "../store.js";
import { PLANS } from "../data.js";

export function renderPay(ctx) {
  const user = ctx.user;
  const sub = subscriptionOf(user.id);
  const current = planOf(user.id);
  const db = load();
  const pending = db.payments.find(function (payment) {
    return payment.userId === user.id && payment.status === "pending";
  });
  const whatsapp = "https://wa.me/" + String(db.settings.whatsapp).replace(/[^0-9]/g, "") + "?text=" + encodeURIComponent(t("pay.code") + ": " + user.code);

  function request(plan) {
    update(function (state) {
      state.payments.unshift({
        id: "p" + Date.now(),
        userId: user.id,
        plan: plan.id,
        amount: plan.price,
        date: new Date().toISOString().slice(0, 10),
        status: "pending",
        code: user.code
      });
      state.notifications.unshift({
        id: "n" + Date.now(),
        title: "طلب تفعيل جديد",
        body: user.name + " طلب تفعيل باقة " + pick(plan.name),
        date: new Date().toISOString().slice(0, 10),
        audience: "coach"
      });
    });
    toast(t("pay.requested"));
    render();
  }

  function copyCode() {
    navigator.clipboard.writeText(user.code).then(function () {
      toast(t("pay.copied"));
    });
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("pay.title"), t("pay.sub")),
    el(
      "article",
      { class: "card" },
      el("p", { class: "kicker" }, t("pay.current")),
      el("h2", null, pick(current.name)),
      el("p", { class: "muted" }, sub.status === "active" ? t("pay.active", { date: formatDate(sub.until) }) : t("pay.freeNote")),
      el("hr", { class: "divider" }),
      el("p", { class: "kicker" }, t("pay.code")),
      el(
        "div",
        { class: "row" },
        el("span", { class: "strong", style: "font-size:20px;letter-spacing:0.06em" }, user.code),
        el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: copyCode }, t("common.copy")),
        el("a", { class: "btn btn--ghost btn--sm", href: whatsapp, target: "_blank" }, t("pay.whatsapp"))
      ),
      el("p", { class: "hint" }, t("pay.codeNote"))
    ),
    pending ? el("div", { class: "notice" }, t("pay.requested")) : null,
    el("h3", null, t("pay.choose")),
    el(
      "div",
      { class: "plans" },
      PLANS.map(function (plan) {
        const active = plan.id === sub.plan && sub.status === "active";
        return el(
          "article",
          { class: "plan" + (plan.id === "plus" ? " plan--featured" : "") },
          el("p", { class: "kicker" }, pick(plan.name)),
          el("div", { class: "plan__price" }, el("span", { class: "plan__amount" }, plan.price === 0 ? t("landing.freeTag") : String(plan.price)), plan.price === 0 ? null : el("span", { class: "muted" }, t("common.egp", { n: "" }).replace("{n} ", "") + " / " + plan.days + " " + t("common.day"))),
          el("p", { class: "small" }, pick(plan.line)),
          el(
            "ul",
            { class: "plan__list" },
            plan.items.map(function (item) {
              return el("li", { class: "small" }, pick(item));
            })
          ),
          plan.price === 0
            ? null
            : el(
                "button",
                { class: "btn " + (active ? "btn--secondary" : "btn--primary") + " btn--block", type: "button", disabled: active, style: "margin-top:16px", onClick: function () { request(plan); } },
                active ? t("pay.active", { date: formatDate(sub.until) }) : t("pay.request")
              )
        );
      })
    )
  );
}
