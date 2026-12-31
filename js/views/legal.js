import { el } from "../ui.js";
import { t } from "../i18n.js";
import { siteHeader } from "./shell.js";

export function renderLegal(ctx, page) {
  const titles = { terms: "legal.termsTitle", privacy: "legal.privacyTitle", help: "legal.helpTitle" };
  const bodies = { terms: "legal.termsBody", privacy: "legal.privacyBody", help: "legal.helpBody" };
  return el(
    "div",
    null,
    siteHeader(ctx.user),
    el(
      "main",
      { class: "container page" },
      el(
        "article",
        { class: "card" },
        el("h1", null, t(titles[page])),
        el("p", null, t(bodies[page])),
        el("a", { class: "btn btn--secondary", href: "/" }, t("legal.back"))
      )
    )
  );
}
