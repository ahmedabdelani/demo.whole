import { el, field, formatDate, pageHead, toast } from "../ui.js";
import { pick, t } from "../i18n.js";
import { render } from "../router.js";
import { load, update } from "../store.js";
import { WORKOUTS } from "../data.js";

let ticker = null;
let remaining = 0;
let selected = "";

function clearTicker() {
  if (ticker) {
    window.clearInterval(ticker);
    ticker = null;
  }
}

function clock(seconds) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const rest = String(seconds % 60).padStart(2, "0");
  return minutes + ":" + rest;
}

export function renderTrain(ctx) {
  clearTicker();
  const user = ctx.user;
  const db = load();
  const logs = db.workouts.filter(function (item) {
    return item.userId === user.id;
  });
  const chosenId = selected || (logs.length ? logs[0].workoutId : "k1");
  const workout = WORKOUTS.find(function (item) {
    return item.id === chosenId;
  }) || WORKOUTS[0];
  if (remaining === 0) {
    remaining = workout.minutes * 60;
  }

  const display = el("div", { class: "timer__clock" }, clock(remaining));
  const startButton = el("button", { class: "btn btn--primary", type: "button" }, t("train.start"));

  startButton.addEventListener("click", function () {
    if (ticker) {
      clearTicker();
      startButton.replaceChildren(t("train.start"));
      return;
    }
    startButton.replaceChildren(t("train.pause"));
    ticker = window.setInterval(function () {
      remaining -= 1;
      if (remaining <= 0) {
        remaining = 0;
        clearTicker();
      }
      display.textContent = clock(remaining);
    }, 1000);
  });

  const minutesInput = el("input", { class: "input", type: "number", min: "1", max: "120", value: String(workout.minutes) });
  const effortSelect = el(
    "select",
    { class: "select" },
    ["low", "mid", "high"].map(function (key) {
      return el("option", { value: key, selected: key === "mid" }, t("train." + key));
    })
  );

  function saveLog() {
    const minutes = Number(minutesInput.value);
    if (!minutes || minutes < 1) {
      toast(t("common.required"));
      return;
    }
    update(function (state) {
      state.workouts.unshift({
        id: "wk" + Date.now(),
        userId: user.id,
        workoutId: workout.id,
        date: new Date().toISOString().slice(0, 10),
        minutes: minutes,
        effort: effortSelect.value
      });
    });
    toast(t("train.logged"));
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("train.title"), t("train.sub")),
    el(
      "div",
      { class: "row" },
      WORKOUTS.map(function (item) {
        return el(
          "a",
          { class: "chip", href: "/app/train", "aria-pressed": String(item.id === workout.id), onClick: function (event) { event.preventDefault(); selected = item.id; remaining = item.minutes * 60; render(); } },
          pick(item.title)
        );
      })
    ),
    el(
      "article",
      { class: "card" },
      el("p", { class: "kicker" }, pick(workout.level) + " · " + t("common.minutes", { n: workout.minutes })),
      el("h2", null, pick(workout.title)),
      el("div", { class: "timer" }, display, el("div", { class: "row" }, startButton, el("button", { class: "btn btn--secondary", type: "button", onClick: function () { clearTicker(); remaining = workout.minutes * 60; display.textContent = clock(remaining); startButton.replaceChildren(t("train.start")); } }, t("train.reset")))),
      el("h3", { style: "margin-top:24px" }, t("train.exercises")),
      el(
        "ul",
        { class: "list" },
        workout.exercises.map(function (exercise) {
          return el(
            "li",
            { class: "list__item" },
            el("div", { class: "list__main" }, el("p", { class: "list__title" }, pick(exercise.name))),
            el("span", { class: "badge" }, exercise.scheme)
          );
        })
      )
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("train.logTitle")),
      el("div", { class: "grid-2" }, field(t("train.minutes"), minutesInput), field(t("train.effort"), effortSelect)),
      el("button", { class: "btn btn--primary", type: "button", onClick: saveLog }, t("train.saveLog"))
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("train.recent")),
      logs.length
        ? el(
            "ul",
            { class: "list" },
            logs.slice(0, 6).map(function (log) {
              const item = WORKOUTS.find(function (entry) {
                return entry.id === log.workoutId;
              });
              return el(
                "li",
                { class: "list__item" },
                el("div", { class: "list__main" }, el("p", { class: "list__title" }, item ? pick(item.title) : ""), el("p", { class: "list__meta" }, formatDate(log.date))),
                el("span", { class: "badge" }, t("common.minutes", { n: log.minutes }))
              );
            })
          )
        : el("p", { class: "muted" }, t("train.noLogs"))
    )
  );
}
