import { el, field, formatDate, pageHead, toast } from "../../ui.js";
import { t } from "../../i18n.js";
import { render } from "../../router.js";
import { addAudit, findUser, load, update } from "../../store.js";

export function renderCoachSchedule(ctx) {
  const db = load();
  const daySelect = el(
    "select",
    { class: "select" },
    [0, 1, 2, 3, 4, 5, 6].map(function (day) {
      return el("option", { value: String(day) }, t("day." + day));
    })
  );
  const timeInput = el("input", { class: "input", type: "time", value: "18:00" });

  function addSlot() {
    if (!timeInput.value) {
      toast(t("common.required"));
      return;
    }
    update(function (state) {
      state.slots.push({ id: "s" + Date.now(), day: Number(daySelect.value), time: timeInput.value, open: true });
    });
    addAudit({ type: "slot.add", day: Number(daySelect.value), time: timeInput.value });
    toast(t("common.saved"));
    render();
  }

  function setSlotOpen(slot, open) {
    update(function (state) {
      const target = state.slots.find(function (item) {
        return item.id === slot.id;
      });
      target.open = open;
    });
    render();
  }

  function removeSlot(slot) {
    update(function (state) {
      state.slots = state.slots.filter(function (item) {
        return item.id !== slot.id;
      });
    });
    render();
  }

  function finishSession(session) {
    update(function (state) {
      const target = state.sessions.find(function (item) {
        return item.id === session.id;
      });
      target.status = "done";
    });
    addAudit({ type: "session.done", sessionDate: formatDate(session.date) });
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.schedule"), t("coaching.note")),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("coach.slots")),
      el(
        "div",
        { class: "slots" },
        db.slots.filter(function (slot) {
          return slot.open;
        }).map(function (slot) {
          return el(
            "div",
            { class: "slot" },
            el("span", null, t("day." + slot.day) + " · " + slot.time),
            el("button", { class: "btn btn--ghost btn--sm", type: "button", onClick: function () { removeSlot(slot); } }, t("coach.removeSlot"))
          );
        })
      ),
      db.slots.some(function (slot) {
        return !slot.open;
      })
        ? el(
            "div",
            { class: "stack", style: "margin-top:16px" },
            el("p", { class: "field__label" }, t("coach.closedSlots")),
            db.slots.filter(function (slot) {
              return !slot.open;
            }).map(function (slot) {
              return el(
                "div",
                { class: "row row--between" },
                el("span", { class: "small muted" }, t("day." + slot.day) + " · " + slot.time),
                el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: function () { setSlotOpen(slot, true); } }, t("coach.reopen"))
              );
            })
          )
        : null,
      el("div", { class: "grid-2", style: "margin-top:16px" }, field(t("coach.day"), daySelect), field(t("coach.time"), timeInput)),
      el("button", { class: "btn btn--primary", type: "button", onClick: addSlot }, t("coach.addSlot"))
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("coach.sessions")),
      db.sessions.length
        ? el(
            "ul",
            { class: "list" },
            db.sessions.map(function (session) {
              const user = findUser(session.userId);
              return el(
                "li",
                { class: "list__item" },
                el("div", { class: "list__main" }, el("p", { class: "list__title" }, user ? user.name : ""), el("p", { class: "list__meta" }, formatDate(session.date) + " · " + session.time + " · " + t("status." + session.status))),
                session.status === "booked" ? el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: function () { finishSession(session); } }, t("coach.markDone")) : null
              );
            })
          )
        : el("p", { class: "muted" }, t("coaching.none"))
    )
  );
}
