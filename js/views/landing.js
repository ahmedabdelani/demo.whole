import { el } from "../ui.js";
import { pick, t } from "../i18n.js";
import { DIMENSIONS, LESSONS, PLANS } from "../data.js";
import { siteHeader } from "./shell.js";

function panel() {
  const items = ["landing.p1", "landing.p2", "landing.p3", "landing.p4"];
  return el(
    "div",
    { class: "panel" },
    el("p", { class: "kicker" }, t("landing.panelTitle")),
    items.map(function (key, index) {
      return el(
        "div",
        { class: "panel__item" },
        el("span", { class: "panel__num" }, "0" + (index + 1)),
        el("p", null, t(key))
      );
    })
  );
}

function dimensions() {
  return el(
    "section",
    { class: "section", id: "dimensions" },
    el(
      "div",
      { class: "container" },
      el("h2", null, t("landing.dimsTitle")),
      el("p", { class: "section__lead" }, t("landing.dimsLead")),
      el(
        "div",
        { class: "dims" },
        DIMENSIONS.map(function (dimension) {
          return el(
            "article",
            { class: "dim" },
            el("h4", null, pick(dimension)),
            el("p", { class: "small muted" }, pick(dimension.note))
          );
        })
      )
    )
  );
}

function programme() {
  return el(
    "section",
    { class: "section", id: "programme" },
    el(
      "div",
      { class: "container" },
      el("h2", null, t("landing.progTitle")),
      el("p", { class: "section__lead" }, t("landing.progLead")),
      el(
        "div",
        { class: "weeks" },
        LESSONS.map(function (lesson) {
          return el(
            "div",
            { class: "week-row" },
            el("span", { class: "week-row__n" }, t("common.week", { n: lesson.week })),
            el("span", { class: "strong" }, pick(lesson.title)),
            lesson.free ? el("span", { class: "badge badge--ok" }, t("landing.freeTag")) : el("span", { class: "badge" }, t("common.minutes", { n: lesson.minutes }))
          );
        })
      )
    )
  );
}

function plans() {
  return el(
    "section",
    { class: "section", id: "plans" },
    el(
      "div",
      { class: "container" },
      el("h2", null, t("landing.plansTitle")),
      el("p", { class: "section__lead" }, t("landing.plansLead")),
      el(
        "div",
        { class: "plans" },
        PLANS.map(function (plan) {
          return el(
            "article",
            { class: "plan" + (plan.id === "plus" ? " plan--featured" : "") },
            el("p", { class: "kicker" }, pick(plan.name)),
            el(
              "div",
              { class: "plan__price" },
              el("span", { class: "plan__amount" }, plan.price === 0 ? t("landing.freeTag") : String(plan.price)),
              plan.price === 0 ? null : el("span", { class: "muted" }, t("common.egp", { n: "" }).replace("  ", " ") + " / " + plan.days + " " + t("common.day"))
            ),
            el("p", { class: "small" }, pick(plan.line)),
            el(
              "ul",
              { class: "plan__list" },
              plan.items.map(function (item) {
                return el("li", { class: "small" }, pick(item));
              })
            ),
            el("a", { class: "btn btn--primary btn--block", href: "/signup", style: "margin-top:16px" }, t("landing.start"))
          );
        })
      )
    )
  );
}

export function renderLanding(ctx) {
  return el(
    "div",
    null,
    siteHeader(ctx.user),
    el(
      "main",
      null,
      el(
        "section",
        { class: "hero" },
        el(
          "div",
          { class: "container hero__grid" },
          el(
            "div",
            null,
            el("p", { class: "hero__kicker" }, t("landing.kicker")),
            el("h1", null, t("landing.title")),
            el("p", { class: "hero__lead" }, t("landing.lead")),
            el(
              "div",
              { class: "hero__actions" },
              el("a", { class: "btn btn--primary", href: ctx.user ? "/app" : "/signup" }, ctx.user ? t("landing.open") : t("landing.start")),
              ctx.user ? null : el("a", { class: "btn btn--secondary", href: "/signin" }, t("landing.signin"))
            )
          ),
          panel()
        )
      ),
      dimensions(),
      programme(),
      plans()
    ),
    el(
      "footer",
      { class: "site-foot" },
      el(
        "div",
        { class: "container row row--between" },
        el("span", null, t("app.name") + " · " + t("app.tagline")),
        el(
          "span",
          { class: "row" },
          el("a", { class: "small", href: "/terms" }, t("legal.termsTitle")),
          el("a", { class: "small", href: "/privacy" }, t("legal.privacyTitle")),
          el("a", { class: "small", href: "/help" }, t("legal.helpTitle"))
        )
      )
    )
  );
}
