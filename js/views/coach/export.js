import { el, pageHead, toast } from "../../ui.js";
import { t } from "../../i18n.js";
import { clients, load, subscriptionOf } from "../../store.js";

export function renderCoachExport(ctx) {
  const db = load();

  function exportData() {
    const rows = clients().map(function (client) {
      const sub = subscriptionOf(client.id);
      return {
        name: client.name,
        email: client.email,
        code: client.code,
        plan: sub.plan,
        status: sub.status,
        until: sub.until,
        lessonsDone: (db.lessonsDone[client.id] || []).length
      };
    });
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), clients: rows }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = el("a", { href: url, download: "whole-clients.json" });
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast(t("coach.exported"));
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.export"), t("coach.exportSub")),
    el(
      "article",
      { class: "card" },
      el("p", { class: "muted" }, t("coach.exportNote")),
      el("p", { class: "small muted" }, clients().length + " " + t("coach.statClients") + " · " + db.payments.length + " " + t("coach.payments")),
      el("button", { class: "btn btn--primary", type: "button", onClick: exportData }, t("coach.exportNow"))
    )
  );
}
