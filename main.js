// Tabs: the URL hash (#about, #academic, #personal, #contact) picks the visible panel,
// so each tab is linkable and the back button works.
const TABS = ["about", "academic", "personal", "contact"];

function showTab() {
  const current = location.hash.slice(1);
  const tab = TABS.includes(current) ? current : "about";
  document.querySelectorAll("[data-panel]").forEach((p) => {
    p.hidden = p.dataset.panel !== tab;
  });
  document.querySelectorAll("[data-tab]").forEach((a) => {
    const active = a.dataset.tab === tab;
    a.classList.toggle("active", active);
    a.setAttribute("aria-selected", active);
  });
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showTab);
showTab();

// Project cards (data lives in projects.js)
function card(p) {
  const link = p.demo || p.repo;
  const el = document.createElement(link ? "a" : "div");
  el.className = link ? "card" : "card static";
  if (link) {
    el.href = link;
    el.target = "_blank";
    el.rel = "noopener";
  }

  const top = document.createElement("div");
  top.className = "card-top";
  const course = document.createElement("span");
  course.className = "course";
  course.textContent = p.course || "";
  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.textContent = link ? "↗" : "";
  top.append(course, arrow);

  const h = document.createElement("h3");
  h.textContent = p.name;
  const d = document.createElement("p");
  d.textContent = p.description;

  const tags = document.createElement("ul");
  tags.className = "tags";
  for (const t of p.tags || []) {
    const li = document.createElement("li");
    li.textContent = t;
    tags.append(li);
  }

  el.append(top, h, d, tags);
  return el;
}

const academicList = document.getElementById("academic-list");
for (const { group, projects } of ACADEMIC) {
  const h = document.createElement("h2");
  h.textContent = group;
  const grid = document.createElement("div");
  grid.className = "grid";
  grid.append(...projects.map(card));
  academicList.append(h, grid);
}

document.getElementById("personal-list").append(...PERSONAL.map(card));

// Theme toggle (remembers choice; defaults to system preference)
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
} catch {}
document.getElementById("theme-toggle").addEventListener("click", () => {
  const dark =
    root.dataset.theme === "dark" ||
    (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
});

document.getElementById("year").textContent = new Date().getFullYear();
