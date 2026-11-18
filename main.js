const LABELS = { finance: "Finance", robotics: "Robotics", ml: "ML", other: "Other" };

function card(p) {
  const el = document.createElement("a");
  el.className = "card";
  el.href = p.demo || p.repo;
  el.target = "_blank";
  el.rel = "noopener";
  el.dataset.category = p.category;

  const top = document.createElement("div");
  top.className = "card-top";
  const cat = document.createElement("span");
  cat.className = `cat cat-${p.category}`;
  cat.textContent = LABELS[p.category] || p.category;
  const arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.textContent = "↗";
  top.append(cat, arrow);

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

const featuredGrid = document.getElementById("featured-grid");
const grid = document.getElementById("project-grid");

PROJECTS.filter((p) => p.featured).forEach((p) => featuredGrid.append(card(p)));

function render(filter) {
  grid.replaceChildren(
    ...PROJECTS.filter((p) => filter === "all" || p.category === filter).map(card)
  );
}
render("all");

document.querySelectorAll(".chip").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    render(btn.dataset.filter);
  })
);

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
