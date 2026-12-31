import { el, field, formatDate, pageHead, toast, todayISO } from "../ui.js";
import { dayCount, pick, t } from "../i18n.js";
import { render } from "../router.js";
import { load, update } from "../store.js";
import { HABIT_SUGGESTIONS } from "../data.js";

let tab = "checkin";
let draft = null;

function draftFor(user, today) {
  const existing = load().checkins.find(function (item) {
    return item.userId === user.id && item.date === today;
  });
  if (!draft || draft.userId !== user.id || draft.date !== today) {
    draft = {
      userId: user.id,
      date: today,
      mood: existing ? existing.mood : 3,
      energy: existing ? existing.energy : 3,
      sleep: existing ? existing.sleep : 7,
      note: existing ? existing.note : ""
    };
  }
  return draft;
}

function checkinTab(user) {
  const today = todayISO();
  const current = draftFor(user, today);
  const note = el("textarea", { class: "textarea" });
  note.value = current.note;
  note.addEventListener("input", function () {
    current.note = note.value;
  });

  function scale(key, label) {
    return el(
      "div",
      { class: "field" },
      el("span", { class: "field__label" }, label),
      el(
        "div",
        { class: "row" },
        [1, 2, 3, 4, 5].map(function (value) {
          return el(
            "button",
            {
              class: "chip",
              type: "button",
              "aria-pressed": String(current[key] === value),
              onClick: function () {
                current[key] = value;
                render();
              }
            },
            String(value)
          );
        })
      )
    );
  }

  function save() {
    update(function (state) {
      const found = state.checkins.find(function (item) {
        return item.userId === user.id && item.date === today;
      });
      if (found) {
        found.mood = current.mood;
        found.energy = current.energy;
        found.sleep = current.sleep;
        found.note = current.note;
        return;
      }
      state.checkins.unshift({
        id: "ck" + Date.now(),
        userId: user.id,
        date: today,
        mood: current.mood,
        energy: current.energy,
        sleep: current.sleep,
        note: current.note
      });
    });
    draft = null;
    toast(t("common.saved"));
    render();
  }

  return el(
    "article",
    { class: "card" },
    el("h3", { class: "card__title" }, t("tools.checkin") + " · " + formatDate(today)),
    scale("mood", t("tools.mood")),
    scale("energy", t("tools.energy")),
    field(t("tools.sleep"), el("input", { class: "input", type: "number", min: "0", max: "14", value: String(current.sleep), onInput: function (event) { current.sleep = Number(event.target.value); } })),
    field(t("tools.note"), note),
    el("button", { class: "btn btn--primary", type: "button", onClick: save }, t("tools.saveCheckin"))
  );
}

function habitsTab(user) {
  const db = load();
  const today = todayISO();
  const habits = db.habits.filter(function (item) {
    return item.userId === user.id;
  });
  const nameInput = el("input", { class: "input", type: "text", placeholder: t("tools.habitName") });

  function add() {
    const name = nameInput.value.trim();
    if (!name) {
      toast(t("common.required"));
      return;
    }
    update(function (state) {
      state.habits.push({ id: "h" + Date.now(), userId: user.id, name: name, done: [] });
    });
    render();
  }

  function toggle(habit) {
    update(function (state) {
      const target = state.habits.find(function (item) {
        return item.id === habit.id;
      });
      if (target.done.indexOf(today) === -1) {
        target.done.push(today);
      } else {
        target.done = target.done.filter(function (date) {
          return date !== today;
        });
      }
    });
    render();
  }

  return el(
    "article",
    { class: "card" },
    el("h3", { class: "card__title" }, t("tools.habits")),
    habits.length
      ? el(
          "ul",
          { class: "list" },
          habits.map(function (habit) {
            const done = habit.done.indexOf(today) !== -1;
            return el(
              "li",
              { class: "list__item" },
              el("div", { class: "list__main" }, el("p", { class: "list__title" }, habit.name), el("p", { class: "list__meta" }, dayCount(habit.done.length))),
              el("button", { class: "btn btn--sm " + (done ? "btn--primary" : "btn--secondary"), type: "button", onClick: function () { toggle(habit); } }, done ? t("common.done") : t("tools.markHabit"))
            );
          })
        )
      : el("p", { class: "muted" }, t("common.none")),
    el("div", { class: "row", style: "margin-top:16px" }, el("div", { style: "flex:1" }, nameInput), el("button", { class: "btn btn--secondary", type: "button", onClick: add }, t("tools.addHabit"))),
    el("p", { class: "hint" }, HABIT_SUGGESTIONS.map(function (item) { return pick(item); }).join(" · "))
  );
}

