import { el, field, formatDate, num, pageHead, toast } from "../../ui.js";
import { pick, t } from "../../i18n.js";
import { navigate, render } from "../../router.js";
import { addAudit, clients, doneLessons, findUser, load, planOf, removeClient, subscriptionOf, update, worksheetCount } from "../../store.js";
import { suggestPassword } from "../../auth.js";
import { PLANS } from "../../data.js";

let createdAccount = null;
let pendingDelete = "";
let shownPassword = null;

function listView() {
  const all = clients();
  const nameInput = el("input", { class: "input", type: "text", placeholder: t("coach.name") });
  const emailInput = el("input", { class: "input", type: "email", placeholder: t("coach.email") });
  const passwordInput = el("input", { class: "input", type: "text", value: suggestPassword() });

  function addClient() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    if (name.length < 2 || email.indexOf("@") === -1) {
      toast(t("common.required"));
      return;
    }
    if (password.length < 6) {
      toast(t("auth.errPassword"));
      return;
    }
    const id = "c" + Date.now();
    update(function (db) {
      db.users.push({
        id: id,
        name: name,
        email: email,
        password: password,
        role: "client",
        phone: "",
        code: "WHOLE-" + (1000 + Math.floor(Math.random() * 8999)),
        goal: "",
        days: 3,
        time: "evening",
        joinedAt: new Date().toISOString().slice(0, 10)
      });
      db.subscriptions[id] = { plan: "free", status: "free", until: "" };
      db.lessonsDone[id] = [];
    });
    addAudit({ type: "client.add", name: name });
    createdAccount = { name: name, email: email, password: password };
    toast(t("common.saved"));
    render();
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    pageHead(t("coach.clients"), t("coach.dashSub")),
    createdAccount
      ? el(
          "div",
          { class: "notice notice--block" },
          el("p", { class: "strong" }, t("coach.clientCreated")),
          el("p", { class: "small" }, createdAccount.name + " · " + createdAccount.email + " · " + createdAccount.password),
          el("button", { class: "btn btn--ghost btn--sm", type: "button", onClick: function () { createdAccount = null; render(); } }, t("common.close"))
        )
      : null,
    el(
      "article",
      { class: "card" },
      el(
        "div",
        { class: "table__scroll" },
        el(
          "table",
          { class: "table table--wide" },
          el("thead", null, el("tr", null, el("th", null, t("coach.name")), el("th", null, t("coach.email")), el("th", null, t("coach.plan")), el("th", null, t("coach.status")), el("th", null, t("coach.lessonsDone")), el("th", null, ""))),
          el(
            "tbody",
            null,
            all.map(function (client) {
              const sub = subscriptionOf(client.id);
              return el(
                "tr",
                null,
                el("td", null, el("a", { href: "/coach/clients/" + client.id }, client.name)),
                el("td", { class: "small" }, client.email),
                el("td", null, pick(planOf(client.id).name)),
                el("td", null, el("span", { class: "badge " + (sub.status === "active" ? "badge--ok" : "") }, t("status." + sub.status))),
                el("td", null, num(doneLessons(client.id).length + " / 8")),
                el("td", null, el("a", { class: "btn btn--secondary btn--sm", href: "/coach/clients/" + client.id }, t("coach.view")))
              );
            })
          )
        )
      ),
      el("p", { class: "hint table__hint" }, t("coach.scrollHint"))
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("coach.addClient")),
      el(
        "div",
        { class: "grid-2" },
        field(t("coach.name"), nameInput),
        field(t("coach.email"), emailInput),
        field(t("coach.addClientPassword"), passwordInput)
      ),
      el("button", { class: "btn btn--primary", type: "button", onClick: addClient }, t("common.add"))
    )
  );
}

