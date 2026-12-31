import { el, field } from "../ui.js";
import { t } from "../i18n.js";
import { navigate } from "../router.js";
import { signIn, signUp } from "../auth.js";

function input(name, type, value) {
  return el("input", { class: "input", type: type, name: name, value: value || "", autocomplete: "off" });
}

function errorLine(key) {
  return el("p", { class: "err" }, t(key));
}

export function renderAuth(ctx, mode) {
  const isSignup = mode === "signup";
  const form = el(
    "form",
    { class: "stack" },
    isSignup ? field(t("auth.name"), input("name", "text")) : null,
    field(t("auth.email"), input("email", "email")),
    field(t("auth.password"), input("password", "password")),
    el("div", { class: "error-slot" })
  );

  function submit(event) {
    event.preventDefault();
    const slot = form.querySelector(".error-slot");
    slot.replaceChildren();
    const data = new FormData(form);
    const message = isSignup
      ? signUp(data.get("name"), data.get("email"), data.get("password"))
      : signIn(data.get("email"), data.get("password"));
    if (message) {
      slot.replaceChildren(errorLine(message));
      return;
    }
    navigate(isSignup ? "/onboarding" : "/app");
  }

  form.addEventListener("submit", submit);

  return el(
    "div",
    { class: "auth" },
    el(
      "div",
      { class: "auth__box" },
      el("h1", null, isSignup ? t("auth.signupTitle") : t("auth.signinTitle")),
      el("p", { class: "muted" }, isSignup ? t("auth.signupSub") : t("auth.signinSub")),
      form,
      el(
        "button",
        { class: "btn btn--primary btn--block", type: "button", onClick: submit },
        isSignup ? t("auth.submitSignup") : t("auth.submitSignin")
      ),
      el("p", { class: "small", style: "margin-top:16px" }, el("a", { href: isSignup ? "/signin" : "/signup" }, isSignup ? t("auth.toSignin") : t("auth.toSignup")))
    )
  );
}
