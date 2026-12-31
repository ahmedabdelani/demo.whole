import { el, formatDate, pageHead, toast } from "../ui.js";
import { t } from "../i18n.js";
import { render } from "../router.js";
import { load, update } from "../store.js";

function nextDateFor(weekday) {
  const date = new Date();
  const diff = (weekday - date.getDay() + 7) % 7;
  date.setDate(date.getDate() + (diff === 0 ? 7 : diff));
  return date.toISOString().slice(0, 10);
}

function slotTaken(slotId) {
  return load().sessions.some(function (session) {
    return session.slotId === slotId;
  });
}

export function renderCoaching(ctx) {
  const user = ctx.user;
  const db = load();
  const slots = db.slots.filter(function (slot) {
    return slot.open && !slotTaken(slot.id);
  });
  const mine = db.sessions.filter(function (session) {
    return session.userId === user.id;
  });

  function book(slot) {
    let booked = false;
    update(function (state) {
      const taken = state.sessions.some(function (item) {
        return item.slotId === slot.id;
      });
      if (taken) {
        return;
      }
      state.sessions.push({
        id: "se" + Date.now(),
        userId: user.id,
        slotId: slot.id,
        date: nextDateFor(slot.day),
        time: slot.time,
        status: "booked"
      });
      booked = true;
    });
    toast(booked ? t("coaching.booked") : t("coaching.taken"));
    render();
  }

  function cancel(session) {
    update(function (state) {
      state.sessions = state.sessions.filter(function (item) {
        return item.id !== session.id;
      });
    });
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coaching.title"), t("coaching.sub")),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("coaching.pick")),
      slots.length
        ? el(
            "div",
            { class: "slots" },
            slots.map(function (slot) {
              return el(
                "button",
                { class: "slot", type: "button", onClick: function () { book(slot); } },
                t("day." + slot.day) + " · " + slot.time
              );
            })
          )
        : el("p", { class: "muted" }, t("common.none")),
      el("p", { class: "hint", style: "margin-top:12px" }, t("coaching.note"))
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("coaching.mine")),
      mine.length
        ? el(
            "ul",
            { class: "list" },
            mine.map(function (session) {
              return el(
                "li",
                { class: "list__item" },
                el("div", { class: "list__main" }, el("p", { class: "list__title" }, formatDate(session.date) + " · " + session.time), el("p", { class: "list__meta" }, t("status." + session.status))),
                el("button", { class: "btn btn--danger btn--sm", type: "button", onClick: function () { cancel(session); } }, t("coaching.cancel"))
              );
            })
          )
        : el("p", { class: "muted" }, t("coaching.none"))
    )
  );
}