function detailView(ctx) {
  const client = findUser(ctx.params.id);
  if (!client) {
    return el("div", { class: "empty" }, el("h2", null, t("common.none")), el("a", { class: "btn btn--secondary", href: "/coach/clients" }, t("common.back")));
  }
  const db = load();
  const sub = subscriptionOf(client.id);
  const checkins = db.checkins.filter(function (item) {
    return item.userId === client.id;
  });
  checkins.sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  });
  const sessions = db.sessions.filter(function (item) {
    return item.userId === client.id;
  });
  const passwordInput = el("input", { class: "input", type: "text", value: suggestPassword() });

  function activate(plan) {
    update(function (state) {
      const until = new Date();
      until.setDate(until.getDate() + plan.days);
      state.subscriptions[client.id] = { plan: plan.id, status: "active", until: until.toISOString().slice(0, 10) };
      state.payments.unshift({
        id: "p" + Date.now(),
        userId: client.id,
        plan: plan.id,
        amount: plan.price,
        date: new Date().toISOString().slice(0, 10),
        status: "paid",
        code: client.code
      });
    });
    addAudit({ type: "subscription.activate", plan: plan.id, name: client.name });
    toast(t("common.saved"));
    render();
  }

  function pause() {
    update(function (state) {
      state.subscriptions[client.id].status = "paused";
    });
    addAudit({ type: "subscription.pause", name: client.name });
    render();
  }

  function setPassword() {
    const value = passwordInput.value.trim();
    if (value.length < 6) {
      toast(t("auth.errPassword"));
      return;
    }
    update(function (state) {
      const user = state.users.find(function (item) {
        return item.id === client.id;
      });
      user.password = value;
    });
    addAudit({ type: "client.password", name: client.name });
    shownPassword = { clientId: client.id, value: value };
    toast(t("coach.passwordSet"));
    render();
  }

  function remove() {
    removeClient(client.id);
    addAudit({ type: "client.delete", name: client.name });
    pendingDelete = "";
    navigate("/coach/clients");
  }

  return el(
    "div",
    { class: "stack stack--lg" },
    el("a", { class: "small", href: "/coach/clients" }, "← " + t("coach.clients")),
    pageHead(client.name, client.email),
    el(
      "div",
      { class: "grid-3" },
      el("div", { class: "tile" }, el("p", { class: "tile__label" }, t("coach.plan")), el("p", { class: "tile__value" }, pick(planOf(client.id).name))),
      el("div", { class: "tile" }, el("p", { class: "tile__label" }, t("coach.status")), el("p", { class: "tile__value" }, t("status." + sub.status))),
      el("div", { class: "tile" }, el("p", { class: "tile__label" }, t("coach.lessonsDone")), el("p", { class: "tile__value" }, num(doneLessons(client.id).length + " / 8")))
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("coach.payments")),
      el(
        "div",
        { class: "row" },
        PLANS.filter(function (plan) {
          return plan.id !== "free";
        }).map(function (plan) {
          return el("button", { class: "btn btn--primary btn--sm", type: "button", onClick: function () { activate(plan); } }, pick(plan.name) + " · " + t("common.egp", { n: plan.price }));
        }),
        el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: pause }, t("coach.deactivate")),
        el("button", { class: "btn btn--danger btn--sm", type: "button", onClick: function () { pendingDelete = client.id; render(); } }, t("coach.delete"))
      ),
      el("p", { class: "hint", style: "margin-top:12px" }, t("pay.code") + ": " + client.code + " · " + (sub.until ? t("pay.active", { date: formatDate(sub.until) }) : t("pay.freeNote"))),
      pendingDelete === client.id
        ? el(
            "div",
            { class: "confirm" },
            el("p", { class: "strong" }, t("coach.deleteConfirmTitle")),
            el("p", { class: "small muted" }, t("coach.deleteConfirmBody", { name: client.name })),
            el(
              "div",
              { class: "row" },
              el("button", { class: "btn btn--danger btn--sm", type: "button", onClick: remove }, t("coach.deleteConfirmYes")),
              el("button", { class: "btn btn--secondary btn--sm", type: "button", onClick: function () { pendingDelete = ""; render(); } }, t("common.cancel"))
            )
          )
        : null
    ),
    el(
      "article",
      { class: "card" },
      el("h3", { class: "card__title" }, t("profile.password")),
      field(t("coach.addClientPassword"), passwordInput),
      el("p", { class: "hint", style: "margin-top:-8px;margin-bottom:12px" }, t("coach.passwordHint")),
      el("button", { class: "btn btn--secondary", type: "button", onClick: setPassword }, t("coach.setPassword")),
      shownPassword && shownPassword.clientId === client.id
        ? el("p", { class: "hint" }, t("coach.passwordSet") + ": " + shownPassword.value)
        : null
    ),
    el(
      "div",
      { class: "grid-2" },
      el(
        "article",
        { class: "card" },
        el("h3", { class: "card__title" }, t("tools.checkin")),
        checkins.length
          ? el(
              "ul",
              { class: "list" },
              checkins.slice(0, 5).map(function (item) {
                return el(
                  "li",
                  { class: "list__item" },
                  el("div", { class: "list__main" }, el("p", { class: "list__title" }, formatDate(item.date)), el("p", { class: "list__meta" }, item.note || t("common.none"))),
                  el("span", { class: "badge" }, t("tools.mood") + " ", num(item.mood), " · " + t("tools.energy") + " ", num(item.energy))
                );
              })
            )
          : el("p", { class: "muted" }, t("common.none"))
      ),
      el(
        "article",
        { class: "card" },
        el("h3", { class: "card__title" }, t("coach.sessions")),
        sessions.length
          ? el(
              "ul",
              { class: "list" },
              sessions.map(function (session) {
                return el("li", { class: "list__item" }, el("div", { class: "list__main" }, el("p", { class: "list__title" }, formatDate(session.date) + " · " + session.time), el("p", { class: "list__meta" }, t("status." + session.status))));
              })
            )
          : el("p", { class: "muted" }, t("coaching.none")),
        el("p", { class: "hint", style: "margin-top:12px" }, t("nav.worksheets") + ": " + worksheetCount(client.id) + " / 6")
      )
    )
  );
}

export function renderCoachClients(ctx) {
  return ctx.params.id ? detailView(ctx) : listView();
}