function goalsTab(user) {
  const db = load();
  const goals = db.goals.filter(function (item) {
    return item.userId === user.id;
  });
  const titleInput = el("input", { class: "input", type: "text", placeholder: t("tools.goalTitle") });
  const targetInput = el("input", { class: "input", type: "text", placeholder: t("tools.goalTarget") });

  function add() {
    if (!titleInput.value.trim()) {
      toast(t("common.required"));
      return;
    }
    update(function (state) {
      state.goals.push({ id: "g" + Date.now(), userId: user.id, title: titleInput.value.trim(), target: targetInput.value.trim(), done: 0 });
    });
    render();
  }

  function bump(goal) {
    update(function (state) {
      const target = state.goals.find(function (item) {
        return item.id === goal.id;
      });
      target.done += 1;
    });
    render();
  }

  return el(
    "article",
    { class: "card" },
    el("h3", { class: "card__title" }, t("tools.goals")),
    goals.length
      ? el(
          "ul",
          { class: "list" },
          goals.map(function (goal) {
            return el(
              "li",
              { class: "list__item" },
              el("div", { class: "list__main" }, el("p", { class: "list__title" }, goal.title), el("p", { class: "list__meta" }, goal.target + " · " + goal.done)),
              el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: function () { bump(goal); } }, "+1")
            );
          })
        )
      : el("p", { class: "muted" }, t("common.none")),
    el("div", { class: "grid-2", style: "margin-top:16px" }, titleInput, targetInput),
    el("button", { class: "btn btn--secondary", type: "button", onClick: add, style: "margin-top:12px" }, t("tools.addGoal"))
  );
}

function journalTab(user) {
  const db = load();
  const entries = db.journal.filter(function (item) {
    return item.userId === user.id;
  });
  const area = el("textarea", { class: "textarea", placeholder: t("tools.journalPrompt") });

  function save() {
    if (!area.value.trim()) {
      toast(t("common.required"));
      return;
    }
    update(function (state) {
      state.journal.unshift({ id: "j" + Date.now(), userId: user.id, date: todayISO(), text: area.value.trim() });
    });
    toast(t("common.saved"));
    render();
  }

  return el(
    "article",
    { class: "card" },
    el("h3", { class: "card__title" }, t("tools.journal")),
    field(t("tools.journalPrompt"), area),
    el("button", { class: "btn btn--primary", type: "button", onClick: save }, t("tools.journalSave")),
    el("hr", { class: "divider" }),
    entries.length
      ? el(
          "ul",
          { class: "list" },
          entries.slice(0, 8).map(function (entry) {
            return el(
              "li",
              { class: "list__item" },
              el("div", { class: "list__main" }, el("p", { class: "list__title" }, entry.text), el("p", { class: "list__meta" }, formatDate(entry.date)))
            );
          })
        )
      : el("p", { class: "muted" }, t("tools.emptyJournal"))
  );
}

export function renderTools(ctx) {
  const tabs = [
    { id: "checkin", label: t("tools.checkin") },
    { id: "habits", label: t("tools.habits") },
    { id: "goals", label: t("tools.goals") },
    { id: "journal", label: t("tools.journal") }
  ];
  const body = tab === "checkin" ? checkinTab(ctx.user) : tab === "habits" ? habitsTab(ctx.user) : tab === "goals" ? goalsTab(ctx.user) : journalTab(ctx.user);
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("tools.title"), t("tools.sub")),
    el(
      "div",
      { class: "row" },
      tabs.map(function (item) {
        return el(
          "button",
          {
            class: "chip",
            type: "button",
            "aria-pressed": String(tab === item.id),
            onClick: function () {
              tab = item.id;
              render();
            }
          },
          item.label
        );
      })
    ),
    body
  );
}
