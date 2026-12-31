import { el, formatDate, num, pageHead, toast } from "../ui.js";
import { pick, t } from "../i18n.js";
import { render } from "../router.js";
import { assessmentOf, saveAssessment } from "../store.js";
import { ASSESSMENT, DIMENSIONS } from "../data.js";

let answers = {};
let taking = false;

function scoresOf(answerMap) {
  return DIMENSIONS.map(function (dimension) {
    const questions = ASSESSMENT.filter(function (question) {
      return question.dim === dimension.id;
    });
    const total = questions.reduce(function (sum, question) {
      return sum + Number(answerMap[question.id] || 0);
    }, 0);
    return { dimension: dimension, value: total / questions.length };
  });
}

function scoreRow(entry) {
  const percent = Math.round((entry.value / 5) * 100);
  return el(
    "div",
    { class: "score" },
    el("span", { class: "score__name" }, pick(entry.dimension)),
    el("span", { class: "score__bar" }, el("span", { class: "score__fill", style: "width:" + percent + "%" })),
    el("span", { class: "small muted nowrap" }, num(entry.value.toFixed(1) + " / 5"))
  );
}

function questionCard(question) {
  return el(
    "div",
    { class: "field" },
    el("span", { class: "field__label" }, pick(question)),
    el(
      "div",
      { class: "row" },
      [1, 2, 3, 4, 5].map(function (value) {
        return el(
          "button",
          {
            class: "chip",
            type: "button",
            "aria-pressed": String(answers[question.id] === value),
            onClick: function () {
              answers[question.id] = value;
              render();
            }
          },
          String(value)
        );
      })
    )
  );
}

export function renderProgress(ctx) {
  const user = ctx.user;
  const saved = assessmentOf(user.id);

  function submit() {
    const missing = ASSESSMENT.filter(function (question) {
      return !answers[question.id];
    });
    if (missing.length) {
      toast(t("progress.answered", { n: String(ASSESSMENT.length - missing.length) }));
      return;
    }
    saveAssessment(user.id, answers);
    answers = {};
    taking = false;
    toast(t("common.saved"));
    render();
  }

  if (taking || (!saved && !taking)) {
    if (!taking && !saved) {
      taking = true;
    }
    const answered = ASSESSMENT.filter(function (question) {
      return answers[question.id];
    }).length;
    return el(
      "div",
      { class: "stack stack--lg" },
      pageHead(t("progress.title"), t("progress.sub")),
      el(
        "article",
        { class: "card" },
        el("p", { class: "kicker" }, t("progress.answered", { n: String(answered) })),
        el("h2", null, t("progress.start")),
        el("p", { class: "muted" }, t("progress.intro")),
        el("hr", { class: "divider" }),
        ASSESSMENT.map(questionCard),
        el("button", { class: "btn btn--primary", type: "button", onClick: submit }, t("progress.submit"))
      )
    );
  }

  const scores = scoresOf(saved.answers);
  const weakest = scores.slice().sort(function (a, b) {
    return a.value - b.value;
  })[0];
  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("progress.title"), t("progress.sub")),
    el(
      "article",
      { class: "card" },
      el("div", { class: "card__head" }, el("h3", { class: "card__title" }, t("progress.scores")), el("span", { class: "badge" }, formatDate(saved.doneAt))),
      scores.map(scoreRow),
      el("hr", { class: "divider" }),
      el("p", { class: "strong" }, t("progress.weakest", { name: pick(weakest.dimension) })),
      el("p", { class: "muted" }, t("progress.recommend", { name: pick(weakest.dimension), note: pick(weakest.dimension.note) })),
      el(
        "button",
        {
          class: "btn btn--secondary",
          type: "button",
          onClick: function () {
            answers = Object.assign({}, saved.answers);
            taking = true;
            render();
          }
        },
        t("progress.retake")
      )
    )
  );
}
