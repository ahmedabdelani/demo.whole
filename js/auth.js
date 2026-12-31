import { findUserByEmail, load, save, setSession, update } from "./store.js";

function emailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function signUp(name, email, password) {
  if (String(name).trim().length < 2) {
    return "auth.errName";
  }
  if (!emailValid(email)) {
    return "auth.errEmail";
  }
  if (String(password).length < 6) {
    return "auth.errPassword";
  }
  if (findUserByEmail(email)) {
    return "auth.errExists";
  }
  const id = "u" + Date.now();
  update(function (db) {
    db.users.push({
      id: id,
      name: String(name).trim(),
      email: String(email).trim(),
      password: String(password),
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
    db.sessionId = id;
  });
  return "";
}

export function signIn(email, password) {
  const user = findUserByEmail(email);
  if (!user || user.password !== String(password)) {
    return "auth.errWrong";
  }
  setSession(user.id);
  return "";
}

export function signOut() {
  update(function (db) {
    db.sessionId = "";
  });
}

export function suggestPassword() {
  return "whole-" + (1000 + Math.floor(Math.random() * 9000));
}

export function changePassword(userId, current, next) {
  const db = load();
  const user = db.users.find(function (item) {
    return item.id === userId;
  });
  if (!user || user.password !== String(current)) {
    return false;
  }
  user.password = String(next);
  save();
  return true;
}
