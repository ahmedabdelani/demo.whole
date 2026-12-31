let resolveRoute = null;
let resetScroll = true;

function currentPath() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash || hash.charAt(0) !== "/") {
    return "/";
  }
  return hash;
}

export function navigate(path, replace) {
  resetScroll = true;
  if (currentPath() === path && window.location.hash) {
    render();
    return;
  }
  if (replace) {
    replacePath(path);
    render();
    return;
  }
  window.location.hash = path;
}

export function replacePath(path) {
  window.history.replaceState(null, "", "#" + path);
}

export function scrollToTop() {
  resetScroll = true;
}

export async function render() {
  const root = document.getElementById("root");
  if (!resolveRoute) {
    return;
  }
  const shouldReset = resetScroll;
  resetScroll = false;
  const view = await resolveRoute(currentPath());
  root.replaceChildren(view);
  if (shouldReset) {
    window.scrollTo(0, 0);
  }
}

function onDocumentClick(event) {
  const link = event.target.closest("a[href]");
  if (!link) {
    return;
  }
  const href = link.getAttribute("href");
  if (!href || href.charAt(0) !== "/" || link.target === "_blank" || event.metaKey || event.ctrlKey) {
    return;
  }
  event.preventDefault();
  navigate(href);
}

function onHashChange() {
  if (window.location.hash && window.location.hash.charAt(1) !== "/") {
    return;
  }
  resetScroll = true;
  render();
}

export function startRouter(resolver) {
  resolveRoute = resolver;
  window.addEventListener("hashchange", onHashChange);
  document.addEventListener("click", onDocumentClick);
  if (!window.location.hash) {
    replacePath("/");
  }
  render();
}
