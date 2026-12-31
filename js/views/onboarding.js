import { el, field } from "../ui.js";
import { dayCount, t } from "../i18n.js";
import { navigate, render } from "../router.js";
import { update } from "../store.js";

let step = 1;
let draft = null;

function draftFor(user) {
  if (!draft || draft.userId !== user.id) {
    draft = {
      userId: user.id,
      goal: user.goal || "",
      days: user.days || 3,
      time: user.time || "evening"
    };
  }
  return draft;
}

export function renderOnboarding(ctx) {
  const current = draftFor(ctx.user);

  function finish() {
    update(function (db) {
      const user = db.users.find(function (item) {
        return item.id === ctx.user.id;
      });
      user.goal = current.goal.trim() || "أثبت على الروتين.";
      user.days = current.days;
      user.time = current.time;
    });
    step = 1;
    draft = null;
    navigate("/app");
  }

  function next() {
    if (step < 3) {
      step += 1;
      render();
      return;
    }
    finish();
  }

  function body() {
    if (step === 1) {
      const area = el("textarea", { class: "textarea", placeholder: t("onboarding.s1ph") });
      area.value = current.goal;
      area.addEventListener("input", function () {
        current.goal = area.value;
      });
      return field(t("onboarding.s1title"), area);
    }
    if (step === 2) {
      const select = el(
        "select",
        { class: "select" },
        [2, 3, 4, 5].map(function (value) {
          return el("option", { value: String(value), selected: current.days === value }, dayCount(value));
        })
      );
      select.addEventListener("change", function () {
        current.days = Number(select.value);
      });
      return el("div", null, field(t("onboarding.s2title"), select), el("p", { class: "hint" }, t("onboarding.s2help")));
    }
    const times = ["morning", "afternoon", "evening"];
    return el(
      "div",
      null,
      el("p", { class: "field__label" }, t("onboarding.s3title")),
      el(
        "div",
        { class: "row" },
        times.map(function (key) {
          return el(
            "button",
            {
              class: "chip",
              type: "button",
              "aria-pressed": String(current.time === key),
              onClick: function () {
                current.time = key;
                render();
              }
            },
            t("onboarding." + key)
          );
        })
      )
    );
  }

  return el(
    "div",
    { class: "auth" },
    el(
      "div",
      { class: "auth__box" },
      el("p", { class: "kicker" }, t("onboarding.step", { n: step })),
      el("div", { class: "steps" }, [1, 2, 3].map(function (index) {
        return el("span", { class: "steps__dot" + (index <= step ? " is-on" : "") });
      })),
      body(),
      el(
        "div",
        { class: "row", style: "margin-top:24px" },
        step > 1 ? el("button", { class: "btn btn--secondary", type: "button", onClick: function () { step -= 1; render(); } }, t("common.back")) : null,
        el(
          "button",
          { class: "btn btn--primary", type: "button", onClick: next },
          step === 3 ? t("onboarding.finish") : t("common.next")
        ),
        el("button", { class: "btn btn--ghost", type: "button", onClick: finish }, t("common.skip"))
      )
    )
  );
}
