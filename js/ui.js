const ICONS = {
  home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
  book: '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M8 20a3 3 0 0 1 0-6h9"/>',
  dumbbell: '<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>',
  tools: '<path d="M14 6a4 4 0 1 0 4 4l-9 9H5v-4z"/>',
  chart: '<path d="M4 20V6M4 20h16"/><path d="M8 16v-4M12 16V9M16 16v-7"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 11h18"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  check: '<path d="M5 12.5 10 17l9-10"/>',
  moon: '<path d="M20 14a8 8 0 0 1-10-10 8 8 0 1 0 10 10z"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  pause: '<path d="M9 5v14M15 5v14"/>'
};

export function el(tag, props) {
  const node = document.createElement(tag);
  const children = Array.prototype.slice.call(arguments, 2);
  if (props) {
    Object.keys(props).forEach(function (key) {
      const value = props[key];
      if (value === null || value === undefined || value === false) {
        return;
      }
      if (key === "class") {
        node.className = value;
      } else if (key === "html") {
        node.innerHTML = value;
      } else if (key === "text") {
        node.textContent = value;
      } else if (key === "value") {
        node.value = value;
      } else if (key.indexOf("on") === 0 && typeof value === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === "dataset") {
        Object.keys(value).forEach(function (name) {
          node.dataset[name] = value[name];
        });
      } else {
        node.setAttribute(key, value === true ? "" : value);
      }
    });
  }
  children.forEach(function (child) {
    append(node, child);
  });
  return node;
}

function append(node, child) {
  if (child === null || child === undefined || child === false) {
    return;
  }
  if (Array.isArray(child)) {
    child.forEach(function (item) {
      append(node, item);
    });
    return;
  }
  if (child instanceof Node) {
    node.appendChild(child);
    return;
  }
  node.appendChild(document.createTextNode(String(child)));
}

export function icon(name) {
  const path = ICONS[name] || ICONS.check;
  return el("span", {
    class: "icon",
    html:
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      path +
      "</svg>"
  });
}

export function toast(message) {
  const existing = document.querySelector(".toast");
  if (existing) {
    existing.remove();
  }
  const node = el("div", { class: "toast", role: "status" }, message);
  document.body.appendChild(node);
  window.setTimeout(function () {
    node.remove();
  }, 2400);
}

export function formatDate(value) {
  if (!value) {
    return "";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
}

export function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}

export function field(label, input) {
  return el("label", { class: "field" }, el("span", { class: "field__label" }, label), input);
}

export function num(text) {
  return el("span", { class: "ltr" }, text);
}

export function stat(label, value) {
  return el("div", { class: "tile" }, el("p", { class: "tile__label" }, label), el("p", { class: "tile__value" }, value));
}

export function pageHead(title, sub, action) {
  return el(
    "div",
    { class: "row row--between" },
    el("div", null, el("h1", null, title), sub ? el("p", { class: "muted" }, sub) : null),
    action || null
  );
}
