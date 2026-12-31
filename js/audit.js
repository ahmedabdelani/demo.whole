import { pick, t } from "./i18n.js";
import { PLANS } from "./data.js";

function planName(id) {
  const plan = PLANS.find(function (item) {
    return item.id === id;
  });
  return plan ? pick(plan.name) : id;
}

export function auditText(entry) {
  if (!entry.type) {
    return entry.action || "";
  }
  if (entry.type === "client.add") {
    return t("audit.clientAdd", { name: entry.name });
  }
  if (entry.type === "client.delete") {
    return t("audit.delete", { name: entry.name });
  }
  if (entry.type === "client.password") {
    return t("audit.clientPassword", { name: entry.name });
  }
  if (entry.type === "subscription.activate") {
    return t("audit.activate", { plan: planName(entry.plan), name: entry.name });
  }
  if (entry.type === "subscription.pause") {
    return t("audit.pause", { name: entry.name });
  }
  if (entry.type === "lesson.edit") {
    return t("audit.lessonEdit", { title: entry.title });
  }
  if (entry.type === "slot.add") {
    return t("audit.slotAdd", { day: t("day." + entry.day), time: entry.time });
  }
  if (entry.type === "session.done") {
    return t("audit.sessionDone", { date: entry.sessionDate });
  }
  if (entry.type === "notification.send") {
    return t("audit.notify", { title: entry.title });
  }
  if (entry.type === "coach.settings") {
    return t("audit.settings");
  }
  if (entry.type === "coach.password") {
    return t("audit.password");
  }
  return "";
}
