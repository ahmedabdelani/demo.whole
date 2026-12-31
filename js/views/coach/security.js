import { el, field, formatDate, pageHead, toast } from "../../ui.js";
import { t } from "../../i18n.js";
import { render } from "../../router.js";
import { auditText } from "../../audit.js";
import { addAudit, load } from "../../store.js";
import { changePassword } from "../../auth.js";

export function renderCoachSecurity(ctx) {
  const db = load();
  const currentInput = el("input", { class: "input", type: "password", autocomplete: "off" });
  const nextInput = el("input", { class: "input", type: "password", autocomplete: "off" });

  function change() {
    if (nextInput.value.length < 6) {
      toast(t("auth.errPassword"));
      return;
    }
    if (!changePassword(ctx.user.id, currentInput.value, nextInput.value)) {
      toast(t("coach.wrongPassword"));
      return;
    }
    addAudit({ type: "coach.password" });
    toast(t("coach.passwordChanged"));
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.security"), t("coach.securitySub")),
    el(
      "article",
      { class: "card" },
      field(t("coach.currentPassword"), currentInput),
      field(t("coach.newPassword"), nextInput),
      el("button", { class: "btn btn--primary", type: "button", onClick: change }, t("coach.changePassword"))
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("coach.audit")),
      el(
        "ul",
        { class: "list" },
        db.audit.map(function (entry) {
          return el(
            "li",
            { class: "list__item" },
            el("div", { class: "list__main" }, el("p", { class: "list__title" }, auditText(entry)), el("p", { class: "list__meta" }, formatDate(entry.date)))
          );
        })
      )
    )
  );
}
