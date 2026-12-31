import { el, field, pageHead, toast } from "../../ui.js";
import { t } from "../../i18n.js";
import { render } from "../../router.js";
import { addAudit, load, update } from "../../store.js";

export function renderCoachSettings(ctx) {
  const db = load();
  const nameInput = el("input", { class: "input", type: "text" });
  nameInput.value = ctx.user.name;
  const phoneInput = el("input", { class: "input", type: "tel" });
  phoneInput.value = db.settings.whatsapp;

  function save() {
    if (!nameInput.value.trim()) {
      toast(t("common.required"));
      return;
    }
    update(function (state) {
      state.settings.whatsapp = phoneInput.value.trim();
      const coach = state.users.find(function (user) {
        return user.id === ctx.user.id;
      });
      coach.name = nameInput.value.trim();
    });
    addAudit({ type: "coach.settings" });
    toast(t("common.saved"));
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.settings"), t("coach.settingsSub")),
    el(
      "article",
      { class: "card" },
      field(t("coach.name"), nameInput),
      field(t("coach.whatsapp"), phoneInput),
      field(t("coach.email"), el("input", { class: "input", type: "email", value: ctx.user.email, disabled: true })),
      el("button", { class: "btn btn--primary", type: "button", onClick: save }, t("coach.saveSettings"))
    )
  );
}
