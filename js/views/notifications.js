import { el, formatDate, pageHead } from "../ui.js";
import { t } from "../i18n.js";
import { hasPaidAccess, load } from "../store.js";

function visibleFor(user, item) {
  if (item.audience === "all") {
    return true;
  }
  if (item.audience === "paid") {
    return hasPaidAccess(user.id);
  }
  return false;
}

export function renderNotifications(ctx) {
  const user = ctx.user;
  const items = load().notifications.filter(function (item) {
    return visibleFor(user, item);
  });
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("notif.title"), t("notif.sub")),
    el(
      "article",
      { class: "card" },
      items.length
        ? el(
            "ul",
            { class: "list" },
            items.map(function (item) {
              return el(
                "li",
                { class: "list__item" },
                el("div", { class: "list__main" }, el("p", { class: "list__title" }, item.title), el("p", { class: "list__meta" }, item.body)),
                el("span", { class: "badge" }, formatDate(item.date))
              );
            })
          )
        : el("p", { class: "muted" }, t("notif.empty"))
    )
  );
}
