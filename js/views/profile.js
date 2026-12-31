import { el, field, pageHead, toast } from "../ui.js";
import { getLang, pick, setLang, t } from "../i18n.js";
import { navigate, render } from "../router.js";
import { planOf, reset, subscriptionOf } from "../store.js";
import { changePassword, signOut } from "../auth.js";

export function renderProfile(ctx) {
  const user = ctx.user;
  const plan = planOf(user.id);
  const sub = subscriptionOf(user.id);
  const theme = document.documentElement.getAttribute("data-theme");
  const currentInput = el("input", { class: "input", type: "password", autocomplete: "off" });
  const nextInput = el("input", { class: "input", type: "password", autocomplete: "off" });

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("whole.theme", next);
    render();
  }

  function change() {
    if (nextInput.value.length < 6) {
      toast(t("auth.errPassword"));
      return;
    }
    if (!changePassword(user.id, currentInput.value, nextInput.value)) {
      toast(t("profile.wrongPassword"));
      return;
    }
    toast(t("profile.passwordChanged"));
    render();
  }

  function resetData() {
    if (!window.confirm(t("profile.resetNote"))) {
      return;
    }
    reset();
    toast(t("profile.resetDone"));
    navigate("/");
  }

  function leave() {
    signOut();
    navigate("/");
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("profile.title"), user.email),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("profile.account")),
      el(
        "ul",
        { class: "list" },
        el("li", { class: "list__item" }, el("span", null, t("auth.name")), el("span", { class: "strong" }, user.name)),
        el("li", { class: "list__item" }, el("span", null, t("auth.email")), el("span", { class: "strong" }, user.email)),
        el("li", { class: "list__item" }, el("span", null, t("profile.plan")), el("span", { class: "strong" }, pick(plan.name))),
        el("li", { class: "list__item" }, el("span", null, t("pay.code")), el("span", { class: "strong" }, user.code)),
        el("li", { class: "list__item" }, el("span", null, t("coach.status")), el("span", { class: "badge " + (sub.status === "active" ? "badge--ok" : "") }, t("status." + sub.status)))
      )
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("profile.password")),
      field(t("profile.currentPassword"), currentInput),
      field(t("profile.newPassword"), nextInput),
      el("button", { class: "btn btn--primary", type: "button", onClick: change }, t("profile.changePassword"))
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("profile.prefs")),
      el(
        "div",
        { class: "row row--between", style: "padding-block:8px" },
        el("span", null, t("profile.dark")),
        el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: toggleTheme }, theme === "dark" ? t("common.done") : t("common.add"))
      ),
      el(
        "div",
        { class: "row row--between", style: "padding-block:8px" },
        el("span", null, t("common.lang")),
        el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: function () { setLang(getLang() === "ar" ? "en" : "ar"); render(); } }, getLang() === "ar" ? "English" : "العربية")
      )
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("profile.data")),
      el("p", { class: "small muted" }, t("profile.resetNote")),
      el("button", { class: "btn btn--danger", type: "button", onClick: resetData }, t("profile.reset")),
      el("hr", { class: "divider" }),
      el("button", { class: "btn btn--secondary", type: "button", onClick: leave }, t("profile.signout"))
    )
  );
}
