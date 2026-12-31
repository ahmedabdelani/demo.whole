import { replacePath, startRouter } from "./router.js";
import { currentUser, lessons } from "./store.js";
import { WORKSHEETS, WORKOUTS } from "./data.js";
import { renderLanding } from "./views/landing.js";
import { renderAuth } from "./views/auth.js";
import { renderOnboarding } from "./views/onboarding.js";
import { clientShell, coachShell, notFound } from "./views/shell.js";
import { renderHome } from "./views/home.js";
import { renderJourney } from "./views/journey.js";
import { renderLearn } from "./views/learn.js";
import { renderLesson } from "./views/lesson.js";
import { renderTrain } from "./views/train.js";
import { renderTools } from "./views/tools.js";
import { renderProgress } from "./views/progress.js";
import { renderWorksheets } from "./views/worksheets.js";
import { renderWorksheet } from "./views/worksheet.js";
import { renderCoaching } from "./views/coaching.js";
import { renderPay } from "./views/pay.js";
import { renderProfile } from "./views/profile.js";
import { renderNotifications } from "./views/notifications.js";
import { renderLegal } from "./views/legal.js";
import { renderCoachDashboard } from "./views/coach/dashboard.js";
import { renderCoachClients } from "./views/coach/clients.js";
import { renderCoachPayments } from "./views/coach/payments.js";
import { renderCoachSchedule } from "./views/coach/schedule.js";
import { renderCoachContent } from "./views/coach/content.js";
import { renderCoachReports } from "./views/coach/reports.js";
import { renderCoachNotifications } from "./views/coach/notifications.js";
import { renderCoachSettings } from "./views/coach/settings.js";
import { renderCoachSecurity } from "./views/coach/security.js";
import { renderCoachExport } from "./views/coach/export.js";

const ROUTES = [
  { path: "/", guard: "public", view: renderLanding },
  { path: "/signin", guard: "guest", view: function (ctx) { return renderAuth(ctx, "signin"); } },
  { path: "/signup", guard: "guest", view: function (ctx) { return renderAuth(ctx, "signup"); } },
  { path: "/onboarding", guard: "client", shell: "none", view: renderOnboarding },
  { path: "/app", guard: "client", shell: "client", view: renderHome },
  { path: "/app/journey", guard: "client", shell: "client", view: renderJourney },
  { path: "/app/learn", guard: "client", shell: "client", view: renderLearn },
  { path: "/app/learn/:id", guard: "client", shell: "client", view: renderLesson },
  { path: "/app/train", guard: "client", shell: "client", view: renderTrain },
  { path: "/app/tools", guard: "client", shell: "client", view: renderTools },
  { path: "/app/progress", guard: "client", shell: "client", view: renderProgress },
  { path: "/app/worksheets", guard: "client", shell: "client", view: renderWorksheets },
  { path: "/app/worksheets/:id", guard: "client", shell: "client", view: renderWorksheet },
  { path: "/app/coaching", guard: "client", shell: "client", view: renderCoaching },
  { path: "/app/pay", guard: "client", shell: "client", view: renderPay },
  { path: "/app/profile", guard: "client", shell: "client", view: renderProfile },
  { path: "/app/notifications", guard: "client", shell: "client", view: renderNotifications },
  { path: "/terms", guard: "public", view: function (ctx) { return renderLegal(ctx, "terms"); } },
  { path: "/privacy", guard: "public", view: function (ctx) { return renderLegal(ctx, "privacy"); } },
  { path: "/help", guard: "public", view: function (ctx) { return renderLegal(ctx, "help"); } },
  { path: "/coach", guard: "coach", shell: "coach", view: renderCoachDashboard },
  { path: "/coach/clients", guard: "coach", shell: "coach", view: renderCoachClients },
  { path: "/coach/clients/:id", guard: "coach", shell: "coach", view: renderCoachClients },
  { path: "/coach/payments", guard: "coach", shell: "coach", view: renderCoachPayments },
  { path: "/coach/schedule", guard: "coach", shell: "coach", view: renderCoachSchedule },
  { path: "/coach/content", guard: "coach", shell: "coach", view: renderCoachContent },
  { path: "/coach/content/:id", guard: "coach", shell: "coach", view: renderCoachContent },
  { path: "/coach/reports", guard: "coach", shell: "coach", view: renderCoachReports },
  { path: "/coach/notifications", guard: "coach", shell: "coach", view: renderCoachNotifications },
  { path: "/coach/settings", guard: "coach", shell: "coach", view: renderCoachSettings },
  { path: "/coach/security", guard: "coach", shell: "coach", view: renderCoachSecurity },
  { path: "/coach/export", guard: "coach", shell: "coach", view: renderCoachExport }
];

function matchRoute(path) {
  for (const route of ROUTES) {
    const routeParts = route.path.split("/").filter(Boolean);
    const pathParts = path.split("/").filter(Boolean);
    if (routeParts.length !== pathParts.length) {
      continue;
    }
    const params = {};
    let matched = true;
    routeParts.forEach(function (part, index) {
      if (part.charAt(0) === ":") {
        params[part.slice(1)] = decodeURIComponent(pathParts[index]);
      } else if (part !== pathParts[index]) {
        matched = false;
      }
    });
    if (matched) {
      return { route: route, params: params };
    }
  }
  return null;
}

async function resolve(path) {
  const user = currentUser();
  const matched = matchRoute(path);
  if (!matched) {
    return notFound(user);
  }
  const route = matched.route;
  if (route.guard === "guest" && user) {
    return clientShell(await renderHome({ user: user }), { user: user, path: user.role === "coach" ? "/coach" : "/app" });
  }
  if (route.guard === "client" && !user) {
    replacePath("/signin");
    return renderAuth({ user: null }, "signin");
  }
  if (route.guard === "client" && user.role === "coach") {
    replacePath("/coach");
    return coachShell(await renderCoachDashboard({ user: user }), { user: user, path: "/coach" });
  }
  if (route.guard === "coach" && (!user || user.role !== "coach")) {
    replacePath(user ? "/app" : "/signin");
    return user ? clientShell(await renderHome({ user: user }), { user: user, path: "/app" }) : renderAuth({ user: null }, "signin");
  }
  if (route.guard === "client" && !user.goal) {
    replacePath("/onboarding");
    return renderOnboarding({ user: user });
  }
  const ctx = { user: user, params: matched.params, path: path, lessons: lessons(), worksheets: WORKSHEETS, workouts: WORKOUTS };
  const content = await route.view(ctx);
  if (route.shell === "client") {
    return clientShell(content, { user: user, path: path });
  }
  if (route.shell === "coach") {
    return coachShell(content, { user: user, path: path });
  }
  return content;
}

startRouter(resolve);
