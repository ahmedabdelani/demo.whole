import { el, formatDate, icon } from "../ui.js";
import { getLang, pick, setLang, t } from "../i18n.js";
import { navigate, render } from "../router.js";
import { planOf, subscriptionOf } from "../store.js";
import { signOut } from "../auth.js";

export function brand(href) {
  return el(
    "a",
    { class: "brand", href: href || "/" },
    el("img", { class: "brand__mark", src: "assets/icons/mark.svg", alt: "" }),
    el("span", null, t("app.name"))
  );
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("whole.theme", next);
  render();
}

function toggleLang() {
  setLang(getLang() === "ar" ? "en" : "ar");
  render();
}

function leave() {
  signOut();
  navigate("/");
}

export function topActions(user) {
  return el(
    "div",
    { class: "topbar__actions" },
    el("button", { class: "icon-btn", type: "button", "aria-label": t("common.theme"), onClick: toggleTheme }, icon("moon")),
    el("button", { class: "btn btn--ghost btn--sm", type: "button", onClick: toggleLang }, t("common.lang")),
    user ? el("a", { class: "icon-btn", href: user.role === "coach" ? "/coach/settings" : "/app/profile", "aria-label": t("nav.profile") }, icon("user")) : null
  );
}

export function siteHeader(user) {
  return el(
    "header",
    { class: "topbar" },
    el(
      "div",
      { class: "container topbar__inner" },
      brand(),
      el(
        "nav",
        { class: "topnav" },
        el("a", { class: "topnav__link", href: "#dimensions" }, t("landing.dimsTitle")),
        el("a", { class: "topnav__link", href: "#programme" }, t("landing.progTitle")),
        el("a", { class: "topnav__link", href: "#plans" }, t("landing.plansTitle"))
      ),
      el(
        "div",
        { class: "topbar__actions" },
        el("button", { class: "icon-btn", type: "button", "aria-label": t("common.theme"), onClick: toggleTheme }, icon("moon")),
        el("button", { class: "btn btn--ghost btn--sm", type: "button", onClick: toggleLang }, t("common.lang")),
        user
          ? el("a", { class: "btn btn--secondary btn--sm", href: user.role === "coach" ? "/coach" : "/app" }, t("landing.open"))
          : el("a", { class: "btn btn--primary btn--sm", href: "/signup" }, t("landing.start"))
      )
    )
  );
}

function tabItem(href, label, iconName, active) {
  return el(
    "a",
    { class: "tabbar__item" + (active ? " is-active" : ""), href: href },
    icon(iconName),
    el("span", null, label)
  );
}

export function clientShell(content, ctx) {
  const path = ctx.path || "/app";
  const sub = subscriptionOf(ctx.user.id);
  const plan = planOf(ctx.user.id);
  return el(
    "div",
    null,
    el(
      "header",
      { class: "topbar" },
      el(
        "div",
        { class: "container topbar__inner" },
        brand("/app"),
        el(
          "nav",
          { class: "topnav" },
          el("a", { class: "topnav__link", href: "/app" }, t("nav.home")),
          el("a", { class: "topnav__link", href: "/app/learn" }, t("nav.learn")),
          el("a", { class: "topnav__link", href: "/app/train" }, t("nav.train")),
          el("a", { class: "topnav__link", href: "/app/tools" }, t("nav.tools")),
          el("a", { class: "topnav__link", href: "/app/progress" }, t("nav.progress")),
          el("a", { class: "topnav__link", href: "/app/worksheets" }, t("nav.worksheets")),
          el("a", { class: "topnav__link", href: "/app/coaching" }, t("nav.coaching")),
          el("a", { class: "topnav__link", href: "/app/pay" }, t("nav.pay"))
        ),
        el(
          "div",
          { class: "topbar__actions" },
          el("span", { class: "badge badge--ok topbar__plan" }, pick(plan.name) + (sub.until ? " · " + formatDate(sub.until) : "")),
          topActions(ctx.user)
        )
      )
    ),
    el("main", { class: "shell__main" }, content),
    el(
      "nav",
      { class: "tabbar" },
      tabItem("/app", t("nav.home"), "home", path === "/app"),
      tabItem("/app/learn", t("nav.learn"), "book", path.indexOf("/app/learn") === 0),
      tabItem("/app/train", t("nav.train"), "dumbbell", path === "/app/train"),
      tabItem("/app/tools", t("nav.tools"), "tools", path === "/app/tools"),
      tabItem("/app/progress", t("nav.progress"), "chart", path === "/app/progress")
    )
  );
}

const COACH_LINKS = [
  { href: "/coach", key: "coach.dash", icon: "grid" },
  { href: "/coach/clients", key: "coach.clients", icon: "user" },
  { href: "/coach/payments", key: "coach.payments", icon: "card" },
  { href: "/coach/schedule", key: "coach.schedule", icon: "calendar" },
  { href: "/coach/content", key: "coach.content", icon: "book" },
  { href: "/coach/reports", key: "coach.reports", icon: "chart" },
  { href: "/coach/notifications", key: "coach.notifications", icon: "tools" },
  { href: "/coach/settings", key: "coach.settings", icon: "user" },
  { href: "/coach/security", key: "coach.security", icon: "check" },
  { href: "/coach/export", key: "coach.export", icon: "download" }
];

function coachLink(link, path, className) {
  const active = path === link.href || (link.href !== "/coach" && path.indexOf(link.href) === 0);
  return el("a", { class: className + (active ? " is-active" : ""), href: link.href }, t(link.key));
}

export function coachShell(content, ctx) {
  const path = ctx.path || "/coach";
  return el(
    "div",
    null,
    el(
      "div",
      { class: "coach" },
      el(
        "aside",
        { class: "coach__side" },
        brand("/coach"),
        COACH_LINKS.map(function (link) {
          return coachLink(link, path, "side__link");
        }),
        el("hr", { class: "divider" }),
        el("a", { class: "side__link", href: "/app" }, t("landing.open")),
        el("button", { class: "btn btn--ghost btn--sm", type: "button", onClick: toggleLang }, t("common.lang")),
        el("button", { class: "btn btn--ghost btn--sm", type: "button", onClick: leave }, t("profile.signout"))
      ),
      el(
        "main",
        { class: "coach__main" },
        el(
          "div",
          { class: "coach__tabs" },
          COACH_LINKS.map(function (link) {
            return coachLink(link, path, "chip");
          })
        ),
        el(
          "div",
          { class: "row row--between", style: "margin-bottom:16px" },
          el("p", { class: "small muted" }, ctx.user.name),
          el("div", { class: "row" }, el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: leave }, t("profile.signout")), topActions(ctx.user))
        ),
        content
      )
    )
  );
}

export function notFound(user) {
  const content = el(
    "div",
    { class: "empty" },
    el("h2", null, t("common.notFoundTitle")),
    el("p", null, t("common.notFoundBody")),
    el("a", { class: "btn btn--primary", href: user ? (user.role === "coach" ? "/coach" : "/app") : "/" }, t("nav.home"))
  );
  if (!user) {
    return el("div", null, siteHeader(null), el("main", { class: "container page" }, content));
  }
  return user.role === "coach" ? coachShell(content, { user: user, path: "/coach" }) : clientShell(content, { user: user, path: "/app" });
}
